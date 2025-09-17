//  تحويل التاريخ لاسم يوم
function getDayName(dateString) {
  const date = new Date(dateString);
  const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  return days[date.getDay()];
}


async function getWeather(query) {
  try {
    const response = await fetch(
      `https://api.weatherapi.com/v1/forecast.json?key=285e85a7c43d406cbf9165448251309&q=${query}&days=3`
    );
    const data = await response.json();

    // اليوم الحالي
    const todayForecast = data.forecast.forecastday[0];
    document.querySelector("#today .day").textContent = getDayName(todayForecast.date);
    document.querySelector("#today .date").textContent = todayForecast.date;
document.querySelector(".location").textContent = formatLocationName(data.location.name);
    document.querySelector(".num").innerHTML = todayForecast.day.avgtemp_c + "<sup>o</sup>C";
    document.querySelector("#current .forecast-icon img").src = "https:" + todayForecast.day.condition.icon;
    document.querySelector("#current .custom").textContent = todayForecast.day.condition.text;

    // اليومين التانيين
    const forecastDivs = document.querySelectorAll(".forecast");
    for (let i = 1; i < 3; i++) {
      const dayData = data.forecast.forecastday[i];
      const forecastContent = forecastDivs[i].querySelector(".forecast-content");
      forecastDivs[i].querySelector(".day").textContent = getDayName(dayData.date);
      forecastContent.querySelector(".degree").innerHTML = dayData.day.maxtemp_c + "<sup>o</sup>C";
      forecastContent.querySelector("span").innerHTML = dayData.day.mintemp_c + "<sup>o</sup>";
      forecastContent.querySelector(".custom").textContent = dayData.day.condition.text;
      forecastContent.querySelector("img").src = "https:" + dayData.day.condition.icon;
    }
  } catch (error) {
    console.error("Error fetching weather:", error);
  }
}

//تحديد اللوكيشن الحقيقي لليوزر
function getUserLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        getWeather(`${lat},${lon}`);
      },
      () => {
        getWeather("Cairo"); 
      }
    );
  } else {
    getWeather("Cairo");
  }
}

//Real-time search
const searchInput = document.querySelector("#search");
searchInput.addEventListener("input", () => {
  const query = searchInput.value.trim();
  if (query.length > 1) {
    getWeather(query);
  }
});

document.addEventListener("DOMContentLoaded", getUserLocation);

function formatLocationName(name) {
  const customNames = {
    "Madinat Sittah Uktubar": "6 October City",
  };
  return customNames[name] || name; // لو الاسم موجود في الماب يرجعه، لو مش موجود يرجع العادي
}
