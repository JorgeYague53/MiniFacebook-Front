import { getHTMLbyId, giveUserIconActions, setDynamicProfileUrl } from "../app.js";
import { getUserPostsAPI, getUserByIdAPI } from "../API_service.js";

let user = {
     _id: '6b258749b85a67a8bcfd29fa',
    name: 'Daniel Martín',
    username: 'danielmartin',
    email: 'daniel@gmail.com',
    password: '$2b$10$j2EiNRz4P2aTVUKOuJ.HXe/fn/5PdMYLAzUHc62EtKihsqXzZ8Ixy',
    profilePhotoURL: 'https://i.pravatar.cc/150?img=12'
}

let params = new URLSearchParams(window.location.search);
let loggedUserId = localStorage.getItem("userId")
let profileUserId = params.get("id");

giveUserIconActions()
setDynamicProfileUrl()
displayUserProfileInfo()
displayUserPosts()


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

    if (loggedUserId == profileUserId) {
        let loggedUserInfo = await getUserByIdAPI(loggedUserId)
        getHTMLbyId("profile-img").src = loggedUserInfo.profilePhotoURL
        getHTMLbyId("profile-name").innerText = loggedUserInfo.name
        getHTMLbyId("profile-username").innerText += loggedUserInfo.username
        getHTMLbyId("profile-bio").innerText = loggedUserInfo.bio
        getHTMLbyId("user-profile-container").innerHTML += `<a class="button-primary-lg" id="edit-profile-btn">Edit profile</a>`
    }

    if (loggedUserId != profileUserId) {
        let userInfo = await getUserByIdAPI(profileUserId)
        getHTMLbyId("profile-img").src = userInfo.profilePhotoURL
        getHTMLbyId("profile-name").innerText = userInfo.name
        getHTMLbyId("profile-username").innerText += userInfo.username
        getHTMLbyId("profile-bio").innerText = userInfo.bio
        getHTMLbyId("user-profile-container").innerHTML += `<a class="button-primary-lg" id="edit-profile-btn">Follow</a>`
    }
}

// async function displayUserPosts() {

//     let currentUser = await getUserByIdAPI(localStorage.getItem("userId"))
//     let postsFromDB = await getUserPostsAPI(localStorage.getItem("userId"))

//     console.log(postsFromDB);

//     postsFromDB.forEach((post) => {
//         getHTMLbyId("profile-content-container").innerHTML += `
//         <div class="post">
//             <div class="user-info">
//                 <div class="user-img-container">
//                     <img src="${currentUser.profilePhotoURL}" alt="">
//                 </div>
//                 <div class="user-text">
//                     <p class="name">${currentUser.name}</p>
//                     <p class="username">@${currentUser.username}</p>
//                 </div>
//             </div>
//             <div class="post-content">
//                 <p>${post.content.text}</p>
//             </div>
//         </div>
//         `
//     });
// }



// async function fetchHTML(fileName) {
//     let result = await fetch(fileName)
//     return await result.text()
// }