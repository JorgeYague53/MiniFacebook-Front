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