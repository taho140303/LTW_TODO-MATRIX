const MSSV = "231A290068";
const STORAGE_KEY = `tasks_${MSSV}`;

// DOM Elements
const taskForm = document.getElementById('taskForm');
const taskNameInput = document.getElementById('taskName');
const taskPriorityInput = document.getElementById('taskPriority');

// mssv check
const lastChar = MSSV.slice(-1);
const lastDigit = parseInt(lastChar);
const isEven = !isNaN(lastDigit) && lastDigit % 2 === 0;
const specialColor = isEven ? '#dc2626' : '#2563eb';

// State
let tasks = [];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadTasks();
    renderTasks();
});

// Event Listeners
taskForm.addEventListener('submit', (e) => {
    e.preventDefault();
    addTask();
});

function addTask() {
    const name = taskNameInput.value.trim();
    const priority = taskPriorityInput.value;

    if (!name || !priority) {
        alert('Vui lòng nhập đầy đủ thông tin!');
        return;
    }

    const newTask = {
        id: Date.now(),
        name: name,
        priority: parseInt(priority),
        createdAt: new Date().toISOString()
    };

    tasks.push(newTask);
    saveTasks();
    renderTasks();

    // Reset form
    taskForm.reset();
}

function saveTasks() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function loadTasks() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
        try {
            tasks = JSON.parse(stored);
        } catch (e) {
            console.error("Failed to parse tasks", e);
            tasks = [];
        }
    }
}

function renderTasks() {
    // Clear all lists
    document.getElementById('list-1').innerHTML = '';
    document.getElementById('list-2').innerHTML = '';
    document.getElementById('list-3').innerHTML = '';
    document.getElementById('list-4').innerHTML = '';

    tasks.forEach(task => {
        const listId = `list-${task.priority}`;
        const container = document.getElementById(listId);

        if (container) {
            const taskEl = document.createElement('div');
            taskEl.className = 'task-item';
            taskEl.textContent = task.name;

            // Logic chống AI:
            // Nếu tên > 10 ký tự:
            // Số cuối MSSV chẵn -> Màu Đỏ
            // Số cuối MSSV lẻ -> Màu Xanh Dương
            if (task.name.length > 10) {
                taskEl.style.color = specialColor;
                taskEl.style.fontWeight = 'bold';
            }

            container.appendChild(taskEl);
        }
    });
}
