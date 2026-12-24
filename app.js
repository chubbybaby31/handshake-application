const stages = ['All', 'Saved', 'Applied', 'Interviewing', 'Hired', 'Declined'];
const storageKey = 'my-jobs-next-steps-v1';
const day = (offset = 0) => {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()]
    .map(value => String(value).padStart(2, '0')).join('-');
};
const formatDate = value => new Intl.DateTimeFormat('en-US', {
  month: 'short', day: 'numeric'
}).format(new Date(value + 'T12:00:00'));

const jobs = [
  { id: 'canopy', company: 'Canopy Circuit', mark: 'CC', tone: 'green', role: 'Software Engineering Intern', location: 'Austin, TX', stage: 'Interviewing', updated: day(-1) },
  { id: 'alder', company: 'Alder Grid', mark: 'AG', tone: 'lavender', role: 'Backend Engineering Intern', location: 'Remote', stage: 'Applied', updated: day(-3) },
  { id: 'bluejay', company: 'Bluejay Systems', mark: 'BS', tone: 'blue', role: 'Platform Engineering Intern', location: 'Seattle, WA', stage: 'Applied', updated: day(-4) },
  { id: 'sundial', company: 'Sundial Works', mark: 'SW', tone: 'peach', role: 'Product Engineering Intern', location: 'New York, NY', stage: 'Saved', updated: day(-6) },
  { id: 'birch', company: 'Birch Harbor Labs', mark: 'BH', tone: 'green', role: 'Data Engineering Intern', location: 'Boston, MA', stage: 'Applied', updated: day(-8) },
  { id: 'cobalt', company: 'Cobalt Finch', mark: 'CF', tone: 'lavender', role: 'Frontend Engineering Intern', location: 'Remote', stage: 'Declined', updated: day(-14) }
];

const seedSteps = {
  canopy: { task: 'Prepare two project walkthroughs', due: day(2), completed: false },
  bluejay: { task: 'Follow up with Rowan Vale', due: day(-1), completed: false },
  birch: { task: 'Review the team’s public projects', due: day(12), completed: false }
};

const byId = id => document.getElementById(id);
const rows = byId('rows');
const editor = byId('editor');
const form = byId('step-form');
const task = byId('task');
const due = byId('due');
const storageNote = byId('storage-note');
let stage = 'All';
let dueOnly = false;
let newestFirst = true;
let currentJob;
let steps = loadSteps();

function loadSteps() {
  try {
    const raw = localStorage.getItem(storageKey);
    return raw ? JSON.parse(raw) ?? seedSteps : seedSteps;
  } catch {
    storageNote.textContent = 'Saved steps could not be loaded. Example steps are shown.';
    storageNote.hidden = false;
    return seedSteps;
  }
}

function element(tag, className, value) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (value !== undefined) node.textContent = value;
  return node;
}

function isDueSoon(step) {
  return Boolean(step && !step.completed && step.due <= day(7));
}

function dueLabel(step) {
  if (step.completed) return 'Complete';
  if (step.due < day()) return 'Overdue · ' + formatDate(step.due);
  if (step.due === day()) return 'Due today';
  return 'Due ' + formatDate(step.due);
}

function renderRow(job) {
  const row = element('tr');
  const role = element('td', 'role-column');
  const identity = element('div', 'job-cell');
  const tile = element('span', 'tile', job.mark);
  tile.dataset.tone = job.tone;
  tile.setAttribute('aria-hidden', 'true');
  const name = element('div');
  name.append(element('strong', '', job.role), element('small', '', job.company));
  identity.append(tile, name);
  role.append(identity);

  const status = element('td', 'status-column');
  const badge = element('span', 'status', job.stage);
  badge.dataset.stage = job.stage;
  status.append(badge);

  const next = element('td', 'step-column');
  const step = steps[job.id];
  const button = element('button', 'step', step ? step.task : '+ Add next step');
  button.type = 'button';
  button.dataset.job = job.id;
  button.setAttribute('aria-label', (step ? 'Open next step for ' : 'Add next step for ') + job.company);
  if (step) {
    const date = element('small', '', dueLabel(step));
    date.dataset.overdue = !step.completed && step.due < day();
    button.dataset.completed = step.completed;
    button.append(date);
  }
  button.addEventListener('click', () => openEditor(job));
  next.append(button);

  row.append(role, element('td', 'location-column', job.location),
    element('td', 'updated-column', formatDate(job.updated)), status, next);
  return row;
}

function render() {
  const query = byId('search').value.trim().toLowerCase();
  const matching = jobs.filter(job => {
    const matchesStatus = stage === 'All' || job.stage === stage;
    const matchesQuery = (job.company + ' ' + job.role).toLowerCase().includes(query);
    return matchesStatus && matchesQuery && (!dueOnly || isDueSoon(steps[job.id]));
  });
  matching.sort((a, b) => newestFirst ? b.updated.localeCompare(a.updated) : a.updated.localeCompare(b.updated));
  rows.replaceChildren(...matching.map(renderRow));
  const count = jobs.filter(job => isDueSoon(steps[job.id])).length;
  byId('due-count').textContent = count;
  byId('due-toggle').setAttribute('aria-pressed', String(dueOnly));
  byId('next-copy').textContent = 'Review overdue steps and steps due in the next 7 days.';
  byId('results').textContent = matching.length + (matching.length === 1 ? ' job' : ' jobs');
  byId('empty').hidden = matching.length !== 0;
  byId('empty-copy').textContent = dueOnly ? 'No matching jobs have a next step due soon.' : 'Try another search or job status.';
  byId('updated-heading').setAttribute('aria-sort', newestFirst ? 'descending' : 'ascending');
  byId('direction').textContent = newestFirst ? '↓' : '↑';
  for (const button of byId('stages').children) {
    button.setAttribute('aria-pressed', String(button.textContent === stage));
  }
}

function openEditor(job) {
  currentJob = job;
  const step = steps[job.id];
  form.reset();
  task.setCustomValidity('');
  byId('editor-title').textContent = step ? 'Edit next step' : 'Add next step';
  byId('job-context').textContent = job.company + ' · ' + job.role;
  task.value = step?.task ?? '';
  due.value = step?.due ?? day(7);
  byId('remove').hidden = !step;
  byId('complete').hidden = !step || step.completed;
  byId('reopen').hidden = !step?.completed;
  editor.showModal();
  task.focus();
}

function updateStep(step, message) {
  const jobId = currentJob.id;
  steps = { ...steps };
  if (step) steps[jobId] = step;
  else delete steps[jobId];
  try {
    localStorage.setItem(storageKey, JSON.stringify(steps));
    storageNote.hidden = true;
  } catch {
    storageNote.textContent = 'Changes will last until you leave this page. Browser storage is unavailable.';
    storageNote.hidden = false;
  }
  editor.close();
  render();
  (rows.querySelector('[data-job="' + jobId + '"]') ?? byId('due-toggle')).focus();
  byId('notice').textContent = message;
}

for (const label of stages) {
  const button = element('button', '', label);
  button.type = 'button';
  button.addEventListener('click', () => { stage = label; render(); });
  byId('stages').append(button);
}
byId('due-toggle').addEventListener('click', () => { dueOnly = !dueOnly; render(); });
byId('sort').addEventListener('click', () => { newestFirst = !newestFirst; render(); });
byId('search').addEventListener('input', render);
byId('clear').addEventListener('click', () => {
  stage = 'All';
  dueOnly = false;
  byId('search').value = '';
  render();
  byId('search').focus();
});
task.addEventListener('input', () => task.setCustomValidity(''));
form.addEventListener('submit', event => {
  event.preventDefault();
  const text = task.value.trim();
  if (!text) {
    task.setCustomValidity('Enter a next step.');
    task.reportValidity();
    return;
  }
  updateStep({ task: text, due: due.value, completed: steps[currentJob.id]?.completed ?? false }, 'Next step saved.');
});
byId('complete').addEventListener('click', () => updateStep({ ...steps[currentJob.id], completed: true }, 'Next step marked complete.'));
byId('reopen').addEventListener('click', () => updateStep({ ...steps[currentJob.id], completed: false }, 'Next step reopened.'));
byId('remove').addEventListener('click', () => updateStep(null, 'Next step removed.'));
for (const button of [byId('cancel'), editor.querySelector('.close')]) {
  button.addEventListener('click', () => editor.close());
}
render();
