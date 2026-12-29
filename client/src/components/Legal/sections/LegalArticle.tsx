import type { ReactNode } from 'react'
import type { LegalSection } from '../../../lib/legal'

type Props = {
  title: string
  intro: string
  updated: string
  sections: LegalSection[]
  /** Shown as the last section. */
  contact: ReactNode
}

export function LegalArticle({ title, intro, updated, sections, contact }: Props) {
  return (
    <article className="legal-article">
      <header>
        <h1>{title}</h1>
        <p className="legal-intro">{intro}</p>
        <p className="legal-updated">{updated}</p>
      </header>
      {sections.map(({ heading, body }) => (
        <section key={heading}>
          <h2>{heading}</h2>
          {body.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </section>
      ))}
      {contact}
    </article>
  )
}
