import { newUserAPI } from "../API_service.js";
import { getHTMLbyId } from "../app.js";

addEventToSignupButton()

async function signup () {
    
         let password= getHTMLbyId("password").value
         let confirmpassword= getHTMLbyId("confirmpassword").value

              if (password !== confirmpassword) {
                alert ("Las contraseñas no coinciden")
            } else {            
              let signupResult= await newUserAPI ({
                name: getHTMLbyId("name").value,
              username: getHTMLbyId("username").value,
              email: getHTMLbyId("email").value,
              password: password,
              profilePhotoURL: ""
                        
          })

          if (signupResult.acknowledged=== true) {
            alert ("Usuario registrado correctamente")
            window.location.href="login.html"
            } else {
                alert("El registro no se ha podido ejecutar")
             }  
            } 

        }
            
           // console.log(userName + " " + email + " " + password + " " + confirmpassword);


      
    


function addEventToSignupButton() {
    getHTMLbyId("signup-button").addEventListener("click", signup)
}

/*async function signUp() {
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
}*/