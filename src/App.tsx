import styles from "./App.module.css"
import Form from "./components/Form/Form"
import useWeather from "./hooks/useWeather"
import WeatherDetail from "./components/Form/WeatherDetail/WeatherDetail"
import Spinner from "./components/Spinner/Spinner"
import Alert from "./components/Form/Alert/Alert"
function App() {
  const { weather, loading, notFound, fetchWeather, hasWeatherData } = useWeather() //Desestructuro el hook

  //ALTERNATIVA ORIGINAL TRADICIONAL DE DESTRUCTURAR EL HOOK
  //const weather = useWeather()
  //const fetchWeather = weather.fetchWeather
  //const hasWeatherData = weather.hasWeatherData




  return (
    <>
      <h1 className={styles.title}>Clima React</h1>
      <div className={styles.container}>
        <Form fetchWeather={fetchWeather} />
        {loading && <Spinner />}
        {hasWeatherData && <WeatherDetail weather={weather} />}
        { }
      </div>
    </>
  )
}

export default App
