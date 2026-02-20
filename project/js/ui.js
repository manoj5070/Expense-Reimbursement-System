import { setEditId } from "./main.js";

const tableBody = document.getElementById("tableBody");
const formContainer = document.querySelector(".form-container");

const name = document.querySelector("#employeeName");
const email = document.querySelector("#email");
const phone = document.querySelector("#phone");
const department = document.querySelector("#department");
const category = document.querySelector("#category");
const date = document.querySelector("#date");
const amount = document.querySelector("#amount");
const receipt = document.querySelector("#receipt");
const status = document.querySelector("#status");

export function display() {
  tableBody.innerHTML = "";
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    const obj = JSON.parse(localStorage.getItem(key));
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
                <button>Edit</button>
                <button>Delete</button>
            </td>
        </tr>`;
    tableBody.insertAdjacentHTML("beforeend", rowHtml);
  }
}
display();

tableBody.addEventListener("click", function (e) {
  const row = e.target.closest("tr");
  if (!row) return;

  const id = row.cells[0].innerText;

  if (e.target.innerText === "Edit") {
    setEditId(id);

    name.value = row.cells[1].innerText;
    email.value = row.cells[2].innerText;
    phone.value = row.cells[3].innerText;
    department.value = row.cells[4].innerText;
    category.value = row.cells[5].innerText;
    date.value = row.cells[6].innerText;
    amount.value = Number(row.cells[7].innerText.replace(/[^0-9.-]+/g, ""));
    receipt.value = "";
    status.value = row.cells[9].innerText;

    formContainer.classList.add("form-active");
    Array.from(document.body.children).forEach((val) => {
      if (!val.classList.contains("form-container"))
        val.style.filter = "blur(5px)";
    });
  }

  if (e.target.innerText === "Delete") {
    const claimStatus = row.cells[9].innerText;

    const deleteModal = document.getElementById("deleteModal");
    const confirmDeleteBtn = document.getElementById("confirmDelete");
    const cancelDeleteBtn = document.getElementById("cancelDelete");
    const modalHeading = deleteModal.querySelector("h3");

    if (claimStatus === "Approved") {
      modalHeading.innerHTML = `<strong>Note: Approved claims cannot be deleted.</strong>`;
      confirmDeleteBtn.style.display = "none";
      cancelDeleteBtn.textContent = "Okay";
    } else {
      modalHeading.innerHTML = `
                Confirm Delete<br>
                Are you sure you want to delete this expense claim?
                <strong>Note: Approved claims cannot be deleted.</strong>`;
      confirmDeleteBtn.style.display = "inline-block";
    }

    deleteModal.classList.add("active");
    Array.from(document.body.children).forEach((val) => {
      if (!val.classList.contains("modal")) val.style.filter = "blur(5px)";
    });

    confirmDeleteBtn.onclick = function () {
      if (claimStatus !== "Approved") {
        localStorage.removeItem(id);
        display();
        totalApprovedAmount();
        totalPen();
        totalApproved();
        totalClaim();
      }
      deleteModal.classList.remove("active");
      Array.from(document.body.children).forEach(
        (val) => (val.style.filter = "none"),
      );
    };

    cancelDeleteBtn.onclick = function () {
      deleteModal.classList.remove("active");
      Array.from(document.body.children).forEach(
        (val) => (val.style.filter = "none"),
      );
    };
  }
});

const total = document.querySelector("#total-claims-card p");
export function totalClaim() {
  total.textContent = localStorage.length;
}
totalClaim();

const approved = document.querySelector("#approved-claims-card p");
export function totalApproved() {
  let count = 0;
  for (let i = 0; i < localStorage.length; i++) {
    const obj = JSON.parse(localStorage.getItem(localStorage.key(i)));
    if (obj.status === "Approved") count++;
  }
  approved.textContent = count;
}
totalApproved();

const pending = document.querySelector("#pending-claims-card p");
export function totalPen() {
  let count = 0;
  for (let i = 0; i < localStorage.length; i++) {
    const obj = JSON.parse(localStorage.getItem(localStorage.key(i)));
    if (obj.status === "Pending") count++;
  }
  pending.textContent = count;
}
totalPen();

const approvedAmount = document.querySelector("#reimbursed-card p");
export function totalApprovedAmount() {
  let sum = 0;
  for (let i = 0; i < localStorage.length; i++) {
    const obj = JSON.parse(localStorage.getItem(localStorage.key(i)));
    if (obj.status === "Approved") sum += Number(obj.amount);
  }
  approvedAmount.textContent = sum;
}
totalApprovedAmount();
