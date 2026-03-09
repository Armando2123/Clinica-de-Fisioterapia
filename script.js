function validarLogin(){

let email = document.getElementById("email");
let password = document.getElementById("password");

let emailError = document.getElementById("emailError");
let passError = document.getElementById("passError");

emailError.textContent = "";
passError.textContent = "";

email.classList.remove("input-error");
password.classList.remove("input-error");

let valido = true;

/* validar correo */

if(!email.value.includes("@")){
emailError.textContent = "El correo debe contener @";
email.classList.add("input-error");
valido = false;
}

/* validar contraseña */

if(password.value.length < 8){
passError.textContent = "La contraseña debe tener al menos 8 caracteres";
password.classList.add("input-error");
valido = false;
}

/* si todo es correcto */

if(valido){
alert("Inicio de sesión correcto");
}

}

/* mostrar / ocultar contraseña */

function togglePassword(){

let password = document.getElementById("password");

if(password.type === "password"){
password.type = "text";
}else{
password.type = "password";
}

}