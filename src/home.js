import { getUserByIdAPI, getLatestPostsAPI, createPostAPI } from "../API_service.js";
import { giveUserIconActions, getHTMLbyId, setDynamicProfileUrl, displayLoggedUserImg, logout, checkLogged } from "../app.js";

checkLogged()
displayLoggedUserImg()
giveUserIconActions()
setDynamicProfileUrl()
addEventToPostBtn()
displayLatestPosts()


getHTMLbyId("logout-btn").addEventListener("click", logout)


function addEventToPostBtn() {
    getHTMLbyId("new-post-btn").addEventListener("click", createPost)
}

async function createPost() {
    let inputValue = getHTMLbyId("new-post-input").value

    let newPost = {
        ownerId: localStorage.getItem("userId"),
        postDate: Date.now(),
        content: {
            text: inputValue
        }
    }

    if (inputValue != " " && inputValue != "") {
        await createPostAPI(newPost)
        await displayLatestPosts()
    }
}

async function displayLatestPosts() {
    let latestPostsList = await getLatestPostsAPI()
    getHTMLbyId("posts-container").innerHTML = ""
    latestPostsList.forEach(async post => {
        let user = await getUserByIdAPI(post.ownerId)

        getHTMLbyId("posts-container").innerHTML += `
        <div class="post">
            <a href="profile.html?id=${user._id}" class="user-info">
                <div class="user-img-container">
                    <img id="img-user-${user._id}" src="${user.profilePhotoURL}" alt="">
                </div>
                <div class="user-text">
                    <p class="name">${user.name}</p>
                    <p class="username">@${user.username}</p>
                </div>
            </a>
            <div class="post-content">
                <p>${post.content.text}</p>
            </div>
        </div>
        `
        if (user.profilePhotoURL == "") {
            getHTMLbyId(`img-user-${user._id}`).src = "./images/img-placeholder.svg"
        }
    })
}