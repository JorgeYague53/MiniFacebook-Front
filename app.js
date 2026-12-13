
function searchUsers (users) {
    array.forEach(element => {
        
    });
}


function signUp() {
            var userName = document.getElementById('username').value;
            var email = document.getElementById('email').value;
            var password = document.getElementById('password').value;
            var confirmpassword = document.getElementById('confirmpassword').value;
            var imageUrl = document.getElementById('image').value;

        
            if (password !== confirmpassword) {
                alert ("Las contraseñas no coinciden")
            } else {
                fetch("http://localhost:8080/account/new", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        user: userName,
                        email: email,
                        password: password,
                        profilePhotoURL: imageUrl
                    })
                })
            }

            
            console.log(userName + " " + email + " " + password + " " + confirmpassword);
}


function login() {
    var email = document.getElementById('email').value;
    var password = document.getElementById('password').value;

    fetch("http://localhost:8080/account/log-in", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            loginIdentifier: email,
            password: password
        })
    }) .then(response => {
        if (response.status == 204) {
            //REDIRECCIONAR AL HOME
        }
        else if (response.status == 401) {
            alert("El usuario o contrasña son incorrectos")
        }
    })


}