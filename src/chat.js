import { getHTMLbyId } from "../app.js"
import { postMessageAPI, getChatsAPI } from "../API_service.js"

displayOpenedChats()
addEventToSendMessageBtn()

window.addEventListener("keypress", (e) => {
    if (e.key == "Enter") sendMessage()
})

function addEventToSendMessageBtn() {
    getHTMLbyId("send-message-btn").addEventListener("click", sendMessage)
}

let currentContact = {
    name: "",
    username: "",
    userId: "",
}

async function sendMessage() {

    let newMessage = {
        "sender": localStorage.getItem("userId"),
        "receiver": currentContact.userId,
        "message": getHTMLbyId("message-input").value,
        "date": Date.now()
    }

    getHTMLbyId("message-input").value = ""

    if (newMessage != "") {
        await postMessageAPI(newMessage);
    }
}

async function displayOpenedChats() { 
    let usersList = await getChatsAPI(localStorage.getItem("userId"))
    usersList.forEach(user => {
       getHTMLbyId("contacts-list").innerHTML += `
        <div id="contact">
            <div class="user-info">
                <div class="user-img-container">
                    <img src="" alt="">
                </div>

                <div class="user-text">
                    <div class="date-container">
                        <p class="name">${user.followerName}</p>
                        <p class="date">00/00/0000</p>
                    </div>
                    <p class="username">${user.followerUsername}</p>
                </div>
            </div>
        </div>
    `  
    });
    
}