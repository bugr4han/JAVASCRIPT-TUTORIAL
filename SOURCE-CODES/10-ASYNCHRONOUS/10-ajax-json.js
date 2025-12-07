document
  .getElementById("getEmployees")
  .addEventListener("click", getAllEmployees);

function getAllEmployees() {
  const xhr = new XMLHttpRequest();
  xhr.open("GET", "employees.json", true);

  xhr.onload = function () {
    if (this.status === 200) {
      const employees = JSON.parse(this.responseText);
      const list = document.getElementById("employees");
      list.innerHTML = "";

      employees.forEach(function (employee) {
        list.innerHTML += `
          <tr>
            <td>${employee.name}</td>
            <td>${employee.department}</td>
            <td>${employee.salary}</td>
          </tr>
        `;
      });
    }
  };

  xhr.send();
}
