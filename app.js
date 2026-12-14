giveUserIconActions()

function searchUsers (users) {
array.forEach(element => {
    
});
}

function getHTMLbyId(id) {
    return document.getElementById(id)
}


function giveUserIconActions() {
    let userIcon = getHTMLbyId("logged-user-img")
    userIcon.addEventListener("click", () => {
        toggleUserOptions("user-actions-menu", "opened")
    } )
}

function toggleUserOptions(id, styleClass) {
    getHTMLbyId(id).classList.toggle(styleClass)
}