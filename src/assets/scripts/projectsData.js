/**
 * Projects Data
 *
 * All project data for the portfolio. The home page cards (projectRenderer.js)
 * and the case study page (caseStudyRenderer.js, case-study.html?project=<id>)
 * both render from this file.
 *
 * Keep `description` in step with the resume: a reviewer reads both.
 *
 * Project Object Structure:
 * {
 *   id: 'unique-identifier',               // also the case study URL: case-study.html?project=<id>
 *   title: 'Project Name',
 *   company: 'Built at Enqbator' | 'Personal project' (optional),
 *   role: 'Software Developer, Enqbator',  // shown on the case study
 *   timeline: 'Mar 2026 – Present',
 *   status: 'Live site · code in private client repo',
 *   logoPath: 'path/to/logo.png',
 *   imagePath: 'path/to/screenshot.png',
 *   type: 'PROJECT TYPE',
 *   description: 'Card text (resume wording)...',
 *   technologies: [ { name: 'Technology Name', icon: 'fontawesome-icon-class' } ],
 *   links: [ { text: 'Button Text', url: 'https://...', icon: 'fontawesome-icon-class' } ],
 *   caseStudy: {
 *     summary: 'One or two sentences at the top of the case study.',
 *     sections: [ { heading: 'Heading', paragraphs: ['...'], bullets: ['...'] } ]
 *   }
 * }
 */

const PRIVATE_CLIENT_REPO = 'Live site · code in private client repo';
const PRIVATE_REPO = 'Live site · code in private repo';

const projectsData = [
  {
    id: 'wolflite',
    company: 'Personal project',
    title: 'WOLFLITE',
    role: 'Solo: design, front end, API, deployment',
    timeline: 'Ongoing',
    status: 'Live site · source on GitHub',
    logoPath: 'src/assets/imgs/wolfLogo.png',
    imagePath: 'src/assets/imgs/wolflite.png',
    type: 'SOCIAL MEDIA PLATFORM',
    description: 'Social platform with posts, threaded comments and activity feeds, served by a Flask REST API with mobile-first React UI. Built session-based auth and a membership-aware feed: members see posts from the <span class="highlight">dens</span> they&rsquo;ve joined, while non-members get a chronological feed across all dens to discover new ones.',
    technologies: [
      { name: 'React + TypeScript', icon: 'fa-brands fa-react' },
      { name: 'SCSS', icon: 'fa-brands fa-sass' },
      { name: 'Python + Flask', icon: 'fa-brands fa-python' },
      { name: 'SQL (SQLite)', icon: 'fa-solid fa-database' },
      { name: 'Docker', icon: 'fa-brands fa-docker' },
      { name: 'GitHub Actions', icon: 'fa-brands fa-github' }
    ],
    links: [
      { text: 'Visit WOLFLITE', url: 'https://wlfyy.com/blog', icon: 'fa-solid fa-right-from-bracket' },
      { text: 'View Source Code', url: 'https://github.com/TrustierSquid/wolflite', icon: 'fa-brands fa-github' }
    ],
    caseStudy: {
      summary: 'A self-hostable social platform built around dens: topic communities that people create and join. I built all of it, from the React UI and Flask REST API to the pipeline that tests and deploys every push to main.',
      sections: [
        {
          heading: 'The idea',
          paragraphs: [
            'Every post and poll on Wolflite lives in a den, a topic community. That one rule shapes the product: what you see depends on which dens you belong to, and a new visitor needs a way to find dens worth joining.'
          ]
        },
        {
          heading: 'From Express to Flask',
          paragraphs: [
            'Wolflite started as a prototype on Node.js and Express with MongoDB. As it grew, I rebuilt the backend on Flask with a relational database. Dens, memberships and threaded comments are relational data: a membership ties a user to a den, and a reply belongs to its parent comment. Modeling them as tables meant I could build the membership-aware feed with joins, which made it simpler.'
          ]
        },
        {
          heading: 'What I built',
          bullets: [
            'A Flask REST API serving posts, polls, threaded comments, likes and activity feeds, backed by SQLite.',
            'A mobile-first React + TypeScript UI, styled with SCSS.',
            'Session-based auth: passwords are hashed with Werkzeug, and Flask signs the session cookie with a server-side secret.',
            'A membership-aware feed: members see posts from the dens they&rsquo;ve joined, while non-members get a chronological feed across all dens to discover new ones.',
            'Guest browsing: feeds, dens and profiles are public. The login prompt only appears when a guest tries to interact, and they land back on the same page after logging in.',
            'Image and video uploads, polls with live vote breakdowns, and Stash bookmarks.'
          ]
        },
        {
          heading: 'Shipping it',
          paragraphs: [
            'Every push to main runs through GitHub Actions: frontend lint, Jest tests and build, plus pytest for the backend. When those pass, the workflow builds one Docker image and pushes it to GitHub&rsquo;s container registry. It then reaches the server over Tailscale, pulls the new image, restarts it with Docker Compose and runs a health check that fails the run if the app doesn&rsquo;t come up.',
            'The server has no open ports: public traffic arrives through a Cloudflare tunnel, and CI connects over Tailscale SSH, so there are no SSH keys to store. The database and uploads live in volumes on the server and survive every deploy.'
          ]
        }
      ]
    }
  },
  {
    id: 'oakland-county',
    company: 'Built at Enqbator',
    title: 'Oakland County, MI',
    role: 'Software Developer, Enqbator',
    timeline: 'Mar 2026 – Present',
    status: PRIVATE_CLIENT_REPO,
    logoPath: 'src/assets/imgs/oaklandLogo.svg',
    imagePath: 'src/assets/imgs/oaklandCounty.png',
    type: 'GOVERNMENT WEBSITE',
    description: 'Built most of the Community and Government sections of oaklandcountymi.gov, Oakland County&rsquo;s official website serving ~1.3M residents: dozens of department and service areas, from Parks, Health and Housing to the Courts, Sheriff and Treasurer, on Sitefinity (C#/.NET backend, Next.js/React renderer). Also built the C#/.NET API endpoints behind the homepage&rsquo;s County Leaders and event components.',
    technologies: [
      { name: 'Sitefinity', icon: 'fa-solid fa-globe' },
      { name: 'C# / .NET', icon: 'fa-solid fa-code' },
      { name: 'Next.js', icon: 'fa-solid fa-code' },
      { name: 'React', icon: 'fa-brands fa-react' }
    ],
    links: [
      { text: 'Visit Oakland County', url: 'https://www.oaklandcountymi.gov/', icon: 'fa-solid fa-right-from-bracket' }
    ],
    caseStudy: {
      summary: 'Oakland County&rsquo;s official website serves about 1.3 million residents. On the Enqbator team, I built most of its Community and Government sections and the API endpoints behind two homepage components.',
      sections: [
        {
          heading: 'Context',
          paragraphs: [
            'The site runs on Sitefinity CMS, with a C#/.NET backend and a Next.js/React renderer for the pages residents see. It covers dozens of county departments and services, and each one needs its own pages.'
          ]
        },
        {
          heading: 'What I built',
          bullets: [
            'Most of the Community and Government sections: dozens of department and service areas, from Parks, Health and Housing to the Courts, Sheriff and Treasurer.',
            'The C#/.NET API endpoints behind the homepage&rsquo;s County Leaders and event components, serving elected-official and upcoming-event data to the site&rsquo;s React frontend.'
          ]
        },
        {
          heading: 'Scope',
          paragraphs: [
            'This was a team build at Enqbator. The sections and endpoints above are my part. The site is live, and the code lives in the client&rsquo;s private repository.'
          ]
        }
      ]
    }
  },
  {
    id: 'healthcare-strategy-institute',
    company: 'Built at Enqbator',
    title: 'Healthcare Strategy Institute',
    role: 'Software Developer, Enqbator',
    timeline: 'Mar 2026 – Present',
    status: PRIVATE_CLIENT_REPO,
    logoPath: 'src/assets/imgs/hcsiLogo.png',
    imagePath: 'src/assets/imgs/healthcareStrategy.png',
    type: 'ORGANIZATION WEBSITE',
    description: 'Built the Healthcare Strategy Institute site end to end, a public site that works alongside the client&rsquo;s e-commerce portal (built by teammates): homepage components, C#/.NET endpoints that pull sponsor, exhibitor and member profile data from the portal, and HubSpot embeds for forms/newsletter signup.',
    technologies: [
      { name: 'Sitefinity', icon: 'fa-solid fa-globe' },
      { name: 'C# / .NET', icon: 'fa-solid fa-code' },
      { name: 'Next.js', icon: 'fa-solid fa-code' },
      { name: 'React', icon: 'fa-brands fa-react' },
      { name: 'HubSpot', icon: 'fa-brands fa-hubspot' }
    ],
    links: [
      { text: 'Visit Healthcare Strategy Institute', url: 'https://www.healthcarestrategy.com/', icon: 'fa-solid fa-right-from-bracket' }
    ],
    caseStudy: {
      summary: 'I built the Healthcare Strategy Institute&rsquo;s public website end to end. It works alongside the client&rsquo;s e-commerce portal, which my teammates built.',
      sections: [
        {
          heading: 'Context',
          paragraphs: [
            'The Healthcare Strategy Institute runs the Forum for Healthcare Strategists. Its sponsors, exhibitors and members are managed in an e-commerce portal, and the public site has to show that same data rather than keep a second copy that drifts out of date.'
          ]
        },
        {
          heading: 'What I built',
          bullets: [
            'The public site end to end, including its homepage components.',
            'C#/.NET endpoints that pull sponsor, exhibitor and member profile data from the portal, so the public site shows what the portal holds.',
            'HubSpot embeds for forms and newsletter signup.'
          ]
        },
        {
          heading: 'Scope',
          paragraphs: [
            'The e-commerce portal was built by teammates. My endpoints read from it. The site is live, and the code lives in the client&rsquo;s private repository.'
          ]
        }
      ]
    }
  },
  {
    id: 'henry-ford-connect',
    company: 'Built at Enqbator',
    title: 'The Henry Ford Connect',
    role: 'Software Developer, Enqbator',
    timeline: 'Mar 2026 – Present',
    status: 'Live app · code in private client repo',
    logoPath: 'src/assets/imgs/henryFordLogo.png',
    imagePath: 'src/assets/imgs/henryFordConnect.png',
    type: 'ANDROID APP',
    description: 'The Android app for The Henry Ford museum. I rebuilt the app&rsquo;s login flow in Kotlin, restructuring its state management and error handling.',
    technologies: [
      { name: 'Kotlin', icon: 'fa-brands fa-android' },
      { name: 'Android', icon: 'fa-brands fa-android' }
    ],
    links: [
      { text: 'View on Google Play', url: 'https://play.google.com/store/apps/details?id=org.thehenryford.thf', icon: 'fa-brands fa-google-play' }
    ],
    caseStudy: {
      summary: 'The Henry Ford Connect is the museum&rsquo;s Android app for exploring artifacts, finding exhibits and planning a visit. My part was rebuilding its login flow in Kotlin.',
      sections: [
        {
          heading: 'Context',
          paragraphs: [
            'This was an existing client app already in visitors&rsquo; hands, with featured artifacts, location-aware exhibits, an indoor map and audio tours.'
          ]
        },
        {
          heading: 'What I built',
          bullets: [
            'Rebuilt the login flow in Kotlin.',
            'Restructured its state management.',
            'Reworked its error handling.'
          ]
        },
        {
          heading: 'Scope',
          paragraphs: [
            'My work covered the login flow. The rest of the app predates it. The app is live on Google Play, and the code lives in the client&rsquo;s private repository.'
          ]
        }
      ]
    }
  },
  {
    id: 'sturgis-bank',
    company: 'Built at Enqbator',
    title: 'Sturgis Bank',
    role: 'Software Developer, Enqbator',
    timeline: 'Mar 2026 – Present',
    status: PRIVATE_CLIENT_REPO,
    logoPath: 'src/assets/imgs/sturgisBankLogo.ico',
    imagePath: 'src/assets/imgs/sturgisBank.png',
    type: 'BANK WEBSITE',
    description: 'Built components, new pages and fixes for Sturgis Bank&rsquo;s website, a community bank with 18 branches in Southwest Michigan, including a tagging system for Knowledge Center articles that lets readers browse by topic.',
    technologies: [
      { name: 'Sitefinity', icon: 'fa-solid fa-globe' },
      { name: 'Next.js', icon: 'fa-solid fa-code' },
      { name: 'React', icon: 'fa-brands fa-react' },
      { name: 'TypeScript', icon: 'fa-solid fa-code' },
      { name: 'Sass', icon: 'fa-brands fa-sass' }
    ],
    links: [
      { text: 'Visit Sturgis Bank', url: 'https://www.sturgis.bank/', icon: 'fa-solid fa-right-from-bracket' }
    ],
    caseStudy: {
      summary: 'Sturgis Bank is a community bank with 18 branches in Southwest Michigan. On the Enqbator team, I built components, new pages and fixes for its website, including a tagging system for its Knowledge Center articles.',
      sections: [
        {
          heading: 'Context',
          paragraphs: [
            'The site runs on Sitefinity CMS with a Next.js/React renderer. Its Knowledge Center publishes articles for the bank&rsquo;s customers, and readers needed a way to find the ones on the topic they care about.'
          ]
        },
        {
          heading: 'What I built',
          bullets: [
            'A tagging system for Knowledge Center articles that lets readers browse by topic.',
            'Components and new pages for the site.',
            'Fixes across the site.'
          ]
        },
        {
          heading: 'Scope',
          paragraphs: [
            'This was a team build at Enqbator, and the work above is my part. The site is live, and the code lives in the client&rsquo;s private repository.'
          ]
        }
      ]
    }
  },
  {
    id: 'a8n-tools',
    company: 'Built at NiceGuyIT',
    title: 'a8n.tools',
    role: 'Software Engineering Intern, then Contractor, NiceGuyIT',
    timeline: 'May 2025 – Jan 2026',
    status: PRIVATE_REPO,
    logoPath: 'src/assets/imgs/a8nLogo.svg',
    imagePath: 'src/assets/imgs/a8nTools.png',
    type: 'SAAS TOOLKIT',
    description: 'Built the core of a8n.tools, a SaaS toolkit (bookmark manager, URL shortener) with Rust backend services, React/Vite frontend and PostgreSQL, routed behind a reverse proxy, including session-based auth with hashed passwords.',
    technologies: [
      { name: 'Rust', icon: 'fa-brands fa-rust' },
      { name: 'React + Vite', icon: 'fa-brands fa-react' },
      { name: 'PostgreSQL', icon: 'fa-solid fa-database' },
      { name: 'Tailwind', icon: 'fa-brands fa-tailwind-css' },
      { name: 'Docker', icon: 'fa-brands fa-docker' }
    ],
    links: [
      { text: 'Visit a8n.tools', url: 'https://a8n.tools/', icon: 'fa-solid fa-right-from-bracket' }
    ],
    caseStudy: {
      summary: 'a8n.tools is a SaaS toolkit with a bookmark manager and a URL shortener. I built its core: the Rust backend services, the React/Vite frontend, the PostgreSQL data layer and authentication.',
      sections: [
        {
          heading: 'The product',
          bullets: [
            '<span class="highlight">RustyLinks</span>: a bookmark manager with tagging, search and organization.',
            '<span class="highlight">RUS</span>: a URL shortener with QR code generation.'
          ]
        },
        {
          heading: 'What I built',
          bullets: [
            'Rust backend services for each tool, with PostgreSQL for storage.',
            'The React/Vite frontend.',
            'Routing behind a reverse proxy, so the separate services sit behind one site.',
            'Session-based auth with hashed passwords.'
          ]
        },
        {
          heading: 'Scope',
          paragraphs: [
            'I built this at NiceGuyIT, first as an intern and then as a contractor. The site is live, and the code lives in a private repository.'
          ]
        }
      ]
    }
  },
  {
    id: 'kool-tintz',
    company: 'Built at NiceGuyIT',
    title: 'Kool Tintz Window Tinting',
    role: 'Software Engineering Intern, then Contractor, NiceGuyIT',
    timeline: 'May 2025 – Jan 2026',
    status: PRIVATE_REPO,
    logoPath: 'src/assets/imgs/koolTintzLogo.png',
    imagePath: 'src/assets/imgs/koolTintz.png',
    type: 'BUSINESS WEBSITE',
    description: 'Built and launched the Kool Tintz window-tinting site (Ghost CMS, React, Docker), with on-page SEO for local search.',
    technologies: [
      { name: 'Ghost CMS', icon: 'fa-solid fa-ghost' },
      { name: 'React', icon: 'fa-brands fa-react' },
      { name: 'Docker', icon: 'fa-brands fa-docker' }
    ],
    links: [
      { text: 'Visit Kool Tintz', url: 'https://kooltintzwindowtinting.com/', icon: 'fa-solid fa-right-from-bracket' }
    ],
    caseStudy: {
      summary: 'A website for Kool Tintz, a car window tinting business in Murfreesboro, TN. I built and launched it with on-page SEO aimed at local search.',
      sections: [
        {
          heading: 'Context',
          paragraphs: [
            'A local service business gets most of its new customers from people searching nearby, so the site had to present the company&rsquo;s services clearly and be easy for search engines to find.'
          ]
        },
        {
          heading: 'What I built',
          bullets: [
            'The site on Ghost CMS, with a React front end.',
            'A Docker deployment.',
            'On-page SEO for local search.'
          ]
        },
        {
          heading: 'Scope',
          paragraphs: [
            'I built and launched it at NiceGuyIT. The site is live, and the code lives in a private repository.'
          ]
        }
      ]
    }
  }
  // Add more projects here by copying the structure above
];

export default projectsData;
