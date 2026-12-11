/* Clock */
function updateClock(){
    const now = new Date();
    document.getElementById("clock").innerText =
        now.toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit',second:'2-digit'});
}
setInterval(updateClock,1000);
updateClock();

/* Greeting */
const hour = new Date().getHours();
let greeting = "Welcome";
if(hour < 12) greeting = "Good Morning ☀";
else if(hour < 18) greeting = "Good Afternoon 🌤";
else greeting = "Good Evening 🌙";
document.getElementById("greet").innerText = greeting + ", Rahul 👋";

/* Animated Counter */
function animate(id, start, end, speed, prefix=""){
    let val = start;
    const el = document.getElementById(id);
    const timer = setInterval(() => {
        val++;
        el.innerText = prefix + val;
        if(val >= end) clearInterval(timer);
    }, speed);
}

animate("present",0,22,40);
animate("absent",0,2,200);
animate("leave",0,1,400);
animate("salary",0,45,30,"₹");
