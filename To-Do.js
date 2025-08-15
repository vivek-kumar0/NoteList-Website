let todos = [];

window.addEventListener('load', () => {
    todos = JSON.parse(localStorage.getItem('todos')) || [];

    const nameInput = document.querySelector('#name');
    const newTodoForm = document.querySelector('#new-todo-form');
    const messageBox = document.querySelector('#message');
    const searchInput = document.querySelector('#search');

    const username = localStorage.getItem('username') || '';
    nameInput.value = username;

    nameInput.addEventListener('change', e => {
        localStorage.setItem('username', e.target.value);
    });

    newTodoForm.addEventListener('submit', e => {
        e.preventDefault();

        const contentValue = e.target.elements.content.value.trim();
        const categoryValue = e.target.elements.category.value;
        const dueDateValue = e.target.elements.dueDate.value;

        if (contentValue === '') {
            showMessage("⚠️ Empty task not added", "error");
            return;
        }

        const todo = {
            content: contentValue,
            category: categoryValue,
            dueDate: dueDateValue,
            done: false,
            createdAt: new Date().getTime()
        };

        todos.push(todo);
        localStorage.setItem('todos', JSON.stringify(todos));

        e.target.reset();
        showMessage("✅ Task added successfully!", "success");
        DisplayTodos();
    });

    document.getElementById('close-modal').addEventListener('click', () => {
        document.getElementById('modal-overlay').style.display = 'none';
    });

    searchInput.addEventListener('input', () => {
        const query = searchInput.value.toLowerCase();
        const filtered = todos.filter(todo => {
            return todo.content.toLowerCase().includes(query) ||
                   (todo.dueDate && todo.dueDate.includes(query));
        });
        DisplayTodos(filtered);
    });

    DisplayTodos();
    startAutoDeleteCountdown();
    setInterval(checkDueTasks, 60000);
});

function DisplayTodos(filteredTodos = todos) {
    const todoList = document.querySelector('#todo-list');
    todoList.innerHTML = '';

    if (filteredTodos.length === 0) {
        todoList.innerHTML = '<p class="empty-state">No tasks found.</p>';
        return;
    }

    filteredTodos.forEach(todo => {
        const todoItem = document.createElement('div');
        todoItem.classList.add('todo-item');

        const label = document.createElement('label');
        const input = document.createElement('input');
        const span = document.createElement('span');
        const content = document.createElement('div');
        const dueDate = document.createElement('div');
        const actions = document.createElement('div');
        const edit = document.createElement('button');
        const deleteButton = document.createElement('button');

        input.type = 'checkbox';
        input.checked = todo.done;
        span.classList.add('bubble');

        const now = Date.now();
        if (todo.content === '') {
            const timeLeft = Math.max(0, 120 - Math.floor((now - todo.createdAt) / 1000));
            span.title = `🕒 Auto-deletes in ${timeLeft} sec\nEmpty card will be deleted in 2 min`;
        } else {
            span.title = '';
        }

        if (todo.category === 'personal') {
            span.classList.add('personal');
        } else {
            span.classList.add('business');
        }

        content.classList.add('todo-content');
        dueDate.classList.add('todo-date');
        actions.classList.add('actions');
        edit.classList.add('edit');
        deleteButton.classList.add('delete');

        content.innerHTML = `<input type="text" value="${todo.content}" readonly>`;
        dueDate.innerText = todo.dueDate ? `Due: ${todo.dueDate}` : '';
        edit.innerText = 'Edit';
        deleteButton.innerText = 'Delete';

        label.appendChild(input);
        label.appendChild(span);
        todoItem.appendChild(label);
        todoItem.appendChild(content);
        if (todo.dueDate) todoItem.appendChild(dueDate);
        actions.appendChild(edit);
        actions.appendChild(deleteButton);
        todoItem.appendChild(actions);

        todoList.appendChild(todoItem);

        if (todo.done) {
            todoItem.classList.add('done');
        }

        input.addEventListener('change', e => {
            todo.done = e.target.checked;
            localStorage.setItem('todos', JSON.stringify(todos));
            DisplayTodos();
        });

        edit.addEventListener('click', e => {
            const input = content.querySelector('input');
            input.removeAttribute('readonly');
            input.focus();
            input.addEventListener('blur', e => {
                input.setAttribute('readonly', true);
                todo.content = e.target.value;
                localStorage.setItem('todos', JSON.stringify(todos));
                DisplayTodos();
            }, { once: true });
        });

        deleteButton.addEventListener('click', e => {
            todos = todos.filter(t => t !== todo);
            localStorage.setItem('todos', JSON.stringify(todos));
            DisplayTodos();
        });

        todoItem.addEventListener('click', e => {
            if (e.target.tagName.toLowerCase() === 'button') return;

            const modalOverlay = document.getElementById('modal-overlay');
            const modalText = document.getElementById('modal-text');

            const dueText = todo.dueDate ? `<br><strong>Due:</strong> ${todo.dueDate}` : '';
            modalText.innerHTML = `<strong>Task:</strong> ${todo.content}${dueText}<br><strong>Category:</strong> ${todo.category}`;

            modalOverlay.style.display = 'flex';
        });
    });
}

function showMessage(text, type) {
    const messageBox = document.querySelector('#message');
    messageBox.textContent = text;
    messageBox.className = `message ${type}`;
    messageBox.style.display = 'block';

    setTimeout(() => {
        messageBox.style.display = 'none';
    }, 3000);
}

function startAutoDeleteCountdown() {
    setInterval(() => {
        const now = Date.now();
        todos = todos.filter(todo => {
            if (todo.content === '' && now - todo.createdAt > 2 * 60 * 1000) {
                return false;
            }
            return true;
        });
        localStorage.setItem('todos', JSON.stringify(todos));
        DisplayTodos();
    }, 10000);
}

// function checkDueTasks() {
//     if (Notification.permission !== 'granted') return;

//     const now = new Date();
//     todos.forEach(todo => {
//         if (todo.dueDate && !todo.done) {
//             const dueTime = new Date(todo.dueDate);
//             const diff = (dueTime - now) / 60000;
//             if (diff >= 0 && diff <= 5) {
//                 new Notification('⏰ Upcoming Task', {
//                     body: `${todo.content} is due at ${todo.dueDate}`
//                 });
//             }
//         }
//     });
// }

// if (Notification.permission !== 'granted' && Notification.permission !== 'denied') {
//     Notification.requestPermission();
// }


//   ✅ Voice Recognition Function 
    function startVoice() {
      const input = document.getElementById("content");

      if (!('webkitSpeechRecognition' in window)) {
        alert("Your browser does not support voice input.");
        return;
      }

      const recognition = new webkitSpeechRecognition();
      recognition.lang = "en-IN"; // Change to "hi-IN" for Hindi
      recognition.continuous = false;
      recognition.interimResults = false;

      recognition.onresult = function (event) {
        const transcript = event.results[0][0].transcript;
        input.value = transcript;
      };

      recognition.onerror = function (event) {
        alert("Voice error: " + event.error);
      };

      recognition.start();
    }