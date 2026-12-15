import { getHTMLbyId } from "../app.js"
import { postMessageAPI } from "../API_service.js"

addEventToSendMessageBtn()

window.addEventListener("keypress", (e) => {
    if (e.key == "Enter") sendMessage()
})

function addEventToSendMessageBtn() {
    getHTMLbyId("send-message-btn").addEventListener("click", sendMessage)
}

async function sendMessage() {
    let newMessage = {
        "sender": localStorage.getItem("userId"),
        "receiver": req.body.receiver,
        "message": getHTMLbyId("message-input").value,
        "date": Date.now()
    }

    if (newMessage != "") {
        await postMessageAPI(newMessage);
    }
}

