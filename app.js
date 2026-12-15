import { newUserAPI, getUserByIdAPI, loginAPI, getLatestPostsAPI, createPostAPI } from "./API_service.js";



giveUserIconActions()
addEventToPostBtn()
// addEventToLoginButton()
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


function signUp() {
            var userName = document.getElementById('username').value;
            var email = document.getElementById('email').value;
            var password = document.getElementById('password').value;
            var confirmpassword = document.getElementById('confirmpassword').value;
            var imageUrl = document.getElementById('image').value;

        
            if (password !== confirmpassword) {
                alert ("Las contraseñas no coinciden")
            } else {
                newUserAPI({
                        user: userName,
                        email: email,
                        password: password,
                        profilePhotoURL: imageUrl
                    })
            }
            
            console.log(userName + " " + email + " " + password + " " + confirmpassword);
}


async function login() {
   
   let loginResult = await loginAPI({
        loginIdentifier: getHTMLbyId ("loginIndentifierInput").value,
        password: getHTMLbyId ("password-input").value
    })

    if (loginResult.success) {
        alert("Todo bien")
    } else {
        alert ("Todo mal")
    }

}

function addEventToLoginButton() {
    getHTMLbyId("login-button").addEventListener("click", login)
}
