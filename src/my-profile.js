import { getHTMLbyId } from "../app.js";
import { searchUserAPI } from "../API_service.js";

getHTMLbyId("search-input").addEventListener("input", async (event) => {
    let userInput = event.target.value
    let searchResults = await searchUserAPI(userInput)
    console.log(searchResults)
})