import { getHTMLbyId, giveUserIconActions, setDynamicProfileUrl, displayLoggedUserImg, logout } from "../app.js"
import { postMessageAPI, getChatMessagesAPI, getUserMutualsAPI } from "../API_service.js"

let currentUser

displayLoggedUserImg()
giveUserIconActions()
setDynamicProfileUrl()
displayOpenedChats()


getHTMLbyId("logout-btn").addEventListener("click", logout)


async function sendMessage(user2Id) {
    
    let newMessage = {
        "sender": localStorage.getItem("userId"),
        "receiver": user2Id,
        "message": getHTMLbyId("message-input").value,
        "date": Date.now()
    }

    getHTMLbyId("message-input").value = ""

    if (newMessage.message != "") {
        await postMessageAPI(newMessage);
    }
}

async function displayOpenedChats() {
    let usersList = await getUserMutualsAPI(localStorage.getItem("userId"))
    usersList.forEach(user => {
        getHTMLbyId("contacts-list").innerHTML += `
        <div class="contact" id="contact-${user._id}">
            <div class="user-info">
                <div class="user-img-container">
                    <img id="img-user-${user._id}" src="${user.profilePhotoURL}" alt="">
                </div>

                <div class="user-text">
                    <div class="date-container">
                        <p class="name">${user.name}</p>
                        <p class="date">00/00/0000</p>
                    </div>
                    <p class="username">${user.username}</p>
                </div>
            </div>
        </div>
    `
    if (user.profilePhotoURL == "") {
            getHTMLbyId(`img-user-${user._id}`).src = "./images/img-placeholder.jpg"

        } else {
            getHTMLbyId(`img-user-${user._id}`).src = user.profilePhotoURL
        }
    });

    addEventToUsers(usersList)
}

function addEventToUsers(usersList) {
    usersList.forEach(user => {
        getHTMLbyId(`contact-${user._id}`).addEventListener("click", () => {
            openChat(user)
        })
    })
}

async function openChat(user) {
    currentUser = user;

    let messagesHTML = await fetch("messages-section.html")
    getHTMLbyId("chat-section").innerHTML = await messagesHTML.text()
    getHTMLbyId("name").innerText = currentUser.name

    if (currentUser.profilePhotoURL == "") {
            getHTMLbyId("user-chat-img").src = "./images/img-placeholder.jpg"

        } else {
            getHTMLbyId("user-chat-img").src = currentUser.profilePhotoURL
        }
    

    displayMessages()
    addEventToSendMessageBtn(user)
}

function addEventToSendMessageBtn(user) {
    getHTMLbyId("send-message-btn").addEventListener("click", () => {
        sendMessage(user._id)
    })
    window.addEventListener("keypress", (e) => {
        if (e.key == "Enter") sendMessage(user._id)
    })
}

async function displayMessages() {
    let user1Id = localStorage.getItem("userId")
    let user2Id = currentUser._id

    let conversation = await getChatMessagesAPI(user1Id, user2Id)

    getHTMLbyId("messages-container").innerHTML = ""
    conversation.forEach(message => {
        let messageClass
        let containerAlign

        if (message.sender == user1Id) {
            messageClass = "own-message"
            containerAlign = "right-align"
        }
        if (message.sender == user2Id) {
            messageClass = "contact-message"
        }

        let formatedDate = formatDateToTime(message.date)

        getHTMLbyId("messages-container").innerHTML += `
            <div class="${containerAlign}">
                <div class="message ${messageClass}">
                    <p class="message-text">${message.message}</p>
                    <p class="date">${formatedDate}</p>
                </div>
            </div>
            `
    })

    setTimeout(() => {
        if (currentUser) {
            displayMessages()   
        }

    }, 1000) 

    getHTMLbyId("messages-container").scrollTop = getHTMLbyId("messages-container").scrollHeight;
}

function formatDateToTime(date) {
    return new Date(date).toLocaleTimeString("es-ES", {
        hour: "2-digit",
        minute: "2-digit"
    })
}