import { newUserAPI } from "../API_service.js";
import { getHTMLbyId, alreadyLogged } from "../app.js";

alreadyLogged()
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

function addEventToSignupButton() {
    getHTMLbyId("signup-button").addEventListener("click", signup)
}