import PageBanner from '../../components/PageBanner/PageBanner'
import PracticeAreaExplorer from '../../components/PracticeAreaExplorer/PracticeAreaExplorer'
import ReadingGuide from '../../components/ReadingGuide/ReadingGuide'
import SEO from '../../components/SEO/SEO'

const description='Explore the firm’s legal practice. Select a service to see details in a focused pop-up, or open its full overview.'
const guide=[
  ['Start with the issue','Select the area that most closely matches the matter you want to understand.'],
  ['Review the details','The service panel summarizes common matters and the kind of preparation involved.'],
  ['Ask about your case','The legal position depends on the facts, available records and applicable law.'],
]

export default function PracticeAreas(){
  return <><SEO title="Practice Areas" description={description}/><PageBanner title="Practice Areas" description={description}/>
    <PracticeAreaExplorer heading="Find the right area of practice" eyebrow="How we can assist"/>
    <ReadingGuide title="Choosing a Service" items={guide}/>
  </>
}
