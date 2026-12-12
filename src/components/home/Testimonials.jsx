import { Quote } from 'lucide-react'
import { testimonials } from '../../data/studentData'
import Badge from '../common/Badge'
import Avatar from '../common/Avatar'
import SectionHeading from '../common/SectionHeading'

const colors = ['violet', 'rose', 'sky']
const offsets = ['', 'md:translate-y-10', 'md:translate-y-20']

export default function Testimonials() {
  return (
    <section data-orb="#8b5cf6" aria-labelledby="stories-h" className="relative py-24 md:py-32">
      <div className="container-x">
        <SectionHeading eyebrow="Student success" title="Learners who found their rhythm." text="Sample testimonials written for this demo. They are not from real people." />
        <div className="mt-16 grid gap-6 md:grid-cols-3 md:pb-20" data-stagger>
          {testimonials.map((t, i) => (
            <figure key={t.id} className={`card flex flex-col justify-between gap-8 p-7 ${offsets[i]}`}>
              <div>
                <Quote size={28} className="mb-4 text-accent2" aria-hidden="true" />
                <blockquote className="text-lg leading-relaxed">“{t.quote}”</blockquote>
              </div>
              <figcaption className="flex items-center gap-3">
                <Avatar name={t.name.replace('Sample ', '')} color={colors[i]} size={44} />
                <span className="min-w-0"><span className="block text-sm font-medium">{t.name}</span><span className="text-xs text-muted">{t.role}</span></span>
                <Badge tone="neutral" className="ml-auto shrink-0">Sample</Badge>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
