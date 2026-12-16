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

// async function displayOpenedChats() { 
//     let chatsList = await getChatsAPI(userId)
//     chatsList.forEach(chat => {
//        getHTMLbyId("contacts-list").innerHTML += `
//         <div id="contact">
//             <div class="user-info">
//                 <div class="user-img-container">
//                     <img src="" alt="">
//                 </div>

//                 <div class="user-text">
//                     <div class="date-container">
//                         <p class="name">Name</p>
//                         <p class="date">00/00/0000</p>
//                     </div>
//                     <p class="username">@username</p>
//                 </div>
//             </div>
//         </div>
//     `  
//     });
    
// }