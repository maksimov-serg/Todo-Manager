const TODOS_URL = "https://jsonplaceholder.typicode.com/todos";
const USERS_URL = "https://jsonplaceholder.typicode.com/users";

// Здесь будем хранить все задачи + пользователей
let mergedTodos = [];
let currentFilters = {
  status: "all",
  userId: "all",
  search: "",
};

function mergeTodosWithUsers(todos, users) {
  return todos.map((todo) => {
    const user = users.find((u) => u.id === todo.userId);
    return {
      todoId: todo.id,
      title: todo.title,
      completed: todo.completed,
      userId: todo.userId,
      name: user ? user.name : "Unknown",
      email: user ? user.email : "Unknown",
    };
  });
}
function calculateStatistics(todos) {
  const total = todos.length;
  const completed = todos.filter((t) => t.completed).length;
  const remaining = total - completed;
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

  return {
    total,
    completed,
    remaining,
    percent,
  };
}
function renderTodoList(mergedData) {
  const container = document.getElementById("todo-list");
  container.innerHTML = "";

  if (mergedData.length === 0) {
    container.innerHTML = "<p>Ничего не найдено по текущим фильтрам.</p>";
  } else {
    mergedData.forEach((item) => {
      const card = document.createElement("article");
      card.classList.add("todo-card");
      if (item.completed) {
        card.classList.add("todo-completed");
      }

      card.innerHTML = `
        <div class="todo-main">
          <div class="todo-title">${item.title}</div>
        </div>
        <div class="todo-status ${item.completed ? "completed" : "incomplete"}">
          ${item.completed ? "Выполнена" : "Не выполнена"}
        </div>
        <div class="todo-user">
          <div>${item.name}</div>
          <div>${item.email}</div>
        </div>
      `;

      container.appendChild(card);
    });
  }

  // Обновляем статистику
  const stats = calculateStatistics(mergedData);
  document.getElementById("stats-total").textContent = stats.total;
  document.getElementById("stats-completed").textContent = stats.completed;
  document.getElementById("stats-remaining").textContent = stats.remaining;
  document.getElementById("stats-percent").textContent = stats.percent;
}
function applyFilters() {
  let filtered = [...mergedTodos];

  // Фильтр по статусу
  if (currentFilters.status === "completed") {
    filtered = filtered.filter((t) => t.completed);
  } else if (currentFilters.status === "incomplete") {
    filtered = filtered.filter((t) => !t.completed);
  }

  // Фильтр по пользователю
  if (currentFilters.userId !== "all") {
    const userIdNum = Number(currentFilters.userId);
    filtered = filtered.filter((t) => t.userId === userIdNum);
  }

  // Поиск по заголовку
  if (currentFilters.search.trim() !== "") {
    const query = currentFilters.search.toLowerCase();
    filtered = filtered.filter((t) => t.title.toLowerCase().includes(query));
  }

  renderTodoList(filtered);
}
