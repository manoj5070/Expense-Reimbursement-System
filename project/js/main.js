import { validateName, validateEmail,   validatePhone, validateDepartment, validateCategory,  validateDate, validateAmount,  validateReceipt, validateStatus } from './validation.js';
import {searchAll} from './storage.js';
import  {display,totalClaim,totalApproved,totalPen,totalApprovedAmount} from './ui.js';
import {generateUniqueId} from './utility.js';

// console.log(localStorage.getItem())
let index=localStorage.length+1;

const saveClaim = document.querySelector("#saveClaim");
const formContainer=document.querySelector('.form-container');

saveClaim.addEventListener("click", function (e) {
  e.preventDefault();
  formContainer.classList.add("form-active");
  Array.from(document.body.children).forEach((val) => {
    if (!val.classList.contains("form-container")) {
      val.style.filter = "blur(5px)";
    }
  });
});

let falsyCheck=true;
const submitBtn=document.querySelector('.submitBtn');
const name=document.querySelector('#employeeName');
const email=document.querySelector('#email');
const phone=document.querySelector('#phone');
const department=document.querySelector('#department');
const category=document.querySelector('#category');
const date=document.querySelector('#date');
const amount=document.querySelector('#amount');
const receipt=document.querySelector('#receipt');
const status=document.querySelector('#status');

let editId = null;

export function setEditId(id) {
  editId = id;
}

export function getEditId() {
  return editId;
}

submitBtn.addEventListener('click',function(e){
    e.preventDefault();
    const idToUse = getEditId() || generateUniqueId();
    const newRow = {
        id:idToUse,
        name: name.value,
        email: email.value,
        phone: phone.value,
        department: department.value,
        category: category.value,
        date: date.value,
        amount: amount.value,
        receipt: receipt.value,
        status: status.value
    };
    falsyCheck=checkValidate();
    if(falsyCheck){
    
        formContainer.classList.remove('form-active');
        localStorage.setItem(idToUse, JSON.stringify(newRow));
    Array.from(document.body.children).forEach(val=>{
            val.style.filter='none';
    })
    name.value = '';
    email.value = '';
    phone.value = '';
    department.value = '';
    category.value = '';
    date.value = '';
    amount.value = '';
    receipt.value = '';
        status.value = '';
        setEditId(null);
}
display();
totalApprovedAmount();
totalPen();
totalApproved();
totalClaim();
});

const errorSpan = document.querySelector(".error-message");
//  console.log(errorSpan);
 function checkValidate() {
    const fields = [
        { el: name, validator: validateName },
        { el: email, validator: validateEmail },
        { el: phone, validator: validatePhone },
        { el: department, validator: validateDepartment },
        { el: category, validator: validateCategory },
        { el: date, validator: validateDate },
        { el: amount, validator: validateAmount },
        { el: receipt, validator: validateReceipt },
        { el: status, validator: validateStatus }
    ];
    
    let allValid = true; 
    fields.forEach(({ el, validator }) => {
        if (!el) {
            allValid = false;
            return;
        }
        // console.log(el);
        el.addEventListener('input', () => {
            if (validator(el.value)) {
                el.classList.remove('input-error');
               
            } else {
                el.classList.add('input-error');
                el.append(errorSpan);
                allValid = false;
            }
        });
        if (!validator(el.value)) {
            el.classList.add('input-error');
            allValid = false;
        } else {
            el.classList.remove('input-error');
            console.log(errorSpan);
        }
    });

    return allValid;
}
const cancelBtn=document.querySelector('.cancelBtn');
cancelBtn.addEventListener('click',function(e){
    e.preventDefault();
    formContainer.classList.remove('form-active');
    Array.from(document.body.children).forEach(val=>{
                    val.style.filter='none';
    })
    display();
})

searchAll();



