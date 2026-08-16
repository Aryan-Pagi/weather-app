const inputForm=document.querySelector("#inputForm");
const cityInput=document.querySelector("#cityInput");
const city=document.querySelector("#city");
const temperature=document.querySelector("#temperature");
const sky=document.querySelector("#sky");
const humidity=document.querySelector("#humidity");
const wind=document.querySelector("#wind");
let errorMessage=document.querySelector("#errorMessage");
let displayed=document.querySelector("#display");
let main=document.querySelector("#main");
let loading=document.querySelector("#loading");
let weatherIcon = document.querySelector("#weatherIcon");
const API_KEY = "bd5e378503939ddaee76f12ad7a97608";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

function validate(city){
    if(city.trim()===""){
        errorMessage.textContent="Please enter a City!"
        return false;
    }
    errorMessage.textContent="";
    return true;
}

inputForm.addEventListener("submit",(e)=>{
    e.preventDefault();
    let cityWord=cityInput.value;
    if(!validate(cityWord)){
        return;
    }
    getWeather(cityWord);
})

async function getWeather(city) {
    loading.textContent="loading....."
    let url = `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`;
    try {
        let response = await fetch(url);
        if (!response.ok) {
          errorMessage.textContent = "City not found.Please enter valid city!";
          return;
        }
        let data = await response.json();
        display(data);
        console.log(data)
    } catch (error) {
        errorMessage.textContent="Unable to connect.Try again later."
    }finally{
        loading.textContent = "";
    }
}

function display(data){
    const iconUrl = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
    main.classList.remove("hidden");
    weatherIcon.src=iconUrl;
    city.textContent=data.name;
    temperature.textContent = `${data.main.temp}°C`;
    humidity.textContent=`${data.main.humidity}%`;
    wind.textContent=`${data.wind.speed} m/s`;
    sky.textContent=`${data.weather[0].description}`;
}