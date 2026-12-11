let leaves = JSON.parse(localStorage.getItem("leaves")) || [
    {name:"Rahul Sharma",dept:"IT",from:"20 Jan 2026",to:"22 Jan 2026",reason:"Personal Work",status:"Pending"},
    {name:"Anjali Patel",dept:"HR",from:"25 Jan 2026",to:"26 Jan 2026",reason:"Medical",status:"Approved"},
    {name:"Amit Verma",dept:"Finance",from:"28 Jan 2026",to:"30 Jan 2026",reason:"Family Function",status:"Rejected"}
];

function renderTable(){
    leaveTable.innerHTML="";
    leaves.forEach((l,i)=>{
        leaveTable.innerHTML += `
            <tr>
                <td>LV${(i+101)}</td>
                <td>${l.name}</td>
                <td>${l.dept}</td>
                <td>${l.from}</td>
                <td>${l.to}</td>
                <td>${l.reason}</td>
                <td><span class="status ${l.status.toLowerCase()}">${l.status}</span></td>
                <td>
                    ${l.status==="Pending"?`
                        <button class="action-btn approve" onclick="updateStatus(${i},'Approved')">Approve</button>
                        <button class="action-btn reject" onclick="updateStatus(${i},'Rejected')">Reject</button>
                    `:""}
                    <button class="action-btn delete" onclick="deleteLeave(${i})">Delete</button>
                </td>
            </tr>
        `;
    });
}

function updateStatus(i,status){
    leaves[i].status=status;
    localStorage.setItem("leaves",JSON.stringify(leaves));
    renderTable();
    showToast("Leave "+status);
}

function deleteLeave(i){
    if(confirm("Delete this leave request?")){
        leaves.splice(i,1);
        localStorage.setItem("leaves",JSON.stringify(leaves));
        renderTable();
        showToast("Leave Deleted");
    }
}

function showToast(msg){
    toast.innerText=msg;
    toast.style.display="block";
    setTimeout(()=>toast.style.display="none",2500);
}

renderTable();
