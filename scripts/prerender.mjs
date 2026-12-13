import { readFileSync, writeFileSync, rmSync, mkdirSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { jsPDF } from 'jspdf'
import { render, resumeData, resumeDataUa } from '../dist-ssr/entry-server.js'

const SITE_URL = 'https://vlasenkofedor.github.io/'
const UA_SITE_URL = 'https://vlasenkofedor.github.io/ua/'

const __dirname = dirname(fileURLToPath(import.meta.url))
const rootDir = resolve(__dirname, '..')
const distDir = resolve(rootDir, 'dist')
const ssrDir = resolve(rootDir, 'dist-ssr')

const LANGUAGE_CODES = {
  Ukrainian: 'uk',
  Russian: 'ru',
  English: 'en',
}

const MONTHS = {
  Jan: '01',
  Feb: '02',
  Mar: '03',
  Apr: '04',
  May: '05',
  Jun: '06',
  Jul: '07',
  Aug: '08',
  Sep: '09',
  Oct: '10',
  Nov: '11',
  Dec: '12',
}

const NETWORK_NAMES = {
  codewars: 'Codewars',
  linkedin: 'LinkedIn',
  github: 'GitHub',
}

function parseResumeDate(part) {
  const trimmed = part.trim()
  if (/^\d{4}$/.test(trimmed)) return trimmed
  const match = trimmed.match(/^([A-Za-z]{3})\s+(\d{4})$/)
  if (match && MONTHS[match[1]]) return `${match[2]}-${MONTHS[match[1]]}`
  return trimmed
}

function parseDurationRange(duration) {
  const parts = duration.split(/\s*[–-]\s*/)
  const startDate = parts[0] ? parseResumeDate(parts[0]) : undefined
  const rawEnd = parts[1]?.trim()
  const endDate = rawEnd && !/^present$/i.test(rawEnd) ? parseResumeDate(rawEnd) : undefined
  return {
    ...(startDate ? { startDate } : {}),
    ...(endDate ? { endDate } : {}),
  }
}

/**
 * Normalizes HTML description blocks (<br/> and leading bullets) into clean Markdown/text lines.
 */
function htmlDescriptionToLines(html) {
  if (!html) return []
  return html
    .split(/<br\s*\/?>/gi)
    .map((line) => line.replace(/<[^>]+>/g, '').trim())
    .filter(Boolean)
    .map((line) => (line.startsWith('•') ? `- ${line.slice(1).trim()}` : `- ${line}`))
}

/**
 * Normalizes Unicode typography to WinAnsi-safe ASCII for jsPDF built-in Helvetica font.
 */
function sanitizePdfText(str) {
  return String(str)
    .replace(/[\u2014\u2013]/g, '-')
    .replace(/\u2022/g, '-')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u2026/g, '...')
    .replace(/\u00A0/g, ' ')
}

/**
 * Builds Schema.org JSON-LD graph directly from resumeData so SEO metadata stays in sync.
 */
function buildJsonLd(data, pageUrl = SITE_URL, inLanguage = 'en-US') {
  const {
    introInfo,
    availabilityInfo,
    contactInfo,
    socialMediaInfo,
    summaryInfo,
    featuredProjects = [],
    experinceInfo,
    educationInfo,
    volunteerInfo,
    skillInfo,
    otherSkillInfo,
    proSkillInfo,
    languageInfo,
  } = data

  const nameParts = introInfo.name.trim().split(/\s+/)
  const givenName = nameParts[0] || introInfo.name
  const familyName = nameParts.slice(1).join(' ')
  const locationParts = introInfo.location.split(',').map((s) => s.trim())
  const addressLocality = locationParts[0] || introInfo.location

  const emailItem = contactInfo.find((c) => c.link.startsWith('mailto:'))
  const phoneItem = contactInfo.find((c) => c.link.startsWith('tel:'))
  const telegramItem = contactInfo.find((c) => c.link.includes('t.me/'))

  const sameAs = Array.from(
    new Set([
      ...socialMediaInfo.map((s) => s.link),
      ...(telegramItem ? [telegramItem.link] : []),
      ...volunteerInfo.map((v) => v.profileLink).filter((url) => url.includes('habr.com')),
    ]),
  )

  const knowsAbout = Array.from(
    new Set([
      ...skillInfo.map((s) => s.name),
      ...otherSkillInfo,
      ...proSkillInfo,
      ...featuredProjects.flatMap((p) => p.techs),
      ...experinceInfo.flatMap((exp) => exp.techs),
    ]),
  )

  const currentRole = experinceInfo[0]
  const imageUrl = new URL(introInfo.image, SITE_URL).href

  const isUa = inLanguage.startsWith('uk')
  const person = {
    '@type': 'Person',
    '@id': `${SITE_URL}#person`,
    name: introInfo.name,
    alternateName: isUa ? 'Fedor Vlasenko' : 'Федір Власенко',
    givenName,
    ...(familyName ? { familyName } : {}),
    jobTitle: introInfo.title,
    description: summaryInfo,
    url: pageUrl,
    image: {
      '@type': 'ImageObject',
      url: imageUrl,
      width: 400,
      height: 400,
    },
    ...(emailItem ? { email: emailItem.context } : {}),
    ...(phoneItem ? { telephone: phoneItem.context } : {}),
    address: {
      '@type': 'PostalAddress',
      addressLocality,
      addressCountry: 'UA',
      addressRegion: addressLocality,
    },
    nationality: {
      '@type': 'Country',
      name: 'Ukraine',
    },
    sameAs,
    ...(currentRole
      ? {
          worksFor: {
            '@type': 'Organization',
            name: currentRole.workAt,
            url: currentRole.link,
          },
        }
      : {}),
    alumniOf: educationInfo.map((edu) => ({
      '@type': 'EducationalOrganization',
      name: edu.school,
      address: {
        '@type': 'PostalAddress',
        addressLocality: edu.location.split(',')[0]?.trim() || edu.location,
        addressCountry: 'UA',
      },
    })),
    hasOccupation: {
      '@type': 'Occupation',
      name: currentRole ? `${currentRole.position} / ${introInfo.title}` : introInfo.title,
      occupationLocation: {
        '@type': 'Country',
        name: 'Ukraine',
      },
      skills: knowsAbout.join(', '),
    },
    knowsAbout,
    knowsLanguage: languageInfo.map((lang) => ({
      '@type': 'Language',
      name: lang.name,
      ...(LANGUAGE_CODES[lang.name] ? { alternateName: LANGUAGE_CODES[lang.name] } : {}),
    })),
    seeks: {
      '@type': 'Demand',
      description: availabilityInfo.map((a) => `${a.label}: ${a.value}`).join(' | '),
    },
  }

  const projectEntities = featuredProjects.map((project) => {
    const isGitHub = project.primaryLink.includes('github.com')
    return {
      '@type': isGitHub ? 'SoftwareSourceCode' : 'WebApplication',
      '@id': `${pageUrl}#project-${project.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
      name: `${project.name} — ${project.subtitle}`,
      description: project.summary,
      url: project.primaryLink,
      ...(isGitHub ? { codeRepository: project.primaryLink } : { applicationCategory: 'DesignApplication' }),
      image: new URL(project.banner, SITE_URL).href,
      author: { '@id': `${SITE_URL}#person` },
      creator: { '@id': `${SITE_URL}#person` },
      keywords: project.techs.join(', '),
      inLanguage,
    }
  })

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: `${introInfo.name} — ${introInfo.title} | ${isUa ? 'Резюме' : 'Resume'}`,
        description: summaryInfo,
        isPartOf: { '@id': `${SITE_URL}#website` },
        about: { '@id': `${SITE_URL}#person` },
        mainEntity: { '@id': `${SITE_URL}#person` },
        inLanguage,
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}#website`,
        url: SITE_URL,
        name: `${introInfo.name} ${isUa ? 'Резюме' : 'Resume'}`,
        publisher: { '@id': `${SITE_URL}#person` },
        inLanguage,
      },
      person,
      ...projectEntities,
    ],
  }
}

/**
 * Builds the shared Markdown resume body used by both /cv.md and /llms.txt.
 */
function buildMarkdownSections(data) {
  const {
    availabilityInfo,
    featuredProjects = [],
    experinceInfo,
    educationInfo,
    skillInfo,
    otherSkillInfo,
    proSkillInfo,
    languageInfo,
    examples,
    volunteerInfo,
    interestInfo,
  } = data

  const lines = ['## Availability', '']
  for (const item of availabilityInfo) {
    lines.push(`- **${item.label}:** ${item.value}`)
  }

  if (featuredProjects.length > 0) {
    lines.push('', '## Featured End-to-End Projects', '')
    for (const project of featuredProjects) {
      lines.push(`### ${project.name} — ${project.subtitle} (${project.badge})`)
      const linkParts = [
        `[${project.primaryLinkLabel}](${project.primaryLink})`,
        ...(project.secondaryLinks || []).map((s) => `[${s.label}](${s.url})`),
      ]
      lines.push(`Links: ${linkParts.join(' | ')}`)
      lines.push('')
      lines.push(project.summary)
      if (project.metrics.length > 0) {
        lines.push('')
        lines.push(`**Key Metrics:** ${project.metrics.join(' · ')}`)
      }
      lines.push('')
      for (const h of project.highlights) {
        lines.push(`- ${h}`)
      }
      if (project.scopeNote) {
        lines.push('')
        lines.push(`*${project.scopeNote}*`)
      }
      if (project.techs.length > 0) {
        lines.push('')
        lines.push(`**Technologies:** ${project.techs.join(', ')}`)
      }
      lines.push('')
    }
  }

  lines.push('', '## Work Experience', '')

  for (const exp of experinceInfo) {
    lines.push(`### ${exp.position} — ${exp.workAt} (${exp.duration})`)
    lines.push(`Company URL: ${exp.link}`)
    lines.push('')
    for (const bullet of htmlDescriptionToLines(exp.description)) {
      lines.push(bullet)
    }
    if (exp.techs.length > 0) {
      lines.push('')
      lines.push(`**Technologies:** ${exp.techs.join(', ')}`)
    }
    lines.push('')
  }

  lines.push('## Education', '')
  for (const edu of educationInfo) {
    lines.push(`- **${edu.school}** (${edu.location}) — ${edu.title} (${edu.duration})`)
  }
  lines.push('')

  lines.push('## Skills', '')
  lines.push(`- **Technical:** ${skillInfo.map((s) => `${s.name} (${s.level})`).join(', ')}`)
  lines.push(`- **Others:** ${otherSkillInfo.join(', ')}`)
  lines.push(`- **Professional:** ${proSkillInfo.join(', ')}`)
  lines.push('')

  lines.push('## Languages', '')
  for (const lang of languageInfo) {
    lines.push(`- ${lang.name}: ${lang.level}`)
  }
  lines.push('')

  lines.push('## Code Examples', '')
  for (const ex of examples) {
    lines.push(`- [${ex.title}](${ex.link})`)
  }
  lines.push('')

  lines.push('## Volunteer Experience', '')
  for (const vol of volunteerInfo) {
    lines.push(`- [${vol.title}](${vol.profileLink}) (${vol.duration})`)
  }
  lines.push('')

  lines.push('## Interests', '')
  for (const item of interestInfo) {
    const label = item.link ? `[${item.name}](${item.link})` : item.name
    lines.push(`- **${label}**: ${item.description}`)
  }
  lines.push('')

  return lines
}

/**
 * Generates clean English Markdown resume at /cv.md.
 */
function buildCvMd(data) {
  const { introInfo, contactInfo, socialMediaInfo, summaryInfo } = data
  return [
    `# ${introInfo.name} — ${introInfo.title}`,
    '',
    `> ${summaryInfo}`,
    '',
    `- **Location:** ${introInfo.location}`,
    `- **Website:** ${SITE_URL}`,
    `- **Contacts:** ${contactInfo.map((c) => `${c.context} (${c.link})`).join(' | ')}`,
    `- **Profiles:** ${socialMediaInfo.map((s) => `[${s.displayName}](${s.link})`).join(' | ')}`,
    '',
    ...buildMarkdownSections(data),
  ].join('\n')
}

/**
 * Generates LLM-friendly summary and alternative format links at /llms.txt and /ua/llms.txt.
 */
function buildLlmsTxt(data, locale = 'en') {
  const { introInfo, contactInfo, socialMediaInfo, summaryInfo } = data
  const isUa = locale === 'ua'
  const baseUrl = isUa ? UA_SITE_URL : SITE_URL

  if (isUa) {
    return [
      `# ${introInfo.name} — ${introInfo.title}`,
      '',
      `> ${summaryInfo}`,
      '',
      `- **Локація:** ${introInfo.location}`,
      `- **Вебсайт (UA):** ${UA_SITE_URL}`,
      `- **Вебсайт (EN):** ${SITE_URL}`,
      `- **Контакти:** ${contactInfo.map((c) => `${c.context} (${c.link})`).join(' | ')}`,
      `- **Профілі:** ${socialMediaInfo.map((s) => `[${s.displayName}](${s.link})`).join(' | ')}`,
      '',
      '## Альтернативні формати резюме',
      '',
      `- [HTML резюме (Українська)](${UA_SITE_URL})`,
      `- [HTML Resume (English)](${SITE_URL})`,
      `- [LLM-формат українською (${UA_SITE_URL}llms.txt)](${UA_SITE_URL}llms.txt)`,
      `- [LLM-friendly English (${SITE_URL}llms.txt)](${SITE_URL}llms.txt)`,
      `- [JSON Resume UA (${UA_SITE_URL}resume.json)](${UA_SITE_URL}resume.json)`,
      `- [Markdown резюме UA (${UA_SITE_URL}resume.md)](${UA_SITE_URL}resume.md)`,
      `- [Markdown резюме UA Alias (${UA_SITE_URL}cv.md)](${UA_SITE_URL}cv.md)`,
      `- [Plain Text / ATS UA (${UA_SITE_URL}cv.txt)](${UA_SITE_URL}cv.txt)`,
      `- [PDF Resume (${SITE_URL}resume.pdf)](${SITE_URL}resume.pdf)`,
      `- [PDF Resume Alias (${SITE_URL}cv.pdf)](${SITE_URL}cv.pdf)`,
      '',
      ...buildMarkdownSections(data),
    ].join('\n')
  }

  return [
    `# ${introInfo.name} — ${introInfo.title}`,
    '',
    `> ${summaryInfo}`,
    '',
    `- **Location:** ${introInfo.location}`,
    `- **Website (EN):** ${baseUrl}`,
    `- **Website (UA):** ${UA_SITE_URL}`,
    `- **Contacts:** ${contactInfo.map((c) => `${c.context} (${c.link})`).join(' | ')}`,
    `- **Profiles:** ${socialMediaInfo.map((s) => `[${s.displayName}](${s.link})`).join(' | ')}`,
    '',
    '## Alternative Resume Formats',
    '',
    `- [HTML Resume (English)](${SITE_URL})`,
    `- [HTML Resume (Ukrainian / Українська)](${UA_SITE_URL})`,
    `- [LLM-friendly Ukrainian (${UA_SITE_URL}llms.txt)](${UA_SITE_URL}llms.txt)`,
    `- [JSON Resume (${SITE_URL}resume.json)](${SITE_URL}resume.json)`,
    `- [JSON Resume Ukrainian (${UA_SITE_URL}resume.json)](${UA_SITE_URL}resume.json)`,
    `- [Markdown Resume (${SITE_URL}resume.md)](${SITE_URL}resume.md)`,
    `- [Markdown Resume Alias (${SITE_URL}cv.md)](${SITE_URL}cv.md)`,
    `- [Plain Text / ATS Resume (${SITE_URL}cv.txt)](${SITE_URL}cv.txt)`,
    `- [PDF Resume (${SITE_URL}resume.pdf)](${SITE_URL}resume.pdf)`,
    `- [PDF Resume Alias (${SITE_URL}cv.pdf)](${SITE_URL}cv.pdf)`,
    '',
    ...buildMarkdownSections(data),
  ].join('\n')
}

/**
 * Generates a standard JSON Resume (v1.0.0) document at /resume.json.
 */
function buildResumeJson(data) {
  const {
    introInfo,
    availabilityInfo,
    contactInfo,
    socialMediaInfo,
    summaryInfo,
    featuredProjects = [],
    experinceInfo,
    educationInfo,
    skillInfo,
    otherSkillInfo,
    proSkillInfo,
    languageInfo,
    examples,
    volunteerInfo,
    interestInfo,
  } = data

  const emailItem = contactInfo.find((c) => c.link.startsWith('mailto:'))
  const phoneItem = contactInfo.find((c) => c.link.startsWith('tel:'))
  const telegramItem = contactInfo.find((c) => c.link.includes('t.me/'))
  const city = introInfo.location.split(',')[0]?.trim() || introInfo.location

  const profiles = socialMediaInfo.map((s) => {
    const slug = s.displayName.split('/')[0]?.toLowerCase() || ''
    return {
      network: NETWORK_NAMES[slug] || slug,
      username: s.username,
      url: s.link,
    }
  })

  if (telegramItem) {
    profiles.push({
      network: 'Telegram',
      username: telegramItem.context.replace(/^@/, ''),
      url: telegramItem.link,
    })
  }

  return {
    $schema: 'https://raw.githubusercontent.com/jsonresume/resume-schema/v1.0.0/schema.json',
    basics: {
      name: introInfo.name,
      label: introInfo.title,
      image: new URL(introInfo.image, SITE_URL).href,
      ...(emailItem ? { email: emailItem.context } : {}),
      ...(phoneItem ? { phone: phoneItem.context } : {}),
      url: SITE_URL,
      summary: summaryInfo,
      location: {
        city,
        countryCode: 'UA',
      },
      profiles,
    },
    work: experinceInfo.map((exp) => {
      const highlights = htmlDescriptionToLines(exp.description).map((line) =>
        line.replace(/^- /, ''),
      )
      return {
        name: exp.workAt,
        position: exp.position,
        url: exp.link,
        ...parseDurationRange(exp.duration),
        summary: highlights[0] || '',
        highlights,
        keywords: exp.techs,
      }
    }),
    volunteer: volunteerInfo.map((vol) => ({
      organization: vol.title,
      position: 'Community Contributor',
      url: vol.profileLink,
      ...parseDurationRange(vol.duration),
    })),
    education: educationInfo.map((edu) => ({
      institution: edu.school,
      area: edu.title,
      location: edu.location,
      ...parseDurationRange(edu.duration),
    })),
    skills: [
      {
        name: 'Technical',
        keywords: skillInfo.map((s) => `${s.name} (${s.level})`),
      },
      {
        name: 'Infrastructure & Tools',
        keywords: otherSkillInfo,
      },
      {
        name: 'Leadership & Management',
        keywords: proSkillInfo,
      },
    ],
    languages: languageInfo.map((lang) => ({
      language: lang.name,
      fluency: lang.level,
    })),
    interests: interestInfo.map((item) => ({
      name: item.name,
      keywords: [item.description],
      ...(item.link ? { url: item.link } : {}),
    })),
    projects: [
      ...featuredProjects.map((project) => ({
        name: `${project.name} — ${project.subtitle}`,
        description: project.summary,
        highlights: project.highlights,
        keywords: project.techs,
        url: project.primaryLink,
      })),
      ...examples.map((ex) => ({
        name: ex.title,
        url: ex.link,
      })),
    ],
    meta: {
      availability: Object.fromEntries(availabilityInfo.map((item) => [item.label, item.value])),
    },
  }
}

/**
 * Generates clean ATS-friendly plain-text resume at /cv.txt.
 */
function buildCvTxt(data) {
  const {
    introInfo,
    availabilityInfo,
    contactInfo,
    socialMediaInfo,
    summaryInfo,
    featuredProjects = [],
    experinceInfo,
    educationInfo,
    skillInfo,
    otherSkillInfo,
    proSkillInfo,
    languageInfo,
    examples,
    volunteerInfo,
    interestInfo,
  } = data

  const titleLine = `${introInfo.name} — ${introInfo.title}`
  const lines = [
    titleLine,
    '='.repeat(titleLine.length),
    `Location: ${introInfo.location}`,
    `Website: ${SITE_URL}`,
    `Contacts: ${contactInfo.map((c) => `${c.context} (${c.link})`).join(' | ')}`,
    `Profiles: ${socialMediaInfo.map((s) => `${s.displayName}: ${s.link}`).join(' | ')}`,
    '',
    'AVAILABILITY',
    '------------',
    ...availabilityInfo.map((item) => `${item.label}: ${item.value}`),
    '',
    'SUMMARY',
    '-------',
    summaryInfo,
    '',
  ]

  if (featuredProjects.length > 0) {
    lines.push('FEATURED END-TO-END PROJECTS', '----------------------------')
    for (const project of featuredProjects) {
      lines.push(`${project.name} — ${project.subtitle} (${project.badge})`)
      lines.push(`URL: ${project.primaryLink}`)
      for (const sec of project.secondaryLinks || []) {
        lines.push(`${sec.label}: ${sec.url}`)
      }
      lines.push(project.summary)
      if (project.metrics.length > 0) {
        lines.push(`Metrics: ${project.metrics.join(' | ')}`)
      }
      for (const h of project.highlights) {
        lines.push(`- ${h}`)
      }
      if (project.scopeNote) {
        lines.push(project.scopeNote)
      }
      if (project.techs.length > 0) {
        lines.push(`Technologies: ${project.techs.join(', ')}`)
      }
      lines.push('')
    }
  }

  lines.push('WORK EXPERIENCE', '---------------')

  for (const exp of experinceInfo) {
    lines.push(`${exp.position} — ${exp.workAt} (${exp.duration})`)
    lines.push(`URL: ${exp.link}`)
    for (const bullet of htmlDescriptionToLines(exp.description)) {
      lines.push(bullet)
    }
    if (exp.techs.length > 0) {
      lines.push(`Technologies: ${exp.techs.join(', ')}`)
    }
    lines.push('')
  }

  lines.push('EDUCATION', '---------')
  for (const edu of educationInfo) {
    lines.push(`${edu.school} (${edu.location}) — ${edu.title} (${edu.duration})`)
  }
  lines.push('')

  lines.push('SKILLS', '------')
  lines.push(`Technical: ${skillInfo.map((s) => `${s.name} (${s.level})`).join(', ')}`)
  lines.push(`Others: ${otherSkillInfo.join(', ')}`)
  lines.push(`Professional: ${proSkillInfo.join(', ')}`)
  lines.push('')

  lines.push('LANGUAGES', '---------')
  for (const lang of languageInfo) {
    lines.push(`- ${lang.name}: ${lang.level}`)
  }
  lines.push('')

  lines.push('CODE EXAMPLES', '-------------')
  for (const ex of examples) {
    lines.push(`- ${ex.title}: ${ex.link}`)
  }
  lines.push('')

  lines.push('VOLUNTEER EXPERIENCE', '--------------------')
  for (const vol of volunteerInfo) {
    lines.push(`- ${vol.title} (${vol.duration}): ${vol.profileLink}`)
  }
  lines.push('')

  lines.push('INTERESTS', '---------')
  for (const item of interestInfo) {
    const suffix = item.link ? ` (${item.link})` : ''
    lines.push(`- ${item.name}: ${item.description}${suffix}`)
  }
  lines.push('')

  return lines.join('\n')
}

/**
 * Generates a multi-page-safe, text-selectable ATS PDF resume at /cv.pdf.
 */
function buildCvPdf(data) {
  const {
    introInfo,
    availabilityInfo,
    contactInfo,
    socialMediaInfo,
    summaryInfo,
    featuredProjects = [],
    experinceInfo,
    educationInfo,
    skillInfo,
    otherSkillInfo,
    proSkillInfo,
    languageInfo,
    examples,
    volunteerInfo,
    interestInfo,
  } = data

  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  })

  const keywords = Array.from(
    new Set([
      ...skillInfo.map((s) => s.name),
      ...otherSkillInfo,
      ...proSkillInfo,
    ]),
  ).join(', ')

  doc.setProperties({
    title: sanitizePdfText(`${introInfo.name} - ${introInfo.title} | Resume`),
    subject: sanitizePdfText(`Curriculum Vitae of ${introInfo.name}`),
    author: sanitizePdfText(introInfo.name),
    keywords: sanitizePdfText(keywords),
  })

  const marginX = 16
  const marginTop = 16
  const marginBottom = 16
  const pageWidth = doc.internal.pageSize.getWidth()
  const pageHeight = doc.internal.pageSize.getHeight()
  const contentWidth = pageWidth - marginX * 2
  let y = marginTop

  const ensureSpace = (heightNeeded) => {
    if (y + heightNeeded > pageHeight - marginBottom) {
      doc.addPage()
      y = marginTop
    }
  }

  const writeWrapped = (text, opts = {}) => {
    const {
      fontSize = 10,
      fontStyle = 'normal',
      color = [25, 25, 28],
      lineHeight = 4.6,
      indent = 0,
      gapAfter = 1.5,
    } = opts

    doc.setFont('helvetica', fontStyle)
    doc.setFontSize(fontSize)
    doc.setTextColor(...color)

    const lines = doc.splitTextToSize(sanitizePdfText(text), contentWidth - indent)
    for (const line of lines) {
      ensureSpace(lineHeight)
      doc.text(line, marginX + indent, y)
      y += lineHeight
    }
    y += gapAfter
  }

  const writeLink = (label, url, opts = {}) => {
    const {
      fontSize = 8.8,
      color = [0, 91, 181],
      lineHeight = 4,
      indent = 0,
      gapAfter = 0.8,
    } = opts
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(fontSize)
    doc.setTextColor(...color)
    const text = sanitizePdfText(label)
    ensureSpace(lineHeight)
    const x = marginX + indent
    doc.text(text, x, y)
    const textWidth = Math.min(doc.getTextWidth(text), contentWidth - indent)
    doc.link(x, y - fontSize * 0.32, textWidth, lineHeight, { url })
    y += lineHeight + gapAfter
  }

  const writeSectionHeading = (title) => {
    ensureSpace(11)
    y += 2.5
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(11)
    doc.setTextColor(35, 50, 62)
    doc.text(sanitizePdfText(title.toUpperCase()), marginX, y)
    y += 1.6
    doc.setDrawColor(180, 190, 200)
    doc.setLineWidth(0.35)
    doc.line(marginX, y, pageWidth - marginX, y)
    y += 4.5
  }

  // Header
  writeWrapped(introInfo.name, { fontSize: 20, fontStyle: 'bold', color: [17, 17, 17], lineHeight: 7.5, gapAfter: 0.5 })
  writeWrapped(`${introInfo.title} | ${introInfo.location}`, {
    fontSize: 11.5,
    fontStyle: 'bold',
    color: [69, 90, 100],
    lineHeight: 5.2,
    gapAfter: 1.5,
  })
  writeWrapped(`Website: ${SITE_URL}`, { fontSize: 9.5, color: [55, 65, 81], lineHeight: 4.3, gapAfter: 0.5 })
  writeWrapped(`Contacts: ${contactInfo.map((c) => c.context).join('  |  ')}`, {
    fontSize: 9.5,
    color: [55, 65, 81],
    lineHeight: 4.3,
    gapAfter: 0.5,
  })
  writeWrapped(`Profiles: ${socialMediaInfo.map((s) => s.link).join('  |  ')}`, {
    fontSize: 9,
    color: [55, 65, 81],
    lineHeight: 4.2,
    gapAfter: 2,
  })

  // Summary
  writeSectionHeading('Summary')
  writeWrapped(summaryInfo, { fontSize: 9.8, lineHeight: 4.6, gapAfter: 2 })

  // Availability
  writeSectionHeading('Availability')
  for (const item of availabilityInfo) {
    writeWrapped(`${item.label}: ${item.value}`, { fontSize: 9.3, lineHeight: 4.3, gapAfter: 0.6 })
  }

  // Featured End-to-End Projects (with WebP banners & clickable links)
  if (featuredProjects.length > 0) {
    writeSectionHeading('Featured End-to-End Projects')

    // Render 2 side-by-side 16:9 project banners with clickable links
    const bannerGap = 6
    const bannerCols = Math.min(featuredProjects.length, 2)
    const bannerW = (contentWidth - bannerGap * (bannerCols - 1)) / bannerCols
    const bannerH = (bannerW * 9) / 16
    ensureSpace(bannerH + 8)

    for (let i = 0; i < bannerCols; i++) {
      const project = featuredProjects[i]
      const x = marginX + i * (bannerW + bannerGap)
      const bannerPath = resolve(rootDir, 'public', project.banner)
      try {
        const imgBytes = readFileSync(bannerPath)
        doc.addImage(imgBytes, 'WEBP', x, y, bannerW, bannerH, undefined, 'FAST')
        doc.setDrawColor(208, 213, 221)
        doc.setLineWidth(0.25)
        doc.rect(x, y, bannerW, bannerH)
        doc.link(x, y, bannerW, bannerH, { url: project.primaryLink })
      } catch {
        // Fallback silently if banner file is missing
      }
    }
    y += bannerH + 5

    for (const project of featuredProjects) {
      ensureSpace(18)
      writeWrapped(`${project.name} - ${project.subtitle} (${project.badge})`, {
        fontSize: 10.5,
        fontStyle: 'bold',
        color: [17, 17, 17],
        lineHeight: 4.8,
        gapAfter: 0.4,
      })
      writeLink(project.primaryLink, project.primaryLink, { gapAfter: project.secondaryLinks?.length ? 0.3 : 1 })
      for (const sec of project.secondaryLinks || []) {
        writeLink(`${sec.label}: ${sec.url}`, sec.url, { gapAfter: 0.8 })
      }
      writeWrapped(project.summary, { fontSize: 9.4, lineHeight: 4.3, gapAfter: 1 })
      if (project.metrics.length > 0) {
        writeWrapped(`Key Metrics: ${project.metrics.join(' | ')}`, {
          fontSize: 8.8,
          fontStyle: 'bold',
          color: [51, 65, 85],
          lineHeight: 4.1,
          gapAfter: 1,
        })
      }
      for (const h of project.highlights) {
        writeWrapped(`- ${h}`, { fontSize: 9.3, lineHeight: 4.3, indent: 2.5, gapAfter: 0.6 })
      }
      if (project.scopeNote) {
        writeWrapped(project.scopeNote, {
          fontSize: 8.4,
          fontStyle: 'italic',
          color: [82, 82, 91],
          lineHeight: 3.9,
          indent: 2.5,
          gapAfter: 0.8,
        })
      }
      if (project.techs.length > 0) {
        writeWrapped(`Technologies: ${project.techs.join(', ')}`, {
          fontSize: 8.8,
          fontStyle: 'italic',
          color: [68, 68, 68],
          lineHeight: 4.1,
          indent: 2.5,
          gapAfter: 3,
        })
      }
    }
  }

  // Work Experience
  writeSectionHeading('Work Experience')
  for (const exp of experinceInfo) {
    ensureSpace(14)
    writeWrapped(`${exp.position} - ${exp.workAt} (${exp.duration})`, {
      fontSize: 10.5,
      fontStyle: 'bold',
      color: [17, 17, 17],
      lineHeight: 4.8,
      gapAfter: 0.3,
    })
    writeWrapped(exp.link, { fontSize: 8.8, color: [69, 90, 100], lineHeight: 4, gapAfter: 1 })
    for (const bullet of htmlDescriptionToLines(exp.description)) {
      writeWrapped(bullet, { fontSize: 9.5, lineHeight: 4.4, indent: 2.5, gapAfter: 0.6 })
    }
    if (exp.techs.length > 0) {
      writeWrapped(`Technologies: ${exp.techs.join(', ')}`, {
        fontSize: 8.8,
        fontStyle: 'italic',
        color: [68, 68, 68],
        lineHeight: 4.1,
        indent: 2.5,
        gapAfter: 2.5,
      })
    }
  }

  // Education
  writeSectionHeading('Education')
  for (const edu of educationInfo) {
    writeWrapped(`${edu.school} (${edu.location})`, { fontSize: 10, fontStyle: 'bold', lineHeight: 4.5, gapAfter: 0.3 })
    writeWrapped(`${edu.title} | ${edu.duration}`, { fontSize: 9.5, color: [68, 68, 68], lineHeight: 4.3, gapAfter: 2 })
  }

  // Skills
  writeSectionHeading('Skills')
  writeWrapped(`Technical: ${skillInfo.map((s) => `${s.name} (${s.level})`).join(', ')}`, {
    fontSize: 9.5,
    lineHeight: 4.4,
    gapAfter: 1,
  })
  writeWrapped(`Others: ${otherSkillInfo.join(', ')}`, { fontSize: 9.5, lineHeight: 4.4, gapAfter: 1 })
  writeWrapped(`Professional: ${proSkillInfo.join(', ')}`, { fontSize: 9.5, lineHeight: 4.4, gapAfter: 2 })

  // Languages
  writeSectionHeading('Languages')
  writeWrapped(languageInfo.map((l) => `${l.name} (${l.level})`).join('  |  '), {
    fontSize: 9.5,
    lineHeight: 4.4,
    gapAfter: 2,
  })

  // Code Examples
  writeSectionHeading('Code Examples')
  for (const ex of examples) {
    writeWrapped(`- ${ex.title}: ${ex.link}`, { fontSize: 9, lineHeight: 4.1, gapAfter: 0.5 })
  }

  // Volunteer Experience
  writeSectionHeading('Volunteer Experience')
  for (const vol of volunteerInfo) {
    writeWrapped(`- ${vol.title} (${vol.duration}): ${vol.profileLink}`, {
      fontSize: 9.2,
      lineHeight: 4.2,
      gapAfter: 0.6,
    })
  }

  // Interests
  writeSectionHeading('Interests')
  for (const item of interestInfo) {
    const suffix = item.link ? ` (${item.link})` : ''
    writeWrapped(`- ${item.name}: ${item.description}${suffix}`, {
      fontSize: 9.2,
      lineHeight: 4.2,
      gapAfter: 0.6,
    })
  }

  return Buffer.from(doc.output('arraybuffer'))
}

async function run() {
  try {
    const indexPath = resolve(distDir, 'index.html')
    const baseTemplate = readFileSync(indexPath, 'utf8')

    const appMountRegex = /<div id=["']?app["']?><\/div>/
    const jsonLdRegex = /<script type=["']?application\/ld\+json["']?[^>]*>[\s\S]*?<\/script>/

    if (!appMountRegex.test(baseTemplate)) {
      throw new Error('Could not find <div id="app"></div> placeholder in dist/index.html')
    }
    if (!jsonLdRegex.test(baseTemplate)) {
      throw new Error('Could not find JSON-LD script block in dist/index.html')
    }

    // 1. Pre-render English (/)
    const appHtmlEn = await render('en')
    const jsonLdEn = JSON.stringify(buildJsonLd(resumeData, SITE_URL, 'en-US')).replace(/<\//g, '<\\/')
    let htmlEn = baseTemplate.replace(appMountRegex, () => `<div id="app">${appHtmlEn}</div>`)
    htmlEn = htmlEn.replace(jsonLdRegex, () => `<script type="application/ld+json">${jsonLdEn}</script>`)
    writeFileSync(indexPath, htmlEn, 'utf8')

    // 2. Pre-render Ukrainian (/ua/index.html)
    const appHtmlUa = await render('ua')
    const jsonLdUa = JSON.stringify(buildJsonLd(resumeDataUa, UA_SITE_URL, 'uk-UA')).replace(/<\//g, '<\\/')
    const uaDesc =
      'Резюме Федора Власенка — Senior Software Engineer, Software Architect та CTO з 12+ роками досвіду в JavaScript, TypeScript, Node.js, PHP, Go та Rust. Проєкти avto-ocr (Rust ALPR / Edge AI) та Cupboard (3D CAD/CAM SaaS). Готовий до віддаленої роботи вже зараз.'
    const uaKeywords =
      'Федір Власенко, резюме, Senior Software Engineer, Software Architect, CTO, Technical Lead, JavaScript, TypeScript, Node.js, Vue.js, Go, Rust, PHP, avto-ocr, ALPR, ONNX Runtime, Edge AI, Cupboard, Three.js, WebGL, WebAR, CAD, ЧПУ, мікросервіси, блокчейн, TRON, WebRTC, LLM, AI інтеграція, Київ, Україна, віддалена робота'
    let htmlUa = baseTemplate
      .replace(/<html lang=["']?en["']?/, '<html lang="uk"')
      .replace(/<title>[\s\S]*?<\/title>/, `<title>${resumeDataUa.ui.pageTitle}</title>`)
      .replace(
        /<meta name=["']?description["']? content=(?:["'][^"']*["']|[^\s>]+)\s*\/?>/,
        `<meta name="description" content="${uaDesc}">`,
      )
      .replace(
        /<meta name=["']?keywords["']? content=(?:["'][^"']*["']|[^\s>]+)\s*\/?>/,
        `<meta name="keywords" content="${uaKeywords}">`,
      )
      .replace(
        /<meta name=["']?author["']? content=(?:["'][^"']*["']|[^\s>]+)\s*\/?>/,
        '<meta name="author" content="Федір Власенко">',
      )
      .replace(
        /<link rel=["']?canonical["']? href=(?:["'][^"']*["']|[^\s>]+)\s*\/?>/,
        `<link rel="canonical" href="${UA_SITE_URL}">`,
      )
      .replace(
        /<link rel=["']?alternate["']? type=["']?text\/markdown["']? href=(?:["']https:\/\/vlasenkofedor\.github\.io\/llms\.txt["']|https:\/\/vlasenkofedor\.github\.io\/llms\.txt) title=(?:["'][^"']*["']|[^\s>]+)\s*\/?>/,
        `<link rel="alternate" type="text/markdown" href="${UA_SITE_URL}llms.txt" title="LLM-дружнє резюме українською (Markdown)">`,
      )
      .replace(
        /<link rel=["']?alternate["']? type=["']?application\/json["']? href=(?:["']https:\/\/vlasenkofedor\.github\.io\/resume\.json["']|https:\/\/vlasenkofedor\.github\.io\/resume\.json) title=(?:["'][^"']*["']|[^\s>]+)\s*\/?>/,
        `<link rel="alternate" type="application/json" href="${UA_SITE_URL}resume.json" title="Резюме у форматі JSON Resume (UA)">`,
      )
      .replace(
        /<link rel=["']?alternate["']? type=["']?text\/markdown["']? href=(?:["']https:\/\/vlasenkofedor\.github\.io\/resume\.md["']|https:\/\/vlasenkofedor\.github\.io\/resume\.md) title=(?:["'][^"']*["']|[^\s>]+)\s*\/?>/,
        `<link rel="alternate" type="text/markdown" href="${UA_SITE_URL}resume.md" title="Резюме у форматі Markdown (UA)">`,
      )
      .replace(
        /<link rel=["']?alternate["']? type=["']?text\/markdown["']? href=(?:["']https:\/\/vlasenkofedor\.github\.io\/cv\.md["']|https:\/\/vlasenkofedor\.github\.io\/cv\.md) title=(?:["'][^"']*["']|[^\s>]+)\s*\/?>/,
        `<link rel="alternate" type="text/markdown" href="${UA_SITE_URL}cv.md" title="Резюме у форматі Markdown (CV UA)">`,
      )
      .replace(
        /<link rel=["']?alternate["']? type=["']?text\/plain["']? href=(?:["']https:\/\/vlasenkofedor\.github\.io\/cv\.txt["']|https:\/\/vlasenkofedor\.github\.io\/cv\.txt) title=(?:["'][^"']*["']|[^\s>]+)\s*\/?>/,
        `<link rel="alternate" type="text/plain" href="${UA_SITE_URL}cv.txt" title="Резюме у текстовому форматі (ATS UA)">`,
      )
      .replace(
        /<meta property=["']?og:site_name["']? content=(?:["'][^"']*["']|[^\s>]+)\s*\/?>/,
        '<meta property="og:site_name" content="Федір Власенко — Резюме">',
      )
      .replace(
        /<meta property=["']?og:title["']? content=(?:["'][^"']*["']|[^\s>]+)\s*\/?>/,
        `<meta property="og:title" content="${resumeDataUa.ui.pageTitle}">`,
      )
      .replace(
        /<meta property=["']?og:description["']? content=(?:["'][^"']*["']|[^\s>]+)\s*\/?>/,
        `<meta property="og:description" content="${uaDesc}">`,
      )
      .replace(
        /<meta property=["']?og:url["']? content=(?:["'][^"']*["']|[^\s>]+)\s*\/?>/,
        `<meta property="og:url" content="${UA_SITE_URL}">`,
      )
      .replace(
        /<meta property=["']?og:image:alt["']? content=(?:["'][^"']*["']|[^\s>]+)\s*\/?>/,
        '<meta property="og:image:alt" content="Федір Власенко — Senior Software Engineer, Software Architect та CTO">',
      )
      .replace(
        /<meta property=["']?og:locale["']? content=(?:["'][^"']*["']|[^\s>]+)\s*\/?>/,
        '<meta property="og:locale" content="uk_UA">',
      )
      .replace(
        /<meta property=["']?og:locale:alternate["']? content=(?:["'][^"']*["']|[^\s>]+)\s*\/?>/,
        '<meta property="og:locale:alternate" content="en_US">',
      )
      .replace(
        /<meta property=["']?profile:first_name["']? content=(?:["'][^"']*["']|[^\s>]+)\s*\/?>/,
        '<meta property="profile:first_name" content="Федір">',
      )
      .replace(
        /<meta property=["']?profile:last_name["']? content=(?:["'][^"']*["']|[^\s>]+)\s*\/?>/,
        '<meta property="profile:last_name" content="Власенко">',
      )
      .replace(
        /<meta name=["']?twitter:title["']? content=(?:["'][^"']*["']|[^\s>]+)\s*\/?>/,
        `<meta name="twitter:title" content="${resumeDataUa.ui.pageTitle}">`,
      )
      .replace(
        /<meta name=["']?twitter:description["']? content=(?:["'][^"']*["']|[^\s>]+)\s*\/?>/,
        `<meta name="twitter:description" content="${uaDesc}">`,
      )
      .replace(
        /<meta name=["']?twitter:image:alt["']? content=(?:["'][^"']*["']|[^\s>]+)\s*\/?>/,
        '<meta name="twitter:image:alt" content="Фото Федора Власенка">',
      )
      .replace(appMountRegex, () => `<div id="app">${appHtmlUa}</div>`)
      .replace(jsonLdRegex, () => `<script type="application/ld+json">${jsonLdUa}</script>`)

    const uaDistDir = resolve(distDir, 'ua')
    mkdirSync(uaDistDir, { recursive: true })
    writeFileSync(resolve(uaDistDir, 'index.html'), htmlUa, 'utf8')

    // 3. Generate EN & UA machine-readable artifacts
    const llmsTxt = buildLlmsTxt(resumeData, 'en')
    const cvMd = buildCvMd(resumeData)
    const cvTxt = buildCvTxt(resumeData)
    const cvPdf = buildCvPdf(resumeData)
    const resumeJson = JSON.stringify(buildResumeJson(resumeData), null, 2) + '\n'

    const llmsTxtUa = buildLlmsTxt(resumeDataUa, 'ua')
    const cvMdUa = buildCvMd(resumeDataUa)
    const cvTxtUa = buildCvTxt(resumeDataUa)
    const resumeJsonUa = JSON.stringify(buildResumeJson(resumeDataUa), null, 2) + '\n'

    writeFileSync(resolve(distDir, 'llms.txt'), llmsTxt, 'utf8')
    writeFileSync(resolve(distDir, 'cv.md'), cvMd, 'utf8')
    writeFileSync(resolve(distDir, 'resume.md'), cvMd, 'utf8')
    writeFileSync(resolve(distDir, 'cv.txt'), cvTxt, 'utf8')
    writeFileSync(resolve(distDir, 'cv.pdf'), cvPdf)
    writeFileSync(resolve(distDir, 'resume.pdf'), cvPdf)
    writeFileSync(resolve(distDir, 'resume.json'), resumeJson, 'utf8')

    writeFileSync(resolve(uaDistDir, 'llms.txt'), llmsTxtUa, 'utf8')
    writeFileSync(resolve(uaDistDir, 'cv.md'), cvMdUa, 'utf8')
    writeFileSync(resolve(uaDistDir, 'resume.md'), cvMdUa, 'utf8')
    writeFileSync(resolve(uaDistDir, 'cv.txt'), cvTxtUa, 'utf8')
    writeFileSync(resolve(uaDistDir, 'resume.json'), resumeJsonUa, 'utf8')

    console.log(
      `[prerender] Built dist/index.html (${Buffer.byteLength(htmlEn, 'utf8')} B), dist/ua/index.html (${Buffer.byteLength(htmlUa, 'utf8')} B), dist/llms.txt (${Buffer.byteLength(llmsTxt, 'utf8')} B), dist/ua/llms.txt (${Buffer.byteLength(llmsTxtUa, 'utf8')} B), dist/resume.json (${Buffer.byteLength(resumeJson, 'utf8')} B), dist/cv.md & resume.md (${Buffer.byteLength(cvMd, 'utf8')} B), dist/cv.txt (${Buffer.byteLength(cvTxt, 'utf8')} B), dist/cv.pdf & resume.pdf (${cvPdf.byteLength} B)`,
    )
  } finally {
    rmSync(ssrDir, { recursive: true, force: true })
  }
}

run().catch((err) => {
  console.error('[prerender] Failed:', err)
  process.exitCode = 1
})
