import Header from "../../components/Header/Header";
import SearchBar from "../../components/SearchBar/SearchBar";
import WeatherCard from "../../components/WeatherCard/WeatherCard";
import RecommendationCard from "../../components/RecommendationCard/RecommendationCard";
import ForecastCard from "../../components/ForecastCard/ForecastCard";
import { getBackground } from "../../utils/backgroundTheme";
import { useEffect, useState } from "react";
import { getCurrentWeather, getForecast, getHourlyForecast, getAiRecommendation } from "../../services/weatherService";
import WeatherEffects from "../../components/WeatherEffects/WeatherEffects";



function Home() {

    const [weather, setWeather] = useState(null);
    const [forecast, setForecast] = useState(null);
    const [city, setCity] = useState("Florianópolis");
    const [hourlyForecast, setHourlyForecast] = useState([]);
    const [recommendation, setRecommendation] = useState("");
    const currentIcon = weather?.icon || hourlyForecast?.[0]?.icon;
    const bgGradient = getBackground(currentIcon);
    

    useEffect(() => {

        async function loadWeatherData() {

            const weatherData = await getCurrentWeather(city);
            setWeather(weatherData);

            const forecastData = await getForecast(city);
            setForecast(forecastData)

            const hourlyData = await getHourlyForecast(city);
            setHourlyForecast(hourlyData);

            const recommendationData = await getAiRecommendation(city);
            setRecommendation(recommendationData);
        }

        loadWeatherData();

    }, [city]);


    return (
        <div className={`min-h-screen bg-gradient-to-b ${bgGradient} transition-all duration-700 pb-10`}>
           
            <Header />
            <SearchBar city={city} setCity={setCity} />
            {weather && (
                <WeatherCard
                    weather={weather}
                    hourlyForecast={hourlyForecast}
                />
            )}
            <WeatherEffects icon={currentIcon}/>
            <RecommendationCard recommendation={recommendation} />
            {forecast && <ForecastCard forecast={forecast} />}
        
        </div>
    );
}

export default Home;