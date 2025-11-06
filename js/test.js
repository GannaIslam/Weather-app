// async function search(data) {
//     let response = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=7d77b96c972b4d119a3151101212704&q=${data}&days=3`);
//     if (response.ok && 400 != response.status) {
//         let data = await response.json();
//         displayCurrent(data.location, data.current),
//         displayAnother(data.forecast.forecastday)
//     }
// }
// document.getElementById("search").addEventListener("keyup", data => {
//     search(data.target.value)
// }
// );
// var days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
// const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function displayCurrent(data, response) {
    if (null != response) {
        var e = new Date(response.last_updated.replace(" ", "T"));
        let n = `<div class="today forecast">\n    
        <div class="forecast-header"  id="today">\n    
            <div class="day">${days[e.getDay()]}</div>\n    
            <div class=" date">${e.getDate() + monthNames[e.getMonth()]}</div>\n    
            </div> 
            \x3c!-- .forecast-header --\x3e\n    
        <div class="forecast-content" id="current">\n    
            <div class="location">${data.name}</div>\n    
            <div class="degree">\n        
                <div class="num">${response.temp_c}<sup>o</sup>C</div>\n      \n        
                <div class="forecast-icon">\n        
                    <img src="https:${response.condition.icon}" alt="" width=90>\n        
                </div>\t\n    \n    
            </div>\n    
            <div class="custom">${response.condition.text}</div>\n    
                <span><img src="images/icon-umberella.png" alt="">20%</span>\n\t\t\t\t\t\t\t\t
                <span><img src="images/icon-wind.png" alt="">18km/h</span>\n\t\t\t\t\t\t\t\t
                <span><img src="images/icon-compass.png" alt="">East</span>\n    
            </div>\n
        </div>`;
        document.getElementById("forecast").innerHTML = n
    }
}
function displayAnother(data) {
    let cartoona = "";
    for (let e = 1; e < data.length; e++)
        cartoona += `\t<div class="forecast">\n   
         <div class="forecast-header">\n        
            <div class="day">
                ${days[new Date(data[e].date.replace(" ", "T")).getDay()]}</div>\n  
            </div>
             \x3c!-- .forecast-header --\x3e\n        
        <div class="forecast-content">\n            
            <div class="forecast-icon">\n                
                <img src="https:${data[e].day.condition.icon}" alt="" width=48>\n            
            </div>\n            
            <div class="degree">${data[e].day.maxtemp_c}<sup>o</sup>C</div>\n            
            <small>${data[e].day.mintemp_c}<sup>o</sup></small>\n            
            <div class="custom">${data[e].day.condition.text}</div>\n        
            </div>\n    
        </div>`;
    document.getElementById("forecast").innerHTML += cartoona
}
search("cairo");
