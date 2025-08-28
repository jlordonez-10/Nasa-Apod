import { KEY_API } from "./api_key.js";

const content = document.getElementById("content");
const button = document.querySelector("button");

const apiKey = KEY_API.API_KEY.join("");

const apiUrl = `https://api.nasa.gov/planetary/apod?api_key=${apiKey}&count=1`;

document.addEventListener("DOMContentLoaded", () => {
    getRandomAPOD();

    button.addEventListener("click", getRandomAPOD);
});

const getRandomAPOD = async () => {
    content.innerHTML = "Loading Random APOD...";
    try {
        const response = await fetch(apiUrl);
        const data = await response.json();
        displayAPOD(data[0]);
    } catch (error) {
        content.innerHTML = "Error Loading Random APOD.";
    }
};

const displayAPOD = (data) => {
    let media = "";

    if (data.media_type === "image") {
        media = `<img src="${data.url}" alt="APOD image" />`;
    }

    if (data.media_type === "video") {
        media = `<iframe 
            src="${data.url}" 
            frameborder="0" 
            allowfullscreen
        ></iframe>`;
    }
    content.innerHTML = `
        ${media}
        <h3>${data.title}</h3>
        <p>${data.explanation}</p>
    `;
};
