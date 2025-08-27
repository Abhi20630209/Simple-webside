/* =========================
   THEME MANAGER
   ========================= */
class ThemeManager {
  constructor(toggleSelector) {
    this.toggleBtn = document.querySelector(toggleSelector);
    this.mode = localStorage.getItem('theme') || 'light';
    this.apply();
    this.initToggle();
  }

  apply() {
    document.body.classList.toggle('dark', this.mode === 'dark');
    if (this.toggleBtn) this.toggleBtn.textContent = this.mode === 'dark' ? '☀️ Light' : '🌙 Dark';
    localStorage.setItem('theme', this.mode);
  }

  initToggle() {
    if (!this.toggleBtn) return;
    this.toggleBtn.addEventListener('click', () => {
      this.mode = this.mode === 'dark' ? 'light' : 'dark';
      this.apply();
    });
  }
}

new ThemeManager('#themeToggle');


/* =========================
   FORM VALIDATOR
   ========================= */
class FormValidator {
  constructor(formSelector) {
    this.form = document.querySelector(formSelector);
    if (this.form) this.init();
  }

  init() {
    this.form.addEventListener('submit', e => {
      e.preventDefault();
      e.stopPropagation();
      if (!this.form.checkValidity()) {
        this.form.classList.add('was-validated');
        return;
      }
      alert('Form submitted successfully (demo).');
      this.form.reset();
      this.form.classList.remove('was-validated');
    });
  }
}

new FormValidator('#contactForm');


/* =========================
   MOCK API HANDLER
   ========================= */
class MockAPI {
  constructor(usersSelector, postsSelector) {
    this.userBtn = document.querySelector(usersSelector);
    this.userList = document.querySelector('#userList');
    this.postBtn = document.querySelector(postsSelector);
    this.postList = document.querySelector('#postList');

    this.users = [
      { id: 1, name: 'Aarav' },
      { id: 2, name: 'Sita' },
      { id: 3, name: 'Kiran' }
    ];

    this.posts = [
      { id: 1, title: 'Intro to HTTP', body: 'Requests, responses, and JSON.' },
      { id: 2, title: 'Async JS', body: 'Promises and async/await basics.' },
      { id: 3, title: 'Web Storage', body: 'localStorage vs sessionStorage.' }
    ];

    this.init();
  }

  async fetchUsers() {
    return new Promise(resolve => setTimeout(() => resolve(this.users), 500));
  }

  async fetchPosts() {
    return new Promise(resolve => setTimeout(() => resolve(this.posts), 500));
  }

  async loadUsers() {
    if (!this.userBtn || !this.userList) return;
    this.userBtn.addEventListener('click', async () => {
      this.userList.innerHTML = '<li class="list-group-item">Loading...</li>';
      try {
        const data = await this.fetchUsers();
        this.userList.innerHTML = '';
        data.forEach(u => {
          const li = document.createElement('li');
          li.className = 'list-group-item';
          li.textContent = `${u.id}. ${u.name}`;
          this.userList.appendChild(li);
        });
      } catch (err) {
        this.userList.innerHTML = '<li class="list-group-item text-danger">Failed to load users</li>';
        console.error(err);
      }
    });
  }

  async loadPosts() {
    if (!this.postBtn || !this.postList) return;
    this.postBtn.addEventListener('click', async () => {
      this.postList.innerHTML = '<li class="list-group-item">Loading...</li>';
      try {
        const data = await this.fetchPosts();
        this.postList.innerHTML = '';
        data.forEach(p => {
          const li = document.createElement('li');
          li.className = 'list-group-item';
          li.innerHTML = `<strong>${p.title}</strong> — ${p.body}`;
          this.postList.appendChild(li);
        });
      } catch (err) {
        this.postList.innerHTML = '<li class="list-group-item text-danger">Failed to load posts</li>';
        console.error(err);
      }
    });
  }

  init() {
    this.loadUsers();
    this.loadPosts();
  }
}

new MockAPI('#loadUsers', '#loadPosts');


/* =========================
   DOM INTERACTIONS
   ========================= */
class DOMHandler {
  constructor() {
    this.initHighlight();
    this.initLogin();
  }

  initHighlight() {
    const btn = document.querySelector('#toggleBtn');
    const text = document.querySelector('#demoText');
    if (!btn || !text) return;
    btn.addEventListener('click', () => {
      text.classList.toggle('bg-warning');
      text.classList.toggle('px-2');
    });
  }

  initLogin() {
    const form = document.querySelector('#loginForm');
    const username = document.querySelector('#u');
    const password = document.querySelector('#p');
    const msg = document.querySelector('#loginMsg');
    if (!form) return;

    form.addEventListener('submit', e => {
      e.preventDefault();
      msg.textContent = '';
      msg.classList.remove('text-success', 'text-danger');

      if (username.value.trim().length < 3) {
        msg.classList.add('text-danger');
        msg.textContent = 'Username too short.';
        return;
      }
      if (password.value.length < 6) {
        msg.classList.add('text-danger');
        msg.textContent = 'Password must be ≥ 6 characters.';
        return;
      }
      msg.classList.add('text-success');
      msg.textContent = 'Valid! (demo only)';
      form.reset();
    });
  }
}

new DOMHandler();


/* =========================
   TODO LIST HANDLER
   ========================= */
class TodoManager {
  constructor(formSelector, inputSelector, listSelector) {
    this.form = document.querySelector(formSelector);
    this.input = document.querySelector(inputSelector);
    this.list = document.querySelector(listSelector);
    this.KEY = 'todos';
    if (!this.form || !this.input || !this.list) return;
    this.init();
  }

  load() {
    return JSON.parse(localStorage.getItem(this.KEY) || '[]');
  }

  save(items) {
    localStorage.setItem(this.KEY, JSON.stringify(items));
  }

  render() {
    this.list.innerHTML = '';
    this.load().forEach((item, i) => {
      const li = document.createElement('li');
      li.className = 'list-group-item d-flex justify-content-between align-items-center';
      li.innerHTML = `<span>${item}</span>
                      <button class="btn btn-sm btn-outline-danger">Delete</button>`;
      li.querySelector('button').addEventListener('click', () => {
        const todos = this.load();
        todos.splice(i, 1);
        this.save(todos);
        this.render();
      });
      this.list.appendChild(li);
    });
  }

  init() {
    this.form.addEventListener('submit', e => {
      e.preventDefault();
      const val = this.input.value.trim();
      if (!val) return;
      const todos = this.load();
      todos.push(val);
      this.save(todos);
      this.input.value = '';
      this.render();
    });
    this.render();
  }
}

new TodoManager('#todoForm', '#todoInput', '#todoList');
