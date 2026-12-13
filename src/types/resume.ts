export interface IntroInfo {
  name: string
  title: string
  location: string
  description: string
  image: string
}

export interface SocialMediaItem {
  icon: string
  link: string
  username: string
  displayName: string
}

export interface ContactItem {
  icon: string
  context: string
  style: string
  link: string
}

export interface ExperienceItem {
  workAt: string
  link: string
  position: string
  duration: string
  description: string
  techs: string[]
}

export interface EducationItem {
  school: string
  location: string
  title: string
  duration: string
  description: string
}

export interface VolunteerItem {
  title: string
  duration: string
  profileLink: string
}

export interface ExampleItem {
  title: string
  link: string
}

export interface AvailabilityItem {
  label: string
  value: string
}

export interface SkillItem {
  name: string
  level: string
}

export interface LanguageItem {
  name: string
  rate: number
  level: string
}

export interface InterestItem {
  name: string
  description: string
  link?: string
}

export interface ProjectLink {
  label: string
  url: string
  icon?: string
}

export interface FeaturedProjectItem {
  name: string
  subtitle: string
  badge: string
  banner: string
  bannerAlt: string
  primaryLink: string
  primaryLinkLabel: string
  primaryLinkIcon?: string
  secondaryLinks?: ProjectLink[]
  summary: string
  metrics: string[]
  highlights: string[]
  scopeNote?: string
  techs: string[]
}

export type Locale = 'en' | 'ua'

export interface ResumeUiLabels {
  availabilityTitle: string
  summaryTitle: string
  featuredProjectsTitle: string
  workExperienceTitle: string
  technologiesUsed: string
  educationTitle: string
  skillsTitle: string
  skillsTechnical: string
  skillsOthers: string
  skillsProfessional: string
  interestTitle: string
  examplesTitle: string
  languageTitle: string
  volunteerTitle: string
  exportPdfTitle: string
  exportPdfAria: string
  shareTitle: string
  shareText: string
  openProjectPrefix: string
  switchLanguageTitle: string
  switchLanguageAria: string
  pdfFilename: string
  pageTitle: string
}

export interface ResumeData {
  locale: Locale
  ui: ResumeUiLabels
  introInfo: IntroInfo
  availabilityInfo: AvailabilityItem[]
  socialMediaInfo: SocialMediaItem[]
  contactInfo: ContactItem[]
  summaryInfo: string
  featuredProjects: FeaturedProjectItem[]
  experinceInfo: ExperienceItem[]
  educationInfo: EducationItem[]
  volunteerInfo: VolunteerItem[]
  examples: ExampleItem[]
  skillInfo: SkillItem[]
  otherSkillInfo: string[]
  proSkillInfo: string[]
  languageInfo: LanguageItem[]
  interestInfo: InterestItem[]
}
