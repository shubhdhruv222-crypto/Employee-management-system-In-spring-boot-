const api = "http://localhost:8082/api/department";

const dname = document.getElementById("dname");
const dhead = document.getElementById("dhead");
const ddesc = document.getElementById("ddesc");
const deptTable = document.getElementById("deptTable");
const toast = document.getElementById("toast");

/* Load Employees for Department Head Dropdown */
function loadEmployeesForHead(){
    fetch(api + "/employees")
    .then(res => res.json())
    .then(data => {
        dhead.innerHTML = `<option value="">Select Department Head</option>`;
        data.forEach(e => {
            dhead.innerHTML += `<option value="${e.id}|${e.name}">${e.name}</option>`;
        });
    });
}

/* Save Department */
function saveDepartment(){

    if(!dname.value.trim() || !dhead.value){
        showToast("All fields required!", true);
        return;
    }

    const headData = dhead.value.split("|");

    const dept = {
        name: dname.value.trim(),
        headId: headData[0],
        headName: headData[1],
        description: ddesc.value.trim()
    };

    fetch(api + "/save", {
        method:"POST",
        headers:{ "Content-Type":"application/json" },
        body: JSON.stringify(dept)
    })
    .then(res => res.json())
    .then(() => {
        showToast("Department Saved Successfully");
        clearForm();
        loadDepartments();
    });
}

/* Load Departments */
function loadDepartments(){
    fetch(api + "/all")
    .then(res => res.json())
    .then(data => {
        deptTable.innerHTML = "";
        data.forEach(d => {
            deptTable.innerHTML += `
                <tr>
                    <td>${d.id}</td>
                    <td>${d.name}</td>
                    <td>${d.headName}</td>
                    <td>
                        <button class="action-btn delete" onclick="deleteDept(${d.id})">Delete</button>
                    </td>
                </tr>
            `;
        });
    });
}

/* Delete Department */
function deleteDept(id){
    if(confirm("Delete this department?")){
        fetch(api + "/" + id, { method:"DELETE" })
        .then(() => {
            showToast("Department Deleted");
            loadDepartments();
        });
    }
}

/* Clear Form */
function clearForm(){
    dname.value="";
    dhead.value="";
    ddesc.value="";
}

/* Toast */
function showToast(msg, error=false){
    toast.innerText = msg;
    toast.style.background = error ? "#ef4444" : "#22c55e";
    toast.style.display = "block";
    setTimeout(()=>toast.style.display="none",2500);
}

/* On Page Load */
window.onload = () => {
    loadEmployeesForHead();
    loadDepartments();
};
