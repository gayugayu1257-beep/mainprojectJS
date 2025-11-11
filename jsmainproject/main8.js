let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    let editIndex = null;

    const taskTable = document.getElementById('taskTable');
    const taskTitle = document.getElementById('taskTitle');
    const category = document.getElementById('category');
    const dueDate = document.getElementById('dueDate');
    const addBtn = document.getElementById('addBtn');
    const filterCategory = document.getElementById('filterCategory');
    const filterStatus = document.getElementById('filterStatus');
    const sortBtn = document.getElementById('sortBtn');

    // Display tasks
    function displayTasks(filteredTasks = tasks) {
      taskTable.innerHTML = '';
      filteredTasks.forEach((task, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
          <td class="${task.completed ? 'completed' : ''}">${task.title}</td>
          <td>${task.category}</td>
          <td>${task.dueDate}</td>
          <td>${task.completed ? '✅ Completed' : '⏳ Pending'}</td>
          <td class="actions">
            <button onclick="toggleComplete(${index})">${task.completed ? 'Undo' : 'Done'}</button>
            <button onclick="editTask(${index})">Edit</button>
            <button onclick="deleteTask(${index})" style="background:#dc3545;">Delete</button>
          </td>
        `;
        taskTable.appendChild(row);
      });
    }

    // Add or update task
    addBtn.addEventListener('click', () => {
      const title = taskTitle.value.trim();
      const cat = category.value;
      const date = dueDate.value;

      if (!title || !cat || !date) {
        alert('Please fill all fields!');
        return;
      }

      const task = { title, category: cat, dueDate: date, completed: false };

      if (editIndex !== null) {
        tasks[editIndex] = task;
        editIndex = null;
        addBtn.textContent = 'Add Task';
      } else {
        tasks.push(task);
      }

      localStorage.setItem('tasks', JSON.stringify(tasks));
      displayTasks();
      clearForm();
    });

    // Edit task
    function editTask(index) {
      const t = tasks[index];
      taskTitle.value = t.title;
      category.value = t.category;
      dueDate.value = t.dueDate;
      editIndex = index;
      addBtn.textContent = 'Update Task';
    }

    // Delete task
    function deleteTask(index) {
      if (confirm('Are you sure you want to delete this task?')) {
        tasks.splice(index, 1);
        localStorage.setItem('tasks', JSON.stringify(tasks));
        displayTasks();
      }
    }

    // Toggle completion
    function toggleComplete(index) {
      tasks[index].completed = !tasks[index].completed;
      localStorage.setItem('tasks', JSON.stringify(tasks));
      displayTasks();
    }

    // Filter tasks
    function applyFilters() {
      let filtered = [...tasks];

      if (filterCategory.value)
        filtered = filtered.filter(t => t.category === filterCategory.value);

      if (filterStatus.value === 'completed')
        filtered = filtered.filter(t => t.completed);
      else if (filterStatus.value === 'pending')
        filtered = filtered.filter(t => !t.completed);

      displayTasks(filtered);
    }

    filterCategory.addEventListener('change', applyFilters);
    filterStatus.addEventListener('change', applyFilters);

    // Sort by due date
    sortBtn.addEventListener('click', () => {
      tasks.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
      localStorage.setItem('tasks', JSON.stringify(tasks));
      displayTasks();
    });

    // Clear input
    function clearForm() {
      taskTitle.value = '';
      category.value = '';
      dueDate.value = '';
    }

    // Initial display
    displayTasks();