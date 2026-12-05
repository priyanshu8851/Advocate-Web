export const site = {
  "name": "Bhardwaj & Associates",
  "type": "Litigation practice website",
  "version": "1.0.0",
  "objective": "Present the firm, verified practice areas, court representation and ways to make an enquiry.",
  "development_mode": "Build the complete working website, not just a prototype, plan or design explanation.",
  "data_mode": "Use the information supplied in the firm website brief."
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
      "options": ["Criminal Law", "Bail & Anticipatory Bail", "Civil Litigation", "Family & Matrimonial Disputes", "NDPS Matters", "POCSO & Sexual Offences", "Consumer & Labour Law", "Cyber Crime Matters", "General Enquiry"]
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
    "success_message": "No message was sent. The firm’s contact details will be published here.",
    "clear_form_after_success": true
  },
  "future_integration": "Create a separate enquiryService.js file so that a secure Node.js, PHP, Laravel or other backend can be integrated later.",
  "privacy_notice": "Do not submit confidential case details, personal documents or sensitive legal information through this form."
}
