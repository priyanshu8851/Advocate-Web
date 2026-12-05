export const articleTitles = [
  "Understanding Criminal Proceedings in India",
  "What to Review After Receiving a Legal Notice",
  "Documents in Property Disputes",
  "Bail Applications: A Procedural Overview",
  "Understanding Matrimonial Proceedings",
  "Digital Evidence in Cyber Crime Matters"
]

const editorial = [
  ['Criminal Law', 'criminal-proceedings', 'A general guide to the stages a criminal matter may pass through.', [
    ['Complaints and investigation', 'A criminal matter may begin with a complaint or FIR, followed by investigation under the applicable procedure. The precise process depends on the circumstances and governing law.'],
    ['Court proceedings', 'After investigation, the case may proceed through applications, hearings and trial. The court record and stage of proceedings shape what happens next.'],
    ['Reviewing the case record', 'A chronology, orders and relevant documents provide context for legal advice about a particular matter.']],
  ],
  ['Legal Procedures', 'receiving-a-legal-notice', 'How to organize the information contained in a legal notice.', [
    ['Identify the sender and request', 'Read the notice for the parties, dates, documents cited and the action requested.'],
    ['Preserve the record', 'Keep the original notice and any accompanying materials together with delivery information.'],
    ['List questions for review', 'A short chronology and a list of unclear references can help structure a discussion with an advocate.']],
  ],
  ['Property Law', 'property-dispute-documents', 'How documentary records can help clarify a property dispute.', [
    ['Ownership records', 'Title documents and agreements can show how an interest in the property was described over time.'],
    ['Possession and payments', 'Correspondence, receipts and records of occupation may provide context for the disagreement.'],
    ['Gaps in the record', 'Compare dates and property descriptions and identify any missing documents or discrepancies.']],
  ],
  ['Bail', 'bail-applications', 'A procedural overview of regular and anticipatory bail applications.', [
    ['Identify the stage', 'The procedural position, including whether arrest has occurred and which court is seized of the matter, informs the application.'],
    ['Review relevant materials', 'The allegations, case papers and prior orders should be reviewed in context before grounds are framed.'],
    ['Court consideration', 'The court considers the applicable law and circumstances. Outcomes depend on the individual case and cannot be predicted.']],
  ],
  ['Matrimonial Law', 'matrimonial-proceedings', 'An introduction to common issues and procedures in matrimonial proceedings.', [
    ['Identify the issues', 'Family proceedings can involve divorce, maintenance, custody and other questions that may follow different legal routes.'],
    ['Organize relevant records', 'A private chronology and relevant financial or family documents can help clarify the circumstances.'],
    ['Consider resolution options', 'Depending on the matter, parties may explore settlement or mediation alongside court proceedings.']],
  ],
  ['Cyber Crime', 'digital-evidence-cyber-crime', 'An overview of digital records that may be relevant in a cyber crime matter.', [
    ['Preserve original records', 'Keep available transaction references, messages, emails and complaint acknowledgements in their original form where possible.'],
    ['Record key dates', 'Note when the event occurred, when it was discovered and when any bank, platform or authority was contacted.'],
    ['Seek matter-specific advice', 'Digital evidence and applicable procedure depend on the facts and stage of the case.']],
  ],
]
export const guides = editorial.map(([category, slug, summary, sections], index) => ({
  title: articleTitles[index], category, slug, summary, sections,
  date: '2026-12-05', minutes: 2, author: 'Bhardwaj & Associates',
  image: index % 2 === 0 ? 'library' : 'court',
}))

export const articles = guides
