export const practiceBase = [
  {
    "name": "Civil Litigation",
    "slug": "civil-litigation",
    "icon": "Scale"
  },
  {
    "name": "Criminal Law",
    "slug": "criminal-law",
    "icon": "Shield"
  },
  {
    "name": "Constitutional Law",
    "slug": "constitutional-law",
    "icon": "Landmark"
  },
  {
    "name": "Corporate and Commercial Law",
    "slug": "corporate-law",
    "icon": "Building2"
  },
  {
    "name": "Family and Matrimonial Law",
    "slug": "family-law",
    "icon": "Users"
  },
  {
    "name": "Property and Real Estate Law",
    "slug": "property-law",
    "icon": "House"
  },
  {
    "name": "Consumer Protection Law",
    "slug": "consumer-law",
    "icon": "ShieldCheck"
  },
  {
    "name": "Arbitration and Dispute Resolution",
    "slug": "arbitration",
    "icon": "Handshake"
  }
]

const descriptions = [
  ['Private disputes concerning rights, obligations and remedies.', ['Contract disputes', 'Injunctions', 'Recovery and enforcement'], 'Organize the chronology, identify the relief in question and distinguish agreed facts from contested evidence.'],
  ['Criminal proceedings and the procedural issues that arise at different stages.', ['Bail and interim applications', 'Trial procedure', 'Appeals and revisions'], 'Identify the stage of proceedings and review the relevant orders and records before assessing procedural options.'],
  ['Public law questions involving state action and constitutional protections.', ['Writ proceedings', 'Administrative decisions', 'Fundamental rights'], 'Identify the decision under review, the authority responsible and the public law issue raised by the record.'],
  ['Business relationships, contractual obligations and commercial disputes.', ['Commercial contracts', 'Business disputes', 'Corporate advisory'], 'Review contractual clauses, correspondence and the parties’ course of dealing to define the disagreement.'],
  ['Family disputes and the documents and procedures they involve.', ['Matrimonial proceedings', 'Maintenance and support', 'Parenting arrangements'], 'Identify the matters in dispute and organize relevant records with careful attention to privacy.'],
  ['Questions of ownership, possession and interests in land or buildings.', ['Title and ownership', 'Possession disputes', 'Lease and sale agreements'], 'Compare the chain of documents with the parties’ accounts and note any gaps requiring verification.'],
  ['Consumer disputes concerning goods, services and related records.', ['Service deficiencies', 'Product issues', 'Purchase documentation'], 'Collect proof of the transaction, communications and records of attempts to resolve the complaint.'],
  ['Private dispute resolution and contractual mechanisms for resolving differences.', ['Arbitration clauses', 'Mediation', 'Award-related proceedings'], 'Review the dispute resolution clause and map any procedural steps agreed by the parties.'],
]
export const practiceAreas = practiceBase.map((area, index) => {
  const [summary, matters, procedure] = descriptions[index]
  return {...area, summary, matters, procedure}
})
