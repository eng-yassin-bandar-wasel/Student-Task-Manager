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
