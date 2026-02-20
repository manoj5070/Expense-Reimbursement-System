// const form = document.querySelector('.form-container');

const nameInput = document.querySelector("#employeeName");
const emailInput = document.querySelector("#email");
const phoneInput = document.querySelector("#phone");
const departmentInput = document.querySelector("#department");
const categoryInput = document.querySelector("#category");
const dateInput = document.querySelector("#date");
const amountInput = document.querySelector("#amount");
const receiptInput = document.querySelector("#receipt");
const statusInput = document.querySelector("#status");

function displayError(inputElement, message) {
  const errorElement = document.querySelector(`#${inputElement.id}-error`);
  if (errorElement) {
    errorElement.textContent = message;
    inputElement.classList.add("invalid");
    inputElement.classList.remove("valid");
  }
}
function clearError(inputElement) {
  const errorElement = document.querySelector(`#${inputElement.id}-error`);
  if (errorElement) {
    errorElement.textContent = "";
    inputElement.classList.remove("invalid");
    inputElement.classList.add("valid");
  }
}
export function validateName(name) {
  if (name.trim() === "" || name.length < 3) {
    displayError(nameInput, "Name is required.");
    return false;
  } else {
    clearError(nameInput);
    return true;
  }
}

export function validateEmail(email) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    displayError(emailInput, "Please enter a valid email address.");
    return false;
  } else {
    clearError(emailInput);
    return true;
  }
}

export function validatePhone(phone) {
  const phonePattern = /^[6-9]\d{9}$/;
  if (!phone || phone.trim() === "") {
    displayError(phoneInput, "At least one phone number is required.");
    return false;
  }
  const numbers = phone
    .toString()
    .split(/[\s,]+/)
    .filter(Boolean);

  for (let num of numbers) {
    if (!phonePattern.test(num)) {
      displayError(
        phoneInput,
        "Each phone number must be 10 digits starting with 6-9.",
      );
      return false;
    }
  }
  clearError(phoneInput);
  return true;
}

export function validateDepartment(department) {
  if (department === "" || department === "Select") {
    displayError(departmentInput, "Please select a department.");
    return false;
  } else {
    clearError(departmentInput);
    return true;
  }
}

export function validateCategory(category) {
  if (category === "" || category === "Select") {
    displayError(categoryInput, "Please select a category.");
    return false;
  } else {
    clearError(categoryInput);
    return true;
  }
}

export function validateDate(date) {
  if (date === "") {
    displayError(dateInput, "Date is required.");
    return false;
  }
  clearError(dateInput);
  return true;
}

export function validateAmount(amount) {
  if (
    isNaN(parseFloat(amount)) ||
    parseFloat(amount) < 100 ||
    parseFloat(amount) > 50000
  ) {
    displayError(amountInput, "Please enter a valid amount.");
    return false;
  } else {
    clearError(amountInput);
    return true;
  }
}

export function validateReceipt(fileInput) {
  if (fileInput && fileInput.files.length === 0) {
    displayError(receiptInput, "Receipt file is required.");
    return false;
  }
  clearError(receiptInput);
  return true;
}

export function validateStatus(status) {
  if (status === "" || status === "Select") {
    displayError(statusInput, "Please select a status.");
    return false;
  } else {
    clearError(statusInput);
    return true;
  }
}

export * from "./validation.js";
