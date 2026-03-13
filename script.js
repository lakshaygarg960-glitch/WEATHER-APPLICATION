const apiKey="59c4ea286403400bba4180751261303";

async function searchWeather(){

let city=document.getElementById("city").value;

let url=`http://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=3&aqi=yes`;

let res=await fetch(url);
let data=await res.json();

displayWeather(data);

}

function displayWeather(data){

document.getElementById("location").innerText=
data.location.name+", "+data.location.country;

document.getElementById("temp").innerText=
"🌡 Temp: "+data.current.temp_c+"°C";

document.getElementById("condition").innerText=
"☁ "+data.current.condition.text;

document.getElementById("humidity").innerText=
"💧 Humidity: "+data.current.humidity+"%";

document.getElementById("wind").innerText=
"🌬 Wind: "+data.current.wind_kph+" km/h";

document.getElementById("aqi").innerText=
"🌫 AQI PM2.5: "+data.current.air_quality.pm2_5;

document.getElementById("icon").src="https:"+data.current.condition.icon;

let forecast=data.forecast.forecastday;

document.getElementById("day1").innerText=forecast[0].date;
document.getElementById("temp1").innerText=forecast[0].day.avgtemp_c+"°C";
document.getElementById("icon1").src="https:"+forecast[0].day.condition.icon;

document.getElementById("day2").innerText=forecast[1].date;
document.getElementById("temp2").innerText=forecast[1].day.avgtemp_c+"°C";
document.getElementById("icon2").src="https:"+forecast[1].day.condition.icon;

document.getElementById("day3").innerText=forecast[2].date;
document.getElementById("temp3").innerText=forecast[2].day.avgtemp_c+"°C";
document.getElementById("icon3").src="https:"+forecast[2].day.condition.icon;

}

function getLocationWeather(){

navigator.geolocation.getCurrentPosition(async position=>{

let lat=position.coords.latitude;
let lon=position.coords.longitude;

let url=`http://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${lat},${lon}&days=3&aqi=yes`;

let res=await fetch(url);
let data=await res.json();

displayWeather(data);

});

}
