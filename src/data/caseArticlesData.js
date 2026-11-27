const caseStudies = [
  {
    title: 'The Deepfake Endorsement Dispute',
    slug: 'deepfake-endorsement-dispute',
    category: 'Technology',
    summary: 'A Delhi business owner discovers a video that appears to show her endorsing a product she has never used.',
    image: 'court',
    sections: [
      ['How the dispute began', 'The clip circulated on several accounts, each with a different caption. Customers started asking the business owner whether the endorsement was genuine.'],
      ['What the parties disagreed about', 'The owner disputed the use of her likeness. One account said it had reposted the clip as satire, while the advertiser said it had paid an agency for the campaign.'],
      ['What the record could clarify', 'The original upload, campaign brief and distribution records could help distinguish who created the video from who shared it. Copies of the different captions could also show how viewers encountered it.'],
    ],
  },
  {
    title: 'The UPI Payment That Went Missing',
    slug: 'upi-payment-dispute',
    category: 'Consumer',
    summary: 'A Pune buyer sees a debit on her bank statement while the seller’s payment dashboard shows a failed transaction.',
    image: 'library',
    sections: [
      ['Two versions of one payment', 'The buyer placed an order just before the store closed. She received a debit alert, but the order stayed marked as unpaid. The seller’s support desk could only see a failed attempt.'],
      ['Where the records diverged', 'An app screenshot showed the time and amount. The seller’s dashboard used a separate order ID. Neither record on its own linked the two systems.'],
      ['The question behind the dispute', 'A shared transaction reference and the settlement history could show whether the payment reached the seller, was reversed, or remained unresolved.'],
    ],
  },
  {
    title: 'The Apartment Handover That Kept Moving',
    slug: 'delayed-apartment-handover',
    category: 'Property',
    summary: 'Buyers in Noida receive several handover dates and disagree with the developer over what each date promised.',
    image: 'court',
    sections: [
      ['The changing timetable', 'A sales brochure showed an expected completion date. The signed agreement used a different timeline, and later emails described a handover in phases.'],
      ['Why the distinction mattered', 'Some buyers had already ended their leases. The developer said access for interior work and formal possession were separate milestones.'],
      ['How the documents fit together', 'A chronology of the brochure, agreement, construction updates and notices could show what each communication described and when the parties received it.'],
    ],
  },
  {
    title: 'The Late-Night Delivery Account Suspension',
    slug: 'delivery-platform-suspension',
    category: 'Technology',
    summary: 'A Bengaluru delivery rider loses access to an app after a rating review and asks what triggered the suspension.',
    image: 'library',
    sections: [
      ['The automated alert', 'The rider received a generic notice citing account activity. The platform’s dashboard showed several cancelled orders, some after a restaurant marked orders as unavailable.'],
      ['What the rider and platform saw', 'The rider had screenshots of conversations with support. The platform held timestamps and status codes that were absent from those screenshots.'],
      ['What a review would examine', 'Matching the order logs with support records could make it easier to identify which cancellations the rider controlled and what information the review used.'],
    ],
  },
  {
    title: 'The Public Exam Application Lockout',
    slug: 'exam-portal-lockout',
    category: 'Public Law',
    summary: 'Candidates challenge how an examination authority handled reports of a portal outage before a filing deadline.',
    image: 'supreme-court',
    sections: [
      ['The deadline dispute', 'Candidates in several cities reported that the submission page stopped responding on the final evening. Some said they had already paid the application fee.'],
      ['The authority’s account', 'The authority said its dashboard showed completed applications throughout the evening. Candidates submitted screenshots showing repeated errors at different times.'],
      ['A fuller account of the outage', 'Server logs, payment timestamps and support tickets could help establish whether the problem affected everyone or only certain steps in the application.'],
    ],
  },
  {
    title: 'The Family Home and the Two Property Records',
    slug: 'family-home-property-records',
    category: 'Property',
    summary: 'Two siblings in Jaipur rely on different records to explain how a family home came to be held and occupied.',
    image: 'court',
    sections: [
      ['The origin of the disagreement', 'One sibling pointed to a registered document in the family files. The other relied on a later municipal entry and a long record of paying household expenses.'],
      ['Different records, different purposes', 'The papers referred to the same address but described the premises differently. They also recorded different events, including a transfer and an administrative update.'],
      ['The gaps in the chronology', 'The dates, property descriptions and supporting documents behind each entry could help show where the two accounts agree and where they diverge.'],
    ],
  },
  {
    title: 'The Supplier Contract With Two Dispute Clauses',
    slug: 'supplier-contract-clauses',
    category: 'Commercial',
    summary: 'A manufacturer and a supplier in Ahmedabad disagree about which document controls how their dispute is heard.',
    image: 'library',
    sections: [
      ['Two sets of terms', 'The parties signed a supply agreement and later issued purchase orders. The main agreement mentioned arbitration, while several orders referred to a court.'],
      ['What brought the issue to a head', 'An invoice dispute followed a delayed shipment. Each side quoted a different clause and described the later purchase orders differently.'],
      ['What would help clarify their agreement', 'Signed versions, confirmation emails and any document that established priority between the terms could help explain how the parties intended the documents to work together.'],
    ],
  },
  {
    title: 'The Viral Clip and the Missing Context',
    slug: 'viral-clip-context-dispute',
    category: 'Technology',
    summary: 'A short clip from a public meeting in Mumbai spreads online, prompting a dispute over the meaning of its edits and captions.',
    image: 'court',
    sections: [
      ['From public meeting to short clip', 'A widely shared post combined an excerpt from a speaker’s remarks with a headline. Other accounts added new captions as the video spread.'],
      ['The competing accounts', 'The speaker said the excerpt reversed the point made in the full remarks. The publisher said the headline reflected what viewers could hear in the clip.'],
      ['Seeing the recording in context', 'The full recording, posting history and successive captions could help readers understand what was said, what was edited and how the message changed as it spread.'],
    ],
  },
]

export const caseArticles = caseStudies.map(article => ({
  ...article,
  fictional: true,
  author: 'Legal Insights',
  minutes: 2,
}))
