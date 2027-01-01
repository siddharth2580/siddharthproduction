/**
 * ============================================================================
 * SIDDHARTH PRODUCTION (SP) — BILINGUAL DATA REGISTRY (EN + ROMAN HINGLISH)
 * ============================================================================
 * Single source of truth for:
 * - Bilingual UI strings & page copy (`en`: English, `hi`: natural Roman Hinglish)
 * - Active Projects: Smriti (PRJ-03), VERITY (PRJ-04), HinglishTube (PRJ-02) & Startup Landing Page (PRJ-01)
 * - Exact Education & Certifications records with Google Drive links
 * - Verified Social Links & Multi-country Moments Gallery
 *
 * HOW TO ADD SCREENSHOTS:
 * - HinglishTube: `public/images/hinglishtube.png` (loaded inside BrowserMockupFrame)
 * - Smriti: `public/images/smriti-bar.png` (loaded inside SmritiMockupFrame with fallback)
 * - VERITY (optional gallery): `public/images/verity-diagnostic.png`, `public/images/verity-tests.png`, `public/images/verity-code.png`
 * ============================================================================
 */

/**
 * @typedef {Object} LocalizedText
 * @property {string} en
 * @property {string} hi
 */

/**
 * @typedef {Object} MediaAsset
 * @property {string} id
 * @property {'image' | 'video'} type
 * @property {string} src
 * @property {string} [poster]
 * @property {LocalizedText} title
 * @property {LocalizedText} caption
 * @property {string} category
 * @property {string} country
 * @property {string} location
 * @property {string} date
 * @property {LocalizedText} [badge]
 */

/**
 * @typedef {Object} ProjectModeItem
 * @property {LocalizedText} title
 * @property {LocalizedText} detail
 */

/**
 * @typedef {Object} ProjectDossier
 * @property {ProjectModeItem[]} modes
 * @property {LocalizedText[]} outputSections
 * @property {string[]} providers
 * @property {string[]} exports
 * @property {LocalizedText} streamingAndStorage
 * @property {LocalizedText} privacy
 */

/**
 * @typedef {Object} SmritiFeatureRow
 * @property {LocalizedText} feature
 * @property {string} english
 * @property {string} hinglish
 */

/**
 * @typedef {Object} SmritiRoadmapItem
 * @property {LocalizedText} label
 * @property {boolean} done
 */

/**
 * @typedef {Object} SmritiDossier
 * @property {SmritiFeatureRow[]} features
 * @property {{step: string, title: LocalizedText, command?: string, note?: LocalizedText}[]} setup
 * @property {LocalizedText} privacy
 * @property {SmritiRoadmapItem[]} roadmap
 */

/**
 * @typedef {Object} VerityGalleryItem
 * @property {string} id
 * @property {string} src
 * @property {LocalizedText} title
 * @property {LocalizedText} caption
 * @property {'diagnostic' | 'tests' | 'code'} fallbackKind
 */

/**
 * @typedef {Object} VerityDossier
 * @property {string[]} pipeline
 * @property {{label: string, href: string, note: LocalizedText}[]} keyDocs
 * @property {string[]} quickStartCommands
 * @property {LocalizedText} outOfScope
 * @property {VerityGalleryItem[]} gallery
 */

/**
 * @typedef {Object} ProjectItem
 * @property {string} id
 * @property {boolean} [featured]
 * @property {LocalizedText} category
 * @property {string} title
 * @property {LocalizedText} [tagline]
 * @property {LocalizedText} description
 * @property {LocalizedText} overview
 * @property {string[]} stack
 * @property {string} year
 * @property {LocalizedText} status
 * @property {string} [liveUrl]
 * @property {string} githubUrl
 * @property {string} [screenshotSrc]
 * @property {string} [displayDomain]
 * @property {'cover' | 'contain'} [mediaFit]
 * @property {LocalizedText} [privacyNote]
 * @property {LocalizedText[]} highlights
 * @property {ProjectDossier} [dossier]
 * @property {SmritiDossier} [smritiDossier]
 * @property {VerityDossier} [verityDossier]
 * @property {MediaAsset} media
 */

/**
 * @typedef {Object} EducationItem
 * @property {string} id
 * @property {string} period
 * @property {LocalizedText} degreeOrProgram
 * @property {string} institution
 * @property {LocalizedText} [field]
 * @property {LocalizedText} [status]
 * @property {string} [score]
 * @property {LocalizedText} description
 */

/**
 * @typedef {Object} CertificationItem
 * @property {string} id
 * @property {LocalizedText} title
 * @property {string} issuer
 * @property {LocalizedText} details
 * @property {string} [credentialId]
 * @property {string} credentialUrl
 */

/**
 * @typedef {Object} TrainingTrack
 * @property {string} code
 * @property {LocalizedText} title
 * @property {string[]} topics
 */

/**
 * @typedef {Object} SpecializedTrainingItem
 * @property {string} id
 * @property {LocalizedText} program
 * @property {string} platform
 * @property {LocalizedText} status
 * @property {LocalizedText} description
 * @property {TrainingTrack[]} tracks
 */

/**
 * @typedef {Object} MetricCounter
 * @property {string} id
 * @property {number} target
 * @property {string} suffix
 * @property {LocalizedText} label
 * @property {LocalizedText} detail
 */

/**
 * @typedef {Object} EditorialHighlight
 * @property {string} id
 * @property {LocalizedText} kicker
 * @property {LocalizedText} title
 * @property {LocalizedText} summary
 * @property {LocalizedText} ctaLabel
 * @property {string} to
 * @property {MediaAsset} media
 */

/**
 * @typedef {Object} SplitSpotlight
 * @property {string} id
 * @property {LocalizedText} kicker
 * @property {LocalizedText} title
 * @property {LocalizedText} description
 * @property {LocalizedText} ctaLabel
 * @property {string} to
 * @property {boolean} mediaFirst
 * @property {boolean} [useBrowserFrame]
 * @property {string} [screenshotSrc]
 * @property {string} [displayDomain]
 * @property {string} [liveUrl]
 * @property {MediaAsset} media
 */

/**
 * @typedef {Object} UniversePillar
 * @property {string} index
 * @property {LocalizedText} title
 * @property {LocalizedText} detail
 * @property {string} to
 * @property {LocalizedText} ctaLabel
 */

/**
 * @typedef {Object} FooterLinkItem
 * @property {LocalizedText} label
 * @property {string} [to]
 * @property {string} [href]
 */

/**
 * @typedef {Object} SocialLinkItem
 * @property {'github' | 'instagram' | 'reddit' | 'threads' | 'x'} id
 * @property {string} label
 * @property {string} handle
 * @property {string} href
 */

/**
 * GLOBAL UI COPY (EN + ROMAN HINGLISH)
 */
export const UI_COPY = {
  nav: {
    home: {en: 'Home', hi: 'Home'},
    projects: {en: 'Projects', hi: 'Projects'},
    education: {en: 'Education', hi: 'Education'},
    moments: {en: 'Moments', hi: 'Moments'},
    about: {en: 'About', hi: 'About'},
    search: {en: 'Search', hi: 'Search'},
    light: {en: 'Light', hi: 'Light'},
    dark: {en: 'Dark', hi: 'Dark'},
    skipToContent: {en: 'Skip to main content', hi: 'Seedha main content par jaayein'},
    backToHome: {en: 'Back to Home', hi: 'Home Par Wapas'},
  },
  home: {
    exploreUniverse: {en: 'Explore Archive', hi: 'Archive Explore Karein'},
    viewPhoto: {en: 'View Photo', hi: 'Photo Dekhein'},
    overviewKicker: {en: 'Overview', hi: 'Parichay'},
    aboutCta: {en: 'About Siddharth Production', hi: 'Siddharth Production Ke Baare Mein'},
    highlightsKicker: {
      en: 'Flagship Showcase & Highlights',
      hi: 'Flagship Build Aur Highlights',
    },
    highlightsTitle: {
      en: 'Featured Work & Places',
      hi: 'Featured Kaam Aur Jagah',
    },
    allProjectsLink: {en: 'All Active Projects', hi: 'Saare Active Projects'},
    capabilitiesLabel: {en: 'Capabilities:', hi: 'Features:'},
    smritiCapsSummary: {
      en: 'Floating Command Bar · App, Website & Folder Launcher · Smart App Matching · PC & RAM Monitor · Terminal Live Mode',
      hi: 'Floating Command Bar · App, Website & Folder Launcher · Smart App Matching · PC & RAM Monitor · Terminal Live Mode',
    },
    hinglishTubeCapsSummary: {
      en: 'Short & Long Video Modes · BYOK (Gemini, OpenAI, Anthropic, OpenRouter, Groq) · Live SSE Streaming · Markdown, TXT & PDF Export',
      hi: 'Short & Long Video Modes · BYOK (Gemini, OpenAI, Anthropic, OpenRouter, Groq) · Live SSE Streaming · Markdown, TXT & PDF Export',
    },
    viewOnGithub: {en: 'View on GitHub', hi: 'GitHub Par Dekhein'},
    openLiveApp: {en: 'Open Live App', hi: 'Live App Kholein'},
    readDossier: {en: 'Read Dossier', hi: 'Poori Details'},
    githubRepo: {en: 'GitHub Repository', hi: 'GitHub Repository'},
    viewDetails: {en: 'View Details', hi: 'Details Dekhein'},
    liveSite: {en: 'Live Site', hi: 'Live Site'},
    github: {en: 'GitHub', hi: 'GitHub'},
    snapshotSr: {en: 'Site Snapshot', hi: 'Site Snapshot'},
  },
  projectsPage: {
    title: {en: 'Active Builds & Projects', hi: 'Active Builds Aur Projects'},
    subtitle: {
      en: 'Shipped desktop tools, experimental compiler builds, web apps, and interfaces by Siddharth Sharma—featuring Smriti (PRJ-03), VERITY (PRJ-04), HinglishTube (PRJ-02), and Startup Landing Page (PRJ-01).',
      hi: 'Siddharth Sharma dwara banaye gaye desktop tools, compiler prototype, web apps, aur interfaces — Smriti (PRJ-03), VERITY (PRJ-04), HinglishTube (PRJ-02), aur Startup Landing Page (PRJ-01).',
    },
    dualModesLabel: {en: 'Dual Processing Modes', hi: 'Do Processing Modes'},
    dualModesText: {
      en: 'Short video mode (YouTube link with direct video-capable providers like Google Gemini) & Long video mode (transcript chunking).',
      hi: 'Short video mode (Google Gemini jaise video-capable providers ke saath seedha YouTube link) aur Long video mode (transcript chunking).',
    },
    byokExportsLabel: {en: 'BYOK & Export Formats', hi: 'BYOK Aur Export Formats'},
    privacyStrong: {en: 'Privacy-first:', hi: 'Privacy-first:'},
    privacyText: {
      en: 'No visitor sign-up. API keys are verified before saving and sent per request without server logging or storage; Saved Notes live locally in browser storage with search, filters, and backup/import.',
      hi: 'Koi sign-up zaroori nahi. API keys save hone se pehle verify hoti hain aur bina server storage ya logging ke har request mein jaati hain; Saved Notes browser ke localStorage mein rehte hain.',
    },
    openDossier: {en: 'Open Project Dossier', hi: 'Project Dossier Kholein'},
    liveUrl: {en: 'Live URL', hi: 'Live URL'},
    openSlotKicker: {en: 'PRJ-05 · Open Slot', hi: 'PRJ-05 · Agla Slot'},
    openSlotTitle: {en: 'Room for Upcoming Builds', hi: 'Aane Waale Builds Ke Liye Jagah'},
    openSlotBody: {
      en: 'Only live, verified projects are listed here. Future builds will appear in this space as they are completed and published.',
      hi: 'Yahan sirf live aur completed projects list kiye jaate hain. Naye builds complete aur publish hone par yahan add honge.',
    },
    activeCountLabel: {
      en: '4 Active Builds · PRJ-03, PRJ-04, PRJ-02 & PRJ-01',
      hi: '4 Active Builds · PRJ-03, PRJ-04, PRJ-02 Aur PRJ-01',
    },
  },
  educationPage: {
    title: {
      en: 'Education, Training & Certifications',
      hi: 'Education, Training Aur Certifications',
    },
    subtitle: {
      en: 'Academic record from Secondary schooling through MCA, ongoing MERN Full Stack & GenAI training at AccioJob, and verified course credentials.',
      hi: 'Secondary schooling se MCA tak ka academic record, AccioJob par chal rahi MERN Full Stack & GenAI training, aur verified course certificates.',
    },
    academicKicker: {en: 'Academic Record', hi: 'Academic Record'},
    academicHeading: {en: 'Degrees & Schooling', hi: 'Degrees Aur Schooling'},
    trainingKicker: {en: 'Specialized Training', hi: 'Specialized Training'},
    trainingHeading: {en: 'Structured Coursework', hi: 'Structured Coursework'},
    curriculumTracksLabel: {en: 'Curriculum Tracks', hi: 'Curriculum Tracks'},
    scoreLabel: {en: 'Score', hi: 'Percentage'},
    certsKicker: {en: 'Verified Credentials', hi: 'Verified Credentials'},
    certsHeading: {en: 'Certifications', hi: 'Certifications'},
    viewCertificate: {en: 'View Certificate', hi: 'Certificate Dekhein'},
    issuedBy: {en: 'Issuer', hi: 'Issued By'},
  },
  momentsPage: {
    title: {
      en: 'Moments & Global Horizons',
      hi: 'Moments Aur Global Horizons',
    },
    subtitle: {
      en: 'Photographs and looping video clips across Switzerland, Japan, Iceland, Italy, Norway, and New Zealand. Click any frame to expand.',
      hi: 'Switzerland, Japan, Iceland, Italy, Norway, aur New Zealand ke photos aur looping video clips. Bada dekhne ke liye kisi bhi frame par click karein.',
    },
    emptyTitle: {en: 'No moments match this filter yet.', hi: 'Is filter mein abhi koi moment nahi hai.'},
    emptyBody: {
      en: 'Select another country or switch back to All to view the full collection.',
      hi: 'Poora collection dekhne ke liye koi aur country choose karein ya All par wapas jaayein.',
    },
    resetFilter: {en: 'Show All Moments', hi: 'Saare Moments Dikhaayein'},
    videoClipBadge: {en: 'Video Clip', hi: 'Video Clip'},
  },
  aboutPage: {
    title: {en: 'About Siddharth Production', hi: 'Siddharth Production Ke Baare Mein'},
    overviewKicker: {en: 'Overview', hi: 'Parichay'},
    stackKicker: {en: 'Verified Skills', hi: 'Verified Skills'},
    stackHeading: {en: 'Skills & Technical Stack', hi: 'Skills Aur Technical Stack'},
    stackSubtitle: {
      en: 'Grounded in live projects (Smriti, VERITY, HinglishTube, Startup Landing Page) and ongoing MERN & GenAI coursework.',
      hi: 'Live projects (Smriti, VERITY, HinglishTube, Startup Landing Page) aur ongoing MERN & GenAI coursework mein use hone waale real skills.',
    },
    insideKicker: {en: 'Inside the Site', hi: 'Site Ke Andar'},
    insideHeading: {en: 'What Lives Here', hi: 'Yahan Kya Milega'},
    viewBuildsLink: {en: 'View Active Builds', hi: 'Active Builds Dekhein'},
  },
  modal: {
    overview: {en: 'Overview', hi: 'Overview'},
    processingModes: {en: 'Processing Modes', hi: 'Processing Modes'},
    byokProviders: {
      en: 'Bring-Your-Own API Key Providers',
      hi: 'BYOK API Key Providers',
    },
    exportFormats: {
      en: 'Export & Share Formats',
      hi: 'Export Aur Share Formats',
    },
    outputStructure: {
      en: 'Generated Study Structure',
      hi: 'Study Notes Structure',
    },
    streamingStorage: {
      en: 'Streaming & Saved Notes',
      hi: 'Live Streaming Aur Saved Notes',
    },
    privacyHeading: {
      en: 'Privacy & Local Browser Storage',
      hi: 'Privacy Aur Local Browser Storage',
    },
    privacyNoteHeading: {
      en: 'Privacy Note',
      hi: 'Privacy Note',
    },
    featuresTableHeading: {en: 'Features & Commands', hi: 'Features Aur Commands'},
    featureCol: {en: 'Feature', hi: 'Feature'},
    englishCol: {en: 'English', hi: 'English'},
    hinglishCol: {en: 'Hinglish', hi: 'Hinglish'},
    setupHeading: {en: 'Setup (Windows 11)', hi: 'Setup (Windows 11)'},
    roadmapHeading: {en: 'Roadmap', hi: 'Roadmap'},
    pipelineHeading: {en: 'Compiler Pipeline (V1)', hi: 'Compiler Pipeline (V1)'},
    screenshotsHeading: {en: 'Code, Diagnostics & Test Snapshots', hi: 'Code, Diagnostics Aur Test Snapshots'},
    quickStartHeading: {en: 'Quick Start (Windows)', hi: 'Quick Start (Windows)'},
    keyDocsHeading: {en: 'Key Documentation', hi: 'Key Documentation'},
    outOfScopeHeading: {en: 'Out of Scope (V1)', hi: 'Out of Scope (V1)'},
    keyCapabilities: {en: 'Key Capabilities', hi: 'Mukhya Features'},
    techStack: {en: 'Tech Stack', hi: 'Tech Stack'},
    escClose: {en: 'Esc to close', hi: 'Band karne ke liye Esc'},
    fullscreen: {en: 'Fullscreen', hi: 'Fullscreen'},
    play: {en: 'Play', hi: 'Play'},
    pause: {en: 'Pause', hi: 'Pause'},
    mute: {en: 'Mute', hi: 'Mute'},
    unmute: {en: 'Unmute', hi: 'Unmute'},
  },
  search: {
    placeholder: {
      en: 'Search projects, education, certificates, moments, or socials...',
      hi: 'Projects, education, certificates, moments, ya socials khojein...',
    },
    empty: {en: 'No matching records found for', hi: 'Koi matching result nahi mila:'},
    emptyBody: {
      en: 'Try a different keyword like Smriti, VERITY, HinglishTube, MCA, Switzerland, or AccioJob.',
      hi: 'Koi aur keyword try karein jaise Smriti, VERITY, HinglishTube, MCA, Switzerland, ya AccioJob.',
    },
    clearSearch: {en: 'Clear Search', hi: 'Search Saaf Karein'},
    navHint: {en: '↑↓ Navigate · Enter Open', hi: '↑↓ Chunein · Enter Kholein'},
    escHint: {en: 'Esc Close', hi: 'Esc Band Karein'},
    switchLight: {en: 'Switch to Light Mode', hi: 'Light Mode On Karein'},
    switchDark: {en: 'Switch to Dark Mode', hi: 'Dark Mode On Karein'},
    toggleThemeDetail: {en: 'Toggle editorial theme', hi: 'Light ya Dark theme badlein'},
    switchLangLabel: {en: 'Switch to Roman Hinglish (HI)', hi: 'Switch to English (EN)'},
    switchLangDetail: {en: 'Translate full site instantly', hi: 'Poori website ki bhasha badlein'},
  },
  footer: {
    explore: {en: 'Explore', hi: 'Explore'},
    ecosystem: {en: 'Projects & Ecosystem', hi: 'Projects Aur Ecosystem'},
    connect: {en: 'Connect', hi: 'Connect'},
  },
};

/**
 * VERIFIED SOCIAL & CONNECT LINKS
 * @type {SocialLinkItem[]}
 */
export const SOCIAL_LINKS = [
  {
    id: 'github',
    label: 'GitHub',
    handle: 'siddharth2580',
    href: 'https://github.com/siddharth2580',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@thesiddharth.in',
    href: 'https://www.instagram.com/thesiddharth.in/',
  },
  {
    id: 'reddit',
    label: 'Reddit',
    handle: 'u/siddharthsharma01',
    href: 'https://www.reddit.com/user/siddharthsharma01/',
  },
  {
    id: 'threads',
    label: 'Threads',
    handle: '@thesiddharth.in',
    href: 'https://www.threads.com/@thesiddharth.in',
  },
  {
    id: 'x',
    label: 'X (Twitter)',
    handle: '@siddharth_in',
    href: 'https://x.com/siddharth_in',
  },
];

export const UNIVERSE_IDENTITY = {
  monogram: 'SP',
  brandName: 'SIDDHARTH PRODUCTION',
  coordinates: {
    en: 'SIDDHARTH PRODUCTION // DIGITAL ARCHIVE & BUILDS',
    hi: 'SIDDHARTH PRODUCTION // DIGITAL ARCHIVE & BUILDS',
  },
  heroKicker: {
    en: 'Projects · Milestones · Journeys',
    hi: 'Projects · Milestones · Journeys',
  },
  heroHeadline: 'SIDDHARTH PRODUCTION',
  heroSubtitle: {
    en: 'Projects, milestones, and journeys across the world.',
    hi: 'Projects, education milestones, aur duniya bhar ke journeys ek saath.',
  },
  missionStatement: {
    en: 'A personal digital archive and studio bringing together active software builds—led by Smriti and HinglishTube—academic milestones, and visual moments captured across different places.',
    hi: 'Ek personal digital archive aur studio jahan active software builds—Smriti aur HinglishTube ke saath—education milestones, aur alag-alag jagahon ke visual moments ek saath milte hain.',
  },
  pullQuote: {
    en: '“Build things that work cleanly, keep exploring new places, and let the work speak for itself.”',
    hi: '“Aisi cheezein banao jo cleanly kaam karein, nayi jagahon ko explore karte raho, aur kaam ko khud bolne do.”',
  },
  pullQuoteAuthor: 'SIDDHARTH PRODUCTION',
  githubHandle: 'siddharth2580',
  githubUrl: 'https://github.com/siddharth2580',
  copyrightYear: new Date().getFullYear(),
};

/**
 * HERO FULL-BLEED VISUAL
 * @type {MediaAsset}
 */
export const HERO_FEATURED_MEDIA = {
  id: 'hero-banner',
  type: 'image',
  src: '/src/assets/images/swiss_alpine_sunshine_1796113538812.jpg',
  title: {
    en: 'Alpine Lake & Morning Peaks',
    hi: 'Alpine Lake Aur Subah Ki Pahadiyan',
  },
  caption: {
    en: 'Clear mountain water, snow-dusted summits, and open alpine air in Switzerland.',
    hi: 'Switzerland ka saaf pahadi paani, barf se dhaki chotiyan, aur khuli subah ki hawa.',
  },
  category: 'Switzerland',
  country: 'Switzerland',
  location: 'Swiss Alps, Switzerland',
  date: '2026',
};

/**
 * SUPPORTING EDITORIAL HIGHLIGHTS (Home Section 03)
 * @type {EditorialHighlight[]}
 */
export const EDITORIAL_HIGHLIGHTS = [
  {
    id: 'hl-education',
    kicker: {en: 'Education & Credentials', hi: 'Education Aur Certificates'},
    title: {
      en: 'MCA, BCA, AccioJob & Certificates',
      hi: 'MCA, BCA, AccioJob Aur Certificates',
    },
    summary: {
      en: 'MCA at Chandigarh University, BCA at Vaish College of Engineering, ongoing AccioJob MERN + GenAI training, and verified Outskill & Udemy credentials.',
      hi: 'Chandigarh University mein MCA, Vaish College of Engineering se BCA, AccioJob MERN + GenAI training, aur verified Outskill va Udemy certificates.',
    },
    ctaLabel: {en: 'View Education & Training', hi: 'Education Aur Training Dekhein'},
    to: '/education',
    media: {
      id: 'hl-edu-img',
      type: 'image',
      src: '/src/assets/images/campus_library_sunlight_1796112952811.jpg',
      title: {
        en: 'Afternoon Sun Along the Colonnade',
        hi: 'Campus Colonnade Mein Dopahar Ki Dhoop',
      },
      caption: {
        en: 'Quiet campus walkways and study hours between sessions.',
        hi: 'Lectures aur study sessions ke beech ka shaant campus walkway.',
      },
      category: 'Education',
      country: 'Campus',
      location: 'Academic Record',
      date: '2025',
    },
  },
  {
    id: 'hl-moments',
    kicker: {en: 'Global Horizons', hi: 'Global Horizons'},
    title: {
      en: 'Switzerland, Japan, Iceland & Beyond',
      hi: 'Switzerland, Japan, Iceland Aur Aage',
    },
    summary: {
      en: 'Photographs and looping video clips spanning six countries—from Kyoto lanes to Norwegian fjords.',
      hi: 'Chheh deshon ki photography aur looping video clips—Kyoto ki galiyon se lekar Norway ke fjords tak.',
    },
    ctaLabel: {en: 'Open Moments Gallery', hi: 'Moments Gallery Kholein'},
    to: '/moments',
    media: {
      id: 'hl-mom-img',
      type: 'image',
      src: '/src/assets/images/japan_kyoto_street_1797072401972.jpg',
      title: {
        en: 'Twilight Lane in Kyoto',
        hi: 'Kyoto Ki Shaam Ki Gali',
      },
      caption: {
        en: 'Warm lantern glow reflecting across rain-washed stone streets at dusk.',
        hi: 'Shaam ke waqt barish se bheegi patthar ki sadak par lantern ki roshni.',
      },
      category: 'Japan',
      country: 'Japan',
      location: 'Kyoto, Japan',
      date: '2026',
    },
  },
];

/**
 * GROUNDED METRIC COUNTERS (Home Section 04)
 * @type {MetricCounter[]}
 */
export const IMPACT_COUNTERS = [
  {
    id: 'cnt-projects',
    target: 4,
    suffix: '',
    label: {en: 'Active Builds', hi: 'Active Builds'},
    detail: {
      en: 'Smriti (PRJ-03), VERITY (PRJ-04), HinglishTube (PRJ-02) & Startup Landing Page (PRJ-01)',
      hi: 'Smriti (PRJ-03), VERITY (PRJ-04), HinglishTube (PRJ-02) aur Startup Landing Page (PRJ-01)',
    },
  },
  {
    id: 'cnt-certs',
    target: 2,
    suffix: '',
    label: {en: 'Verified Certificates', hi: 'Verified Certificates'},
    detail: {
      en: 'Outskill Generative AI & Udemy 97-Hour Web Development',
      hi: 'Outskill Generative AI aur Udemy 97-Hour Web Development',
    },
  },
  {
    id: 'cnt-countries',
    target: 6,
    suffix: '',
    label: {en: 'Countries Featured', hi: 'Countries Featured'},
    detail: {
      en: 'Switzerland, Japan, Iceland, Italy, Norway & New Zealand',
      hi: 'Switzerland, Japan, Iceland, Italy, Norway aur New Zealand',
    },
  },
  {
    id: 'cnt-moments',
    target: 10,
    suffix: '',
    label: {en: 'Visual Moments', hi: 'Visual Moments'},
    detail: {
      en: 'Curated photographs and playable looping video clips',
      hi: 'Selected photographs aur playable looping video clips',
    },
  },
];

/**
 * ALTERNATING 50/50 SPLIT SPOTLIGHTS (Home Section 05)
 * @type {SplitSpotlight[]}
 */
export const SPLIT_SPOTLIGHTS = [
  {
    id: 'split-builds',
    kicker: {en: '01 · ACTIVE BUILDS', hi: '01 · ACTIVE BUILDS'},
    title: {
      en: 'HinglishTube & Web Interfaces',
      hi: 'HinglishTube Aur Web Interfaces',
    },
    description: {
      en: 'Led by HinglishTube (PRJ-02)—turning YouTube videos and transcripts into structured study notes—alongside Smriti (PRJ-03) for Windows 11 and Startup Landing Page (PRJ-01).',
      hi: 'Sabse aage hai HinglishTube (PRJ-02)—YouTube videos aur transcripts ke structured study notes ke liye—saath mein Windows 11 ka Smriti (PRJ-03) aur Startup Landing Page (PRJ-01).',
    },
    ctaLabel: {en: 'Explore Projects', hi: 'Projects Dekhein'},
    to: '/projects',
    mediaFirst: true,
    useBrowserFrame: true,
    screenshotSrc: '/images/hinglishtube.png',
    displayDomain: 'hinglishtube.vercel.app',
    liveUrl: 'https://hinglishtube.vercel.app',
    media: {
      id: 'split-builds-media',
      type: 'image',
      src: '/images/hinglishtube.png',
      title: {
        en: 'HinglishTube — Flagship Study Notes App',
        hi: 'HinglishTube — Flagship Study Notes App',
      },
      caption: {
        en: 'Structured study notes, timestamped key points, and clean reading typography in HinglishTube (PRJ-02).',
        hi: 'HinglishTube (PRJ-02) mein structured study notes, timestamped points aur saaf reading layout.',
      },
      category: 'Flagship Build',
      country: 'Siddharth Production',
      location: 'hinglishtube.vercel.app',
      date: '2026',
      badge: {en: 'PRJ-02 · HinglishTube Live', hi: 'PRJ-02 · HinglishTube Live'},
    },
  },
  {
    id: 'split-horizons',
    kicker: {en: '02 · GLOBAL HORIZONS', hi: '02 · GLOBAL HORIZONS'},
    title: {
      en: 'Landscapes, Cities & Perspectives',
      hi: 'Landscapes, Shehar Aur Nazariye',
    },
    description: {
      en: 'A visual collection spanning alpine peaks, coastal cliffs, modern skylines, and quiet roads across different countries.',
      hi: 'Alag-alag deshon ke pahad, samundari kinare, shehron ke nazare, aur shaant sadkon ka ek visual collection.',
    },
    ctaLabel: {en: 'Explore Moments', hi: 'Moments Dekhein'},
    to: '/moments',
    mediaFirst: false,
    media: {
      id: 'split-horizons-media',
      type: 'image',
      src: '/src/assets/images/italy_dolomites_peaks_1797072401696.jpg',
      title: {
        en: 'Dolomites Morning Pass',
        hi: 'Dolomites Ki Subah Ki Sadak',
      },
      caption: {
        en: 'Limestone peaks rising above green meadows and winding roads in Northern Italy.',
        hi: 'Northern Italy ke hare maidanon aur ghumavdaar sadak ke upar khade limestone pahad.',
      },
      category: 'Italy',
      country: 'Italy',
      location: 'Dolomites, Italy',
      date: '2026',
    },
  },
];

/**
 * ACTIVE PROJECTS REGISTRY
 * HinglishTube (PRJ-02) loads `/images/hinglishtube.png` inside BrowserMockupFrame.
 * Place your PNG screenshot in `public/images/hinglishtube.png` anytime.
 * @type {ProjectItem[]}
 */
export const PROJECTS = [
  {
    id: 'PRJ-03',
    featured: true,
    category: {
      en: 'Flagship Build',
      hi: 'Flagship Build',
    },
    title: 'Smriti',
    tagline: {
      en: 'Your desktop, one sentence away.',
      hi: 'Your desktop, one sentence away.',
    },
    description: {
      en: 'A lightweight AI assistant for Windows 11 that understands English and Roman Hinglish—chat, open apps, websites, and folders, and check PC specs, RAM usage, and top apps via a floating command bar (bar.pyw) or terminal mode (smriti.py).',
      hi: 'Windows 11 ke liye ek lightweight AI assistant jo English aur Roman Hinglish samajhta hai—floating command bar (bar.pyw) ya terminal mode (smriti.py) se chat karo, apps/sites/folders kholo, aur PC details, RAM usage ya top apps check karo.',
    },
    overview: {
      en: 'Smriti is an open-source, zero-dependency Python 3 desktop assistant built for Windows 11. It understands natural English and Roman Hinglish commands from either a compact floating command bar (bar.pyw) or a terminal session (smriti.py), using local matching first and falling back to Google’s Gemini API when needed. Smriti replies in the language you use.',
      hi: 'Smriti Windows 11 ke liye ek open-source, zero-dependency Python 3 desktop assistant hai. Ye chhote floating command bar (bar.pyw) ya terminal (smriti.py) se English aur Roman Hinglish commands samajhta hai—pehle local matching karta hai aur zaroorat padne par Google ke Gemini API ka use karta hai. Smriti usi bhasha mein reply karta hai jisme aap poochhte ho.',
    },
    stack: ['Python 3', 'Gemini API', 'Windows 11', 'Zero External Dependencies'],
    year: '2026',
    status: {en: 'Open Source', hi: 'Open Source'},
    githubUrl: 'https://github.com/siddharth2580/smriti',
    screenshotSrc: '/images/smriti-bar.png',
    displayDomain: 'github.com/siddharth2580/smriti',
    mediaFit: 'contain',
    privacyNote: {
      en: "Chat messages and basic PC details are sent to Google's Gemini API. If Smriti cannot match an app name, the list of installed app names is also sent so the AI can pick the right one. Never type passwords or private information.",
      hi: "Chat messages aur basic PC details Google ke Gemini API ko bheji jaati hain. Agar Smriti kisi app ka naam match na kar paaye to installed app names ki list bhi bheji jaati hai. Passwords ya private info kabhi type na karein.",
    },
    smritiDossier: {
      features: [
        {
          feature: {en: 'Chat', hi: 'Chat'},
          english: 'who are you',
          hinglish: 'tum kaun ho',
        },
        {
          feature: {en: 'Open apps', hi: 'Apps kholna'},
          english: 'open vs code',
          hinglish: 'vs code khol de',
        },
        {
          feature: {en: 'Open websites', hi: 'Websites kholna'},
          english: 'open youtube',
          hinglish: 'yt khol de',
        },
        {
          feature: {en: 'Open folders', hi: 'Folders kholna'},
          english: 'open downloads',
          hinglish: 'downloads kholo',
        },
        {
          feature: {en: 'PC details, RAM usage & top apps', hi: 'PC details, RAM usage aur top apps'},
          english: 'pc',
          hinglish: 'pc',
        },
      ],
      setup: [
        {
          step: '01',
          title: {en: 'Get a Gemini API key', hi: 'Gemini API key lein'},
          note: {
            en: 'Create a free API key from Google AI Studio (aistudio.google.com).',
            hi: 'Google AI Studio (aistudio.google.com) se apni API key banayein.',
          },
        },
        {
          step: '02',
          title: {en: 'Clone and save your key', hi: 'Repo clone karein aur key save karein'},
          command: 'git clone https://github.com/siddharth2580/smriti.git\ncd smriti\nsetx GEMINI_API_KEY "your-api-key"',
        },
        {
          step: '03',
          title: {en: 'Run the floating command bar', hi: 'Floating command bar chalayein'},
          command: 'py bar.pyw',
          note: {
            en: 'Drag the bar to move it. Press Esc to close it.',
            hi: 'Bar ko drag karke move karein. Band karne ke liye Esc dabayein.',
          },
        },
        {
          step: '04',
          title: {en: 'Terminal mode (optional)', hi: 'Terminal mode (optional)'},
          command: 'py smriti.py',
          note: {
            en: 'Type live for a live view of RAM usage and top apps, or bye to exit.',
            hi: 'RAM usage aur top apps live dekhne ke liye live type karein, ya bahar nikalne ke liye bye.',
          },
        },
      ],
      privacy: {
        en: "Chat messages and basic PC details are sent to Google's Gemini API. If Smriti cannot match an app name, the list of installed app names is also sent so the AI can pick the right one. Never type passwords or private information.",
        hi: "Chat messages aur basic PC details Google ke Gemini API ko bheji jaati hain. Agar Smriti kisi app ka naam match na kar paaye to installed app names ki list bhi bheji jaati hai taaki AI sahi app choose kar sake. Kabhi bhi passwords ya private info enter na karein.",
      },
      roadmap: [
        {label: {en: 'Floating command bar', hi: 'Floating command bar'}, done: true},
        {label: {en: 'App and website launcher', hi: 'App aur website launcher'}, done: true},
        {label: {en: 'Smart app name matching', hi: 'Smart app name matching'}, done: true},
        {label: {en: 'Screen understanding', hi: 'Screen understanding'}, done: false},
        {label: {en: 'Voice input', hi: 'Voice input'}, done: false},
        {
          label: {
            en: 'Permission-based mouse and keyboard control',
            hi: 'Permission-based mouse aur keyboard control',
          },
          done: false,
        },
      ],
    },
    highlights: [
      {
        en: 'Floating command bar (bar.pyw) and interactive terminal mode (smriti.py) with live RAM and top apps view.',
        hi: 'Floating command bar (bar.pyw) aur live RAM/top apps view ke saath terminal mode (smriti.py).',
      },
      {
        en: 'Natural English and Roman Hinglish launcher for apps, websites, and folders—replying in the language you use.',
        hi: 'Apps, websites aur folders kholne ke liye natural English aur Roman Hinglish support—usi bhasha mein reply karta hai.',
      },
      {
        en: 'Smart local app matching with Gemini API fallback when an app name cannot be matched locally.',
        hi: 'Pehle local smart app matching, aur match na hone par Gemini API fallback.',
      },
      {
        en: 'Lightweight standard-library Python 3 build for Windows 11 with zero external pip dependencies.',
        hi: 'Windows 11 ke liye zero external pip dependencies ke saath lightweight Python 3 build.',
      },
    ],
    media: {
      id: 'prj-03-preview',
      type: 'image',
      src: '/images/smriti-bar.png',
      title: {
        en: 'Smriti — Flagship Build (PRJ-03)',
        hi: 'Smriti — Flagship Build (PRJ-03)',
      },
      caption: {
        en: 'Lightweight Windows 11 AI assistant command bar (bar.pyw) built with Python 3 and Gemini API.',
        hi: 'Python 3 aur Gemini API se bana lightweight Windows 11 AI assistant command bar (bar.pyw).',
      },
      category: 'Flagship Build',
      country: 'Siddharth Production',
      location: 'Windows 11 · GitHub',
      date: '2026',
      badge: {en: 'PRJ-03 · Flagship Build', hi: 'PRJ-03 · Flagship Build'},
    },
  },
  {
    id: 'PRJ-04',
    featured: false,
    category: {
      en: 'AI-Native Programming Language & Compiler (V1 Prototype)',
      hi: 'AI-Native Programming Language & Compiler (V1 Prototype)',
    },
    title: 'VERITY',
    tagline: {
      en: 'Truth in code: strict checking, clear errors, no silent failures.',
      hi: 'Truth in code: strict checking, clear errors, no silent failures.',
    },
    description: {
      en: 'Experimental AI-native programming language and compiler prototype with a working end-to-end pipeline: source (.vty) → lexer → parser → strict type checker → LLVM IR → native executable → tests. Rejects invalid programs early and outputs structured JSON diagnostics for coding agents.',
      hi: 'Ek experimental AI-native programming language aur compiler prototype jo .vty source se lekar lexer, parser, strict type checker, LLVM IR, aur native executable tak end-to-end kaam karta hai. Invalid code ko pehle hi reject karta hai aur coding agents ke liye clean JSON errors deta hai.',
    },
    overview: {
      en: 'VERITY is a V1 experimental prototype language and compiler designed to reject invalid programs early and emit structured, machine-readable JSON diagnostics (such as E_TYPE_MISMATCH) before LLVM IR codegen. Built with Python 3.10+, Clang/LLVM via clang-tool-chain, llvmlite, pytest, and zccache.',
      hi: 'VERITY ek V1 experimental programming language aur compiler prototype hai jo invalid programs ko LLVM IR codegen se pehle hi reject karta hai aur coding agents ke liye structured JSON diagnostics (jaise E_TYPE_MISMATCH) deta hai. Isme Python 3.10+, Clang/LLVM, llvmlite, pytest, aur zccache use hua hai.',
    },
    stack: ['Python 3.10+', 'Clang/LLVM', 'llvmlite', 'pytest', 'zccache'],
    year: '2026',
    status: {
      en: 'V1 Experimental Prototype',
      hi: 'V1 Experimental Prototype',
    },
    githubUrl: 'https://github.com/siddharth2580/VERITY',
    screenshotSrc: '/images/verity-diagnostic.png',
    displayDomain: 'github.com/siddharth2580/VERITY',
    verityDossier: {
      pipeline: [
        'source (.vty)',
        'lexer',
        'parser',
        'strict type checker',
        'LLVM IR',
        'native executable',
        'tests',
      ],
      keyDocs: [
        {
          label: 'LANGUAGE_SPEC.md',
          href: 'https://github.com/siddharth2580/VERITY/blob/main/LANGUAGE_SPEC.md',
          note: {en: 'Language syntax and types', hi: 'Language syntax aur types'},
        },
        {
          label: 'AGENTS.md',
          href: 'https://github.com/siddharth2580/VERITY/blob/main/AGENTS.md',
          note: {en: 'Instructions for coding agents', hi: 'Coding agents ke liye instructions'},
        },
        {
          label: 'docs/architecture.md',
          href: 'https://github.com/siddharth2580/VERITY/blob/main/docs/architecture.md',
          note: {en: 'Compiler pipeline overview', hi: 'Compiler pipeline overview'},
        },
        {
          label: 'docs/limits.md',
          href: 'https://github.com/siddharth2580/VERITY/blob/main/docs/limits.md',
          note: {en: 'Known V1 limitations', hi: 'Known V1 limitations'},
        },
      ],
      quickStartCommands: [
        'py -m src.cli check examples/hello.vty --format json',
        'py -m src.cli check examples/invalid_type.vty --format json',
        'py -m src.cli build examples/safe_divide.vty',
        '.\\examples\\safe_divide.exe',
        'py -m pytest tests -q',
      ],
      outOfScope: {
        en: 'Ownership, GC, concurrency, generics, imports, optimizer, WASM, formal verification.',
        hi: 'Ownership, GC, concurrency, generics, imports, optimizer, WASM, formal verification.',
      },
      gallery: [
        {
          id: 'verity-diag',
          src: '/images/verity-diagnostic.png',
          title: {
            en: 'JSON Error Diagnostic (E_TYPE_MISMATCH)',
            hi: 'JSON Error Diagnostic (E_TYPE_MISMATCH)',
          },
          caption: {
            en: 'Machine-readable diagnostic emitted by check --format json before LLVM codegen.',
            hi: 'LLVM codegen se pehle check --format json se nikla machine-readable diagnostic.',
          },
          fallbackKind: 'diagnostic',
        },
        {
          id: 'verity-tests',
          src: '/images/verity-tests.png',
          title: {
            en: 'Test Suite & Exit Code Check',
            hi: 'Test Suite Aur Exit Code Check',
          },
          caption: {
            en: 'Native executable exit code 5 from safe_divide.exe and 24 passed in 1.74s via pytest.',
            hi: 'safe_divide.exe se exit code 5 aur pytest mein 24 passed in 1.74s.',
          },
          fallbackKind: 'tests',
        },
        {
          id: 'verity-code',
          src: '/images/verity-code.png',
          title: {
            en: 'Sample .vty Source Snippet',
            hi: 'Sample .vty Source Snippet',
          },
          caption: {
            en: 'Strict types with explicit require and assert checks in examples/safe_divide.vty.',
            hi: 'examples/safe_divide.vty mein strict types, require aur assert checks.',
          },
          fallbackKind: 'code',
        },
      ],
    },
    highlights: [
      {
        en: 'End-to-end V1 pipeline compiling .vty source through lexer, parser, strict type checker, and LLVM IR into a native executable.',
        hi: '.vty source ko lexer, parser, strict type checker, aur LLVM IR ke zariye native executable mein compile karta hai.',
      },
      {
        en: 'Rejects invalid programs early and emits structured JSON diagnostics (e.g., E_TYPE_MISMATCH) for coding agents.',
        hi: 'Invalid programs ko pehle hi reject karta hai aur coding agents ke liye structured JSON diagnostics deta hai.',
      },
      {
        en: 'Includes pytest coverage across lexer, parser, type checker, codegen, negative tests, properties, and end-to-end execution.',
        hi: 'Lexer, parser, type checker, codegen, negative, property, aur run tests ke liye pytest suite.',
      },
      {
        en: 'Documented honestly with LANGUAGE_SPEC.md, AGENTS.md, docs/architecture.md, and docs/limits.md.',
        hi: 'LANGUAGE_SPEC.md, AGENTS.md, docs/architecture.md, aur docs/limits.md ke saath saaf documentation.',
      },
    ],
    media: {
      id: 'prj-04-preview',
      type: 'image',
      src: '/images/verity-diagnostic.png',
      title: {
        en: 'VERITY — V1 Experimental Compiler Prototype (PRJ-04)',
        hi: 'VERITY — V1 Experimental Compiler Prototype (PRJ-04)',
      },
      caption: {
        en: 'Strict checking, clear JSON diagnostics, and native LLVM compilation from .vty source.',
        hi: '.vty source se strict checking, clear JSON diagnostics, aur native LLVM compilation.',
      },
      category: 'AI-Native Programming Language & Compiler (V1 Prototype)',
      country: 'Siddharth Production',
      location: 'GitHub · V1 Prototype',
      date: '2026',
      badge: {en: 'PRJ-04 · V1 Prototype', hi: 'PRJ-04 · V1 Prototype'},
    },
  },
  {
    id: 'PRJ-02',
    featured: false,
    category: {en: 'Web Build', hi: 'Web Build'},
    title: 'HinglishTube',
    tagline: {
      en: 'A product of Siddharth Production, built by Siddharth Sharma.',
      hi: 'Siddharth Production ka ek product, Siddharth Sharma dwara banaya gaya.',
    },
    description: {
      en: 'Turn YouTube videos and transcripts into structured study notes in natural Roman Hinglish or clear professional English—generating a concise summary, timestamped important notes, key takeaways, and explained key terms.',
      hi: 'YouTube videos aur transcripts ko natural Roman Hinglish ya clear professional English mein structured study notes mein badlein—jisme concise summary, timestamped important notes, key takeaways, aur explained key terms milte hain.',
    },
    overview: {
      en: 'HinglishTube transforms YouTube links and extended transcripts into well-structured study notes in natural Roman Hinglish or clear professional English. Built with live Server-Sent Events streaming, resilient rate-limit recovery, bring-your-own API keys across five major AI providers, browser-local note management, and multi-format export—with no visitor sign-up required.',
      hi: 'HinglishTube kisi bhi YouTube link ya lambe transcript ko saaf, structured study notes mein badal deta hai—chahe natural Roman Hinglish mein ho ya professional English mein. Isme live SSE streaming, rate-limit auto-resume, paanch AI providers ke liye BYOK support, browser-local Saved Notes, aur multiple export formats bina kisi sign-up ke milte hain.',
    },
    stack: [
      'React 19',
      'TypeScript',
      'Vite',
      'Tailwind CSS v4',
      'Node.js',
      'Express',
      'Bun',
      'jsPDF',
    ],
    year: '2026',
    status: {en: 'Live', hi: 'Live'},
    liveUrl: 'https://hinglishtube.vercel.app',
    githubUrl: 'https://github.com/siddharth2580/hinglishtube',
    screenshotSrc: '/images/hinglishtube.png',
    displayDomain: 'hinglishtube.vercel.app',
    highlights: [
      {
        en: 'Short video mode (YouTube link with direct video-capable providers such as Google Gemini) and Long video mode (transcript chunking across supported providers).',
        hi: 'Short video mode (Google Gemini jaise direct video-capable providers ke saath YouTube link) aur Long video mode (supported providers par transcript chunking).',
      },
      {
        en: 'Bring-your-own API key (Google Gemini, OpenAI, Anthropic, OpenRouter, Groq) verified before saving and sent per request without logging or server storage.',
        hi: 'Apni API key use karein (Google Gemini, OpenAI, Anthropic, OpenRouter, Groq)—save hone se pehle verify hoti hai aur bina logging ya server storage ke har request ke saath jaati hai.',
      },
      {
        en: 'Live SSE streaming with Stop, Resume, and auto-resume on rate limits, paired with localStorage Saved Notes supporting search, filters, and backup/import.',
        hi: 'Live SSE streaming jisme Stop, Resume, aur rate-limit par auto-resume milta hai, saath mein localStorage Saved Notes with search, filters aur backup/import.',
      },
      {
        en: 'Export finished study notes to Markdown, TXT, PDF (jsPDF), clipboard, or Web Share.',
        hi: 'Taiyaar study notes ko Markdown, TXT, PDF (jsPDF), clipboard, ya Web Share mein export karein.',
      },
    ],
    dossier: {
      modes: [
        {
          title: {en: 'Short Video Mode', hi: 'Short Video Mode'},
          detail: {
            en: 'Paste a YouTube link directly with video-capable providers such as Google Gemini for rapid note generation.',
            hi: 'Tez note generation ke liye Google Gemini jaise video-capable providers ke saath seedha YouTube link paste karein.',
          },
        },
        {
          title: {en: 'Long Video Mode', hi: 'Long Video Mode'},
          detail: {
            en: 'Handles longer lectures and deep dives via structured transcript chunking across supported providers.',
            hi: 'Lambe lectures aur deep dives ko supported providers par structured transcript chunking ke zariye process karta hai.',
          },
        },
      ],
      outputSections: [
        {en: 'Concise Summary', hi: 'Concise Summary'},
        {en: 'Timestamped Important Notes', hi: 'Timestamped Important Notes'},
        {en: 'Key Takeaways', hi: 'Key Takeaways'},
        {en: 'Explained Key Terms', hi: 'Explained Key Terms'},
      ],
      providers: ['Google Gemini', 'OpenAI', 'Anthropic', 'OpenRouter', 'Groq'],
      exports: ['Markdown', 'TXT', 'PDF (jsPDF)', 'Clipboard', 'Web Share'],
      streamingAndStorage: {
        en: 'Live SSE streaming with Stop, Resume, and auto-resume on rate limits. Saved Notes live in browser localStorage with instant search, filters, and JSON backup/import.',
        hi: 'Stop, Resume aur rate-limit auto-resume ke saath live SSE streaming. Saved Notes aapke browser ke localStorage mein search, filters aur backup/import ke saath save rehte hain.',
      },
      privacy: {
        en: 'No visitor sign-up required. Bring-your-own API keys are verified before saving and sent per request without logging or server storage, while saved study notes stay locally in your browser.',
        hi: 'Kisi visitor sign-up ki zaroorat nahi. Aapki BYOK API key save hone se pehle verify hoti hai aur bina kisi server storage ya logging ke request mein use hoti hai; saare saved notes browser mein local rehte hain.',
      },
    },
    media: {
      id: 'prj-02-preview',
      type: 'image',
      src: '/images/hinglishtube.png',
      title: {
        en: 'HinglishTube — Study Notes Web App (PRJ-02)',
        hi: 'HinglishTube — Study Notes Web App (PRJ-02)',
      },
      caption: {
        en: 'Turn YouTube videos and transcripts into structured Roman Hinglish or English study notes.',
        hi: 'YouTube videos aur transcripts se Roman Hinglish ya English mein structured study notes banayein.',
      },
      category: 'Web Build',
      country: 'Siddharth Production',
      location: 'hinglishtube.vercel.app',
      date: '2026',
      badge: {en: 'PRJ-02 · Live Web App', hi: 'PRJ-02 · Live Web App'},
    },
  },
  {
    id: 'PRJ-01',
    featured: false,
    category: {en: 'Web Build', hi: 'Web Build'},
    title: 'Startup Landing Page',
    tagline: {
      en: 'Built by Siddharth Sharma.',
      hi: 'Siddharth Sharma dwara banaya gaya.',
    },
    description: {
      en: 'Responsive startup landing page featuring sticky navigation, interactive inquiry form, and structured data table.',
      hi: 'Responsive startup landing page jisme sticky navigation, interactive inquiry form, aur structured data table hai.',
    },
    overview: {
      en: 'Built directly with clean HTML5 and CSS3 without external CSS frameworks. Uses Montserrat typography, sticky top navigation, an interactive inquiry form, and a structured data table.',
      hi: 'Bina kisi external CSS framework ke clean HTML5 aur CSS3 mein banaya gaya. Isme Montserrat typography, sticky top navigation, interactive inquiry form, aur structured data table shamil hai.',
    },
    stack: ['HTML5', 'CSS3', 'Montserrat'],
    year: '2026',
    status: {en: 'Live', hi: 'Live'},
    liveUrl: 'https://siddharth2580.github.io/startup-landing-page/',
    githubUrl: 'https://github.com/siddharth2580/startup-landing-page',
    highlights: [
      {
        en: 'Sticky navigation bar that stays clear and accessible while scrolling.',
        hi: 'Sticky navigation bar jo scroll karte waqt hamesha saaf aur accessible rehta hai.',
      },
      {
        en: 'Interactive inquiry form with clean spacing and readable inputs.',
        hi: 'Clean spacing aur readable inputs ke saath interactive inquiry form.',
      },
      {
        en: 'Structured HTML5 data table formatted for legibility across screen sizes.',
        hi: 'Har screen size par saaf dikhne wala structured HTML5 data table.',
      },
    ],
    media: {
      id: 'prj-01-preview',
      type: 'image',
      src: '/src/assets/images/workspace_city_horizon_1797072404414.jpg',
      title: {
        en: 'Startup Landing Page — PRJ-01',
        hi: 'Startup Landing Page — PRJ-01',
      },
      caption: {
        en: 'Responsive landing page built with HTML5, CSS3, and Montserrat typography.',
        hi: 'HTML5, CSS3, aur Montserrat typography se bana responsive landing page.',
      },
      category: 'Web Build',
      country: 'Workspace',
      location: 'GitHub Pages',
      date: '2026',
      badge: {en: 'PRJ-01 · Live Build', hi: 'PRJ-01 · Live Build'},
    },
  },
];

/**
 * EXACT ACADEMIC RECORD (Only percentages shown for 10th & 12th)
 * @type {EducationItem[]}
 */
export const EDUCATION_MILESTONES = [
  {
    id: 'EDU-01',
    period: '2025 – 2027',
    degreeOrProgram: {
      en: 'Master of Computer Applications (MCA) — Computer Science',
      hi: 'Master of Computer Applications (MCA) — Computer Science',
    },
    institution: 'Chandigarh University',
    field: {en: 'Postgraduate · Computer Science', hi: 'Postgraduate · Computer Science'},
    status: {en: 'Pursuing', hi: 'Pursuing (Jaari)'},
    description: {
      en: 'Postgraduate degree in Computer Applications focused on software engineering, web architecture, algorithms, and modern full-stack development.',
      hi: 'Computer Applications mein postgraduate degree, jisme software engineering, web architecture, algorithms aur modern full-stack development par focus hai.',
    },
  },
  {
    id: 'EDU-02',
    period: '2022 – 2025',
    degreeOrProgram: {
      en: 'Bachelor of Computer Applications (BCA) — Computer Science',
      hi: 'Bachelor of Computer Applications (BCA) — Computer Science',
    },
    institution: 'Vaish College of Engineering, Rohtak, Haryana, India',
    field: {en: 'Undergraduate · Computer Science', hi: 'Undergraduate · Computer Science'},
    status: {en: 'Completed', hi: 'Completed'},
    description: {
      en: 'Completed undergraduate studies in Computer Applications covering programming fundamentals, data structures, databases, and web development.',
      hi: 'Computer Applications mein undergraduate degree complete ki—jisme programming fundamentals, data structures, databases aur web development shamil the.',
    },
  },
  {
    id: 'EDU-03',
    period: 'Senior Secondary',
    degreeOrProgram: {
      en: 'Senior Secondary (Class 12th)',
      hi: 'Senior Secondary (Class 12th)',
    },
    institution: 'A.F.C Sr. Sec. School, Sampla, Rohtak, Haryana, India',
    field: {en: 'Class 12th', hi: 'Class 12th'},
    score: '70.8%',
    status: {en: 'Completed', hi: 'Completed'},
    description: {
      en: 'Completed Senior Secondary schooling at A.F.C Sr. Sec. School, Sampla, Rohtak with a score of 70.8%.',
      hi: 'A.F.C Sr. Sec. School, Sampla, Rohtak se 70.8% score ke saath Class 12th complete ki.',
    },
  },
  {
    id: 'EDU-04',
    period: 'Secondary',
    degreeOrProgram: {
      en: 'Secondary (Class 10th)',
      hi: 'Secondary (Class 10th)',
    },
    institution: 'A.F.C Sr. Sec. School, Sampla, Rohtak, Haryana, India',
    field: {en: 'Class 10th', hi: 'Class 10th'},
    score: '57.2%',
    status: {en: 'Completed', hi: 'Completed'},
    description: {
      en: 'Completed Secondary schooling at A.F.C Sr. Sec. School, Sampla, Rohtak with a score of 57.2%.',
      hi: 'A.F.C Sr. Sec. School, Sampla, Rohtak se 57.2% score ke saath Class 10th complete ki.',
    },
  },
];

/**
 * SPECIALIZED TRAINING & COURSES
 * @type {SpecializedTrainingItem[]}
 */
export const SPECIALIZED_TRAINING = [
  {
    id: 'TRN-01',
    program: {
      en: 'MERN Full Stack & GenAI Engineering',
      hi: 'MERN Full Stack & GenAI Engineering',
    },
    platform: 'AccioJob',
    status: {
      en: 'Ongoing (2026)',
      hi: 'Ongoing (2026)',
    },
    description: {
      en: 'Structured full-stack web engineering and Generative AI curriculum covering modern JavaScript, React frontend architecture, Node.js/Express/MongoDB backends, and practical LLM application patterns.',
      hi: 'Structured full-stack web engineering aur Generative AI curriculum—jisme modern JavaScript, React frontend, Node.js/Express/MongoDB backend, aur practical LLM concepts cover kiye ja rahe hain.',
    },
    tracks: [
      {
        code: '01',
        title: {en: 'JavaScript Foundations', hi: 'JavaScript Foundations'},
        topics: ['Core JS', 'ES6+', 'Async/Await', 'DOM Manipulation', 'REST APIs'],
      },
      {
        code: '02',
        title: {en: 'Frontend Engineering', hi: 'Frontend Engineering'},
        topics: [
          'HTML5',
          'CSS3 (Flexbox & Grid)',
          'Responsive Design',
          'React',
          'State Management & Routing',
        ],
      },
      {
        code: '03',
        title: {en: 'Backend & Databases', hi: 'Backend Aur Databases'},
        topics: [
          'Node.js',
          'Express.js',
          'MongoDB',
          'Token-Based Authentication',
          'API Testing (Postman)',
        ],
      },
      {
        code: '04',
        title: {en: 'Generative AI Engineering', hi: 'Generative AI Engineering'},
        topics: [
          'LLM Fundamentals',
          'Prompt Engineering',
          'Structured Outputs & Streaming',
          'Tool Use / MCP & RAG Concepts',
        ],
      },
    ],
  },
];

/**
 * VERIFIED CERTIFICATIONS WITH GOOGLE DRIVE CREDENTIAL LINKS
 * @type {CertificationItem[]}
 */
export const CERTIFICATIONS = [
  {
    id: 'CERT-01',
    title: {
      en: 'Generative AI Mastermind — Certificate of Completion',
      hi: 'Generative AI Mastermind — Certificate of Completion',
    },
    issuer: 'Outskill',
    details: {
      en: 'Hands-on training covering modern Generative AI workflows, prompting, and practical application.',
      hi: 'Modern Generative AI workflows, prompting, aur practical applications par hands-on training.',
    },
    credentialUrl:
      'https://drive.google.com/file/d/1yzNJHd2dTMk416xrIAM3uloA_yae9yVA/view?usp=drive_link',
  },
  {
    id: 'CERT-02',
    title: {
      en: 'Complete Web Development Course — Certificate of Completion',
      hi: 'Complete Web Development Course — Certificate of Completion',
    },
    issuer: 'Udemy (Instructor: Hitesh Choudhary)',
    details: {
      en: '97 Total Hours · Issued Dec 20, 2025',
      hi: '97 Total Hours · Issued Dec 20, 2025',
    },
    credentialId: 'UC-5afa46ff-2689-4212-95eb-ac6ec4461b65',
    credentialUrl:
      'https://drive.google.com/file/d/1hv_NBPdvSz4oMLIONYVXFBRYVW5VBbql/view?usp=drive_link',
  },
];

/**
 * MOMENTS GALLERY (Photos & Auto-Playing / Playable Videos)
 * 10 curated multi-country cards across Switzerland, Japan, Iceland,
 * Italy, Norway, and New Zealand.
 * @type {MediaAsset[]}
 */
export const MOMENTS_GALLERY = [
  {
    id: 'MOM-01',
    type: 'image',
    src: '/src/assets/images/swiss_alpine_sunshine_1796113538812.jpg',
    title: {
      en: 'Alpine Lake & Morning Peaks',
      hi: 'Alpine Lake Aur Subah Ki Pahadiyan',
    },
    caption: {
      en: 'Crisp morning sunshine over turquoise mountain water and snow-dusted Swiss summits.',
      hi: 'Swiss pahadon aur neele lake ke paani par subah ki saaf dhoop.',
    },
    category: 'Switzerland',
    country: 'Switzerland',
    location: 'Swiss Alps, Switzerland',
    date: '2026',
  },
  {
    id: 'MOM-02',
    type: 'video',
    src: '/media/switzerland-alpine-motion.mp4',
    poster: '/src/assets/images/swiss_golden_lake_1796113539101.jpg',
    title: {
      en: 'Golden Hour Over Alpine Water',
      hi: 'Alpine Lake Par Golden Hour',
    },
    caption: {
      en: 'Looping clip of evening mist drifting across calm mountain water beneath warm ridges.',
      hi: 'Shaam ke samay shaant pahadi paani ke upar halka kohra aur dhalti roshni.',
    },
    category: 'Videos',
    country: 'Switzerland',
    location: 'Lake Brienz, Switzerland',
    date: '2026',
  },
  {
    id: 'MOM-03',
    type: 'image',
    src: '/src/assets/images/japan_kyoto_street_1797072401972.jpg',
    title: {
      en: 'Twilight Lane in Kyoto',
      hi: 'Kyoto Ki Shaam Ki Gali',
    },
    caption: {
      en: 'Traditional wooden storefronts, paper lanterns, and rain-washed cobblestones at dusk.',
      hi: 'Traditional lakdi ki dukanein, paper lanterns, aur barish se bheegi patthar ki gali.',
    },
    category: 'Japan',
    country: 'Japan',
    location: 'Higashiyama, Kyoto, Japan',
    date: '2026',
  },
  {
    id: 'MOM-04',
    type: 'video',
    src: '/media/japan-kyoto-twilight.mp4',
    poster: '/src/assets/images/japan_kyoto_street_1797072401972.jpg',
    title: {
      en: 'Kyoto Lantern Walk',
      hi: 'Kyoto Lantern Walk',
    },
    caption: {
      en: 'Slow evening motion clip looking toward the wooden pagoda down a quiet Kyoto street.',
      hi: 'Kyoto ki shaant gali mein door dikhte pagoda ki taraf jaata slow evening clip.',
    },
    category: 'Videos',
    country: 'Japan',
    location: 'Kyoto, Japan',
    date: '2026',
  },
  {
    id: 'MOM-05',
    type: 'image',
    src: '/src/assets/images/iceland_black_sand_1797072403349.jpg',
    title: {
      en: 'Reynisfjara Black-Sand Coast',
      hi: 'Reynisfjara Black-Sand Coast',
    },
    caption: {
      en: 'Volcanic black sand, basalt rock columns, and Atlantic surf under silver Nordic clouds.',
      hi: 'Iceland ki kaali volcanic ret, basalt chattanein aur Atlantic samundar ki lehrein.',
    },
    category: 'Iceland',
    country: 'Iceland',
    location: 'Vík, Iceland',
    date: '2026',
  },
  {
    id: 'MOM-06',
    type: 'image',
    src: '/src/assets/images/italy_dolomites_peaks_1797072401696.jpg',
    title: {
      en: 'Dolomites Morning Pass',
      hi: 'Dolomites Morning Pass',
    },
    caption: {
      en: 'Pale limestone spires rising above green alpine meadows and a winding mountain road.',
      hi: 'Hare maidanon aur ghumavdaar pahadi raaste ke upar khade Dolomites ke pahad.',
    },
    category: 'Italy',
    country: 'Italy',
    location: 'Dolomites, Italy',
    date: '2026',
  },
  {
    id: 'MOM-07',
    type: 'image',
    src: '/src/assets/images/travel_coastal_horizon_1796112951888.jpg',
    title: {
      en: 'Amalfi Sandstone Promenade',
      hi: 'Amalfi Sandstone Promenade',
    },
    caption: {
      en: 'Sunlit stone arches overlooking calm Mediterranean water under a clear morning sky.',
      hi: 'Saaf subah ke aasman aur shaant Mediterranean samundar ke kinaare dhoop bhara walkway.',
    },
    category: 'Italy',
    country: 'Italy',
    location: 'Amalfi Coast, Italy',
    date: '2026',
  },
  {
    id: 'MOM-08',
    type: 'video',
    src: '/media/norway-fjord-drift.mp4',
    poster: '/src/assets/images/norway_fjord_morning_1797072403303.jpg',
    title: {
      en: 'Morning Drift Across the Fjord',
      hi: 'Norway Fjord Mein Subah Ka Safar',
    },
    caption: {
      en: 'Looping video clip of sheer granite cliffs, cascading waterfalls, and glassy fjord water.',
      hi: 'Oonchi granite pahadiyon, jharnon aur sheeshe jaise shaant fjord paani ka video clip.',
    },
    category: 'Videos',
    country: 'Norway',
    location: 'Aurlandsfjord, Norway',
    date: '2026',
  },
  {
    id: 'MOM-09',
    type: 'image',
    src: '/src/assets/images/newzealand_alpine_road_1797072403072.jpg',
    title: {
      en: 'Southern Alps Open Highway',
      hi: 'Southern Alps Open Highway',
    },
    caption: {
      en: 'An open stretch of highway curving through golden plains toward snow-capped peaks.',
      hi: 'Sunehre maidanon se guzarta khula highway jo barf wali pahadiyon ki taraf jaata hai.',
    },
    category: 'New Zealand',
    country: 'New Zealand',
    location: 'Mount Cook Road, New Zealand',
    date: '2026',
  },
  {
    id: 'MOM-10',
    type: 'image',
    src: '/src/assets/images/swiss_starlit_peaks_1796113539958.jpg',
    title: {
      en: 'Starlit Alpine Night',
      hi: 'Taaron Bhari Alpine Raat',
    },
    caption: {
      en: 'Clear mountain night sky above dark silhouettes of high-altitude peaks.',
      hi: 'Oonche pahadon ke upar taaron se bhara saaf raat ka aasman.',
    },
    category: 'Switzerland',
    country: 'Switzerland',
    location: 'Zermatt, Switzerland',
    date: '2026',
  },
];

export const GALLERY_CATEGORIES = [
  'All',
  'Videos',
  'Switzerland',
  'Japan',
  'Iceland',
  'Italy',
  'Norway',
  'New Zealand',
];

/**
 * ABOUT PAGE CONTENT (EN + ROMAN HINGLISH)
 */
export const ABOUT_STORY = {
  quote: {
    en: '“Build things that work cleanly, keep exploring new places, and let the work speak for itself.”',
    hi: '“Aisi cheezein banao jo cleanly kaam karein, nayi jagahon ko explore karte raho, aur kaam ko khud bolne do.”',
  },
  paragraphs: [
    {
      en: 'Siddharth Production is a personal digital archive and studio bringing together projects built, things learned, and places explored—without boxing everything into a single label or role.',
      hi: 'Siddharth Production ek personal digital archive aur studio hai jo banaye gaye projects, padhai ke milestones, aur explore ki gayi jagahon ko ek saath laata hai—bina kisi ek label mein bandhe.',
    },
    {
      en: 'Everything shown here reflects active, verified work: Smriti (PRJ-03), an open-source Windows 11 desktop AI assistant; VERITY (PRJ-04), a V1 experimental programming language and compiler prototype; HinglishTube (PRJ-02), a YouTube-to-study-notes web application; Startup Landing Page (PRJ-01); academic milestones through MCA at Chandigarh University, ongoing MERN & GenAI training at AccioJob, and verified Outskill & Udemy credentials; plus a multi-country visual gallery.',
      hi: 'Yahan jo bhi dikhta hai woh sab real aur active hai: Smriti (PRJ-03), Windows 11 desktop AI assistant; VERITY (PRJ-04), ek V1 experimental programming language aur compiler prototype; HinglishTube (PRJ-02), YouTube-to-study-notes web app; Startup Landing Page (PRJ-01); Chandigarh University mein MCA, AccioJob par ongoing MERN & GenAI training, aur Outskill va Udemy certificates; saath mein ek multi-country visual gallery.',
    },
  ],
};

/**
 * VERIFIED SKILLS & TECHNICAL STACK
 * Grounded strictly in shipped projects (HinglishTube, Startup Landing Page)
 * and ongoing coursework.
 */
export const TECHNICAL_TOOLKIT = [
  {
    code: '01',
    title: {en: 'Frontend & UI', hi: 'Frontend Aur UI'},
    items: [
      'HTML5',
      'CSS3',
      'JavaScript (ES6+)',
      'TypeScript',
      'React',
      'Tailwind CSS',
      'Vite',
    ],
  },
  {
    code: '02',
    title: {en: 'Backend & APIs', hi: 'Backend Aur APIs'},
    items: [
      'Node.js',
      'Express.js',
      'Python 3',
      'REST APIs',
      'Server-Sent Events (SSE)',
      'MongoDB (Coursework)',
    ],
  },
  {
    code: '03',
    title: {en: 'Tools & Workflow', hi: 'Tools Aur Workflow'},
    items: ['Git', 'GitHub', 'Bun', 'Vercel', 'Render', 'Postman'],
  },
];

/**
 * @type {UniversePillar[]}
 */
export const UNIVERSE_PILLARS = [
  {
    index: '01',
    title: {en: 'Active Builds', hi: 'Active Builds'},
    detail: {
      en: 'Featuring Smriti (PRJ-03), VERITY (PRJ-04), HinglishTube (PRJ-02), and Startup Landing Page (PRJ-01), each with open GitHub repositories.',
      hi: 'Smriti (PRJ-03), VERITY (PRJ-04), HinglishTube (PRJ-02), aur Startup Landing Page (PRJ-01)—har ek open GitHub repository ke saath.',
    },
    to: '/projects',
    ctaLabel: {en: 'Open Projects', hi: 'Projects Kholein'},
  },
  {
    index: '02',
    title: {en: 'Education, Training & Certificates', hi: 'Education, Training Aur Certificates'},
    detail: {
      en: 'Academic milestones from Class 10th & 12th through BCA and MCA at Chandigarh University, AccioJob MERN & GenAI coursework, and verified Outskill & Udemy credentials.',
      hi: 'Class 10th aur 12th se BCA aur Chandigarh University mein MCA tak ka record, AccioJob MERN & GenAI coursework, aur verified Outskill va Udemy certificates.',
    },
    to: '/education',
    ctaLabel: {en: 'Open Education', hi: 'Education Kholein'},
  },
  {
    index: '03',
    title: {en: 'Global Moments', hi: 'Global Moments'},
    detail: {
      en: 'Photographs and short video clips spanning Switzerland, Japan, Iceland, Italy, Norway, and New Zealand.',
      hi: 'Switzerland, Japan, Iceland, Italy, Norway, aur New Zealand ke photos aur short video clips.',
    },
    to: '/moments',
    ctaLabel: {en: 'Open Moments', hi: 'Moments Kholein'},
  },
];

/**
 * FOOTER CONFIGURATION
 */
export const FOOTER_DATA = {
  brandTitle: 'Siddharth Production',
  brandDescription: {
    en: 'Siddharth Production is a personal digital archive and studio—bringing together active web builds, education milestones, and visual moments across places.',
    hi: 'Siddharth Production ek personal digital archive aur studio hai—jahan active web builds, education milestones, aur alag-alag jagahon ke visual moments ek saath milte hain.',
  },
  /** @type {FooterLinkItem[]} */
  exploreLinks: [
    {label: {en: 'Home', hi: 'Home'}, to: '/'},
    {label: {en: 'Projects', hi: 'Projects'}, to: '/projects'},
    {label: {en: 'Education', hi: 'Education'}, to: '/education'},
    {label: {en: 'Moments', hi: 'Moments'}, to: '/moments'},
    {label: {en: 'About', hi: 'About'}, to: '/about'},
  ],
  /** @type {FooterLinkItem[]} */
  highlightLinks: [
    {
      label: {en: 'Smriti', hi: 'Smriti'},
      href: 'https://github.com/siddharth2580/smriti',
    },
    {
      label: {en: 'VERITY', hi: 'VERITY'},
      href: 'https://github.com/siddharth2580/VERITY',
    },
    {
      label: {en: 'HinglishTube', hi: 'HinglishTube'},
      href: 'https://hinglishtube.vercel.app',
    },
    {
      label: {en: 'Startup Landing Page', hi: 'Startup Landing Page'},
      href: 'https://siddharth2580.github.io/startup-landing-page/',
    },
    {
      label: {en: 'GitHub Profile', hi: 'GitHub Profile'},
      href: 'https://github.com/siddharth2580',
    },
  ],
  /** @type {SocialLinkItem[]} */
  socialLinks: SOCIAL_LINKS,
  copyright: `© ${new Date().getFullYear()} Siddharth Production. All rights reserved.`,
  feedbackNote: {
    en: 'Want to connect or share feedback? Reach out on social media.',
    hi: 'Connect karna ya feedback dena chahte hain? Social media par sampark karein.',
  },
  signature: 'A Siddharth Production',
};
