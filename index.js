var input = document.querySelector(".inputBox")
var submitBtn = document.querySelector(".searchBtn")
var city = document.querySelector(".city")
var date = document.querySelector(".date")
var smallContainer = document.querySelector(".smallContainer")
var humidity = document.querySelector(".humidity")
var Wind = document.querySelector(".Wind")
var Temperature = document.querySelector(".Temperature")
var visibility = document.querySelector(".visibility")

submitBtn.addEventListener("click", () => {
    var cityInput = input.value
    console.log(cityInput)  
    if(cityInput){
        fetchData(cityInput)
    }
})
async function fetchData(cityInput) {
    var url = `https://wttr.in/${cityInput}?format=j1`;
    try {
        var response = await fetch(url)
        var data = await response.json()
        console.log(data)
        displayWeather(data)
    } catch (error) {
        alert("Enter valid city")
    }
}
function displayWeather(data){
var currentCondition = data.current_condition[0];
city.textContent = input.value;
date.textContent = `${currentCondition.weatherIconUrl[0].value} ${currentCondition.weatherDesc[0].value}`;
humidity.textContent = `${currentCondition.humidity}%`;
Wind.textContent = `${currentCondition.windspeedKmph} km/h`;
Temperature.textContent = `${currentCondition.temp_C}°C`;
visibility.textContent = `${currentCondition.visibility} km`;
}
