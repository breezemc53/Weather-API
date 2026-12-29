const weatherForm = document.querySelector(".weatherForm");
const cityinput = document.querySelector(".cityinput");
const card = document.querySelector(".card");
const apikey = "715043cb294b8d5f2235b6b6e3919422";

weatherForm.addEventListener("submit", async (event) => {

  event.preventDefault();

  const city = cityinput.value;

  if (city) {
	  try {

      const weatherData = await getWeatherData(city);
      DisplayWeatherData(weatherData);
  } 
  catch (error) {
	  console.error(error);
    Displayerror(error);
  }
  }
  else {
	  Displayerror("please enter a city")
  }
  
});

async function getWeatherData(city) {
  
	const dataUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}`;
  let response = await fetch(dataUrl);

  if(!response.ok){
    throw new Error("City not found");
  }

  return response.json();
}

function DisplayWeatherData(data) {
  const {name: city ,
         main: {temp, humidity},
         weather: [{description,id}]} = data;

  card.textContent = "";
  card.style.display = "flex";

  const citydisplay = document.createElement("h1");
  const huminitydisplay = document.createElement("p");
  const tempdisplay = document.createElement("p");
  const descdisplay = document.createElement("p");
  const weatheremoji = document.createElement("p");

  citydisplay.textContent = city;
  huminitydisplay.textContent = `humidity:${humidity}%`;
  tempdisplay.textContent = `${Math.floor((temp - 272.15).toFixed(2))}⁰C`;
  descdisplay.textContent = description;
  weatheremoji.textContent = Getweatheremoji(id);

  citydisplay.classList.add("cityName");
  huminitydisplay.classList.add("humidityDisplay");
  tempdisplay.classList.add("tempretureDisplay");
  descdisplay.classList.add("descDisplay");
  weatheremoji.classList.add("Emoji");

  card.appendChild(citydisplay);
  card.appendChild(huminitydisplay);
  card.appendChild(tempdisplay);
  card.appendChild(descdisplay);
  card.appendChild(weatheremoji);
}

function Getweatheremoji(id) {
	switch(true){
    case (id >= 200 && id < 300):
      return "⛈️";
      break;
    case (id >= 300 && id < 400):
      return "🌦️";
      break;
    case (id >= 500 && id < 600):
      return "🌧️";
      break;
    case (id >= 600 && id < 700):
      return "🌨️";
      break;
    case (id >= 700 && id < 800):
      return "🌪️";
      break;
    case (id === 800):
      return "☀️";
      break;
    case (id > 800 && id < 900):
      return "🌥️";
      break;
    default:
      return `${id} is not correct`;
      break;
  }
      
}

function Displayerror(massage){
  
	const errorDisplay = document.createElement("p");
  errorDisplay.textContent = massage;
  errorDisplay.classList.add("Error");

  card.textContent = "";
  card.style.display = "flex";
  card.append(errorDisplay);
}
