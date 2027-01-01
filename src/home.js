import { getUserByIdAPI, getLatestPostsAPI, createPostAPI } from "../API_service.js";
import { giveUserIconActions, getHTMLbyId, setDynamicProfileUrl, displayLoggedUserImg, logout, checkLogged } from "../app.js";


let postInput = getHTMLbyId("new-post-input")
let postBtn = getHTMLbyId("new-post-btn")


checkLogged()
displayLoggedUserImg()
giveUserIconActions()
setDynamicProfileUrl()
changeButtonState()
addEventToPostBtn()
displayLatestPosts()


getHTMLbyId("logout-btn").addEventListener("click", logout)


function addEventToPostBtn() {
    postBtn.addEventListener("click", (event) => {
        event.preventDefault();

        if (postBtn.classList.contains("disabled")) {
            return;
        }

        createPost();
    });
}

async function createPost() {

    let newPost = {
        ownerId: localStorage.getItem("userId"),
        postDate: Date.now(),
        content: {
            text: postInput.value.trim()
        }
    }

    await createPostAPI(newPost)
    await displayLatestPosts()

    postInput.value = ""
    postInput.dispatchEvent(new Event("input"));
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
                    <img class="img-user-${user._id}" src="${user.profilePhotoURL}" alt="">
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
            let imgs = document.querySelectorAll(`.img-user-${user._id}`)
            imgs.forEach(img => {
                img.src = "./images/img-placeholder.svg"
            })
        }
    })
}

function changeButtonState() {
    const updateButton = () => {
        postBtn.classList.toggle("disabled", postInput.value.trim() === "");
    };

    postInput.addEventListener("input", updateButton);
    updateButton();
}