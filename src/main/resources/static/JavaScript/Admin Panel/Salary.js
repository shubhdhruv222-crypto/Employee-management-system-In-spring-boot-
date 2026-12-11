const api = "http://localhost:8082/api/salary";

const emp = document.getElementById("emp");
const dept = document.getElementById("dept");
const baseInput = document.getElementById("base");
const allowInput = document.getElementById("allow");
const deductInput = document.getElementById("deduct");
const netSpan = document.getElementById("net");
const salaryTable = document.getElementById("salaryTable");
const toast = document.getElementById("toast");

function loadEmployees(){
    fetch(api + "/employees")
    .then(res => res.json())
    .then(data => {
        emp.innerHTML = `<option value="">Select Employee</option>`;
        data.forEach(e => {
            emp.innerHTML += `<option value="${e.id}">${e.name}</option>`;
        });
    });
}

function calcSalary(){
    const base = parseFloat(baseInput.value) || 0;
    const allow = parseFloat(allowInput.value) || 0;
    const deduct = parseFloat(deductInput.value) || 0;

    const total = (base + allow) - deduct;
    netSpan.innerText = "₹ " + (total > 0 ? total : 0);
}

function saveSalary(){

    const empId = emp.value;
    const empName = emp.options[emp.selectedIndex].text;

    const base = parseFloat(baseInput.value) || 0;
    const allow = parseFloat(allowInput.value) || 0;
    const deduct = parseFloat(deductInput.value) || 0;
    const netSalary = (base + allow) - deduct;

    if(!empId || !dept.value || base <= 0){
        showToast("Fill all required fields", true);
        return;
    }

    const salary = {
        empId: empId,
        empName: empName,
        department: dept.value,
        baseSalary: base,
        allowance: allow,
        deduction: deduct,
        netSalary: netSalary
    };

    fetch(api + "/save", {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify(salary)
    })
    .then(res => res.json())
    .then(() => {
        showToast("Salary Saved");
        clearForm();
        loadSalaries();
    });
}

function loadSalaries(){
    fetch(api + "/all")
    .then(res => res.json())
    .then(data => {
        salaryTable.innerHTML = "";
        data.forEach(s => {
            salaryTable.innerHTML += `
                <tr>
                    <td>${s.id}</td>
                    <td>${s.empName}</td>
                    <td>${s.department}</td>
                    <td>₹${s.baseSalary}</td>
                    <td>₹${s.allowance}</td>
                    <td>₹${s.deduction}</td>
                    <td><b>₹${s.netSalary}</b></td>
                    <td>
                        <button onclick="deleteSalary(${s.id})">❌</button>
                    </td>
                </tr>
            `;
        });
    });
}

function deleteSalary(id){
    if(confirm("Delete this salary record?")){
        fetch(api + "/" + id, { method:"DELETE" })
        .then(() => {
            showToast("Salary Deleted");
            loadSalaries();
        });
    }
}

function clearForm(){
    emp.value="";
    dept.value="";
    baseInput.value="";
    allowInput.value="";
    deductInput.value="";
    netSpan.innerText="₹ 0";
}

function showToast(msg, error=false){
    toast.innerText = msg;
    toast.style.background = error ? "#ef4444" : "#22c55e";
    toast.style.display="block";
    setTimeout(()=>toast.style.display="none",2500);
}

window.onload = () => {
    loadEmployees();
    loadSalaries();
};
