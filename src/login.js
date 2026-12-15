import { loginAPI } from "../API_service.js";
import { getHTMLbyId } from "../app.js";

addEventToLoginButton()

async function login() {

    let loginResult = await loginAPI({
        loginIdentifier: getHTMLbyId("loginIndentifierInput").value,
        password: getHTMLbyId("password-input").value
    })

    if (loginResult.success) {
        alert("Todo bien")
        
    } else {
        alert("Todo mal")
    }

}

function addEventToLoginButton() {
    getHTMLbyId("login-button").addEventListener("click", login)
}