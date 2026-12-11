function toggleFAQ(item){
    const ans = item.querySelector(".faq-answer");
    const icon = item.querySelector("span");

    if(ans.style.display === "block"){
        ans.style.display = "none";
        icon.innerText = "+";
    } else {
        ans.style.display = "block";
        icon.innerText = "-";
    }
}

/* Popup */
function showWarning(){
    document.getElementById("popup").style.display="flex";
}
function closePopup(){
    document.getElementById("popup").style.display="none";
}
