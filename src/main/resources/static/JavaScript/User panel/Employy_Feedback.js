const form = document.getElementById("feedbackForm");

const API = "http://localhost:8082/api/feedback"; // <-- correct port

form.addEventListener("submit", function(e){
    e.preventDefault();

    const data = {
        empId: document.getElementById("empId").value,
        empName: document.getElementById("empName").value,
        department: document.getElementById("dept").value,
        subject: document.getElementById("subject").value.trim(),
        message: document.getElementById("message").value.trim()
    };

    if(!data.subject || !data.message){
        alert("Please fill all required fields!");
        return;
    }

    fetch(API + "/save", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    })
    .then(res => res.json())
    .then(() => {
        alert("Feedback submitted successfully!");
        form.reset();
    })
    .catch(err => {
        console.error(err);
        alert("Server error!");
    });
});
