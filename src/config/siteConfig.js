const demoMode = import.meta.env.VITE_DEMO_MODE !== 'false'
export const config = {
  demoMode,
  showDemoBanner: demoMode,
  showExperienceStatistics: demoMode,
  showIllustrativeCaseOutcomes: demoMode,
  enableDemoEnquiryForm: demoMode,
  siteUrl: import.meta.env.VITE_SITE_URL,
}
