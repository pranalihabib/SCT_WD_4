const taskInput = document.getElementById('taskInput');
const taskTime = document.getElementById('taskTime');
const addBtn = document.getElementById('addTask');
const taskList = document.getElementById('taskList');

let tasks = [];

addBtn.onclick = () => {
  if (!taskInput.value) return;

  tasks.push({
    id: Date.now(),
    text: taskInput.value,
    time: taskTime.value,
    completed: false,
  });

  taskInput.value = '';
  taskTime.value = '';
  renderTasks();
};

function renderTasks() {
  taskList.innerHTML = '';

  tasks.forEach((task) => {
    const li = document.createElement('li');
    li.classList.toggle('completed', task.completed);

    const info = document.createElement('div');
    info.className = 'task-info';

    const text = document.createElement('span');
    text.textContent = task.text;

    const time = document.createElement('small');
    time.textContent = task.time ? new Date(task.time).toLocaleString() : '';

    info.append(text, time);

    const actions = document.createElement('div');
    actions.className = 'task-actions';

    const doneBtn = document.createElement('button');
    doneBtn.innerHTML = '<i class="fa-solid fa-check"></i>';
    doneBtn.onclick = () => {
      task.completed = !task.completed;
      renderTasks();
    };

    const editBtn = document.createElement('button');
    editBtn.innerHTML = '<i class="fa-regular fa-pen-to-square"></i>';
    editBtn.onclick = () => {
      if (task.completed) return;

      const input = document.createElement('input');
      input.type = 'text';
      input.value = task.text;
      input.className = 'edit-input';

      const textSpan = info.querySelector('span');
      info.replaceChild(input, textSpan);

      input.focus();

      input.onkeydown = (e) => {
        if (e.key === 'Enter') {
          task.text = input.value.trim() || task.text;
          renderTasks();
        }
        if (e.key === 'Escape') {
          renderTasks();
        }
      };

      input.onblur = () => renderTasks();
    };

    const delBtn = document.createElement('button');
    delBtn.innerHTML = '<i class="fa-solid fa-trash"></i>';
    delBtn.onclick = () => {
      tasks = tasks.filter((t) => t.id !== task.id);
      renderTasks();
    };

    actions.append(doneBtn, editBtn, delBtn);
    li.append(info, actions);
    taskList.appendChild(li);
  });
}
