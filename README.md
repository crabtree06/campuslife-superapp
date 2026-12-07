# campuslife-superapp

#AbbeyLife
AbbeyLife Helps Belmont Abbey students check the local weather, find off-campus events, and look up campus dining hall hours.

## Features
- **Campus Weather:** See the live temperature and five-day forecast for Belmont, NC, using Open-Meteo.
- **Off-Campus Events:** View a saved event from Find Local. Click Show details to read about it or **Check event schedule** to open the organizer’s site.
- **Campus Dining:** Choose a day from the dropdown to see the dining hall hours.

## Technologies Used

- **HTML** structures the Home, Weather, and Events pages.
- **CSS and Bootstrap** style the navigation and cards and help the layout fit smaller screens.
- **JavaScript** updates dining hours, toggles event details, and loads weather and event data.
- **Open-Meteo** provides live weather data for Belmont, NC.
- **Find Local** provides the event data saved in `events.json`.

## Local Setup

1. Clone or download this repository and open the project folder in vs code.
2. install the live server extension if you do not already have it.
3. right click index.html and select open with live server.
4. use the navigation to open the weather and events pages.

the weather page needs an internet connection to fetch the live data. The events page reads the saved 'events.json' file, so you can view it without a find local api key.

## accesibility
you can also use the tab key to navigate the site and website adjust to your screen width

## Deployment

1. push the project files to the main brtanch on github
2. Open the repository and go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select `main` and `/ (root)`, then click **Save**.
5. Once GitHub publishes the site, open the Pages URL and test Home, Weather, and Events.
