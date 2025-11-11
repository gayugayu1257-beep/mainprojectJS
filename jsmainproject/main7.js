let students = JSON.parse(localStorage.getItem('students')) || [];
    let editIndex = null;

    const nameInput = document.getElementById('name');
    const ageInput = document.getElementById('age');
    const classInput = document.getElementById('class');
    const gradeInput = document.getElementById('grade');
    const saveBtn = document.getElementById('saveBtn');
    const studentTable = document.getElementById('studentTable');
    const searchInput = document.getElementById('searchInput');

    function displayStudents(filtered = students) {
      studentTable.innerHTML = '';
      filtered.forEach((student, index) => {
        const row = `
          <tr>
            <td>${student.name}</td>
            <td>${student.age}</td>
            <td>${student.class}</td>
            <td>${student.grade}</td>
            <td class="actions">
              <button onclick="editStudent(${index})">Edit</button>
              <button onclick="deleteStudent(${index})" style="background:#dc3545;">Delete</button>
            </td>
          </tr>
        `;
        studentTable.innerHTML += row;
      });
    }

    saveBtn.addEventListener('click', () => {
      const name = nameInput.value.trim();
      const age = ageInput.value.trim();
      const studentClass = classInput.value.trim();
      const grade = gradeInput.value.trim();

      if (!name || !age || !studentClass || !grade) {
        alert('Please fill all fields');
        return;
      }

      const student = { name, age, class: studentClass, grade };

      if (editIndex !== null) {
        students[editIndex] = student;
        editIndex = null;
        saveBtn.textContent = 'Add Student';
      } else {
        students.push(student);
      }

      localStorage.setItem('students', JSON.stringify(students));
      displayStudents();
      clearForm();
    });

    function editStudent(index) {
      const s = students[index];
      nameInput.value = s.name;
      ageInput.value = s.age;
      classInput.value = s.class;
      gradeInput.value = s.grade;
      editIndex = index;
      saveBtn.textContent = 'Update Student';
    }

    function deleteStudent(index) {
      if (confirm('Are you sure you want to delete this student?')) {
        students.splice(index, 1);
        localStorage.setItem('students', JSON.stringify(students));
        displayStudents();
      }
    }

    
    function clearForm() {
      nameInput.value = '';
      ageInput.value = '';
      classInput.value = '';
      gradeInput.value = '';
    }


    searchInput.addEventListener('input', () => {
      const query = searchInput.value.toLowerCase();
      const filtered = students.filter(s => s.name.toLowerCase().includes(query));
      displayStudents(filtered);
    });

    
    displayStudents();