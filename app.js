import { createPostAPI } from "./API_service.js"
import { getLatestPostsAPI } from "./API_service.js"
import { getUserByIdAPI } from "./API_service.js"

giveUserIconActions()
addEventToPostBtn()
displayLatestPosts()

function searchUsers(users) {
    array.forEach(element => {

    });
}

function getHTMLbyId(id) {
    return document.getElementById(id)
}

function giveUserIconActions() {
    getHTMLbyId("logged-user-img").addEventListener("click", () => {
        toggleUserOptions("user-actions-menu", "opened")
    })
}

function addEventToPostBtn() {
    getHTMLbyId("new-post-btn").addEventListener("click", createPost)
}

function toggleUserOptions(id, styleClass) {
    getHTMLbyId(id).classList.toggle(styleClass)
}

async function createPost() {
    let newPost = {
        ownerId: localStorage.getItem("userId"),
        postDate: Date.now(),
        content: {
            imgUrl: "",
            text: getHTMLbyId("new-post-input").value,
        }
    }

    await createPostAPI(newPost)
}

async function displayLatestPosts() {
    let latestPostsList = await getLatestPostsAPI()
    console.log(latestPostsList);
    

    latestPostsList.forEach(async post => {
        let user = await getUserByIdAPI(post.ownerId)
        getHTMLbyId("posts-container").innerHTML += `
        <div class="post">
            <div class="user-info">
                <div class="user-img-container">
                    <img src="${user.profilePhotoURL}" alt="">
                </div>
                <div class="user-text">
                    <p class="name">${user.name}</p>
                    <p class="username">@${user.username}</p>
                </div>
            </div>
            <div class="post-content">
                <p>${post.content.text}</p>
            </div>
        </div>
        `
    })
}
