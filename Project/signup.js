function Visiblesection() {
    document.getElementById('header').style.display = "none";
    document.getElementById('section').style.display = "block";
    document.getElementById('article').style.display = "none";
    document.getElementById('aside').style.display = "none";
    var input = document.getElementById('input_password');
    var button = document.getElementById('bt_password');
    var inputOne = document.getElementById('input_checkOne');
    var inputTow = document.getElementById('input_checktwo');
    var inputThree = document.getElementById('input_checkthree');
    button.classList.add('next_bt_disabled');
    button.classList.remove('next_bt_enabled');
    input.value = '';
    input.style.borderColor = '#555';
    button.disabled = true;
    inputOne.checked = false;
    inputTow.checked = false;
    inputThree.checked = false;

}

function Visiblearticle() {
    document.getElementById('header').style.display = "none";
    document.getElementById('section').style.display = "none";
    document.getElementById('article').style.display = "block";
    document.getElementById('aside').style.display = "none";

    var inputName = document.getElementById('input_name');
    var inputDay = document.getElementById('input_day');
    var inputMonth = document.getElementById('input_month');
    var inputYears = document.getElementById('input_years');
    var gender = document.getElementById('label_gender');
    var radioMan = document.getElementById('man');
    var radioWoman = document.getElementById('woman');
    var radioOther = document.getElementById('other');
    var button = document.getElementById('bt_form');
    var checkbox1 = document.getElementById('check1');
    var checkbox2 = document.getElementById('check2');
    var button1 = document.getElementById('bt_button_check');

    inputName.value = '';
    inputName.style.borderColor = '#555';
    inputDay.value = '';
    inputDay.style.borderColor = '#555';
    inputMonth.value = '#';
    inputMonth.style.borderColor = '#555';
    inputYears.value = '';
    inputYears.style.borderColor = '#555';
    gender.style.color = 'white';
    radioMan.checked = false;
    radioWoman.checked = false;
    radioOther.checked = false;
    button.classList.add('next_bt_disabled');
    button.classList.remove('next_bt_enabled');
    button.disabled = true;

    checkbox1.checked = false;
    checkbox2.checked = false;
    button1.disabled = true;
    button1.classList.add('next_bt_disabled');
    button1.classList.remove('next_bt_enabled');


}

function Visibleaside() {
    document.getElementById('header').style.display = "none";
    document.getElementById('section').style.display = "none";
    document.getElementById('article').style.display = "none";
    document.getElementById('aside').style.display = "block";
}


function checkemail() {
    var email = document.getElementById('input_email').value;
    var atSymbol = false;
    var symbolic = false;
    var pointSymbol = false;
    var validemail = true;

    var button = document.getElementById('bt_email');
    var msg = document.getElementById('msgErreur');
    var erreur = document.getElementById('erreur');
    var img_E = document.getElementById('img_erreur');
    button.disabled = false;


    if (email.length < 6) {
        msg.textContent = 'Please enter a valid address mininum 6 character';
        document.getElementById('input_email').style.borderColor = 'red';
        button.classList.add('next_bt_disabled');
        button.classList.remove('next_bt_enabled');
        button.disabled = true;
        erreur.classList.remove('erreur_valid');
        erreur.classList.add('erreur_rejet');
        img_E.style.display = 'block';
        return false;
    }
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
        document.getElementById('input_email').style.borderColor = "green";
        button.classList.add('next_bt_enabled');
        button.classList.remove('next_bt_disabled');
        document.getElementById('msgErreur').textContent = '';
        erreur.classList.remove('erreur_rejet');
        erreur.classList.add('erreur_valid');
        img_E.style.display = 'none';
        button.disabled = false;
        return validemail;
    } else {
        validemail = false;
        console.log('email is not valid', validemail);
        document.getElementById('input_email').style.borderColor = "red";
        document.getElementById('msgErreur').textContent = 'Please enter email valid';
        button.classList.add('next_bt_disabled');
        button.classList.remove('next_bt_enabled');
        button.disabled = true;
        erreur.classList.remove('erreur_valid');
        erreur.classList.add('erreur_rejet');
        img_E.style.display = 'block';
        return validemail;
    }

}

function checkformEmail() {
    console.log('function checkform');
    var email = checkemail();
    var validform = true;

    if (email === true) {
        Visiblesection();
        validform = true;
        console.log('form is valid', validform);

    } else {

        validform = false;

        console.log('form is not valid', validform);
    }
}

function checkpassword() {
    var password = document.getElementById('input_password').value;
    // console.log('check password');
    var character = false;
    var lengthinput = false;
    var symbol = false;
    var number = false;
    var validpassword = true;
    var button = document.getElementById('bt_password');
    var msg = document.getElementById('msgErreurP');
    var inputOne = document.getElementById('input_checkOne');
    var inputTow = document.getElementById('input_checktwo');
    var inputThree = document.getElementById('input_checkthree');
    button.disabled = false;
    inputOne.checked = false;
    inputTow.checked = false;
    inputThree.checked = false;


    for (var i = 0; i < password.length; i++) {
        // console.log('character ', password[i]);
        if ((password[i] >= 'a' && password[i] <= 'z')) {

            inputOne.checked = true;
            character = true;
            console.log('character');
        }

        if ((password[i] >= '0' && password[i] <= '9') || (/[ `!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~]/.test(password[i]))) {

            number = true;
            symbol = true;
            inputTow.checked = true;
            console.log('number');
        }
        if (password.length >= 10) {

            lengthinput = true;
            inputThree.checked = true;
            console.log('length');
        }

    }

    if (character === true && lengthinput === true && (number === true || symbol === true)) {
        validpassword = true;
        console.log('password is valid', validpassword);
        document.getElementById('input_password').style.borderColor = "green";
        button.classList.add('next_bt_enabled');
        button.classList.remove('next_bt_disabled');
        return validpassword;
    } else {

        validpassword = false;
        console.log('password is not valid', validpassword);
        document.getElementById('input_password').style.borderColor = "red";
        button.classList.add('next_bt_disabled');
        button.classList.remove('next_bt_enabled');
        return validpassword;
    }
}

function checkformPassword() {
    console.log('function checkform');
    var password = checkpassword();
    var validform = true;
    if (password === true) {
        Visiblearticle();
        validform = true;
        console.log('form is valid password', validform);

    } else {
        validform = false;
        console.log('form is not valid password', validform);
    }
}

function checkeye() {
    var eye = document.getElementById('eye');
    var password = document.getElementById('input_password');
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

function checkname() {
    console.log('function name');
    var name = document.getElementById('input_name').value;
    var msg = document.getElementById('msgErreur1');
    var erreur = document.getElementById('erreur1');
    var img_E = document.getElementById('img_erreur1');
    var etat = true;
    for (var i = 0; i < name.length; i++) {
        if (name[i] !== ' ' && isNaN(name[i]) === false) {
            etat = false;
        }
    }

    if (etat === false || name.length < 3) {
        document.getElementById('input_name').style.borderColor = "red";
        msg.textContent = 'Please enter a valid name mininum 3 character';
        msg.style.display = 'block';
        return false;
    } else {
        document.getElementById('input_name').style.borderColor = "green";
        msg.style.display = 'none';
        return true;

    }
    checkform();

}

function checkday() {
    console.log('function day');
    var day = document.getElementById('input_day').value;
    var etat = false;


    if (day >= 1 && day <= 31) {
        document.getElementById('input_day').style.borderColor = "green";
        console.log('day valide');
        return true;

    } else {
        document.getElementById('input_day').style.borderColor = "red";
        console.log('day invalide');
        return false;
    }
    checkform();
}

function checkyears() {
    console.log('function day');
    var yearsInput = document.getElementById('input_years').value;
    var years = Number(yearsInput);
    var etat = false;


    if (years >= 1950 && years <= 2015) {
        document.getElementById('input_years').style.borderColor = "green";
        console.log('years valide');
        return true;


    } else {
        document.getElementById('input_years').style.borderColor = "red";
        console.log('years invalide');
        return false;

    }
    checkform();
}

function checkmonth() {
    console.log('function day');
    var month = document.getElementById('input_month').value;
    var etat = false;
    if (month !== "#") {
        etat = true;
    }

    if (etat === false) {
        document.getElementById('input_month').style.borderColor = "red";
        console.log('month invalide');
        return false;

    } else {
        document.getElementById('input_month').style.borderColor = "green";
        console.log('month valide');
        return true;

    }
    checkform();
}

function checkRadio() {

    const selected = document.querySelector('input[name="gender"]:checked');
    const label = document.getElementById('label_gender');

    if (!selected) {
        label.style.color = 'red';
        console.log('radio is not valid');
        return false;
    } else {
        label.style.color = 'green';
        console.log('radio is valid:', selected.value);
        return true;

    }
    checkform();
}
/*
function checkform() {
    console.log('checkform...');
    
    // On stocke les résultats des fonctions de vérification
    var isNameValid = checkname();
    var isdayValid = checkday();
    var ismonthValid = checkmonth();
    var isyearsValid = checkyears();
    var isradioValid = checkRadio();
    
    var button = document.getElementById('bt_form');
    
    if (isNameValid && isdayValid && ismonthValid && isyearsValid && isradioValid) {
        button.disabled = false;
        button.classList.add('next_bt_enabled');
        button.classList.remove('next_bt_disabled');
        Visibleaside();
        console.log('Formulaire valide !');
       
    } else {
        button.disabled = true;
        button.classList.add('next_bt_disabled');
        button.classList.remove('next_bt_enabled');
        console.log('Formulaire invalide.');
    }
}
*/

function checkform() {
    var isNameValid = checkname();
    var isdayValid = checkday();
    var ismonthValid = checkmonth();
    var isyearsValid = checkyears();
    var isradioValid = checkRadio();
    console.log('name ' + isNameValid + ' day ' + isdayValid + ' month ' + ismonthValid + ' years ' + isyearsValid + ' radio ' + isradioValid);
    var button = document.getElementById('bt_form');
    button.disabled = false;
    if (isNameValid && isdayValid && ismonthValid && isyearsValid && isradioValid) {
        button.disabled = false;
        button.classList.add('next_bt_enabled');
        button.classList.remove('next_bt_disabled');
        return true;

    } else {

        button.classList.add('next_bt_disabled');
        button.classList.remove('next_bt_enabled');
        return false;
    }
}


function submitForm() {
    var isFormValid = checkform();
    if (isFormValid) {
        Visibleaside();
    }
}


function Checkbox() {
    var checkbox1 = document.getElementById('check1');
    var checkbox2 = document.getElementById('check2');
    var button = document.getElementById('bt_button_check');

    if (checkbox1.checked && checkbox2.checked) {
        button.disabled = false;
        button.classList.add('next_bt_enabled');
        button.classList.remove('next_bt_disabled');
        return true;
    } else {
        button.disabled = true;
        button.classList.add('next_bt_disabled');
        button.classList.remove('next_bt_enabled');
        return false;
    }


}



