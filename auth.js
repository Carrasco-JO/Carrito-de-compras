function register(){

let email = document.getElementById("email").value
let password = document.getElementById("password").value

localStorage.setItem(email,password)

alert("Usuario registrado")

window.location="login.html"

}


function login(){

let email = document.getElementById("email").value
let password = document.getElementById("password").value

let storedPassword = localStorage.getItem(email)

if(password === storedPassword){

localStorage.setItem("loggedUser",email)

window.location="index.html"

}else{

alert("Datos incorrectos")

}

}


function logout(){

localStorage.removeItem("loggedUser")

window.location="login.html"

}


document.addEventListener("DOMContentLoaded",()=>{

let user = localStorage.getItem("loggedUser")

if(user){

let userText = document.getElementById("user")

if(userText){

userText.innerText="Bienvenido "+user

}

let loginLink = document.getElementById("loginLink")

let registerLink = document.getElementById("registerLink")

if(loginLink) loginLink.style.display="none"

if(registerLink) registerLink.style.display="none"

}

})