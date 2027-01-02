# Project: Student-Task-Manager
**Path:** `C:/Users/New/Desktop/hw dba/hosting/Student-Task-Manager`
## 📂 Structure
```text
📂 Student-Task-Manager/
    📂 .github/
        📂 workflows/
            📄 pages.yml
    📂 frontend/
        📂 assets/
        📂 css/
            📄 style.css
        📂 js/
            📄 app.js
        📄 index.html
    📄 README.md
    📄 Student-Task-Manager_AI.md
```

## 💻 Code

### File: `README.md`
```markdown

```

### File: `frontend/index.html`
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Student Task Manager - Organize your academic life">
    <title>StudyFlow | Student Task Manager</title>

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">

    <link rel="stylesheet" href="css/style.css">
</head>
<body>

    <div class="app-container">

        <aside class="sidebar">
            <div class="logo">
                <div class="logo-icon">S</div>
                <span>StudyFlow</span>
            </div>

            <div class="sidebar-section">
                <p class="section-label">MENU</p>

                <a href="#" class="nav-link active" data-page="dashboard">
                    <span>▦</span> Dashboard
                </a>

                <a href="#" class="nav-link" data-page="tasks">
                    <span>✓</span> My Tasks
                </a>

                <a href="#" class="nav-link" data-page="calendar">
                    <span>▣</span> Calendar
                </a>
            </div>

            <div class="sidebar-bottom">
                <div class="profile">
                    <div class="avatar">ST</div>
                    <div>
                        <strong>Student</strong>
                        <small>My Workspace</small>
                    </div>
                </div>
            </div>
        </aside>

        <main class="main-content">

            <header class="topbar">
                <div>
                    <p class="welcome">Welcome back 👋</p>
                    <h1>My Dashboard</h1>
                </div>

                <div class="topbar-actions">
                    <button id="themeToggle" class="icon-button" title="Toggle theme">☾</button>
                    <button class="add-button" id="openTaskModal">+ Add New Task</button>
                </div>
            </header>

            <section class="stats-grid">

                <div class="stat-card">
                    <div class="stat-icon purple">▦</div>
                    <p>Total Tasks</p>
                    <h2 id="totalTasks">0</h2>
                    <small>All your tasks</small>
                </div>

                <div class="stat-card">
                    <div class="stat-icon orange">◷</div>
                    <p>Pending Tasks</p>
                    <h2 id="pendingTasks">0</h2>
                    <small>Waiting to be completed</small>
                </div>

                <div class="stat-card">
                    <div class="stat-icon green">✓</div>
                    <p>Completed Tasks</p>
                    <h2 id="completedTasks">0</h2>
                    <small>Great progress!</small>
                </div>

                <div class="stat-card">
                    <div class="stat-icon red">!</div>
                    <p>High Priority</p>
                    <h2 id="highTasks">0</h2>
                    <small>Needs your attention</small>
                </div>

            </section>

            <section class="tasks-section">

                <div class="section-heading">
                    <div>
                        <h2>My Tasks</h2>
                        <p>Manage and track your academic activities.</p>
                    </div>

                    <input type="search" id="searchInput" placeholder="Search tasks...">
                </div>

                <div class="filters">
                    <button class="filter-btn active" data-filter="all">All Tasks</button>
                    <button class="filter-btn" data-filter="pending">Pending</button>
                    <button class="filter-btn" data-filter="completed">Completed</button>
                </div>

                <div id="tasksContainer" class="tasks-grid"></div>

                <div id="emptyState" class="empty-state">
                    <div class="empty-icon">📝</div>
                    <h3>No tasks found</h3>
                    <p>Add your first task and start organizing your studies.</p>
                    <button class="add-button" id="emptyAddButton">+ Create Task</button>
                </div>

            </section>

        </main>
    </div>

    <div class="modal-overlay" id="taskModal">
        <div class="modal">
            <div class="modal-header">
                <div>
                    <h2 id="modalTitle">Create New Task</h2>
                    <p>Fill in the task information below.</p>
                </div>
                <button id="closeModal" class="close-button">×</button>
            </div>

            <form id="taskForm">

                <input type="hidden" id="taskId">

                <label for="taskTitle">Task Title</label>
                <input type="text" id="taskTitle" placeholder="e.g. Complete Database Assignment" required>

                <label for="taskSubject">Subject</label>
                <input type="text" id="taskSubject" placeholder="e.g. Database Systems" required>

                <div class="form-row">
                    <div>
                        <label for="taskDate">Due Date</label>
                        <input type="date" id="taskDate" required>
                    </div>

                    <div>
                        <label for="taskPriority">Priority</label>
                        <select id="taskPriority">
                            <option value="low">Low</option>
                            <option value="medium" selected>Medium</option>
                            <option value="high">High</option>
                        </select>
                    </div>
                </div>

                <label for="taskDescription">Description</label>
                <textarea id="taskDescription" rows="3" placeholder="Task details..."></textarea>

                <button type="submit" class="add-button submit-button">Save Task</button>

            </form>
        </div>
    </div>

    <script src="js/app.js"></script>
</body>
</html>
```

### File: `frontend/css/style.css`
```css
:root {
    --primary: #6658e8;
    --primary-light: #f0efff;
    --background: #f7f8fc;
    --surface: #ffffff;
    --text: #20243a;
    --muted: #8b90a5;
    --border: #eceef4;
    --sidebar-width: 245px;
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'Inter', sans-serif;
    background: var(--background);
    color: var(--text);
    transition: background .3s, color .3s;
}

button, input, select, textarea {
    font: inherit;
}

button {
    cursor: pointer;
    border: none;
}

.app-container {
    min-height: 100vh;
}

.sidebar {
    width: var(--sidebar-width);
    background: var(--surface);
    border-right: 1px solid var(--border);
    position: fixed;
    inset: 0 auto 0 0;
    padding: 30px 20px;
    display: flex;
    flex-direction: column;
    z-index: 10;
}

.logo {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 21px;
    font-weight: 800;
    margin-bottom: 55px;
}

.logo-icon {
    background: var(--primary);
    color: white;
    width: 39px;
    height: 39px;
    border-radius: 12px;
    display: grid;
    place-items: center;
}

.section-label {
    color: var(--muted);
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 1.3px;
    margin-bottom: 15px;
}

.nav-link {
    display: flex;
    gap: 14px;
    align-items: center;
    padding: 14px;
    margin-bottom: 8px;
    color: var(--muted);
    text-decoration: none;
    border-radius: 10px;
    font-size: 14px;
    font-weight: 600;
    transition: .2s;
}

.nav-link:hover, .nav-link.active {
    background: var(--primary-light);
    color: var(--primary);
}

.sidebar-bottom {
    margin-top: auto;
}

.profile {
    display: flex;
    gap: 12px;
    align-items: center;
    border-top: 1px solid var(--border);
    padding-top: 22px;
}

.avatar {
    background: #e9e5ff;
    color: var(--primary);
    width: 40px;
    height: 40px;
    display: grid;
    place-items: center;
    border-radius: 50%;
    font-weight: 700;
}

.profile strong, .profile small {
    display: block;
    font-size: 13px;
}

.profile small {
    color: var(--muted);
    margin-top: 4px;
}

.main-content {
    margin-left: var(--sidebar-width);
    padding: 38px 45px;
    max-width: 1700px;
}

.topbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 35px;
}

.welcome {
    color: var(--muted);
    font-size: 13px;
    margin-bottom: 8px;
}

h1 {
    font-size: 28px;
}

.topbar-actions {
    display: flex;
    gap: 12px;
}

.add-button {
    background: var(--primary);
    color: white;
    padding: 13px 20px;
    border-radius: 9px;
    font-weight: 600;
    font-size: 13px;
    transition: .2s;
}

.add-button:hover {
    background: #5042cf;
    transform: translateY(-2px);
}

.icon-button {
    width: 43px;
    border-radius: 9px;
    background: var(--surface);
    color: var(--text);
    border: 1px solid var(--border);
    font-size: 20px;
}

.stats-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
    margin-bottom: 40px;
}

.stat-card {
    background: var(--surface);
    padding: 23px;
    border: 1px solid var(--border);
    border-radius: 14px;
}

.stat-icon {
    width: 40px;
    height: 40px;
    border-radius: 11px;
    display: grid;
    place-items: center;
    font-size: 19px;
    margin-bottom: 20px;
}

.purple { background: #efedff; color: #6658e8; }
.orange { background: #fff3e6; color: #f39b42; }
.green { background: #e8f8ef; color: #39ae73; }
.red { background: #ffeded; color: #ed6666; }

.stat-card p {
    color: var(--muted);
    font-size: 13px;
    margin-bottom: 9px;
}

.stat-card h2 {
    font-size: 29px;
    margin-bottom: 7px;
}

.stat-card small {
    color: var(--muted);
    font-size: 11px;
}

.tasks-section {
    background: var(--surface);
    padding: 28px;
    border-radius: 15px;
    border: 1px solid var(--border);
}

.section-heading {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 15px;
    margin-bottom: 25px;
}

.section-heading h2 {
    font-size: 19px;
    margin-bottom: 7px;
}

.section-heading p {
    color: var(--muted);
    font-size: 12px;
}

#searchInput {
    width: 220px;
    padding: 12px;
    border: 1px solid var(--border);
    background: var(--background);
    border-radius: 8px;
    outline: none;
    color: var(--text);
}

.filters {
    display: flex;
    gap: 10px;
    margin-bottom: 25px;
    flex-wrap: wrap;
}

.filter-btn {
    background: transparent;
    color: var(--muted);
    padding: 10px 15px;
    border-radius: 8px;
    font-size: 12px;
    font-weight: 600;
}

.filter-btn.active {
    background: var(--primary-light);
    color: var(--primary);
}

.tasks-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 15px;
}

.task-card {
    border: 1px solid var(--border);
    padding: 20px;
    border-radius: 12px;
    transition: .2s;
}

.task-card:hover {
    border-color: var(--primary);
    transform: translateY(-2px);
}

.task-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 15px;
    gap: 10px;
}

.task-subject {
    color: var(--primary);
    font-size: 11px;
    font-weight: 700;
}

.priority {
    font-size: 10px;
    padding: 6px 10px;
    border-radius: 20px;
    font-weight: 700;
    text-transform: capitalize;
}

.priority.high { background: #ffeded; color: #e65b5b; }
.priority.medium { background: #fff3e6; color: #e59639; }
.priority.low { background: #e8f8ef; color: #35a66b; }

.task-card h3 {
    font-size: 15px;
    margin-bottom: 9px;
}

.task-card > p {
    color: var(--muted);
    font-size: 12px;
    line-height: 1.6;
    margin-bottom: 18px;
}

.task-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-top: 1px solid var(--border);
    padding-top: 15px;
    gap: 8px;
}

.task-date {
    font-size: 11px;
    color: var(--muted);
}

.task-actions {
    display: flex;
    gap: 7px;
}

.task-actions button {
    padding: 7px 9px;
    border-radius: 6px;
    background: var(--background);
    color: var(--text);
    font-size: 11px;
}

.task-actions .complete-btn {
    color: #299c66;
}

.empty-state {
    display: none;
    text-align: center;
    padding: 55px 15px;
}

.empty-icon {
    font-size: 40px;
    margin-bottom: 15px;
}

.empty-state h3 {
    margin-bottom: 10px;
}

.empty-state p {
    color: var(--muted);
    font-size: 13px;
    margin-bottom: 20px;
}

.modal-overlay {
    display: none;
    position: fixed;
    inset: 0;
    background: rgba(20, 20, 40, .55);
    z-index: 100;
    justify-content: center;
    align-items: center;
    padding: 15px;
}

.modal-overlay.show {
    display: flex;
}

.modal {
    width: 100%;
    max-width: 510px;
    max-height: 90vh;
    overflow-y: auto;
    background: var(--surface);
    border-radius: 16px;
    padding: 28px;
}

.modal-header {
    display: flex;
    justify-content: space-between;
    margin-bottom: 25px;
}

.modal-header h2 {
    font-size: 19px;
    margin-bottom: 7px;
}

.modal-header p {
    font-size: 12px;
    color: var(--muted);
}

.close-button {
    background: transparent;
    color: var(--muted);
    font-size: 27px;
}

#taskForm label {
    display: block;
    font-size: 12px;
    font-weight: 600;
    margin: 17px 0 8px;
}

#taskForm input, #taskForm select, #taskForm textarea {
    width: 100%;
    padding: 12px;
    border: 1px solid var(--border);
    background: var(--background);
    color: var(--text);
    border-radius: 8px;
    outline: none;
    font-size: 13px;
}

#taskForm input:focus, #taskForm select:focus, #taskForm textarea:focus {
    border-color: var(--primary);
}

.form-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 15px;
}

.submit-button {
    width: 100%;
    margin-top: 25px;
}

body.dark {
    --background: #171827;
    --surface: #222438;
    --text: #f0f0f8;
    --muted: #a0a3b7;
    --border: #34364d;
    --primary-light: #343052;
}

body.dark .stat-icon {
    filter: brightness(.8);
}

@media (max-width: 1100px) {
    .stats-grid {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (max-width: 750px) {
    .sidebar {
        width: 75px;
        padding: 25px 10px;
    }

    .logo {
        justify-content: center;
    }

    .logo span, .section-label, .nav-link:not(.active) {
        display: none;
    }

    .nav-link {
        justify-content: center;
        font-size: 19px;
    }

    .nav-link.active {
        font-size: 19px;
    }

    .profile {
        justify-content: center;
    }

    .profile > div:last-child {
        display: none;
    }

    .main-content {
        margin-left: 75px;
        padding: 25px 15px;
    }

    .topbar {
        align-items: flex-start;
        gap: 15px;
        flex-wrap: wrap;
    }

    h1 {
        font-size: 23px;
    }

    .stats-grid {
        gap: 10px;
    }

    .stat-card {
        padding: 15px;
    }

    .tasks-grid {
        grid-template-columns: 1fr;
    }

    .section-heading {
        flex-direction: column;
        align-items: stretch;
    }

    #searchInput {
        width: 100%;
    }
}

@media (max-width: 420px) {
    .topbar-actions {
        width: 100%;
    }

    .add-button {
        flex: 1;
    }

    .form-row {
        grid-template-columns: 1fr;
    }
}
```

### File: `frontend/js/app.js`
```javascript
let tasks = JSON.parse(localStorage.getItem('studyflow_tasks')) || [];

let currentFilter = 'all';
let editingTaskId = null;

const taskModal = document.getElementById('taskModal');
const taskForm = document.getElementById('taskForm');
const tasksContainer = document.getElementById('tasksContainer');
const emptyState = document.getElementById('emptyState');

function saveTasks() {
  localStorage.setItem('studyflow_tasks', JSON.stringify(tasks));
}

function updateStats() {
  document.getElementById('totalTasks').textContent = tasks.length;

  document.getElementById('pendingTasks').textContent = tasks.filter(
    (task) => !task.completed,
  ).length;

  document.getElementById('completedTasks').textContent = tasks.filter(
    (task) => task.completed,
  ).length;

  document.getElementById('highTasks').textContent = tasks.filter(
    (task) => task.priority === 'high' && !task.completed,
  ).length;
}

function formatDate(date) {
  if (!date) return 'No date';

  return new Date(date + 'T00:00:00').toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function renderTasks() {
  const search = document.getElementById('searchInput').value.toLowerCase();

  let filteredTasks = tasks.filter((task) => {
    const matchesFilter =
      currentFilter === 'all' ||
      (currentFilter === 'pending' && !task.completed) ||
      (currentFilter === 'completed' && task.completed);

    const matchesSearch =
      task.title.toLowerCase().includes(search) ||
      task.subject.toLowerCase().includes(search);

    return matchesFilter && matchesSearch;
  });

  tasksContainer.innerHTML = '';

  emptyState.style.display = filteredTasks.length ? 'none' : 'block';

  filteredTasks.forEach((task) => {
    const card = document.createElement('article');
    card.className = 'task-card';

    card.innerHTML = `
            <div class="task-top">
                <span class="task-subject">${escapeHTML(task.subject)}</span>
                <span class="priority ${task.priority}">${task.priority}</span>
            </div>

            <h3>${escapeHTML(task.title)}</h3>

            <p>${escapeHTML(task.description || 'No description provided.')}</p>

            <div class="task-footer">
                <span class="task-date">📅 ${formatDate(task.date)}</span>

                <div class="task-actions">
                    <button class="complete-btn" data-action="complete" data-id="${task.id}">
                        ${task.completed ? 'Undo' : '✓ Done'}
                    </button>

                    <button data-action="edit" data-id="${task.id}">Edit</button>
                    <button data-action="delete" data-id="${task.id}">Delete</button>
                </div>
            </div>
        `;

    tasksContainer.appendChild(card);
  });

  updateStats();
}

function escapeHTML(value) {
  return String(value).replace(
    /[&<>"']/g,
    (char) =>
      ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      })[char],
  );
}

function openModal(task = null) {
  taskForm.reset();

  editingTaskId = task ? task.id : null;

  document.getElementById('modalTitle').textContent = task
    ? 'Edit Task'
    : 'Create New Task';

  if (task) {
    document.getElementById('taskId').value = task.id;
    document.getElementById('taskTitle').value = task.title;
    document.getElementById('taskSubject').value = task.subject;
    document.getElementById('taskDate').value = task.date;
    document.getElementById('taskPriority').value = task.priority;
    document.getElementById('taskDescription').value = task.description;
  }

  taskModal.classList.add('show');
}

function closeModal() {
  taskModal.classList.remove('show');
  editingTaskId = null;
}

taskForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const taskData = {
    id: editingTaskId || Date.now().toString(),
    title: document.getElementById('taskTitle').value.trim(),
    subject: document.getElementById('taskSubject').value.trim(),
    date: document.getElementById('taskDate').value,
    priority: document.getElementById('taskPriority').value,
    description: document.getElementById('taskDescription').value.trim(),
    completed: editingTaskId
      ? tasks.find((task) => task.id === editingTaskId).completed
      : false,
  };

  if (!taskData.title || !taskData.subject || !taskData.date) return;

  if (editingTaskId) {
    tasks = tasks.map((task) => (task.id === editingTaskId ? taskData : task));
  } else {
    tasks.unshift(taskData);
  }

  saveTasks();
  renderTasks();
  closeModal();
});

tasksContainer.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-action]');
  if (!button) return;

  const id = button.dataset.id;
  const action = button.dataset.action;
  const task = tasks.find((item) => item.id === id);

  if (!task) return;

  if (action === 'complete') {
    task.completed = !task.completed;
  }

  if (action === 'edit') {
    openModal(task);
    return;
  }

  if (action === 'delete') {
    if (!confirm('Are you sure you want to delete this task?')) return;

    tasks = tasks.filter((item) => item.id !== id);
  }

  saveTasks();
  renderTasks();
});

document.querySelectorAll('.filter-btn').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelector('.filter-btn.active')?.classList.remove('active');

    button.classList.add('active');
    currentFilter = button.dataset.filter;

    renderTasks();
  });
});

document.getElementById('searchInput').addEventListener('input', renderTasks);

document
  .getElementById('openTaskModal')
  .addEventListener('click', () => openModal());
document
  .getElementById('emptyAddButton')
  .addEventListener('click', () => openModal());
document.getElementById('closeModal').addEventListener('click', closeModal);

taskModal.addEventListener('click', (event) => {
  if (event.target === taskModal) closeModal();
});

document.getElementById('themeToggle').addEventListener('click', () => {
  document.body.classList.toggle('dark');

  localStorage.setItem(
    'studyflow_dark',
    document.body.classList.contains('dark'),
  );
});

if (localStorage.getItem('studyflow_dark') === 'true') {
  document.body.classList.add('dark');
}

renderTasks();
```

### File: `.github/workflows/pages.yml`
```yml
name: Deploy Student Task Manager

on:
  push:
    branches:
      - main
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: true

jobs:
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}

    runs-on: ubuntu-latest

    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Configure Pages
        uses: actions/configure-pages@v5

      - name: Upload Frontend
        uses: actions/upload-pages-artifact@v3
        with:
          path: frontend

      - name: Deploy
        id: deployment
        uses: actions/deploy-pages@v4
```

