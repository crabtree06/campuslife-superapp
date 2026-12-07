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
            item.className = "card bg-light p-3";
            item.textContent = `${date} — High ${high} °F, Low ${low} °F`;
            forecastList.appendChild(item);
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

const diningDay = document.getElementById("dining-day");
const diningHours = document.getElementById("dining-hours");

if (diningDay && diningHours) {
    // Sample hours for testing. Replace these with the college's posted hours.
    const hoursByDay = {
        monday: "7:00 AM to 8:00 PM",
        tuesday: "7:00 AM to 8:00 PM",
        wednesday: "7:00 AM to 8:00 PM",
        thursday: "7:00 AM to 8:00 PM",
        friday: "7:00 AM to 8:00 PM",
        saturday: "10:00 AM to 6:00 PM",
        sunday: "10:00 AM to 6:00 PM"
    };

    // Update the displayed hours when the selected day changes.
    diningDay.addEventListener("change", function () {
        if (diningDay.value === "") {
            diningHours.textContent = "Choose a day to see the dining hall hours.";
        } else {
            diningHours.textContent = `Dining Hall hours: ${hoursByDay[diningDay.value]}`;
        }
    });
}

async function loadSavedEvents() {
    try {
        const response = await fetch("events.json");

        if (!response.ok) {
            throw new Error(`Could not load events.json (${response.status}).`);
        }

        const events = await response.json();
        const eventTitle = document.getElementById("event-title");

        if (eventTitle && events.length === 0) {
            eventTitle.textContent = "No events found for the selected date.";
            return;
        }

        if (eventTitle && events.length > 0) {
            eventTitle.textContent = events[0].title;
            document.getElementById("event-location").textContent = events[0].venue_name;

            const event = events[0];
            document.getElementById("event-time").textContent =
                event.start_time || "Time not listed";
            eventDetails.textContent = event.description || "No description available.";
            const eventLink = document.getElementById("event-link");

            if (event.detail_page_url && event.detail_page_url.startsWith("https://")) {
                eventLink.href = event.detail_page_url;
                eventLink.hidden = false;
            }
            const eventDate = document.getElementById("event-date");

            if (event.end_date && event.end_date !== event.event_date) {
                eventDate.textContent = `${event.event_date} to ${event.end_date}`;
            } else {
                eventDate.textContent = event.event_date;
            }
}
    } catch (error) {
        document.getElementById("event-title").textContent = "Could not load the event.";
        console.error(error.message);
    }
}

if (detailsButton) {
    loadSavedEvents();
}