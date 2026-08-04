function validateName(){

    let name = document.getElementById("name").value;

    if(name.length < 3){
        document.getElementById("nameError").innerHTML =
        "Name must contain at least 3 characters.";
    }else{
        document.getElementById("nameError").innerHTML = "";
    }

}

function validateEmail(){

    let email = document.getElementById("email").value;

    if(email.includes("@") && email.includes(".")){
        document.getElementById("emailError").innerHTML = "";
    }else{
        document.getElementById("emailError").innerHTML =
        "Enter a valid email address.";
    }

}

function validatePhone(){

    let phone = document.getElementById("phone").value;

    if(phone.length == 11 && phone.startsWith("0")){
        document.getElementById("phoneError").innerHTML = "";
    }else{
        document.getElementById("phoneError").innerHTML =
        "Phone number must start with 0 and contain exactly 11 digits.";
    }

}

function validatePassword(){

    let password = document.getElementById("password").value;

    if(password.length >= 8){
        document.getElementById("passwordError").innerHTML = "";
    }else{
        document.getElementById("passwordError").innerHTML =
        "Password must be at least 8 characters.";
    }

}

function submitForm(){

    validateName();
    validateEmail();
    validatePhone();
    validatePassword();

    let nameError = document.getElementById("nameError").innerHTML;
    let emailError = document.getElementById("emailError").innerHTML;
    let phoneError = document.getElementById("phoneError").innerHTML;
    let passwordError = document.getElementById("passwordError").innerHTML;

    if(nameError == "" &&
       emailError == "" &&
       phoneError == "" &&
       passwordError == ""){

        alert("Form submitted successfully!");

    }else{

        alert("Please correct the errors before submitting.");

    }

}