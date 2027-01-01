import { newUserAPI } from "../API_service.js";
import { getHTMLbyId, alreadyLogged } from "../app.js";

alreadyLogged()
addEventToSignupButton()

async function signup() {
  let password = getHTMLbyId("password").value
  let confirmPassword = getHTMLbyId("confirm-password").value

  if (password !== confirmPassword) {
    alert("Passwords do not match")
    return

  }

  let signupResult = await newUserAPI({
    name: getHTMLbyId("name").value,
    username: getHTMLbyId("username").value,
    email: getHTMLbyId("email").value,
    password: password
  })

  if (signupResult.acknowledged === true) {
    alert("User registered successfully")
    window.location.href = "login.html"

  } else if (signupResult.message === "Username or email already exists"){
    alert("Username or email already exists")

  } else {
     alert("Sign up failed")
  }
}


function addEventToSignupButton() {
  getHTMLbyId("signup-button").addEventListener("click", signup)
}