import { getHTMLbyId } from "../app.js";
import { searchUserAPI } from "../API_service.js";

getHTMLbyId("search-input").addEventListener("input", async (event) => {
    let userInput = event.target.value
    let searchResults = await searchUserAPI(userInput)
    console.log(searchResults)
    getHTMLbyId("followers-container").innerHTML = ""
    searchResults.forEach((user) => {
        getHTMLbyId("followers-container").innerHTML += `
         <div class="follower">
                    <div class="mini-user-img-container"><img src="${user.profilePhotoURL}" alt=""></div>
                    <div class="user-text">
                        <p class="username">${user.username}</p>
                        <p class="name">${user.name}</p>
                    </div>
                    <a id ="btn-follow-${user.username}" class="button-primary-md" href="#" id="follow-btn">Following</a>
                </div>
        `
    })
    searchResults.forEach((user) => {
        getHTMLbyId(`btn-follow-${user.username}`).addEventListener("click", () => {
            doFollowing(user)
        })
})
})
function doFollowing(user) {
    console.log(user)
}