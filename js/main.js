const apiKey = "ea4841e7ca18463cbc905338253010";
let search = document.querySelector('.find-input')
const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];



async function getWeather(city = "27.24,33.84") {

    try {
        let response = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=3`)
        var data = await response.json();
    } catch (error) {
        console.log("error" , error);   
    }
    displayMain(data.location, data.current);
    displayAnother(data.forecast.forecastday)
}

function displayMain(data, subData) {

    let e = new Date(subData.last_updated.replace(" ", "T"));
    let cartoona = `
    <div class="d-flex justify-content-between">
        <p class="px-3 py-1">${days[e.getDay()]}</p>
        <p class="px-3 py-1">${e.getDate() +' '+ monthNames[e.getMonth()]}</p>
    </div>
    <div class="weather-card bg-lightGrey p-3">
        <p class="city">${data.name}</p>
        <h2 class="fw-bolder text-white">${subData.temp_c}<sup>o</sup>C</h2>
        <div class="img-wrapper">
            <img src="http:${subData.condition.icon}" alt="">
        </div>
        <p>${subData.condition.text}</p>
        <div class=" d-flex">
            <span class="pe-5 d-flex justify-content-between">
                <img class="w-100" src="./imgs/icon-umberella.png" alt="">
                <p>20%</p>
            </span>
            <span class="pe-5 d-flex justify-content-between">
                <img class="w-100" src="./imgs/icon-wind.png" alt="">
                <p>18km/h</p>
            </span>
            <span class="pe-5 d-flex justify-content-between">
                <img class="w-100" src="./imgs/icon-compass.png" alt="">
                <p>East</p>
            </span>
        </div>
    </div>
    `
    document.querySelector(".today").innerHTML = cartoona;
}
function displayAnother(a) {
    const cards = document.querySelectorAll(".sub-card");
    if (cards.length < 2) return;

    let tomorrow = a[1];
    let tomorrowHtml = `
        <p class="py-1 text-center">${days[new Date(tomorrow.date.replace(" ", "T")).getDay()]}</p>
        <div class="weather-card bg-darkGrey text-center">
            <div class="img-wrapper d-flex justify-content-center">
                <img src="http:${tomorrow.day.condition.icon}" alt="">
            </div>
            <p class="text-white fs-3 pt-2 fw-bold mb-0">${tomorrow.day.maxtemp_c}<sup>o</sup>C</p>
            <p>${tomorrow.day.mintemp_c}<sup>o</sup>C</p>
            <small>${tomorrow.day.condition.text}</small>
        </div>
    `;

    let afterTomorrow = a[2];
    let afterTomorrowHtml = `
        <p class="py-1 text-center">${days[new Date(afterTomorrow.date.replace(" ", "T")).getDay()]}</p>
        <div class="weather-card bg-lightGrey text-center">
            <div class="img-wrapper d-flex justify-content-center">
                <img src="http:${afterTomorrow.day.condition.icon}" alt="">
            </div>
            <p class="text-white fs-3 pt-2 fw-bold mb-0">${afterTomorrow.day.maxtemp_c}<sup>o</sup>C</p>
            <p>${afterTomorrow.day.mintemp_c}<sup>o</sup>C</p>
            <small>${afterTomorrow.day.condition.text}</small>
        </div>
    `;

    cards[0].innerHTML = tomorrowHtml;
    cards[1].innerHTML = afterTomorrowHtml;
}





search.addEventListener("keyup", function(e)
{
    getWeather (e.target.value);
})
getWeather();