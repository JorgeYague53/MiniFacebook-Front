import { getHTMLbyId, giveUserIconActions, setDynamicProfileUrl, displayLoggedUserImg } from "../app.js";
import { getUserPostsAPI, getUserByIdAPI, getUserFollowersAPI, getUserFollowingsAPI } from "../API_service.js";

let params = new URLSearchParams(window.location.search);
let loggedUserId = localStorage.getItem("userId")
let profileUserId = params.get("id");
let selectedUserId = ""

loggedUserId == profileUserId ? selectedUserId = loggedUserId : selectedUserId = profileUserId
let selectedUserInfo = await getUserByIdAPI(selectedUserId)

displayLoggedUserImg()
giveUserIconActions()
setDynamicProfileUrl()
displayUserProfileInfo()
displayUserPosts()
giveEventToTabsButtons()

// getHTMLbyId("search-input").addEventListener("input", async (event) => {
//     let userInput = event.target.value
//     let searchResults = await searchUserAPI(userInput)
//     console.log(searchResults)
//     getHTMLbyId("followers-container").innerHTML = ""
//     searchResults.forEach((user) => {
//         getHTMLbyId("followers-container").innerHTML += `
//          <div class="follower">
//                     <div class="mini-user-img-container"><img src="${user.profilePhotoURL}" alt=""></div>
//                     <div class="user-text">
//                         <p class="username">${user.username}</p>
//                         <p class="name">${user.name}</p>
//                     </div>
//                     <a id ="btn-follow-${user.username}" class="button-primary-md" href="#" id="follow-btn">Following</a>
//                 </div>
//         `
//     })
//     searchResults.forEach((user) => {
//         getHTMLbyId(`btn-follow-${user.username}`).addEventListener("click", () => {
//             doFollowing(user)
//         })
// })
// })

// async function doFollowing(user) {
//     await followUserAPI()
// }

async function displayUserProfileInfo() {
    getHTMLbyId("profile-img").src = selectedUserInfo.profilePhotoURL
    getHTMLbyId("profile-name").innerText = selectedUserInfo.name
    getHTMLbyId("profile-username").innerText += selectedUserInfo.username
    getHTMLbyId("profile-bio").innerText = selectedUserInfo.bio

    if (selectedUserId == loggedUserId) {
        getHTMLbyId("user-profile-container").innerHTML += `<a class="button-primary-lg" id="edit-profile-btn">Edit profile</a>`
    }

    if (selectedUserId != loggedUserId) {
        getHTMLbyId("user-profile-container").innerHTML += `<a class="button-primary-lg" id="follow-profile-btn">Follow</a>`
    }
}

async function displayUserPosts() {
    getHTMLbyId("profile-content-container").innerHTML = ""
    updateTabButtonState("posts-btn")
    let postsFromDB = await getUserPostsAPI(selectedUserInfo._id)

    postsFromDB.forEach((post) => {
        getHTMLbyId("profile-content-container").innerHTML += `
        <div class="post">
            <div class="user-info">
                <div class="user-img-container">
                    <img src="${selectedUserInfo.profilePhotoURL}" alt="">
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
    });
}


async function displayUserFollowers() {
    getHTMLbyId("profile-content-container").innerHTML = ""
    updateTabButtonState("followers-btn")

    let userFollowers = await getUserFollowersAPI(selectedUserId)

    for (const follower of userFollowers) {
        let followerUserInfo

        if (follower.user1Id == selectedUserId) {
            followerUserInfo = await getUserByIdAPI(follower.user2Id)
        }

        if (follower.user2Id == selectedUserId) {
            followerUserInfo = await getUserByIdAPI(follower.user1Id)
        }

        getHTMLbyId("profile-content-container").innerHTML += `
            <div class="follower">
                <div class="user-info">
                    <div class="user-img-container">
                        <img src="${followerUserInfo.profilePhotoURL}" alt="">
                    </div>
                    <div class="user-text">
                        <p class="username">${followerUserInfo.username}</p>
                        <p class="name">${followerUserInfo.name}</p>
                    </div>
                </div>
                <a class="button-primary-md follow-btn">Provisional (Hay que actualizar segun la userinfo)</a>
            </div>
        `
    }  
}




async function displayUserFollowing() {
    updateTabButtonState("following-btn")
    getHTMLbyId("profile-content-container").innerHTML = ""
    let userFollowing = await getUserFollowingsAPI(selectedUserId)
console.log(userFollowing)
    for (const follower of userFollowing) {
        let followingUserInfo

        if (follower.user1Id == selectedUserId) {
            followingUserInfo = await getUserByIdAPI(follower.user2Id)
        }

        if (follower.user2Id == selectedUserId) {
            followingUserInfo = await getUserByIdAPI(follower.user1Id)
        }

        getHTMLbyId("profile-content-container").innerHTML += `
            <div class="follower">
                <div class="user-info">
                    <div class="user-img-container">
                        <img src="${followingUserInfo.profilePhotoURL}" alt="">
                    </div>
                    <div class="user-text">
                        <p class="username">${followingUserInfo.username}</p>
                        <p class="name">${followingUserInfo.name}</p>
                    </div>
                </div>
                <a class="button-primary-md follow-btn">Provisional (Hay que actualizar segun la userinfo)</a>
            </div>
        `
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



async function fetchHTML(fileName) {
    let result = await fetch(fileName)
    return await result.text()
}