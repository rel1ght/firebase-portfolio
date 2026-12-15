import Reveal from "./reveal"

/** Shared eyebrow + title treatment so every section opens the same way. */
export interface SectionHeadingProps {
  eyebrow: string
  title: string
}

export default function SectionHeading({
  eyebrow,
  title,
}: SectionHeadingProps) {
  return (
    <Reveal>
      <div className="mb-10">
        <p className="mb-2 text-sm font-semibold tracking-[0.2em] text-accent-hover uppercase">
          {eyebrow}
        </p>
        <h2 className="text-4xl">{title}</h2>
      </div>
    </Reveal>
  )
}
