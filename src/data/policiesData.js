import {disclaimer, form} from './siteData'
export const policies = {
  privacy: {title: 'Privacy Policy', sections: [
    ['Draft scope', 'This editable policy describes the demonstration website and its simulated features.'],
    ['Enquiry form', 'The form temporarily processes input in the browser for validation and simulation. It sends no email and stores no submission. ' + form.privacy_notice],
    ['Browser storage and external requests', 'Session storage records acknowledgement of the disclaimer. The site does not set analytics cookies. Hosting providers may process technical request logs.'],
    ['Contact', 'The contact page contains the current demonstration contact details.'],
  ]},
  terms: {title: 'Terms and Conditions', sections: [
    ['Use of this website', 'These draft terms apply to this informational demonstration. Content and examples are provided for general reading.'],
    ['Professional information', 'Demonstration credentials and matters are fictional. Viewing these pages or submitting the demo form creates no advocate-client relationship.'],
    ['External links', 'External destinations are governed by their respective terms and policies.'],
  ]},
  disclaimer: {title: 'Legal Disclaimer', sections: [
    ['Purpose', disclaimer.content],
    ['Demonstration material', 'Professional history, statistics, qualifications, addresses and representative matters are illustrative and unverified. The portraits are demo images. Illustrative outcomes do not predict any legal result.'],
    ['Confidentiality', form.privacy_notice],
  ]},
}
