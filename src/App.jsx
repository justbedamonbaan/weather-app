import { useState } from 'react';
import './App.css';
import WeatherDisplay from './components/WeatherDisplay';

function App() {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null)
  const [hasSearched, setHasSearched] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [darkMode, setDarkMode] = useState(false)

  const apiKey = '8753a91dd152978543ae3571a10c76e2';

  const getWeather = () => {
    if (!city) return;
    setHasSearched(true)
    setIsLoading(true)

    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    )
    .then((res) => res.json())
    .then((data) => {
      console.log(data)
      setWeatherData(data)
      setIsLoading(false)
    })
    .catch((err) => {
      console.error('Fetch error: ', err)
      setIsLoading(false)
    })
  }

  const switchDarkMode = () => {
    if(darkMode === false){
      setDarkMode(true)
      console.log("true")
    } else {
      setDarkMode(false)
      console.log("false")
  }}

  return (
    <div className={`app ${darkMode ? 'dark' : 'light'}`}>
      <div className='darkModeButtonContainer'>
        <button className='darkModeButton' onClick={switchDarkMode}>{darkMode ? "Light mode" : "Dark mode"}</button>
      </div>
      <h1>Weather App</h1>

      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        onKeyDown={(e) => {
          if(e.key === 'Enter'){
            getWeather()
          }
        }}
      />

      <button onClick={getWeather}>Get Weather</button>
      {isLoading && <p className='loading'>Loading...</p>}
      <WeatherDisplay data={weatherData} searched={hasSearched}/>
    </div>
  );
}

export default App;
