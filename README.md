# The Weather Alert

A React Native application that provides local hourly weather forecasts and active state-wide weather alerts using the National Weather Service API.


<img width="323" height="757" alt="image" src="https://github.com/user-attachments/assets/c795fc56-98c7-44fa-a90c-f907a9f04d1d" />


---

## Features

* **Location-Based Weather:** Uses device geolocation to fetch weather data for the user's current location.
* **Hourly Forecast:** Displays a detailed, scrollable hourly forecast showing:
    * Temperature
    * Short Forecast (e.g., "Sunny", "Partly Cloudy")
    * Humidity
    * Wind Speed and Direction
    * Dewpoint
    * Chance of Precipitation
* **Active Weather Alerts:** A dedicated "State Alerts" tab fetches and displays all active watches, warnings, and advisories for the user's state.
* **Dynamic UI:** The interface is split into a "Weather" feed and an "Alerts" feed, with a persistent navigation bar at the bottom.
* **Landing Page:** A simple welcome screen greets the user before they navigate to a data screen.

---

## Tech Stack

* **React Native**: A framework for building native mobile apps using React.
* **Expo**: Used for the development environment and accessing device constants.
* **React Native Community Geolocation**: Used to get the user's device coordinates.

---

## How to Run

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/your-username/your-repo-name.git](https://github.com/your-username/your-repo-name.git)
    cd your-repo-name
    ```

2.  **Install dependencies:**
    ```bash
    # Using npm
    npm install
    
    # Using Yarn
    yarn install
    ```

3.  **Configure Permissions:**
    This app requires location permissions to function. Ensure you have configured the necessary permissions for `Geolocation` in your `Info.plist` (for iOS) and `AndroidManifest.xml` (for Android).

4.  **Run the application:**
    This project uses Expo. Run the app using the Expo CLI.
    ```bash
    # Using npm
    npm start
    
    # Using Yarn
    yarn start
    ```
    This will open the Expo developer tools in your browser. You can then scan the QR code using the **Expo Go** app on your iOS or Android device.

---

## API

This project is powered by the free, public **[National Weather Service (api.weather.gov)](https://www.weather.gov/documentation/services-web-api)** API.
