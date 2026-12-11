document.addEventListener("DOMContentLoaded",()=>{

    let base = 25000;
    let allow = 4000;
    let deduct = 2000;
    let net = base + allow - deduct;

    animate("base",base);
    animate("allow",allow);
    animate("deduct",deduct);
    animateNet("net",net);

    setTimeout(()=>{
        document.getElementById("bar").style.width="80%";
    },300);
});

function animate(id,target){
    let el=document.getElementById(id);
    let count=0;
    let speed=target/60;

    function run(){
        if(count<target){
            count+=speed;
            el.innerText=Math.floor(count);
            requestAnimationFrame(run);
        }else{
            el.innerText=target;
        }
    }
    run();
}

function animateNet(id,target){
    let el=document.getElementById(id);
    let count=0;
    let speed=target/60;

    function run(){
        if(count<target){
            count+=speed;
            el.innerText="₹ "+Math.floor(count);
            requestAnimationFrame(run);
        }else{
            el.innerText="₹ "+target;
        }
    }
    run();
}
