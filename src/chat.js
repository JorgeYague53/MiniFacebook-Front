import { getHTMLbyId } from "../app.js"
import { postMessageAPI } from "../API_service.js"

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

