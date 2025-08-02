import React, { useState } from "react";
import '../App.css'

function WeatherDisplay ({data, searched}) {
    if(searched && (!data || data.cod !== 200)) {
        return(
            <>
                <p className="notFound">city not found</p>
            </>
        )
    } if(!data || data.cod !== 200) return null

    const {name, main, weather, wind, sys} = data
    const temperature = main.temp
    const humid = main.humidity
    const description = weather[0].description
    const icon = weather[0].icon
    const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`
    const windSpeed = wind.speed
    const maxTemp = main.temp_max
    const minTemp = main.temp_min
    const showCountry = sys.country

   
        
    return(
        <div className="weatherDisplay">
            <h2>City: {name}</h2>
            <h3>Country: {showCountry}</h3>
            <img src={iconUrl} alt={description}/>
            <p>{description}</p>
            <p>The temperature right now is {temperature}°C and is likely to fall in a range of {minTemp}°C and {maxTemp}°C</p>
            <p>Humidty: {humid}</p>
            <p>Current wind speed: {windSpeed}</p>
        </div>
    )
}  

export default WeatherDisplay;