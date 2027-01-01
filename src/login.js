import { loginAPI } from "../API_service.js";
import { getHTMLbyId, alreadyLogged } from "../app.js";

alreadyLogged()
addEventToLoginButton()

async function login() {

    let loginResult = await loginAPI({
        loginIdentifier: getHTMLbyId("login-input").value,
        password: getHTMLbyId("password-input").value
    })

    if (loginResult.success) {
        localStorage.setItem("userId", loginResult.user._id)
        localStorage.setItem("userPassword", getHTMLbyId("password-input").value)
        
        alert(loginResult.user.username + ": Correct log in")
        window.location.href = "index.html"

    } else {
        alert("Todo mal")
    }

}

function addEventToLoginButton() {
    getHTMLbyId("login-button").addEventListener("click", login)
}