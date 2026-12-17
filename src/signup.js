
async function signUp() {
            var userName = document.getElementById('username').value;
            var email = document.getElementById('email').value;
            var password = document.getElementById('password').value;
            var confirmpassword = document.getElementById('confirmpassword').value;
            var imageUrl = document.getElementById('image').value;

        
            if (password !== confirmpassword) {
                alert ("Las contraseñas no coinciden")
            } else {
               await newUserAPI({
                        user: userName,
                        email: email,
                        password: password,
                        profilePhotoURL: imageUrl
                    })
            }
            
            console.log(userName + " " + email + " " + password + " " + confirmpassword);
}