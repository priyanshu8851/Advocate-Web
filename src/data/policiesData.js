import {disclaimer, form} from './siteData'
export const policies = {
  privacy: {title: 'Privacy Policy', sections: [
    ['Enquiry form', 'When you submit an enquiry, the website sends the details you provide to the firm at Deepakbhardwaj0931@gmail.com through its email delivery provider. If the primary service is unavailable, the form may use FormSubmit as a delivery fallback; that provider states it retains submissions for 30 days. The website does not keep a copy of the submission. ' + form.privacy_notice],
    ['Browser storage and external requests', 'Session storage records acknowledgement of the disclaimer. The site does not set analytics cookies. Hosting providers may process technical request logs.'],
    ['Contact', 'The contact page identifies the firm location and provides the enquiry form.'],
  ]},
  terms: {title: 'Terms and Conditions', sections: [
    ['Use of this website', 'This website provides general information about the firm and its areas of practice.'],
    ['Professional information', 'Viewing this website or submitting an enquiry does not create an advocate-client relationship.'],
    ['External links', 'External destinations are governed by their respective terms and policies.'],
  ]},
  disclaimer: {title: 'Legal Disclaimer', sections: [
    ['Purpose', disclaimer.content],
    ['Professional information', 'Information on this website is general in nature and does not describe the outcome of any particular matter. Legal outcomes depend on the facts, evidence and applicable law.'],
    ['Confidentiality', form.privacy_notice],
  ]},
}
