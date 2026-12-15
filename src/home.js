import { getUserByIdAPI, getLatestPostsAPI, createPostAPI } from "../API_service.js";
import { giveUserIconActions, getHTMLbyId } from "../app.js";

giveUserIconActions()
addEventToPostBtn()
displayLatestPosts()


function addEventToPostBtn() {
    getHTMLbyId("new-post-btn").addEventListener("click", createPost)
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
    await displayLatestPosts()
}

async function displayLatestPosts() {
    let latestPostsList = await getLatestPostsAPI()    
    getHTMLbyId("posts-container").innerHTML = ""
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