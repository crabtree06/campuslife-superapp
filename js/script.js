const detailsButton = document.getElementById("details-button");
const eventDetails = document.getElementById("event-details");

// show or hide the description when the button is clicked
if (detailsButton && eventDetails) {
    detailsButton.addEventListener("click", function () {
        eventDetails.hidden = !eventDetails.hidden;

        if (eventDetails.hidden) {
            detailsButton.textContent = "Show details";
        } else {
            detailsButton.textContent = "Hide details";
        }
    });
}

const temperatureElement = document.getElementById("current-temperature");

async function loadCurrentTemperature() {
    // Request the current temperature in Fahrenheit for Belmont, NC.
   const url = "https://api.open-meteo.com/v1/forecast?latitude=35.24&longitude=-81.04&current=temperature_2m&daily=temperature_2m_max,temperature_2m_min&temperature_unit=fahrenheit&timezone=America%2FNew_York&forecast_days=5";

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Weather request failed.");
        }

        const weather = await response.json();
        const temperature = weather.current.temperature_2m;

        temperatureElement.textContent = `Current temperature: ${temperature} °F`;

        const forecastList = document.getElementById("five-day-forecast");

        // Add one list item for each date in the forecast.
        weather.daily.time.forEach(function (date, index) {
            const high = weather.daily.temperature_2m_max[index];
            const low = weather.daily.temperature_2m_min[index];

            const item = document.createElement("li");
            item.textContent = `${date} — High ${high} °F, Low ${low} °F`;
            forecastList.appendChild(item);
        });
    } catch (error) {
        temperatureElement.textContent = "Could not load the current temperature.";
        console.error(error);
    }
}

if (temperatureElement) {
    loadCurrentTemperature();
}