import { createPostAPI } from "./API_service.js"
import { getLatestPosts } from "./API_service.js"
import { loginAPI } from "./API_service.js";
import { newUserAPI } from "./API_service.js";



// giveUserIconActions()
// addEventToPostBtn()
addEventToLoginButton()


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
    let latestPostsList = await getLatestPosts()
    latestPostsList.forEach(post => {
        getHTMLbyId("posts-container").innerHTML += `
        <div class="post">
            <div class="user-info">
                <div class="user-img-container">
                    <img src="" alt="">
                </div>
                <div class="user-text">
                    <p class="name">Name</p>
                    <p class="username">@username</p>
                </div>
            </div>
            <div class="post-content">
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Hic alias provident voluptatibus
                    dicta nulla neque, nisi possimus minima blanditiis exercitationem architecto!
                    Exercitationem molestias dolorem voluptatem reiciendis, ex voluptates iste ratione?</p>
            </div>
        </div>
        `
    })
}


async function signUp() {
            var userName = document.getElementById('username').value;
            var email = document.getElementById('email').value;
            var password = document.getElementById('password').value;
            var confirmpassword = document.getElementById('confirmpassword').value;
            var imageUrl = document.getElementById('image').value;

        
            if (password !== confirmpassword) {
                alert ("Las contraseñas no coinciden")
            } else {
               await newUserAPI({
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
    console.log("hola")
    getHTMLbyId("login-button").addEventListener("click", login)
}
