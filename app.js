import { createPostAPI }  from "./API_service.js"

giveUserIconActions()
addEventToPostBtn()

function searchUsers (users) {
array.forEach(element => {
    
});
}

function getHTMLbyId(id) {
    return document.getElementById(id)
}


function giveUserIconActions() {
    getHTMLbyId("logged-user-img").addEventListener("click", () => {
        toggleUserOptions("user-actions-menu", "opened")
    } )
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
        postHour: Date.now(),
        content: {
            imgUrl: "",
            text: getHTMLbyId("new-post-input").value,
        }
    }
    
    await createPostAPI(newPost)
}