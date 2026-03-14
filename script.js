// DARK MODE

const toggle = document.getElementById("modeToggle");

toggle.onclick = function(){

document.body.classList.toggle("dark");

};



// STICKY NAVBAR

window.addEventListener("scroll", function(){

let navbar = document.getElementById("navbar");

if(window.scrollY > 50){

navbar.classList.add("sticky");

}else{

navbar.classList.remove("sticky");

}

});



// SMOOTH SCROLL

document.querySelectorAll("nav a").forEach(link => {

link.addEventListener("click", function(e){

e.preventDefault();

const target = document.querySelector(this.getAttribute("href"));

target.scrollIntoView({

behavior:"smooth"

});

});

});