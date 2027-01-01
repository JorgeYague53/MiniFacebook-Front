import { searchUserAPI, getRandomUsersNotFollowedAPI, getUserFollowingsAPI } from "../API_service.js";
import { giveUserIconActions, getHTMLbyId, setDynamicProfileUrl, displayLoggedUserImg, logout, addFollowEventsToButtons, displayFollowButton, checkLogged } from "../app.js";

let loggedUserId = localStorage.getItem("userId")

checkLogged()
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

async function displaySearchedUsers(searchedUsers) {
    let inputValue = getHTMLbyId("search-bar-input").value
    let loggedUserfollowings = await getUserFollowingsAPI(loggedUserId)    

    getHTMLbyId("scrollbar").style.display = "flex"

    if (inputValue == "") {
        getHTMLbyId("recommendations-section").style.display = "block"
        getHTMLbyId("search-results-container").style.display = "none"
    }

    if (inputValue != "") {
        getHTMLbyId("recommendations-section").style.display = "none"
        getHTMLbyId("search-results-container").style.display = "flex"
        getHTMLbyId("search-results-list").innerHTML = ""

        if (searchedUsers.length == 0) { 
            getHTMLbyId("search-results-list").innerHTML = `
            <div id="no-content">
                <p>Nope! This user doesn't exist (at least not here)</p>
            </div>
            `
            getHTMLbyId("scrollbar").style.display = "none"
        }

        searchedUsers.forEach(user => {
            getHTMLbyId("search-results-list").innerHTML += `
            <div class="user">
                <a href="profile.html?id=${user._id}" class="user-info">
                    <div class="user-img-container">
                        <img id="img-user-${user._id}" src="${user.profilePhotoURL}" alt="">
                    </div>
                    <div class="user-text">
                        <p class="username">${user.username}</p>
                        <p class="name">${user.name}</p>
                    </div>
                </a>
                 ${displayFollowButton(user, loggedUserfollowings, "button-primary-md")}
            </div>
        `
        
        if (user.profilePhotoURL == "") {
            getHTMLbyId(`img-user-${user._id}`).src = "./images/img-placeholder.svg"
        }

        });

        addFollowEventsToButtons(searchedUsers)
    }
}

async function displayRecommendedUsers() {
    let randomUsers = await getRandomUsersNotFollowedAPI(loggedUserId)

    randomUsers.forEach(user => {
        getHTMLbyId("section-content").innerHTML += `
        <div class="user-card">
            <a href="profile.html?id=${user._id}" class="user-card-info">
                <div class="user-img-container">
                    <img id="img-user-${user._id}" src="${user.profilePhotoURL}" alt="">
                </div>

                <div class="user-text">
                    <p class="username">${user.username}</p>
                    <p class="name">${user.name}</p>
                </div>
            </a>
            <a class="button-primary-md card-btn" id="follow-btn-${user._id}">Follow</a>
        </div>
        `
        if (user.profilePhotoURL == "") {
            getHTMLbyId(`img-user-${user._id}`).src = "./images/img-placeholder.svg"
        }
    })

    addFollowEventsToButtons(randomUsers)


}