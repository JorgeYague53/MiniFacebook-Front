const URL = "http://localhost:3000"
async function doGet (endpoint) {
    let result = await fetch(URL+endpoint)
    return await result.json()

}
async function doPost (endpoint, body) {
     let result = await fetch(URL+endpoint, {method: "POST",
        headers: {
        "Content-Type": "application/json"
        },
        body: JSON.stringify(
        body
        )})
    return await result.json()
}

async function newUser (userData){
    return await doPost("/account/new", userData)
    
}

async function searchUser (users) {
    return await doGet("/search", users)
}

async function logIn (loginInfo) {
    return await doPost("/log-in", loginInfo)
}

async function searchFollowers (followers) {
    return await doPost("/followers", followers)
}

async function createPost(postInfo) {
    return await doPost("/posts/create", postInfo)
}