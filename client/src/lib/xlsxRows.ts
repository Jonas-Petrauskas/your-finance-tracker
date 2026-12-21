function u16(view: DataView, offset: number) {
  return view.getUint16(offset, true)
}

function u32(view: DataView, offset: number) {
  return view.getUint32(offset, true)
}

async function inflate(bytes: Uint8Array, method: number) {
  if (method === 0) return bytes
  if (method !== 8) {
    throw new Error('This spreadsheet uses an unsupported compression method')
  }
  const copy = new Uint8Array(bytes.byteLength)
  copy.set(bytes)
  const stream = new Blob([copy.buffer])
    .stream()
    .pipeThrough(new DecompressionStream('deflate-raw'))
  return new Uint8Array(await new Response(stream).arrayBuffer())
}

function findEocd(view: DataView) {
  for (let offset = view.byteLength - 22; offset >= 0; offset -= 1) {
    if (u32(view, offset) === 0x06054b50) return offset
  }
  throw new Error('This file is not a readable XLSX spreadsheet')
}

export async function unzipEntries(buffer: ArrayBuffer) {
  const view = new DataView(buffer)
  const bytes = new Uint8Array(buffer)
  const eocd = findEocd(view)
  const entries = u16(view, eocd + 10)
  let offset = u32(view, eocd + 16)
  const files = new Map<string, Uint8Array>()

  for (let i = 0; i < entries; i += 1) {
    if (u32(view, offset) !== 0x02014b50) {
      throw new Error('This file is not a readable XLSX spreadsheet')
    }
    const method = u16(view, offset + 10)
    const compressedSize = u32(view, offset + 20)
    const nameLength = u16(view, offset + 28)
    const extraLength = u16(view, offset + 30)
    const commentLength = u16(view, offset + 32)
    const localOffset = u32(view, offset + 42)
    const name = new TextDecoder().decode(
      bytes.subarray(offset + 46, offset + 46 + nameLength),
    )
    const localNameLength = u16(view, localOffset + 26)
    const localExtraLength = u16(view, localOffset + 28)
    const dataStart = localOffset + 30 + localNameLength + localExtraLength
    const compressed = bytes.subarray(dataStart, dataStart + compressedSize)
    files.set(name, await inflate(compressed, method))
    offset += 46 + nameLength + extraLength + commentLength
  }

  return files
}

function xml(text: string) {
  return new DOMParser().parseFromString(text, 'application/xml')
}

function textOf(node: Element | null) {
  return node?.textContent ?? ''
}

function columnIndex(cellRef: string) {
  const letters = /^[A-Z]+/.exec(cellRef)?.[0] ?? 'A'
  let index = 0
  for (const letter of letters) {
    index = index * 26 + (letter.charCodeAt(0) - 64)
  }
  return index - 1
}

function excelDate(serial: number) {
  const utc = Date.UTC(1899, 11, 30) + Math.round(serial) * 86_400_000
  const date = new Date(utc)
  const year = date.getUTCFullYear()
  const month = String(date.getUTCMonth() + 1).padStart(2, '0')
  const day = String(date.getUTCDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function sharedStrings(files: Map<string, Uint8Array>) {
  const raw = files.get('xl/sharedStrings.xml')
  if (!raw) return []
  const doc = xml(new TextDecoder().decode(raw))
  return Array.from(doc.getElementsByTagName('si')).map((item) =>
    Array.from(item.getElementsByTagName('t'))
      .map((node) => node.textContent ?? '')
      .join(''),
  )
}

function firstSheetPath(files: Map<string, Uint8Array>) {
  const workbook = files.get('xl/workbook.xml')
  const rels = files.get('xl/_rels/workbook.xml.rels')
  if (!workbook || !rels) {
    throw new Error('This spreadsheet has no readable sheet')
  }
  const workbookDoc = xml(new TextDecoder().decode(workbook))
  const sheet = workbookDoc.getElementsByTagName('sheet')[0]
  const relId = sheet?.getAttribute('r:id')
  if (!relId) throw new Error('This spreadsheet has no readable sheet')
  const relsDoc = xml(new TextDecoder().decode(rels))
  const rel = Array.from(relsDoc.getElementsByTagName('Relationship')).find(
    (item) => item.getAttribute('Id') === relId,
  )
  const target = rel?.getAttribute('Target')
  if (!target) throw new Error('This spreadsheet has no readable sheet')
  return target.startsWith('/') ? target.slice(1) : `xl/${target.replace(/^\.\//, '')}`
}

function cellValue(
  cell: Element,
  strings: string[],
  dateColumns: Set<number>,
  column: number,
) {
  const type = cell.getAttribute('t')
  if (type === 'inlineStr') {
    return textOf(cell.getElementsByTagName('t')[0] ?? null)
  }
  const raw = textOf(cell.getElementsByTagName('v')[0] ?? null)
  if (type === 's') return strings[Number(raw)] ?? ''
  if (type === 'b') return raw === '1' ? 'TRUE' : 'FALSE'
  if (dateColumns.has(column) && raw && Number.isFinite(Number(raw))) {
    return excelDate(Number(raw))
  }
  return raw
}

export async function readXlsxRows(buffer: ArrayBuffer) {
  const files = await unzipEntries(buffer)
  const sheetPath = firstSheetPath(files)
  const sheetBytes = files.get(sheetPath)
  if (!sheetBytes) throw new Error('This spreadsheet has no readable sheet')
  const strings = sharedStrings(files)
  const doc = xml(new TextDecoder().decode(sheetBytes))
  const rows = Array.from(doc.getElementsByTagName('row'))
  const grid: string[][] = []
  let dateColumns = new Set<number>()

  for (const row of rows) {
    const values: string[] = []
    for (const cell of Array.from(row.getElementsByTagName('c'))) {
      const ref = cell.getAttribute('r') ?? 'A1'
      const column = columnIndex(ref)
      values[column] = cellValue(cell, strings, dateColumns, column)
    }
    const filled = values.map((value) => value ?? '')
    if (grid.length === 0) {
      dateColumns = new Set(
        filled
          .map((value, index) =>
            value.trim().toLowerCase() === 'date' ? index : -1,
          )
          .filter((index) => index >= 0),
      )
    }
    if (filled.some((value) => value.trim() !== '')) grid.push(filled)
  }

  return grid
}
