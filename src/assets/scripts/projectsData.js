/**
 * Projects Data
 *
 * This file contains all project data for the portfolio.
 * To add a new project, simply add a new object to the projectsData array.
 *
 * Project Object Structure:
 * {
 *   id: 'unique-identifier',
 *   title: 'Project Name',
 *   company: 'Built at Enqbator' | 'Personal project' (optional),
 *   logoPath: 'path/to/logo.png',
 *   imagePath: 'path/to/screenshot.png',
 *   type: 'PROJECT TYPE',
 *   description: 'Detailed project description...',
 *   keyFeatures: 'Feature 1, Feature 2, Feature 3...',
 *   technologies: [
 *     { name: 'Technology Name', icon: 'fontawesome-icon-class' }
 *   ],
 *   links: [
 *     { text: 'Button Text', url: 'https://...', icon: 'fontawesome-icon-class' }
 *   ]
 * }
 */

const projectsData = [
  {
    id: 'oakland-county',
    company: 'Built at Enqbator',
    title: 'Oakland County, MI',
    logoPath: 'src/assets/imgs/oaklandLogo.svg',
    imagePath: 'src/assets/imgs/oaklandCounty.png',
    type: 'GOVERNMENT WEBSITE',
    description: 'The official website of Oakland County, Michigan. I developed custom Sitefinity templates and backend-integrated widgets that deliver dynamic, client-editable pages, and engineered data-driven module architectures that let the county configure custom workflows with zero code.',
    keyFeatures: 'County services directory, department pages, news and announcements, accessible responsive design.',
    technologies: [
      { name: 'Sitefinity', icon: 'fa-solid fa-globe' },
      { name: 'Next.js', icon: 'fa-solid fa-code' },
      { name: 'React', icon: 'fa-brands fa-react' },
      { name: 'Sass', icon: 'fa-brands fa-sass' },
      { name: '.NET', icon: 'fa-solid fa-code' },
      { name: 'MariaDB', icon: 'fa-solid fa-database' }
    ],
    links: [
      { text: 'Visit Oakland County', url: 'https://www.oaklandcountymi.gov/', icon: 'fa-solid fa-right-from-bracket' }
    ]
  },
  {
    id: 'healthcare-strategy-institute',
    company: 'Built at Enqbator',
    title: 'Healthcare Strategy Institute',
    logoPath: 'src/assets/imgs/hcsiLogo.png',
    imagePath: 'src/assets/imgs/healthcareStrategy.png',
    type: 'ORGANIZATION WEBSITE',
    description: 'The website for the Healthcare Strategy Institute and its Forum for Healthcare Strategists. I developed a configurable module system that separates core application logic from client-specific layouts, enabling dynamic rendering without code deployments, and built decoupled, high-performance pages on Sitefinity&rsquo;s Next.js renderer and .NET backend.',
    keyFeatures: 'Event and summit pages, membership sign-up, news and podcast content, online store and checkout.',
    technologies: [
      { name: 'Sitefinity', icon: 'fa-solid fa-globe' },
      { name: 'Next.js', icon: 'fa-solid fa-code' },
      { name: 'React', icon: 'fa-brands fa-react' },
      { name: 'Sass', icon: 'fa-brands fa-sass' },
      { name: '.NET', icon: 'fa-solid fa-code' },
      { name: 'MariaDB', icon: 'fa-solid fa-database' }
    ],
    links: [
      { text: 'Visit Healthcare Strategy Institute', url: 'https://www.healthcarestrategy.com/', icon: 'fa-solid fa-right-from-bracket' }
    ]
  },
  {
    id: 'henry-ford-connect',
    company: 'Built at Enqbator',
    title: 'The Henry Ford Connect',
    logoPath: 'src/assets/imgs/henryFordLogo.png',
    imagePath: 'src/assets/imgs/henryFordConnect.png',
    type: 'ANDROID APP',
    description: 'The official Android app of The Henry Ford museum, helping visitors explore artifacts, find nearby exhibits and tours, and navigate the museum. I redesigned and implemented a secure, modern login system in Kotlin, improving state management and error handling.',
    keyFeatures: 'Featured artifacts, location-aware "Near Me" exhibits, interactive indoor map with wayfinding, audio tours, visit planning.',
    technologies: [
      { name: 'Kotlin', icon: 'fa-brands fa-android' },
      { name: 'Android Studio', icon: 'fa-brands fa-android' },
      { name: 'Gradle', icon: 'fa-solid fa-gears' }
    ],
    links: [
      { text: 'View on Google Play', url: 'https://play.google.com/store/apps/details?id=org.thehenryford.thf', icon: 'fa-brands fa-google-play' }
    ]
  },
  {
    id: 'a8n-tools',
    company: 'Built at NiceGuyIT',
    title: 'a8n.tools SaaS',
    logoPath: 'src/assets/imgs/a8nLogo.svg',
    imagePath: 'src/assets/imgs/a8nTools.png',
    type: 'SAAS APPLICATION',
    description: 'a8n.tools is a SaaS platform with Stripe payments, user accounts, and a subscription dashboard. <span class="highlight">RUS:</span> Self-hostable URL shortener with QR code generation. <span class="highlight">RustyLinks:</span> Bookmark manager with tagging, search, and organization.',
    keyFeatures: '',
    technologies: [
      { name: 'React + Vite', icon: 'fa-brands fa-react' },
      { name: 'Tailwind', icon: 'fa-brands fa-tailwind-css' },
      { name: 'Rust', icon: 'fa-brands fa-rust' },
      { name: 'PostgreSQL', icon: 'fa-solid fa-database' },
      { name: 'Prometheus', icon: 'fa-solid fa-chart-line' },
      { name: 'Docker compose', icon: 'fa-brands fa-docker' }
    ],
    links: [
      { text: 'View Source Code', url: 'https://github.com/a8n-tools/saas', icon: 'fa-brands fa-github' },
      { text: 'Visit a8n.tools', url: 'https://a8n.tools/', icon: 'fa-solid fa-right-from-bracket' }
    ]
  },
  {
    id: 'kool-tintz',
    company: 'Built at NiceGuyIT',
    title: 'Kool Tintz Window Tinting',
    logoPath: 'src/assets/imgs/koolTintzLogo.png',
    imagePath: 'src/assets/imgs/koolTintz.png',
    type: 'BUSINESS WEBSITE',
    description: 'A website for a car window tinting company in Murfreesboro, TN. I developed the front end to showcase the company&rsquo;s services and improve customer engagement, and applied SEO best practices to improve search visibility and site discoverability.',
    keyFeatures: '',
    technologies: [
      { name: 'Ghost CMS', icon: 'fa-solid fa-ghost' },
      { name: 'JavaScript', icon: 'fa-brands fa-js' },
      { name: 'React', icon: 'fa-brands fa-react' },
      { name: 'Docker', icon: 'fa-brands fa-docker' }
    ],
    links: [
      { text: 'Visit Kool Tintz', url: 'https://kooltintzwindowtinting.com/', icon: 'fa-solid fa-right-from-bracket' }
    ]
  },
  {
    id: 'wolflite',
    company: 'Personal project',
    title: 'WOLFLITE',
    logoPath: 'src/assets/imgs/wolfLogo.png',
    imagePath: 'src/assets/imgs/wlfyy.com_profile.png',
    type: 'SOCIAL MEDIA PLATFORM',
    description: 'Wolflite is a modern social blogging platform featuring interactive polls, real-time engagement, and seamless user profiles. Built with React/Flask and deployed via Docker, it showcases full-stack development with persistent data storage, file uploads, and responsive design.',
    keyFeatures: 'Social posting, interactive polls, user profiles, real-time engagement, file uploads, responsive design.',
    technologies: [
      { name: 'React + Vite', icon: 'fa-brands fa-react' },
      { name: 'CSS', icon: 'fa-brands fa-css3-alt' },
      { name: 'Python + Flask', icon: 'fa-brands fa-python' },
      { name: 'SQLite', icon: 'fa-solid fa-database' },
      { name: 'Docker compose', icon: 'fa-solid fa-docker' }
    ],
    links: [
      { text: 'View Source Code', url: 'https://github.com/TrustierSquid/wolflite', icon: 'fa-brands fa-github' },
      { text: 'Visit WOLFITE', url: 'https://wlfyy.com', icon: 'fa-solid fa-right-from-bracket' }
    ]
  },
  // Add more projects here by copying the structure above
];

// Export for use in projectRenderer.js
export default projectsData;
