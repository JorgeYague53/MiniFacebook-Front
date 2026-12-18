import { getHTMLbyId } from "../app.js";
import { getUserPostsAPI, getUserByIdAPI } from "../API_service.js";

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

async function displayUserPosts() {

    let currentUser = await getUserByIdAPI(localStorage.getItem("userId"))
    let postsFromDB = await getUserPostsAPI(localStorage.getItem("userId"))

    console.log(postsFromDB);

    postsFromDB.forEach((post) => {
        getHTMLbyId("profile-content-container").innerHTML += `
        <div class="post">
            <div class="user-info">
                <div class="user-img-container">
                    <img src="${currentUser.profilePhotoURL}" alt="">
                </div>
                <div class="user-text">
                    <p class="name">${currentUser.name}</p>
                    <p class="username">@${currentUser.username}</p>
                </div>
            </div>
            <div class="post-content">
                <p>${post.content.text}</p>
            </div>
        </div>
        `
    });
    // 
}



async function fetchHTML(fileName) {
    let result = await fetch(fileName)
    return await result.text()
}