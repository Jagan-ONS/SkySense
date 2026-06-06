
import LoadingsState from "./LoadingState"
import ErrorState from "./ErrorState"
import CurrentWeatherCard from "./CurrentWeatherCard"
import ForecastSection from "./ForecastSection"

function WeatherContnet({isLoading , error , weather , forecast}){
    if(isLoading){
        return <LoadingsState/>
    }
    if(error){
        return <ErrorState message = {error}/>
    }
    if(!weather){
        return null
    }
    return (
        <div>
            <CurrentWeatherCard weather = {weather} />
            <ForecastSection forecast = {forecast} />
        </div>
        
    )
}

export default WeatherContnet
