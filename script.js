class TodoApp {
            constructor() {
                this.todos = [];
                this.currentFilter = 'all';
                this.editingId = null;
                this.init();
            }

            init() {
                this.bindEvents();
                this.updateDisplay();
            }

            bindEvents() {
                const todoInput = document.getElementById('todoInput');
                const addBtn = document.getElementById('addBtn');
                const filterTabs = document.querySelectorAll('.filter-tab');
                const clearBtn = document.getElementById('clearCompleted');

                addBtn.addEventListener('click', () => this.addTodo());
                todoInput.addEventListener('keypress', (e) => {
                    if (e.key === 'Enter') this.addTodo();
                });

                filterTabs.forEach(tab => {
                    tab.addEventListener('click', (e) => this.setFilter(e.target.dataset.filter));
                });

                clearBtn.addEventListener('click', () => this.clearCompleted());
            }

            addTodo() {
                const input = document.getElementById('todoInput');
                const text = input.value.trim();

                if (!text) return;

                if (this.editingId !== null) {
                    this.updateTodo(this.editingId, text);
                    this.editingId = null;
                } else {
                    const todo = {
                        id: Date.now(),
                        text: text,
                        completed: false,
                        createdAt: new Date()
                    };
                    this.todos.unshift(todo);
                }

                input.value = '';
                this.updateDisplay();
            }

            toggleTodo(id) {
                const todo = this.todos.find(t => t.id === id);
                if (todo) {
                    todo.completed = !todo.completed;
                    this.updateDisplay();
                }
            }

            deleteTodo(id) {
                const todoElement = document.querySelector(`[data-id="${id}"]`);
                if (todoElement) {
                    todoElement.style.animation = 'slideOut 0.3s ease forwards';
                    setTimeout(() => {
                        this.todos = this.todos.filter(t => t.id !== id);
                        this.updateDisplay();
                    }, 300);
                }
            }

            editTodo(id) {
                const todo = this.todos.find(t => t.id === id);
                if (todo) {
                    const input = document.getElementById('todoInput');
                    input.value = todo.text;
                    input.focus();
                    this.editingId = id;
                }
            }

            updateTodo(id, newText) {
                const todo = this.todos.find(t => t.id === id);
                if (todo) {
                    todo.text = newText;
                }
            }

            clearCompleted() {
                this.todos = this.todos.filter(t => !t.completed);
                this.updateDisplay();
            }

            setFilter(filter) {
                this.currentFilter = filter;
                document.querySelectorAll('.filter-tab').forEach(tab => {
                    tab.classList.toggle('active', tab.dataset.filter === filter);
                });
                this.updateDisplay();
            }

            getFilteredTodos() {
                switch (this.currentFilter) {
                    case 'completed':
                        return this.todos.filter(t => t.completed);
                    case 'pending':
                        return this.todos.filter(t => !t.completed);
                    default:
                        return this.todos;
                }
            }

            updateStats() {
                const total = this.todos.length;
                const completed = this.todos.filter(t => t.completed).length;
                const pending = total - completed;

                document.getElementById('totalTasks').textContent = total;
                document.getElementById('completedTasks').textContent = completed;
                document.getElementById('pendingTasks').textContent = pending;

                const clearBtn = document.getElementById('clearCompleted');
                clearBtn.disabled = completed === 0;
            }

            renderTodos() {
                const todoList = document.getElementById('todoList');
                const emptyState = document.getElementById('emptyState');
                const filteredTodos = this.getFilteredTodos();

                todoList.innerHTML = '';

                if (filteredTodos.length === 0) {
                    todoList.appendChild(emptyState);
                    return;
                }

                filteredTodos.forEach(todo => {
                    const todoElement = this.createTodoElement(todo);
                    todoList.appendChild(todoElement);
                });
            }

            createTodoElement(todo) {
                const div = document.createElement('div');
                div.className = `todo-item ${todo.completed ? 'completed' : ''}`;
                div.setAttribute('data-id', todo.id);

                div.innerHTML = `
          <div class="todo-checkbox ${todo.completed ? 'checked' : ''}" onclick="app.toggleTodo(${todo.id})">
            ${todo.completed ? '✓' : ''}
          </div>
          <span class="todo-text">${todo.text}</span>
          <div class="todo-actions">
            <button class="action-btn edit-btn" onclick="app.editTodo(${todo.id})" title="Edit">✏</button>
            <button class="action-btn delete-btn" onclick="app.deleteTodo(${todo.id})" title="Delete">🗑</button>
          </div>
        `;

                return div;
            }

            updateDisplay() {
                this.updateStats();
                this.renderTodos();
            }
        }

        // Initialize app
        const app = new TodoApp();