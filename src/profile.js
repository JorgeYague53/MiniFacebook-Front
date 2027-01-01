import { getHTMLbyId, giveUserIconActions, setDynamicProfileUrl, displayLoggedUserImg, logout, addFollowEventsToButtons, displayFollowButton, checkLogged } from "../app.js";
import { getUserPostsAPI, getUserByIdAPI, getUserFollowersAPI, getUserFollowingsAPI } from "../API_service.js";

let params = new URLSearchParams(window.location.search);
let loggedUserId = localStorage.getItem("userId")
let profileUserId = params.get("id");
let selectedUserId = ""

loggedUserId == profileUserId ? selectedUserId = loggedUserId : selectedUserId = profileUserId
let selectedUserInfo = await getUserByIdAPI(selectedUserId)

checkLogged()
displayLoggedUserImg()
giveUserIconActions()
setDynamicProfileUrl()
displayUserProfileInfo()
displayUserPosts()
giveEventToTabsButtons()


getHTMLbyId("logout-btn").addEventListener("click", logout)


async function displayUserProfileInfo() {
    let loggedUserfollowings = await getUserFollowingsAPI(loggedUserId)

    if (selectedUserInfo.profilePhotoURL == "") {
        getHTMLbyId("profile-img").src = "./images/img-placeholder.svg"

    } else {
        getHTMLbyId("profile-img").src = selectedUserInfo.profilePhotoURL
    }

    getHTMLbyId("profile-name").innerText = selectedUserInfo.name
    getHTMLbyId("profile-username").innerText += selectedUserInfo.username

    if (selectedUserInfo.bio == undefined) {
        getHTMLbyId("profile-bio").innerText = ""

    } else {
        getHTMLbyId("profile-bio").innerText = selectedUserInfo.bio
    }

    if (selectedUserId == loggedUserId) {
        getHTMLbyId("user-profile-container").innerHTML += `<a class="button-primary-lg" id="edit-profile-btn">Edit profile</a>`
    }

    if (selectedUserId != loggedUserId) {
        
        getHTMLbyId("user-profile-container").innerHTML += `${displayFollowButton(selectedUserInfo, loggedUserfollowings, "button-primary-lg")}`
        
        addFollowEventsToButtons([selectedUserInfo])
    }
}

async function displayUserPosts() {
    getHTMLbyId("profile-content-container").innerHTML = ""
    updateTabButtonState("posts-btn")
    let postsFromDB = await getUserPostsAPI(selectedUserInfo._id)

    if (postsFromDB.length == 0) {
        getHTMLbyId("profile-content-container").innerHTML = `
        <div id="no-content">
            <p>It's a little quiet here... No posts yet!</p>
        </div>
        `
        getHTMLbyId("scrollbar").style.display = "none"
    }

    postsFromDB.forEach((post) => {
        getHTMLbyId("profile-content-container").innerHTML += `
        <div class="post">
            <div class="user-info">
                <div class="user-img-container">
                    <img class="img-user-${selectedUserInfo._id}" src="${selectedUserInfo.profilePhotoURL}" alt="">
                </div>
                <div class="user-text">
                    <p class="name">${selectedUserInfo.name}</p>
                    <p class="username">@${selectedUserInfo.username}</p>
                </div>
            </div>
            <div class="post-content">
                <p>${post.content.text}</p>
            </div>
        </div>
        `

        if (selectedUserInfo.profilePhotoURL == "") {
            let imgs = document.querySelectorAll(`.img-user-${selectedUserInfo._id}`)
            imgs.forEach(img => {
                img.src = "./images/img-placeholder.svg"
            })
        } else {
            getHTMLbyId(`img-user-${selectedUserInfo._id}`).src = selectedUserInfo.profilePhotoURL
        }
    });
}

async function displayUserFollowers() {
    getHTMLbyId("profile-content-container").innerHTML = ""
    updateTabButtonState("followers-btn")

    let userFollowers = await getUserFollowersAPI(selectedUserId)

    if (userFollowers.length == 0) {
        getHTMLbyId("profile-content-container").innerHTML = `
        <div id="no-content">
            <p>This space is waiting for its first follower!</p>
        </div>
        `
        getHTMLbyId("scrollbar").style.display = "none"
    }

    for (const follower of userFollowers) {

        getHTMLbyId("profile-content-container").innerHTML += `
            <div class="follower">
                <a href="profile.html?id=${follower._id}" class="user-info">
                    <div class="user-img-container">
                        <img id="img-user-${follower._id}" src="${follower.profilePhotoURL}" alt="">
                    </div>
                    <div class="user-text">
                        <p class="username">${follower.username}</p>
                        <p class="name">${follower.name}</p>
                    </div>
                </a>
            </div>
        `

        if (follower.profilePhotoURL == "") {
            getHTMLbyId(`img-user-${follower._id}`).src = "./images/img-placeholder.svg"

        } else {
            getHTMLbyId(`img-user-${follower._id}`).src = follower.profilePhotoURL
        }
    }
}

async function displayUserFollowing() {
    getHTMLbyId("profile-content-container").innerHTML = ""
    updateTabButtonState("following-btn")

    let userFollowing = await getUserFollowingsAPI(selectedUserId)

    if (userFollowing.length == 0) {
        getHTMLbyId("profile-content-container").innerHTML = `
        <div id="no-content">
            <p>No one's here... for now!</p>
        </div>
        `
        getHTMLbyId("scrollbar").style.display = "none"
    }

    for (const following of userFollowing) {

        getHTMLbyId("profile-content-container").innerHTML += `
            <div class="follower">
                <a href="profile.html?id=${following._id}" class="user-info">
                    <div class="user-img-container">
                        <img id="img-user-${following._id}" src="${following.profilePhotoURL}" alt="">
                    </div>
                    <div class="user-text">
                        <p class="username">${following.username}</p>
                        <p class="name">${following.name}</p>
                    </div>
                </a>
                ${selectedUserId == loggedUserId ? `
                <a class="button-primary-md clicked follow-btn" id="follow-btn-${following._id}">Following</a>
            ` : ""}
            </div>
        `

        if (following.profilePhotoURL == "") {
            getHTMLbyId(`img-user-${following._id}`).src = "./images/img-placeholder.svg"

        } else {
            getHTMLbyId(`img-user-${following._id}`).src = following.profilePhotoURL
        }
    }

    if (selectedUserId == loggedUserId) {
        addFollowEventsToButtons(userFollowing) 
    }
}

function giveEventToTabsButtons() {
    getHTMLbyId("posts-btn").addEventListener("click", displayUserPosts)
    getHTMLbyId("followers-btn").addEventListener("click", displayUserFollowers)
    getHTMLbyId("following-btn").addEventListener("click", displayUserFollowing)
}

function updateTabButtonState(clickedButtonId) {
    getHTMLbyId("posts-btn").classList.remove("clicked")
    getHTMLbyId("followers-btn").classList.remove("clicked")
    getHTMLbyId("following-btn").classList.remove("clicked")
    getHTMLbyId(clickedButtonId).classList.add("clicked")
}