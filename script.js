const dashboardData = [
  {
    name: 'Admin',
    role: 'Core administration and project control',
    progress: 80,
    weight: 0.28,
    status: 'mature',
    icon: 'fa-solid fa-user-shield',
    pages: [
      'index.html',
      'users.html',
      'projects.html',
      'project-details.html',
      'new.html',
      'edit-user.html'
    ],
    modules: ['User management', 'Project list', 'Project details', 'Setup forms']
  },
  {
    name: 'Procurement',
    role: 'Planning, pipeline, contracts, and award flow',
    progress: 60,
    weight: 0.27,
    status: 'in-progress',
    icon: 'fa-solid fa-file-contract',
    pages: [
      'index.html',
      'award_contract.html',
      'contract-awards.html',
      'contract-details.html',
      'contract-management.html',
      'contracts.html',
      'pipeline-board.html',
      'pipeline-compliance.html',
      'pipeline-docs.html',
      'pipeline-logs.html',
      'pipeline-update.html',
      'pipeline-view.html',
      'pipeline.html',
      'plan.html',
      'projects.html',
      'start-plan.html',
      'start-procurement.html'
    ],
    modules: ['Planning', 'Pipeline tracking', 'Compliance', 'Contracts', 'Awards']
  },
  {
    name: 'Project Accountant',
    role: 'Payments, budget, bank accounts, and reconciliation',
    progress: 30,
    weight: 0.20,
    status: 'early',
    icon: 'fa-solid fa-calculator',
    pages: [
      'index.html',
      'bank-account-docs.html',
      'bank-account-edit.html',
      'bank-account-view.html',
      'bank-account-new.html',
      'bank-accounts.html',
      'bank-reconciliation.html',
      'budget.html',
      'payment-new.html',
      'payments.html'
    ],
    modules: ['Bank accounts', 'Reconciliation', 'Budget', 'Payments']
  },
  {
    name: 'Head PFMU',
    role: 'Leadership overview and executive supervision',
    progress: 18,
    weight: 0.10,
    status: 'early',
    icon: 'fa-solid fa-briefcase',
    pages: ['index.html'],
    modules: ['Executive dashboard']
  },
  {
    name: 'Project Coordinator',
    role: 'Project monitoring and operational coordination',
    progress: 20,
    weight: 0.07,
    status: 'early',
    icon: 'fa-solid fa-diagram-project',
    pages: ['index.html'],
    modules: ['Coordinator dashboard']
  },
  {
    name: 'Donor',
    role: 'External funding visibility and reporting view',
    progress: 15,
    weight: 0.04,
    status: 'early',
    icon: 'fa-solid fa-hand-holding-dollar',
    pages: ['index.html'],
    modules: ['Donor dashboard']
  },
  {
    name: 'Governor',
    role: 'High-level policy and oversight reporting',
    progress: 12,
    weight: 0.04,
    status: 'early',
    icon: 'fa-solid fa-landmark-dome',
    pages: ['index.html'],
    modules: ['Executive summary dashboard']
  }
];

const milestoneData = [
  {
    title: 'Foundation delivered',
    step: 'Phase 01',
    status: 'mature',
    note: 'Admin has reached advanced coverage and now provides a stable base for governance and control workflows.'
  },
  {
    title: 'Procurement visibly advancing',
    step: 'Phase 02',
    status: 'in-progress',
    note: 'Planning, pipeline, and contract handling give stakeholders enough depth to review real implementation progress.'
  },
  {
    title: 'Accounting expansion underway',
    step: 'Phase 03',
    status: 'early',
    note: 'Bank account, reconciliation, payment, and budget pages establish the accounting module direction but still need broader completion.'
  },
  {
    title: 'Stakeholder dashboards opening up',
    step: 'Phase 04',
    status: 'early',
    note: 'Head PFMU, Coordinator, Donor, and Governor dashboards have entry pages ready and can be shown as next active implementation fronts.'
  }
];

const dashboardGrid = document.getElementById('dashboardGrid');
const procurementPageList = document.getElementById('procurementPageList');
const timelineList = document.getElementById('timelineList');
const themeToggle = document.querySelector('[data-theme-toggle]');
const root = document.documentElement;

function setTheme(theme) {
  root.setAttribute('data-theme', theme);
  if (!themeToggle) return;
  themeToggle.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
  themeToggle.innerHTML = theme === 'dark'
    ? '<i class="fa-regular fa-sun"></i>'
    : '<i class="fa-regular fa-moon"></i>';
}

(function initTheme() {
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  setTheme(prefersDark ? 'dark' : 'light');
})();

themeToggle?.addEventListener('click', () => {
  const nextTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  setTheme(nextTheme);
});

function statusLabel(status) {
  if (status === 'mature') return 'Advanced';
  if (status === 'in-progress') return 'Active';
  return 'Early stage';
}

function createDashboardCard(dashboard) {
  const article = document.createElement('article');
  article.className = 'dashboard-card card';
  article.setAttribute('data-testid', `card-dashboard-${dashboard.name.toLowerCase().replace(/\s+/g, '-')}`);

  article.innerHTML = `
    <div class="dashboard-card-head">
      <div>
        <span class="section-kicker">${dashboard.name} dashboard</span>
        <h3 class="dashboard-name">${dashboard.name}</h3>
        <p class="dashboard-role">${dashboard.role}</p>
      </div>
      <div class="dashboard-meta">
        <span class="status-pill ${dashboard.status}">${statusLabel(dashboard.status)}</span>
        <strong class="percentage-display" data-testid="text-progress-${dashboard.name.toLowerCase().replace(/\s+/g, '-')}">${dashboard.progress}%</strong>
      </div>
    </div>
    <div class="progress-wrap">
      <div class="progress-bar" aria-label="${dashboard.name} progress">
        <span style="width:${dashboard.progress}%"></span>
      </div>
      <div class="progress-meta">
        <span><i class="${dashboard.icon}"></i> ${dashboard.modules.length} tracked areas</span>
        <span>${dashboard.pages.length} page${dashboard.pages.length > 1 ? 's' : ''} listed</span>
      </div>
    </div>
    <div class="module-tag-wrap">
      ${dashboard.modules.map(module => `<div class="module-tag"><i class="fa-solid fa-check"></i><span>${module}</span></div>`).join('')}
    </div>
    <div class="page-list">
      ${dashboard.pages.slice(0, 5).map(page => `<div class="page-item"><i class="fa-regular fa-file-lines"></i><span>${page}</span></div>`).join('')}
      ${dashboard.pages.length > 5 ? `<div class="page-item"><i class="fa-solid fa-ellipsis"></i><span>+${dashboard.pages.length - 5} additional page${dashboard.pages.length - 5 > 1 ? 's' : ''}</span></div>` : ''}
    </div>
  `;

  dashboardGrid.appendChild(article);
}

function renderProcurementPages() {
  const procurement = dashboardData.find(item => item.name === 'Procurement');
  if (!procurement) return;

  procurement.pages.forEach((page) => {
    const row = document.createElement('div');
    row.className = 'page-item';
    row.setAttribute('data-testid', `page-procurement-${page.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}`);
    row.innerHTML = `<i class="fa-regular fa-file-code"></i><span>${page}</span>`;
    procurementPageList.appendChild(row);
  });

  const bar = document.getElementById('procurementProgressBar');
  const text = document.getElementById('procurementCompletionText');
  if (bar) bar.style.width = `${procurement.progress}%`;
  if (text) text.textContent = `${procurement.progress}%`;
}

function renderMilestones() {
  milestoneData.forEach((item, index) => {
    const article = document.createElement('article');
    article.className = 'timeline-item card';
    article.setAttribute('data-testid', `milestone-${index + 1}`);
    article.innerHTML = `
      <div class="timeline-item-head">
        <div>
          <span class="timeline-step">${item.step}</span>
          <h3>${item.title}</h3>
        </div>
        <span class="status-pill ${item.status}">${statusLabel(item.status)}</span>
      </div>
      <p class="timeline-note">${item.note}</p>
    `;
    timelineList.appendChild(article);
  });
}

function updateSummary() {
  const totalProgress = Math.round(dashboardData.reduce((sum, item) => sum + (item.progress * (item.weight || 0)), 0));
  const totalPages = dashboardData.reduce((sum, item) => sum + item.pages.length, 0);
  const matureCount = dashboardData.filter(item => item.progress >= 70).length;
  const activeCount = dashboardData.filter(item => item.progress >= 40 && item.progress < 70).length;
  const earlyCount = dashboardData.filter(item => item.progress < 40).length;

  document.getElementById('overallProgressText').textContent = `${totalProgress}%`;
  document.getElementById('overallRingText').textContent = `${totalProgress}%`;
  document.getElementById('completedPageCount').textContent = `${totalPages}`;
  document.getElementById('statPages').textContent = `${totalPages}`;
  document.getElementById('dashboardCount').textContent = `${dashboardData.length}`;
  document.getElementById('statDashboards').textContent = `${dashboardData.length}`;
  document.getElementById('matureModuleCount').textContent = `${matureCount}`;
  document.getElementById('activeModuleCount').textContent = `${activeCount}`;
  document.getElementById('earlyModuleCount').textContent = `${earlyCount}`;

  const overallRing = document.getElementById('overallRing');
  if (overallRing) {
    const circumference = 326.72;
    const offset = circumference - (totalProgress / 100) * circumference;
    overallRing.style.strokeDashoffset = `${offset}`;
  }

  const statusPill = document.getElementById('statusPill');
  if (statusPill) {
    const overallState = totalProgress >= 70 ? 'mature' : totalProgress >= 40 ? 'in-progress' : 'early';
    statusPill.className = `status-pill ${overallState}`;
    statusPill.textContent = statusLabel(overallState);
  }
}

function init() {
  dashboardData.forEach(createDashboardCard);
  renderProcurementPages();
  renderMilestones();
  updateSummary();
}

init();