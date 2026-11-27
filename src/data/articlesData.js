import {caseArticles} from './caseArticlesData.js'

export {caseArticles}

export const articleTitles = [
  "Understanding the Civil Litigation Process in India",
  "What Happens After Receiving a Legal Notice?",
  "Important Documents in Property Disputes",
  "Understanding Fundamental Rights in India",
  "An Introduction to Arbitration",
  "General Information About Matrimonial Disputes"
]

const editorial = [
  ['Civil Law', 'civil-litigation-process', 'A guide to the documents and stages that shape a civil dispute.', [
    ['The record at the outset', 'A useful starting point is a dated account of events, supported by copies of the agreements, notices and correspondence that relate to the dispute.'],
    ['The questions in dispute', 'Pleadings set out competing versions of the dispute. Clear organization helps readers separate facts that are agreed from facts that need evidence.'],
    ['Understanding procedural stages', 'Hearings can address different questions at different times, including interim requests, evidence and final arguments.']],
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
  ['Public Law', 'fundamental-rights', 'A general introduction to constitutional protections and public law questions.', [
    ['Rights and public decisions', 'Constitutional questions can arise when a public decision affects an individual or group.'],
    ['The decision under review', 'Knowing who made the decision and identifying the written reasons helps frame the issue.'],
    ['Reading the record', 'The facts and the text of the relevant provisions provide context for understanding the dispute.']],
  ],
  ['Dispute Resolution', 'introduction-to-arbitration', 'An overview of contractual dispute resolution and arbitral procedure.', [
    ['The agreement', 'An arbitration clause describes which disputes the parties agreed to submit and may specify procedural arrangements.'],
    ['Presenting the dispute', 'The parties generally identify their claims and provide records supporting their positions.'],
    ['The award', 'An arbitral award records the tribunal’s decision. Questions about enforcement or challenge are separate procedural issues.']],
  ],
  ['Family Law', 'matrimonial-disputes', 'An introduction to the issues and records that may arise in family proceedings.', [
    ['Identifying the issues', 'Family matters can involve several separate questions, including financial support and living arrangements.'],
    ['Organizing documents', 'A dated, private record can help clarify financial and household circumstances.'],
    ['Privacy and communication', 'Careful handling of records is especially important when they include information about children or other family members.']],
  ],
]
export const guides = editorial.map(([category, slug, summary, sections], index) => ({
  title: articleTitles[index], category, slug, summary, sections,
  date: `2025-0${6-index}-12`, minutes: 2, author: 'Demo editorial team',
  image: index % 2 === 0 ? 'library' : 'court',
}))

export const articles = [...caseArticles, ...guides]
