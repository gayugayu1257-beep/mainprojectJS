
let employees = JSON.parse(localStorage.getItem('employees')) || [];

    function saveData() {
      localStorage.setItem('employees', JSON.stringify(employees));
    }

    function addEmployee() {
      const name = document.getElementById('empName').value.trim();
      const id = document.getElementById('empId').value.trim();
      const dept = document.getElementById('empDept').value.trim();

      if (!name || !id || !dept) {
        alert("Please fill all fields!");
        return;
      }

      employees.push({ name, id, dept, status: 'Absent', attendance: 0 });
      saveData();
      displayEmployees();

      document.getElementById('empName').value = '';
      document.getElementById('empId').value = '';
      document.getElementById('empDept').value = '';
    }

    function markAttendance(index, status) {
      employees[index].status = status;
      if (status === 'Present') employees[index].attendance++;
      saveData();
      displayEmployees();
    }

    function displayEmployees() {
      const deptFilter = document.getElementById('filterDept').value;
      const statusFilter = document.getElementById('filterStatus').value;
      const sortOption = document.getElementById('sortOption').value;

      let filtered = employees.filter(emp =>
        (deptFilter === '' || emp.dept === deptFilter) &&
        (statusFilter === '' || emp.status === statusFilter)
      );

      if (sortOption === 'name') {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
      } else if (sortOption === 'attendance') {
        filtered.sort((a, b) => b.attendance - a.attendance);
      }

      const table = document.getElementById('empTable');
      table.innerHTML = '';

      filtered.forEach((emp, index) => {
        const row = document.createElement('tr');
        row.classList.add(emp.status === 'Present' ? 'present' : 'absent');
        row.innerHTML = `
          <td>${emp.name}</td>
          <td>${emp.id}</td>
          <td>${emp.dept}</td>
          <td>${emp.status}</td>
          <td>${emp.attendance}</td>
          <td>
            <button onclick="markAttendance(${index}, 'Present')">Present</button>
            <button onclick="markAttendance(${index}, 'Absent')">Absent</button>
          </td>
        `;
        table.appendChild(row);
      });
    }

    function clearAll() {
      if (confirm("Are you sure you want to clear all records?")) {
        employees = [];
        saveData();
        displayEmployees();
      }
    }

    displayEmployees();