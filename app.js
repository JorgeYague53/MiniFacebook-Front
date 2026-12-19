export function getHTMLbyId(id) {
    return document.getElementById(id)
}

export function giveUserIconActions() {
    getHTMLbyId("logged-user-img").addEventListener("click", () => {
        toggleUserOptions("user-actions-menu", "opened")
    })
}

export function toggleUserOptions(id, styleClass) {
    getHTMLbyId(id).classList.toggle(styleClass)
}

function searchUsers(users) {
    array.forEach(element => {

    });
}

export function setDynamicProfileUrl() {
    let loggedUserId = localStorage.getItem("userId")
    getHTMLbyId("my-profile-url").href = "profile.html?id=" + loggedUserId

}