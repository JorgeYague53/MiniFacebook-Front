import { searchUserAPI, getRandomUsersNotFollowedAPI } from "../API_service.js";
import { giveUserIconActions, getHTMLbyId, setDynamicProfileUrl, displayLoggedUserImg, logout, addFollowEventsToButtons } from "../app.js";

displayLoggedUserImg()
giveUserIconActions()
setDynamicProfileUrl()
displayRecommendedUsers()


getHTMLbyId("logout-btn").addEventListener("click", logout)


window.addEventListener("input", searchUser)

async function searchUser() {
    let inputValue = getHTMLbyId("search-bar-input").value
    let searchedUsers = await searchUserAPI(inputValue)
    displaySearchedUsers(searchedUsers)
}

function displaySearchedUsers(searchedUsers) {
    let inputValue = getHTMLbyId("search-bar-input").value

    if (inputValue == "") {
        getHTMLbyId("recommendations-section").style.display = "block"
        getHTMLbyId("search-results-container").style.display = "none"
    }

    if (inputValue != "") {
        getHTMLbyId("recommendations-section").style.display = "none"
        getHTMLbyId("search-results-container").style.display = "flex"
        getHTMLbyId("search-results-list").innerHTML = ""

        searchedUsers.forEach(user => {
            getHTMLbyId("search-results-list").innerHTML += `
            <div class="user">
                <div class="user-info">
                    <div class="user-img-container">
                        <img src="${user.profilePhotoURL}" alt="">
                    </div>
                    <div class="user-text">
                        <p class="username">${user.username}</p>
                        <p class="name">${user.name}</p>
                    </div>
                </div>
                <a class="button-primary-md follow-btn" id="follow-btn-${user._id}">Follow</a>
            </div>
        `
        });

        addFollowEventsToButtons(searchedUsers)
    }
}

async function displayRecommendedUsers() {
    let loggedUserId = localStorage.getItem("userId")
    console.log(loggedUserId);

    let randomUsers = await getRandomUsersNotFollowedAPI(loggedUserId)
    console.log(randomUsers);


    randomUsers.forEach(user => {
        getHTMLbyId("section-content").innerHTML += `
        <div class="user-card">
            <div class="user-card-info">
                <div class="user-img-container">
                    <img src="${user.profilePhotoURL}" alt="">
                </div>

                <div class="user-text">
                    <p class="username">@${user.username}</p>
                    <p class="name">${user.name}</p>
                </div>
            </div>
            <a class="button-primary-md card-btn" id="follow-btn-${user._id}">Follow</a>
        </div>
        `
    })

    addFollowEventsToButtons(randomUsers)


}