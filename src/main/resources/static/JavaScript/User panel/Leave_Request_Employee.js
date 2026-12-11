const API = "http://localhost:8088/api/leave";

window.onload = loadLeaveStatus;

document.getElementById("leaveForm").addEventListener("submit", function(e){
    e.preventDefault();
    submitLeave();
});

function submitLeave(){

    let data = {
        empId: document.getElementById("empId").value,
        empName: document.getElementById("empName").value,
        fromDate: document.getElementById("fromDate").value,
        toDate: document.getElementById("toDate").value,
        reason: document.getElementById("reason").value
    };

    if(!data.fromDate || !data.toDate || !data.reason){
        alert("Please fill all fields");
        return;
    }

    fetch(API + "/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    })
    .then(res => res.json())
    .then(() => {
        alert("Leave request submitted successfully");
        document.getElementById("leaveForm").reset();
        loadLeaveStatus();
    })
    .catch(err => {
        console.error(err);
        alert("Server error");
    });
}

function loadLeaveStatus(){

    let empId = document.getElementById("empId").value;

    fetch(API + "/employee/" + empId)
    .then(res => res.json())
    .then(data => {

        let box = document.getElementById("statusBox");
        box.innerHTML = "<h3>Leave Status</h3>";

        if(data.length === 0){
            box.innerHTML += "<p>No leave requests found</p>";
            return;
        }

        data.forEach(lv => {
            box.innerHTML += `
                <div class="leave-row">
                    <span>${lv.fromDate} → ${lv.toDate}</span>
                    <span class="status">${lv.status}</span>
                </div>
            `;
        });
    })
    .catch(err => console.error(err));
}
