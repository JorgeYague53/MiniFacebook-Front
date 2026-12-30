import { getUserByIdAPI } from "./API_service.js"

export function getHTMLbyId(id) {
    return document.getElementById(id)
}

export function giveUserIconActions() {
    getHTMLbyId("logged-user-img").addEventListener("click", () => {
        toggleUserOptions("user-actions-menu", "opened")
    })
}

export function toggleUserOptions(id, styleClass) {
    getHTMLbyId(id).classList.toggle(styleClass)
}

export function setDynamicProfileUrl() {
    let loggedUserId = localStorage.getItem("userId")
    getHTMLbyId("my-profile-url").href = "profile.html?id=" + loggedUserId

}

export async function displayLoggedUserImg() {
    let loggedUserInfo = await getUserByIdAPI(localStorage.getItem("userId"))
    if (loggedUserInfo.profilePhotoURL == "") {
        getHTMLbyId("logged-user-img").src = "./images/img-placeholder.jpg"

    }  else {
        getHTMLbyId("logged-user-img").src = loggedUserInfo.profilePhotoURL
    }
}

export function logout() {    
    localStorage.removeItem("userId")
    localStorage.removeItem("userPassword")
    window.location.href = "login.html"
}