// BOTONES DE IMAGENES

function toggleContent(textId,imageId){

const text = document.getElementById(textId);
const image = document.getElementById(imageId);

text.classList.toggle("show");
image.classList.toggle("show");

}


// BOTON FINAL

const finalBtn = document.getElementById("final-btn");
const finalMessage = document.getElementById("final-message");

finalBtn.addEventListener("click",()=>{

finalMessage.classList.toggle("show");

});


// CORAZONES FLOTANDO

const heartsContainer = document.querySelector(".hearts");

function createHeart(){

const heart = document.createElement("div");

heart.classList.add("heart");

heart.innerHTML = "❤";

heart.style.left = Math.random()*100 + "vw";

heart.style.fontSize = Math.random()*20 + 15 + "px";

heart.style.animationDuration = Math.random()*3 + 5 + "s";

heartsContainer.appendChild(heart);

setTimeout(()=>{
heart.remove();
},8000);

}

setInterval(createHeart,700);