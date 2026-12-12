// Splits text into masked words so GSAP can animate each one (a tiny stand-in for SplitText).
export default function SplitWords({ text, wordClass = 'hero-word', gradientFrom = Infinity }) {
  return text.split(' ').map((w, i) => (
    <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
      <span className={`${wordClass} inline-block ${i >= gradientFrom ? 'text-gradient' : ''}`}>{w}</span>
      {i < text.split(' ').length - 1 ? ' ' : ''}
    </span>
  ))
}
