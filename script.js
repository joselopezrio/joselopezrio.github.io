const skills = [
  { name: 'Azure', category: 'cloud', icon: 'Azure.png', detail: 'Azure infrastructure and landing zone work are central to my current platform engineering role at Zurich Insurance.' },
  { name: 'AWS', category: 'cloud', icon: 'aws.png', detail: 'I have worked on cloud integrations and security solutions across AWS and Azure.' },
  { name: 'Kubernetes', category: 'cloud', icon: 'k-logo.png', detail: 'I have designed delivery pipelines and cloud-native solutions for microservices running in Kubernetes clusters.' },
  { name: 'Docker', category: 'cloud', icon: 'docker.png', detail: 'Container tooling is part of my cloud-native delivery toolkit.' },
  { name: 'Helm', category: 'cloud', icon: 'helm.png', detail: 'Helm is part of my Kubernetes and application deployment toolkit.' },
  { name: 'Network architecture', category: 'cloud', icon: 'networking.jpg', detail: 'I apply infrastructure and network architecture thinking to scalable cloud platforms.' },
  { name: 'Terraform', category: 'delivery', icon: 'terraform.png', detail: 'Infrastructure as Code supports repeatable provisioning and maintenance of cloud environments.' },
  { name: 'Azure DevOps', category: 'delivery', icon: 'ADO.png', detail: 'Azure DevOps is one of the delivery platforms in my CI/CD toolkit.' },
  { name: 'Jenkins', category: 'delivery', icon: 'Jenkins.png', detail: 'I use CI/CD concepts and tools such as Jenkins to automate software delivery.' },
  { name: 'Spinnaker', category: 'delivery', icon: 'Spinnaker.png', detail: 'Spinnaker is among the deployment tools in my professional toolkit.' },
  { name: 'Ansible', category: 'delivery', icon: 'ansible.png', detail: 'Configuration automation helps make infrastructure operations more consistent.' },
  { name: 'Python', category: 'code', icon: 'python.png', detail: 'I use Python for automation scripts and cloud workflows.' },
  { name: 'Bash', category: 'code', icon: 'bash.png', detail: 'Shell scripting supports platform operations and repeatable workflows.' },
  { name: 'PowerShell', category: 'code', icon: 'powershell.png', detail: 'PowerShell is part of my automation toolkit, especially in Microsoft environments.' },
  { name: 'SQL', category: 'code', icon: 'sql.png', detail: 'My cloud engineering work includes managing Azure SQL database services.' },
  { name: 'Java', category: 'code', icon: 'java.png', detail: 'Java is part of my broader software development toolkit.' },
  { name: 'C', category: 'code', icon: 'C.png', detail: 'C is part of my programming background.' },
  { name: 'C#', category: 'code', icon: 'Calm.png', detail: 'C# is part of my programming background.' },
  { name: 'Kafka', category: 'code', icon: 'kafka.png', detail: 'Kafka is among the data and integration technologies in my toolkit.' },
  { name: 'Apigee', category: 'code', icon: 'apigee.png', detail: 'Apigee is among the API and integration technologies in my toolkit.' },
  { name: 'Elasticsearch', category: 'security', icon: 'elasticsearch.png', detail: 'I worked with Elasticsearch while operating Linux-based security solutions at Wazuh.' },
  { name: 'Kibana', category: 'security', icon: 'kibana.png', detail: 'Kibana supported monitoring and analysis in my security engineering work.' },
  { name: 'Cybersecurity', category: 'security', icon: 'cybersecurity.png', detail: 'My security engineering background informs how I design and operate cloud platforms.' },
  { name: 'Generative AI', category: 'security', icon: 'ai.jpg', detail: 'I explore AI-assisted automation, observability and incident response for cloud operations.' }
];

const grid = document.querySelector('#skills-grid');
const search = document.querySelector('#skill-search');
const filters = [...document.querySelectorAll('.filter-button')];
const resultsCount = document.querySelector('#results-count');
const emptyState = document.querySelector('#empty-state');
const detail = document.querySelector('#skill-detail');
let activeFilter = 'all';
let selectedSkill = null;

function renderSkills() {
  const query = search.value.trim().toLocaleLowerCase();
  const matches = skills.filter(skill => (activeFilter === 'all' || skill.category === activeFilter) && skill.name.toLocaleLowerCase().includes(query));
  grid.replaceChildren();
  for (const skill of matches) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'skill-tile';
    button.setAttribute('aria-label', `Learn about ${skill.name}`);
    button.setAttribute('aria-pressed', String(selectedSkill === skill.name));
    if (selectedSkill === skill.name) button.classList.add('is-selected');
    const icon = document.createElement('img');
    icon.src = `assets/${skill.icon}`;
    icon.alt = '';
    icon.loading = 'lazy';
    const name = document.createElement('span');
    name.textContent = skill.name;
    button.append(icon, name);
    button.addEventListener('click', () => showSkill(skill));
    grid.append(button);
  }
  resultsCount.textContent = `${matches.length} ${matches.length === 1 ? 'skill' : 'skills'} shown`;
  emptyState.hidden = matches.length > 0;
  if (!matches.some(skill => skill.name === selectedSkill)) closeDetail();
}

function showSkill(skill) {
  selectedSkill = skill.name;
  document.querySelector('#detail-title').textContent = skill.name;
  document.querySelector('#detail-description').textContent = skill.detail;
  detail.hidden = false;
  grid.querySelectorAll('.skill-tile').forEach(tile => {
    const selected = tile.querySelector('span').textContent === skill.name;
    tile.classList.toggle('is-selected', selected);
    tile.setAttribute('aria-pressed', String(selected));
  });
  detail.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'nearest' });
}

function closeDetail() {
  selectedSkill = null;
  detail.hidden = true;
  grid.querySelectorAll('.skill-tile').forEach(tile => {
    tile.classList.remove('is-selected');
    tile.setAttribute('aria-pressed', 'false');
  });
}

filters.forEach(button => button.addEventListener('click', () => {
  activeFilter = button.dataset.filter;
  filters.forEach(filter => {
    const active = filter === button;
    filter.classList.toggle('is-active', active);
    filter.setAttribute('aria-pressed', String(active));
  });
  renderSkills();
}));
search.addEventListener('input', renderSkills);
document.querySelector('#detail-close').addEventListener('click', closeDetail);
renderSkills();

const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#site-nav');
menuToggle.addEventListener('click', () => {
  const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!expanded));
  menuToggle.setAttribute('aria-label', expanded ? 'Open navigation' : 'Close navigation');
  nav.classList.toggle('is-open', !expanded);
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('is-open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation');
}));
document.querySelector('#year').textContent = new Date().getFullYear();
