import {practiceAreas} from './practiceAreasData'
const examples = [
  ['Property Dispute', 0, 'High Court', 2025, 'Competing interpretations of a property record.', ['Documentary evidence','Property rights']],
  ['Interim Application', 1, 'District Court', 2024, 'A procedural application in pending proceedings.', ['Procedural safeguards','Interim relief']],
  ['Administrative Review', 2, 'High Court', 2023, 'A question about the reasoning behind a public decision.', ['Administrative record','Review procedure']],
  ['Commercial Agreement', 3, 'High Court', 2025, 'A disagreement about performance under a supply agreement.', ['Contract interpretation','Correspondence']],
  ['Family Proceeding', 4, 'Family Court', 2024, 'An example of organizing records for a family proceeding.', ['Confidentiality','Document review']],
  ['Lease Documentation', 5, 'District Court', 2023, 'A dispute concerning obligations in a written lease.', ['Lease terms','Possession']],
  ['Service Complaint', 6, 'Consumer Forum', 2025, 'A complaint about a service and associated records.', ['Transaction records','Service obligations']],
  ['Arbitration Clause', 7, 'Arbitral Tribunal', 2024, 'A disagreement over the scope of an arbitration clause.', ['Jurisdiction','Contract language']],
  ['Civil Recovery', 0, 'District Court', 2023, 'An illustration involving invoices and disputed payments.', ['Evidence','Payment records']],
]
export const matters = examples.map(([title, area, court, year, summary, issues]) => ({
  title: `Illustrative ${title} Matter`, slug: title.toLowerCase().replaceAll(' ', '-'),
  category: practiceAreas[area].name, court, year, summary, issues,
  approach: practiceAreas[area].procedure,
  outcome: 'In this fictional scenario, the issues narrowed after the relevant documents were organized and reviewed.',
  takeaway: 'A clear record helps distinguish questions of fact from questions of procedure.',
  is_demo: true,
}))
