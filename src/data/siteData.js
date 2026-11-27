export const site = {
  "name": "Deepak Bhardwaj",
  "type": "Individual Advocate Portfolio",
  "version": "1.0.0",
  "objective": "Build a premium, elegant, trustworthy and modern advocate portfolio website from scratch that presents professional experience, legal expertise, representative legal work, qualifications, legal knowledge and contact information in a clean and systematic manner.",
  "development_mode": "Build the complete working website, not just a prototype, plan or design explanation.",
  "data_mode": "Use centralized demo data for now, which can be easily replaced with real verified information in the future."
}
export const footer = {
  "copyright": "Copyright © {currentYear} Deepak Bhardwaj. All rights reserved.",
  "policy_links": [
    "Privacy Policy",
    "Terms and Conditions",
    "Legal Disclaimer"
  ],
  "developer_credit": {
    "text": "Created by Priyanshu",
    "url": "https://priyanshukashyap.netlify.app",
    "target": "_blank",
    "rel": "noopener noreferrer",
    "style": "Elegant gold text with subtle underline on hover",
    "position": "Footer bottom bar"
  }
}
export const disclaimer = {
  "enabled": true,
  "show_on_first_visit": true,
  "storage": "sessionStorage",
  "heading": "Legal Disclaimer",
  "content": "This website is intended to provide general information. Its content does not constitute legal advice, advertising or solicitation. Accessing this website does not establish an advocate-client relationship.",
  "accept_button": "I Understand",
  "decline_button": "Leave Website"
}
export const form = {
  "component_name": "EnquiryForm",
  "fields": [
    {
      "name": "fullName",
      "label": "Full Name",
      "type": "text",
      "required": true
    },
    {
      "name": "email",
      "label": "Email Address",
      "type": "email",
      "required": true
    },
    {
      "name": "phone",
      "label": "Phone Number",
      "type": "tel",
      "required": true
    },
    {
      "name": "practiceArea",
      "label": "Area of Enquiry",
      "type": "select",
      "required": true,
      "options": [
        "Civil Law",
        "Criminal Law",
        "Corporate Law",
        "Family Law",
        "Property Law",
        "Constitutional Law",
        "Consumer Law",
        "Arbitration",
        "General Enquiry"
      ]
    },
    {
      "name": "subject",
      "label": "Subject",
      "type": "text",
      "required": true
    },
    {
      "name": "message",
      "label": "General Enquiry",
      "type": "textarea",
      "maxLength": 1000,
      "required": true
    },
    {
      "name": "consent",
      "label": "I have read the privacy policy and understand that submitting this form does not establish an advocate-client relationship.",
      "type": "checkbox",
      "required": true
    }
  ],
  "submit_button": "Submit Enquiry",
  "validation": [
    "Required field validation",
    "Valid email format",
    "Indian mobile number validation",
    "Inline validation error messages",
    "Trim user inputs",
    "Consent checkbox validation"
  ],
  "features": [
    "Loading state",
    "Prevent duplicate submission",
    "Accessible form labels",
    "Success and error notifications",
    "Responsive input layout"
  ],
  "demo_submission": {
    "method": "Simulated asynchronous API request",
    "delay_ms": 1000,
    "store_personal_data": false,
    "send_real_email": false,
    "success_message": "Demo enquiry submitted successfully. No message has been sent.",
    "clear_form_after_success": true
  },
  "future_integration": "Create a separate enquiryService.js file so that a secure Node.js, PHP, Laravel or other backend can be integrated later.",
  "privacy_notice": "Do not submit confidential case details, personal documents or sensitive legal information through this form."
}
export const homeSections = [
  {
    "component": "HeroSection",
    "layout": "Two-column premium editorial hero",
    "content": {
      "eyebrow": "DEEPAK BHARDWAJ",
      "heading": "Justice. Integrity. Excellence.",
      "description": "Legal knowledge, professional integrity and dedicated representation.",
      "advocate_name": "Deepak Bhardwaj",
      "designation": "High Court Advocate",
      "primary_button": "Explore Practice Areas",
      "secondary_button": "About the Advocate",
      "image": "Professional demo portrait of a senior Indian advocate wearing formal legal attire"
    },
    "design": "Elegant navy background, subtle gold decorative elements, large serif typography and professional portrait."
  },
  {
    "component": "ProfessionalOverview",
    "description": "A minimal overview of professional background, experience and core legal practice. Any numerical statistics must be clearly identified as fictional demo figures."
  },
  {
    "component": "AboutPreview",
    "heading": "A Legal Practice Built on Integrity",
    "layout": "Professional advocate image on the left and concise biography on the right",
    "button": "Learn More"
  },
  {
    "component": "PracticeAreasPreview",
    "heading": "Areas of Legal Practice",
    "layout": "Responsive three-column icon card grid",
    "show_items": 6,
    "button": "View All Practice Areas"
  },
  {
    "component": "ProfessionalJourney",
    "heading": "Professional Journey",
    "layout": "Minimal horizontal or vertical timeline showing education, enrolment and professional milestones"
  },
  {
    "component": "LegalApproach",
    "heading": "Our Approach to Legal Practice",
    "items": [
      "Professional Integrity",
      "Confidentiality",
      "Legal Research",
      "Clear Communication",
      "Ethical Representation",
      "Attention to Detail"
    ]
  },
  {
    "component": "LegalInsightsPreview",
    "heading": "Legal Knowledge & Insights",
    "layout": "Three editorial article cards",
    "button": "Explore Legal Insights"
  },
  {
    "component": "FAQSection",
    "heading": "Frequently Asked Questions",
    "layout": "Accessible expandable accordion"
  },
  {
    "component": "ContactBanner",
    "heading": "Contact Deepak Bhardwaj",
    "description": "Find professional contact information and office details.",
    "button": "Contact Information"
  }
]
