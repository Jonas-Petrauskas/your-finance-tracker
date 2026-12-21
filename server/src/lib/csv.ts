export function csvCell(value: string) {
  if (/[",\n\r]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`
  }
  return value
}

export function toCsv(rows: string[][]) {
  return `${rows.map((row) => row.map(csvCell).join(',')).join('\n')}\n`
}
