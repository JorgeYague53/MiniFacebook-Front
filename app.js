import { getUserByIdAPI, followUserAPI, unfollowUserAPI } from "./API_service.js";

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
        getHTMLbyId("logged-user-img").src = "./images/img-placeholder.svg"

    } else {
        getHTMLbyId("logged-user-img").src = loggedUserInfo.profilePhotoURL
    }
}

export function logout() {
    localStorage.removeItem("userId")
    localStorage.removeItem("userPassword")
    window.location.href = "login.html"
}

export async function followUser(user2Id) {
    let followInfo = {
        user1Id: localStorage.getItem("userId"),
        user2Id: user2Id,
    }

    await followUserAPI(followInfo)
}

export async function unfollowUser(user2Id) {
    let unfollowInfo = {
        user1Id: localStorage.getItem("userId"),
        user2Id: user2Id,
    }

    await unfollowUserAPI(unfollowInfo)
}

export function addFollowEventsToButtons(usersList) {
    usersList.forEach(user => {
        getHTMLbyId(`follow-btn-${user._id}`).addEventListener("click", async () => {
            let button = getHTMLbyId(`follow-btn-${user._id}`)

            if (button.classList.contains("clicked")) {
                await unfollowUser(user._id)

            } else {
                await followUser(user._id)
            }

            updateFollowButton(user._id)
        })
    })
}

function updateFollowButton(user2Id) {
    let button = getHTMLbyId(`follow-btn-${user2Id}`)

    button.classList.toggle("clicked")

    if (button.classList.contains("clicked")) {
        button.innerText = "Following"

    } else {
        button.innerText = "Follow"
    }
}

export function displayFollowButton(user, followings, buttonClass) {
    if (user._id == localStorage.getItem("userId")) return ""
    let isFollowing = followings.some(following => following._id == user._id)


    return `
        <a class="${buttonClass} follow-btn ${isFollowing ? "clicked" : ""}" 
           id="follow-btn-${user._id}">
            ${isFollowing ? "Following" : "Follow"}
        </a>
    `
}

export function checkLogged() {
    if (!localStorage.getItem("userId")) {
        window.location.href = "login.html"
    }
}

export function alreadyLogged() {
    if (localStorage.getItem("userId")) {
        window.location.href = "index.html"
    }
}