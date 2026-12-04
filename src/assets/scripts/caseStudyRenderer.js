import projectsData from './projectsData.js';

// Renders case-study.html?project=<id> from the project's `caseStudy` entry.

const renderSection = (section) => `
  <section class="case-study__section">
    <h2>${section.heading}</h2>
    ${(section.paragraphs || []).map(p => `<p>${p}</p>`).join('')}
    ${section.bullets ? `<ul>${section.bullets.map(b => `<li>${b}</li>`).join('')}</ul>` : ''}
  </section>
`;

const renderLink = (link) =>
  `<a href="${link.url}" target="_blank" rel="noopener noreferrer"><i class="${link.icon}"></i> ${link.text}</a>`;

const renderNotFound = (container) => {
  container.innerHTML = `
    <div class="case-study__missing">
      <h1>Case study not found</h1>
      <p><a href="index.html#projects">Back to all projects</a></p>
    </div>
  `;
};

const render = () => {
  const container = document.getElementById('case-study');
  const id = new URLSearchParams(window.location.search).get('project');
  const studies = projectsData.filter(p => p.caseStudy);
  const index = studies.findIndex(p => p.id === id);

  if (index === -1) {
    renderNotFound(container);
    return;
  }

  const project = studies[index];
  const next = studies[(index + 1) % studies.length];
  document.title = `${project.title} | Case Study | Samuel Hunt`;

  container.innerHTML = `
    <header class="case-study__hero">
      <div class="case-study__heading">
        <img src="${project.logoPath}" alt="" class="case-study__logo">
        <div>
          <span class="case-study__type">${project.type}</span>
          <h1 class="case-study__title">${project.title}</h1>
        </div>
      </div>
      <p class="case-study__summary">${project.caseStudy.summary}</p>

      <dl class="case-study__meta">
        <div><dt>Role</dt><dd>${project.role}</dd></div>
        <div><dt>Timeline</dt><dd>${project.timeline}</dd></div>
        <div><dt>Status</dt><dd>${project.status}</dd></div>
        <div><dt>Stack</dt><dd>${project.technologies.map(t => t.name).join(', ')}</dd></div>
      </dl>

      <div class="case-study__links">${project.links.map(renderLink).join('')}</div>
    </header>

    <figure class="case-study__image">
      <img src="${project.imagePath}" alt="${project.title} screenshot">
    </figure>

    <article class="case-study__body">
      ${project.caseStudy.sections.map(renderSection).join('')}
    </article>

    <footer class="case-study__footer">
      <a href="index.html#projects"><i class="fa-solid fa-arrow-left"></i> All projects</a>
      ${next.id !== project.id
        ? `<a href="case-study.html?project=${next.id}">Next: ${next.title} <i class="fa-solid fa-arrow-right"></i></a>`
        : ''}
    </footer>
  `;
};

document.addEventListener('DOMContentLoaded', render);
