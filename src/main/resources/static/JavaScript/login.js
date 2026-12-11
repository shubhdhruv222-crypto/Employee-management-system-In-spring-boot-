function togglePass(){
    const pass = document.getElementById("password");
    pass.type = pass.type === "password" ? "text" : "password";
}

function login(){

    const box = document.getElementById("loginBox");
    const error = document.getElementById("error");

    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value.trim();

    error.style.display = "none";

    if(!username || !password){
        showError("Please fill all fields!");
        return;
    }

    if(username === "admin" && password === "admin123"){
        window.location.href = "/admin/dashboard";
    }
    else if(username === "employee" && password === "admin123"){
        window.location.href = "/employee/dashboard";
    }
    else{
        showError("Invalid username or password!");
    }

    function showError(msg){
        error.innerText = msg;
        error.style.display = "block";
        box.classList.add("shake");
        setTimeout(()=>box.classList.remove("shake"),400);
    }
}
