let employees = JSON.parse(localStorage.getItem("employees")) || [];
let editIndex = null;

function renderTable(list=employees){
    empTable.innerHTML="";
    list.forEach((e,i)=>{
        empTable.innerHTML += `
            <tr>
                <td>EMP${(i+1).toString().padStart(3,'0')}</td>
                <td>${e.name}</td>
                <td>${e.dept}</td>
                <td>${e.desig}</td>
                <td>${e.phone}</td>
                <td>
                    <button class="action-btn" onclick="editEmp(${i})">Edit</button>
                    <button class="action-btn delete" onclick="deleteEmp(${i})">Delete</button>
                </td>
            </tr>
        `;
    });
}

function openModal(){
    modal.style.display="flex";
}

function closeModal(){
    modal.style.display="none";
    clearForm();
}

function saveEmployee(){
    const emp = {
        name:name.value.trim(),
        dept:dept.value.trim(),
        desig:desig.value.trim(),
        phone:phone.value.trim()
    };

    if(!emp.name||!emp.dept||!emp.desig||!emp.phone){
        showToast("All fields required!",true); return;
    }

    if(editIndex===null){
        employees.push(emp);
        showToast("Employee Added");
    }else{
        employees[editIndex]=emp;
        editIndex=null;
        formTitle.innerText="Add Employee";
        showToast("Employee Updated");
    }

    localStorage.setItem("employees",JSON.stringify(employees));
    closeModal();
    renderTable();
}

function editEmp(i){
    const e = employees[i];
    name.value=e.name;
    dept.value=e.dept;
    desig.value=e.desig;
    phone.value=e.phone;
    editIndex=i;
    formTitle.innerText="Edit Employee";
    openModal();
}

function deleteEmp(i){
    if(confirm("Delete this employee?")){
        employees.splice(i,1);
        localStorage.setItem("employees",JSON.stringify(employees));
        renderTable();
        showToast("Employee Deleted");
    }
}

function searchEmployee(){
    const val = search.value.toLowerCase();
    const filtered = employees.filter(e => 
        e.name.toLowerCase().includes(val) ||
        e.dept.toLowerCase().includes(val)
    );
    renderTable(filtered);
}

function clearForm(){
    name.value="";
    dept.value="";
    desig.value="";
    phone.value="";
}

function showToast(msg,error=false){
    toast.innerText=msg;
    toast.style.background = error ? "#ef4444" : "#22c55e";
    toast.style.display="block";
    setTimeout(()=>toast.style.display="none",2500);
}

renderTable();
