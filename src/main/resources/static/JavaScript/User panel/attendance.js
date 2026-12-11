const API = "http://localhost:8088/api/attendance";


window.onload = loadAttendance;

function punchIn(){

    let empId = "EMP1025";

    fetch(API + "/in/" + empId, { method:"POST" })
    .then(res => res.text())
    .then(msg => {

        if(msg === "ALREADY_MARKED"){
            alert("Today's attendance already marked!");
        } else {
            alert("Punch In successful");
            loadAttendance();
        }
    });
}

function punchOut(){
    alert("Punch Out recorded");
}

function loadAttendance(){

    let empId = "EMP1025";

    fetch(API + "/employee/" + empId)
    .then(res => res.json())
    .then(data => {

        let p=0,a=0,l=0;
        let html=`<tr><th>Date</th><th>Day</th><th>Status</th></tr>`;

        data.forEach(x=>{
            let d=new Date(x.date);
            let day=d.toLocaleDateString("en-IN",{weekday:'long'});
            let date=d.toLocaleDateString("en-IN",{day:'2-digit',month:'short',year:'numeric'});

            let cls="";
            if(x.status==="Present"){cls="present";p++;}
            if(x.status==="Absent"){cls="absent";a++;}
            if(x.status==="Leave"){cls="leave";l++;}

            html+=`<tr>
                <td>${date}</td>
                <td>${day}</td>
                <td class="${cls}">${x.status}</td>
            </tr>`;
        });

        let total=p+a+l;
        let percent= total?((p/total)*100).toFixed(0):0;

        document.getElementById("p").innerText=p;
        document.getElementById("a").innerText=a;
        document.getElementById("l").innerText=l;
        document.getElementById("per").innerText=percent+"%";

        document.getElementById("table").innerHTML=html;

        let today = new Date().toISOString().split('T')[0];
        let found = data.find(a => a.date === today);
        document.getElementById("todayStatus").innerText = found ? found.status : "Not Marked";
    });
}
