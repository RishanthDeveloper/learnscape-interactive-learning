export default function SectionHeading({ eyebrow, title, text, align = 'left', className = '', as: Tag = 'h2' }) {
  const a = align === 'center' ? 'text-center mx-auto items-center' : ''
  return (
    <div className={`flex max-w-3xl flex-col gap-4 ${a} ${className}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <Tag className="text-4xl leading-[1.05] font-semibold md:text-5xl lg:text-6xl">{title}</Tag>
      {text && <p className="text-lg leading-relaxed text-muted">{text}</p>}
    </div>
  )
}
