import { display } from "./ui.js";

export function searchAll() {
  const searchInput = document.getElementById("searchInput");

  searchInput.addEventListener("input", function (e) {
    const input = e.target.value.trim().toLowerCase();
    const tableBody = document.getElementById("tableBody");

    if (!input) {
      display();
      return;
    }

    tableBody.innerHTML = "";

    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      const objData = localStorage.getItem(key);
      if (!objData) continue;

      const obj = JSON.parse(objData);

      const matchID =
        obj.id !== undefined && obj.id.toString().toLowerCase().includes(input);

      const matchText =
        (obj.name && obj.name.toLowerCase().includes(input)) ||
        (obj.email && obj.email.toLowerCase().includes(input)) ||
        (obj.phone && obj.phone.toLowerCase().includes(input)) ||
        (obj.department && obj.department.toLowerCase().includes(input)) ||
        (obj.category && obj.category.toLowerCase().includes(input)) ||
        (obj.status && obj.status.toLowerCase().includes(input)) ||
        (obj.amount && obj.amount.toString().toLowerCase().includes(input));

      if (matchID || matchText) {
        const rowHtml = `
          <tr>
            <td>${obj.id}</td>
            <td>${obj.name}</td>
            <td>${obj.email}</td>
            <td>${obj.phone}</td>
            <td>${obj.department}</td>
            <td>${obj.category}</td>
            <td>${obj.date}</td>
            <td>${obj.amount}</td>
            <td>${obj.receipt}</td>
            <td>${obj.status}</td>
            <td>
              <button class="edit">Edit</button>
              <button class="delete">Delete</button>
            </td>
          </tr>`;
        tableBody.insertAdjacentHTML("beforeend", rowHtml);
      }
    }
  });
}
