import { getHTMLbyId, giveUserIconActions, setDynamicProfileUrl, displayLoggedUserImg} from "../app.js"
import { postMessageAPI, getChatMessagesAPI, getUserFollowersAPI, getUserByIdAPI  } from "../API_service.js"

let currentUser = {}

displayLoggedUserImg()
giveUserIconActions()
setDynamicProfileUrl()
displayOpenedChats()

// addEventToSendMessageBtn()

// window.addEventListener("keypress", (e) => {
//     if (e.key == "Enter") sendMessage()
// })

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
    let usersList = await getUserFollowersAPI(localStorage.getItem("userId"))


    usersList.forEach(async user => {
        let userInfo = await getUserByIdAPI(user.user2Id)
        getHTMLbyId("contacts-list").innerHTML += `
        <div class="contact" id="contact-${userInfo.username}">
            <div class="user-info">
                <div class="user-img-container">
                    <img src="" alt="">
                </div>

                <div class="user-text">
                    <div class="date-container">
                        <p class="name">${userInfo.name}</p>
                        <p class="date">00/00/0000</p>
                    </div>
                    <p class="username">${userInfo.username}</p>
                </div>
            </div>
        </div>
    `
    });
    // addEventToUsers(usersList)

}

function addEventToUsers(usersList) {
    usersList.forEach(user => {
        getHTMLbyId(`contact-${user.followerUsername}`).addEventListener("click", () => {
            openChat(user)
        })
    })

}


async function openChat(user) {
    currentUser = user;

    let messagesHTML = await fetch("messages-section.html")
    getHTMLbyId("chat-section").innerHTML = await messagesHTML.text()
    getHTMLbyId("name").innerText = currentUser.followerName
    // getHTMLbyId("name").innerText = currentUser.profilePhotoURL

    displayMessages(user)
}

async function displayMessages(user) {
    let user1 = localStorage.getItem("userId")
    let user2 = user._id

    // let conversation = await getChatMessagesAPI(user1, user2)

    let messages = [
        {
            sender: "1",
            receiver: "2",
            message: "hola",
            date: Date.now()
        },
        {
            sender: "1",
            receiver: "2",
            message: "que tal?",
            date: Date.now()
        },
        {
            sender: "2",
            receiver: "1",
            message: "bien, tu?",
            date: Date.now()
        }
    ]


    messages.forEach(message => {
        let messageClass
        let containerAlign

        if (message.sender == "1") {
            messageClass = "own-message"
            containerAlign = "right-align"
        }
        if (message.sender == "2") {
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

    getHTMLbyId("messages-container").scrollTop = getHTMLbyId("messages-container").scrollHeight;
}

function formatDateToTime(date) {
    return new Date(date).toLocaleTimeString("es-ES", {
        hour: "2-digit",
        minute: "2-digit"
    })
}