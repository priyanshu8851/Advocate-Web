import './ReadingGuide.css'
import SectionHeading from '../SectionHeading/SectionHeading'

export default function ReadingGuide({title, items}) {
  return <section className="section reading-guide">
    <div className="container">
      <SectionHeading>{title}</SectionHeading>
      <div className="grid-3">
        {items.map(([heading, text]) => <div className="reading-guide__item card" key={heading}>
          <h3>{heading}</h3>
          <p>{text}</p>
        </div>)}
      </div>
    </div>
  </section>
}
