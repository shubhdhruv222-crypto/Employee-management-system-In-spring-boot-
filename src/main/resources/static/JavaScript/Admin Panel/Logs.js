let logs = [
    {user:"Admin",type:"login",desc:"Admin logged into system"},
    {user:"Admin",type:"update",desc:"Updated salary record of Rahul Sharma"},
    {user:"Admin",type:"approve",desc:"Approved leave request of Anjali Patel"},
    {user:"Admin",type:"delete",desc:"Deleted employee record EMP105"},
    {user:"Admin",type:"reject",desc:"Rejected leave of Amit Verma"}
];

function renderLogs(list){
    logTable.innerHTML="";
    list.forEach((l,i)=>{
        const date = new Date();
        logTable.innerHTML += `
            <tr>
                <td>LOG${i+101}</td>
                <td>${l.user}</td>
                <td><span class="tag ${l.type}">${l.type.toUpperCase()}</span></td>
                <td>${l.desc}</td>
                <td>${date.toLocaleDateString()}</td>
                <td>${date.toLocaleTimeString()}</td>
            </tr>
        `;
    });
}

function filterLogs(){
    const val = filter.value;
    if(val==="all") renderLogs(logs);
    else renderLogs(logs.filter(l=>l.type===val));
}

search.onkeyup = () => {
    const text = search.value.toLowerCase();
    renderLogs(logs.filter(l => l.desc.toLowerCase().includes(text)));
}

renderLogs(logs);
