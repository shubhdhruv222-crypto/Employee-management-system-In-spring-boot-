const editBtn = document.getElementById("editBtn");
const saveBtn = document.getElementById("saveBtn");
const cancelBtn = document.getElementById("cancelBtn");

const nameInput  = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");

let oldData = {};

/* Load data from localStorage */
window.onload = () => {
    const data = JSON.parse(localStorage.getItem("empProfile"));

    if(data){
        nameInput.value  = data.name;
        emailInput.value = data.email;
        phoneInput.value = data.phone;
    } else {
        nameInput.value  = "Rahul Sharma";
        emailInput.value = "rahul@gmail.com";
        phoneInput.value = "9876543210";
    }
};

/* Enable Edit */
editBtn.onclick = () => {
    oldData = {
        name: nameInput.value,
        email: emailInput.value,
        phone: phoneInput.value
    };

    nameInput.disabled  = false;
    emailInput.disabled = false;
    phoneInput.disabled = false;

    editBtn.style.display = "none";
    saveBtn.style.display = "block";
};

/* Save */
saveBtn.onclick = () => {

    const name  = nameInput.value.trim();
    const email = emailInput.value.trim();
    const phone = phoneInput.value.trim();

    if(!name || !email || !phone){
        alert("All fields are required!");
        return;
    }

    if(!/^\S+@\S+\.\S+$/.test(email)){
        alert("Enter valid email!");
        return;
    }

    if(!/^\d{10}$/.test(phone)){
        alert("Enter valid 10 digit mobile number!");
        return;
    }

    localStorage.setItem("empProfile", JSON.stringify({ name, email, phone }));

    nameInput.disabled  = true;
    emailInput.disabled = true;
    phoneInput.disabled = true;

    saveBtn.style.display = "none";
    editBtn.style.display = "block";

    alert("Profile Updated Successfully!");
};

/* Cancel */
cancelBtn.onclick = () => {
    nameInput.value  = oldData.name;
    emailInput.value = oldData.email;
    phoneInput.value = oldData.phone;

    nameInput.disabled  = true;
    emailInput.disabled = true;
    phoneInput.disabled = true;

    saveBtn.style.display = "none";
    editBtn.style.display = "block";
};
