function animate(id,start,end,speed,suffix=""){
    let val=start;
    const el=document.getElementById(id);
    const timer=setInterval(()=>{
        val++;
        el.innerText=val+suffix;
        if(val>=end) clearInterval(timer);
    },speed);
}

animate("att",0,92,20,"%");
animate("leave",0,4,150);
animate("perf",0,88,25,"%");
animate("salary",0,35,40,"%");

setTimeout(()=>{
    p1.style.width="92%"; p1.innerText="92%";
    p2.style.width="85%"; p2.innerText="85%";
    p3.style.width="88%"; p3.innerText="88%";
},600);
