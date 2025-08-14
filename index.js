const input = document.querySelector('input');
const addBtn = document.querySelector('.todo-header button');
const todoBody = document.querySelector('.todo-body');

let todoList = JSON.parse(localStorage.getItem('todo')) || [];

function renderTodos() {
  todoBody.innerHTML = '';
  todoList.forEach((todo, idx) => {
    todoBody.innerHTML += `
      <div class="todo-item" data-id="${todo.id}">
        <span>${todo.taskName}</span>
        <button class="delete-btn" data-index="${idx}">
          <i class="fa-solid fa-trash-can"></i>
        </button>
      </div>
    `;
  });
}

addBtn.addEventListener('click', () => {
  if (input.value.trim() === '') {
    alert('Заполни поля, без этого не продолжим');
    return;
  }
  const newTodo = {
    taskName: input.value,
    id: Date.now()
  };
  todoList.push(newTodo);
  localStorage.setItem('todo', JSON.stringify(todoList));
  renderTodos();
  input.value = '';
});

todoBody.addEventListener('click', (e) => {
  if (e.target.closest('.delete-btn')) {
    const idx = e.target.closest('.delete-btn').dataset.index;
    todoList.splice(idx, 1);
    localStorage.setItem('todo', JSON.stringify(todoList));
    renderTodos();
  }
});

window.addEventListener('load', renderTodos);