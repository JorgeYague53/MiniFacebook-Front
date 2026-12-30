const URL = "http://localhost:3000"
// const URL = "https://mini-facebook-back.vercel.app"

//Funciones basicas de peticioón y envío.
async function doGet (endpoint) {
    let result = await fetch(URL+endpoint)
    return await result.json()

}

async function doPost (endpoint, body) {
     let result = await fetch(URL+endpoint, {
        method: "POST",
        headers: {
        "Content-Type": "application/json"
        },
        body: JSON.stringify(
        body
        )})
    return await result.json()
}

//funciones basicas de la app

export async function newUserAPI (userData){
    return await doPost("/account/sign-up", userData)
    
}

export async function searchUserAPI (userInput) {
    return await doGet(`/users/search/?username=${userInput}`)
}

export async function loginAPI (loginInfo) {
    return await doPost("/account/log-in", loginInfo)
}

export async function createPostAPI(postInfo) {
    return await doPost("/posts/create", postInfo) 
}

export async function getLatestPostsAPI() {
    return await doGet("/posts/latest")
}

export async function getUserByIdAPI(id) {
    return await doGet(`/users/search-id/${id}`)
}

export async function postMessageAPI(message) {
    return await doPost("/chat/send-message", message)
}

export async function getChatMessagesAPI(user1Id, user2Id) {
    return await doPost("/chat/messages", {user1Id, user2Id})
}

export async function getUserPostsAPI(userId) {
    return await doGet(`/posts?userId=${userId}`)
}

export async function getUserFollowersAPI(userId) {
    return await doGet(`/users/followers/?id=${userId}`)
}

export async function followUserAPI(followInfo) {
    return await doPost("/users/follow", followInfo)
}

export async function unfollowUserAPI(unfollowInfo) {
    return await doPost("/users/unfollow", unfollowInfo)
}

export async function getUserFollowingsAPI(userId) {
    return await doGet(`/users/followings/?id=${userId}`)
}

export async function getUserMutualsAPI(userId) {
    return await doGet(`/users/mutuals/?id=${userId}`)
}

export async function getRandomUsersNotFollowedAPI(userId) {
    return await doPost(`/users/random`, {loggedUserId: userId})
}