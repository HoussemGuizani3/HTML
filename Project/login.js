
function Visiblesection() {
    document.getElementById('header').style.display = "none";
    document.getElementById('section').style.display = "block";
    document.getElementById('article').style.display = "none";
    document.getElementById('input1').value = '';
    document.getElementById('input2').value = '';
    document.getElementById('input3').value = '';
    document.getElementById('input4').value = '';
    document.getElementById('input5').value = '';
    document.getElementById('input6').value = '';
    document.getElementById('email').value = '';
    var login_send = document.getElementById('email_resend_code');
    var email = document.getElementById('input_email').value;
    var button = document.getElementById('login');
    var msg = document.getElementById('erreur12');
    var eye = document.getElementById('eye');
    login_send.textContent = email;
    button.disabled = true;
    button.classList.remove('bt_Login_enabled');
    button.classList.add('bt_Login_disabled');
    password.style.borderColor = "#555";
    msg.style.display = 'none';
    eye.style.bottom = '16px';
    checkInput();

}
function VisibileArticle() {

    document.getElementById('header').style.display = "none";
    document.getElementById('section').style.display = "none";
    document.getElementById('article').style.display = "block";
    var email = document.getElementById('input_email').value;
    var emailtwo = document.getElementById('email').value;
    var emails = emailtwo + email;
    
    document.getElementById('email').value = emails;
    
}
function VisibleHeader() {
    document.getElementById('header').style.display = "block";
    document.getElementById('section').style.display = "none";
    document.getElementById('article').style.display = "none";
    document.getElementById('email').value = '';
    document.getElementById('password').value = '';

}
function checkemail() {
    var email = document.getElementById('input_email').value;
    var button = document.getElementById('next_bt');
    var msg1 = document.getElementById('erreur1');
    var msg2 = document.getElementById('erreur2');
    var length = email.length;
    button.disabled = false;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    var validLength = true;
    var validEmail = true;
    if (length <= 3) {
        console.log('length is valid');
        document.getElementById('input_email').style.borderColor = "red";
        button.classList.add('next_bt_disabled');
        button.classList.remove('next_bt_enabled');
        button.disabled = true;
        msg1.style.display = 'block';
        msg2.style.display = 'none';
        validLength = false;
        return validLength;
    }


    if (!emailRegex.test(email)) {
        console.log('email is valid');
        document.getElementById('input_email').style.borderColor = "red";
        button.classList.add('next_bt_disabled');
        button.classList.remove('next_bt_enabled');
        button.disabled = true;
        msg1.style.display = 'none';
        msg2.style.display = 'block';
        validEmail = false;
        return validEmail;
    }
    if (validLength && validEmail) {
        button.disabled = false;
        console.log('email is not valid');
        document.getElementById('input_email').style.borderColor = "green";
        button.classList.add('next_bt_enabled');
        button.classList.remove('next_bt_disabled');
        msg1.style.display = 'none';
        msg2.style.display = 'none';
        return true;
    }
}

function checkformEmail() {
    console.log('function check from email');
    var email = checkemail();

    if (email === true) {
        Visiblesection();
        console.log('form is valid');
        return true;
    } else {
        console.log('form is not valid');
        return false;
    }
}
/*
function lengthInput(input) {
    const x = document.getElementById(input);
    console.log('value : '+ input);
    x.addEventListener("keydown",(even) => {
        console.log(even.target.key); 
        const isControlKey = ["Backspace", "Tab", "Delete", "ArrowLeft", "ArrowRight"].includes(event.key);
        if(even.target.value.length === 1 && !isControlKey){
            even.preventDefault(); 
            
        }
   })
}*/

function lengthInput(input) {
    const x = document.getElementById(input);
    console.log('value : ' + input);

    x.addEventListener("keydown", (event) => {
        console.log(event.key);
        if (event.target.value.length === 1 && event.key !== "Backspace") {
            event.preventDefault();

        }
    });
    return true;
}

function checkInput() {
    var button = document.getElementById('bt_login');
    const first = document.getElementById('input1');
    const second = document.getElementById('input2');
    const thirst = document.getElementById('input3');
    const foor = document.getElementById('input4');
    const five = document.getElementById('input5');
    const sixe = document.getElementById('input6');

    if (first.value !== '' && second.value !== '' && thirst.value !== '' && foor.value !== '' && five.value !== '' && sixe.value !== '') {
        console.log('Valid');
        button.classList.add('btLogin_enabled');
        button.classList.remove('btLogin_disabled');
        button.disabled = false;
        return true;
    } else {
        console.log('the input is empty');
        button.classList.add('btLogin_disabled');
        button.classList.remove('btLogin_enabled');
        button.disabled = true;
        return false;
    }
}


function checkeye() {
    var eye = document.getElementById('eye');
    var password = document.getElementById('password');
    if (password.type === "password") {
        console.log('eye valid');
        eye.classList.add('fa-eye');
        eye.classList.remove('fa-eye-slash');
        password.type = "text";
        return true;
    }
    else {
        password.type = "password";
        eye.classList.add('fa-eye-slash');
        eye.classList.remove('fa-eye');
    }
}



function checkemailtwo() {
    var email = document.getElementById('email').value;
    var atSymbol = false;
    var symbolic = false;
    var pointSymbol = false;
    var validemail = true;
    var msg1 = document.getElementById('erreur11');


    for (var i = 0; i < email.length; i++) {
        if (email[i] === '@') {
            atSymbol = true;
            // console.log('check @');
        } else
            if (email[i] === '.' && atSymbol === true) {
                pointSymbol = true;
                //console.log('check point');
            } else
                if (!(email[i] >= 'a' && email[i] <= 'z' ||
                    email[i] >= 'A' && email[i] <= 'Z' ||
                    email[i] >= '0' && email[i] <= '9') &&
                    email[i] !== '.') {
                    symbolic = true;
                    // console.log('check symbol');
                }
    }

    if (atSymbol === true && pointSymbol === true && symbolic === false) {
        validemail = true;
        console.log('email is valid', validemail);
        document.getElementById('email').style.borderColor = "green";
        msg1.style.display = 'none';
        return validemail;
    } else {
        validemail = false;
        console.log('email is not valid', validemail);
        document.getElementById('email').style.borderColor = "red";
        msg1.style.display = 'block';
        return validemail;
    }

}


function checkpassword() {
    var password = document.getElementById('password').value;
    var button = document.getElementById('login');
    var character = false;
    var lengthinput = false;
    var symbol = false;
    var number = false;
    var validpassword = true;
    var msg1 = document.getElementById('erreur12');
    var eye = document.getElementById('eye');
    button.disabled = false;
    for (var i = 0; i < password.length; i++) {
        // console.log('character ', password[i]);
        if ((password[i] >= 'a' && password[i] <= 'z')) {


            character = true;
            console.log('character');
        }

        else if ((password[i] >= '0' && password[i] <= '9') || (/[ `!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~]/.test(password[i]))) {

            symbol = true;
            console.log('number');
        }
        if (password.length >= 10) {

            lengthinput = true;
            console.log('length');
        }
    }

    if (character === true && lengthinput === true && (number === true || symbol === true)) {
        validpassword = true;
        console.log('password is valid', validpassword);
        document.getElementById('password').style.borderColor = "green";
        msg1.style.display = 'none';
        eye.style.bottom = '16px';

        return validpassword;
    } else {
        validpassword = false;
        console.log('password is not valid', validpassword);
        document.getElementById('password').style.borderColor = "red";
        msg1.style.display = 'block';
        eye.style.bottom = '40px';

        return validpassword;
    }
}

function checkform() {
    console.log('function checkform');
    var email = checkemailtwo();
    var password = checkpassword();
    var button = document.getElementById('login');
    var validform = true;
    if (password === true && email === true) {
        button.classList.add('bt_Login_enabled');
        button.classList.remove('bt_Login_disabled');
        button.disabled = false;
        validform = true;
        console.log('form is valid ', validform);

    } else {
        button.classList.remove('bt_Login_enabled');
        button.classList.add('bt_Login_disabled');
        button.disabled = true;
        validform = false;
        console.log('form is not valid ', validform);
    }
}

