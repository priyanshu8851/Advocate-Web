import './SectionHeading.css'
export default function SectionHeading({eyebrow, children, description, center = false}) {
  return <div className={`section-heading ${center ? 'section-heading--center' : ''}`}>
    {eyebrow && <p className="eyebrow">{eyebrow}</p>}<h2>{children}</h2>{description && <p>{description}</p>}
  </div>
}
