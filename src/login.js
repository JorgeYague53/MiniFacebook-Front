import { loginAPI } from "../API_service.js";
import { getHTMLbyId } from "../app.js";

addEventToLoginButton()

async function login() {

    let loginResult = await loginAPI({
        loginIdentifier: getHTMLbyId("login-input").value,
        password: getHTMLbyId("password-input").value
    })
console.log(loginResult)
    if (loginResult.success) {
        localStorage.setItem("userId", loginResult.user._id)
        localStorage.setItem("userPassword", getHTMLbyId("password-input").value)
        // localStorage.setItem("userUsername", loginResult.user.username)
        // localStorage.setItem("userEmail", loginResult.user.email)
        alert(loginResult.user.username + ": Correct log in")
        window.location.href = "index.html"

    } else {
        alert("Todo mal")
    }

}

function addEventToLoginButton() {
    getHTMLbyId("login-button").addEventListener("click", login)
}
