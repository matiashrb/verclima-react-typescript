import axios from "axios"
import type { SearchType } from "../types";
import { z } from "zod"

import { useMemo, useState } from "react";


//TYPE GUARD PERO NO ES IDEAL, COMPLICADO Y NO ES REUTILIZABLE
//function isWeatherResponse(weather: unknown): weather is Weather {
//   return (
//       Boolean(weather) &&
//      typeof weather === "object" &&
//       typeof (weather as Weather).name === "string" &&
//       typeof (weather as Weather).main.temp === "number" &&
//       typeof (weather as Weather).main.temp_min === "number" &&
//       typeof (weather as Weather).main.temp_max === "number"
//   )
//}



//Zod
const Weather = z.object({
    name: z.string(),
    main: z.object({
        temp: z.number(),
        temp_min: z.number(),
        temp_max: z.number(),
    })
})

export type Weather = z.infer<typeof Weather>

//Valibot
//const Weather = vali.object({
//    name: vali.string(),
//    main: vali.object({
//        temp: vali.number(),
//        temp_min: vali.number(),
//        temp_max: vali.number(),
//    })
//})

//type Weather = Output<typeof Weather>


const initialState = {
    name: "",
    main: {
        temp: 0,
        temp_min: 0,
        temp_max: 0,
    }
}


export default function useWeather() {

    const [weather, setWeather] = useState<Weather>(initialState)
    const [loading, setLoading] = useState(false)
    const [notFound, setNotFound] = useState(false)

    const fetchWeather = async (search: SearchType) => {
        setLoading(true)
        setWeather(initialState)
        console.log(notFound)
        const appID = import.meta.env.VITE_API_KEY
        try {
            const geoUrl = `http://api.openweathermap.org/geo/1.0/direct?q=${search.city},${search.country}&appid=${appID}`;
            const response = await axios.get(geoUrl) // peticion a la api de tipo get y se guarda en la variable response
            if (!response.data[0]) {
                setNotFound(true)
                console.log(notFound)

                return
            }
            const lat = response.data[0].lat
            const lon = response.data[0].lon

            const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${appID}`;




            // const result = isWeatherResponse(weatherResponse.data)
            //console.log(result)
            // if (result) {
            //    console.log(result)
            //}


            //METODO LIBRERIA ZOD
            const weatherResponse = await axios.get(weatherUrl)
            const result = Weather.safeParse(weatherResponse.data)
            if (result.success) {
                setWeather(result.data) //Guarda el resultado en el estado
                console.log(result.data) //ACA LLEGA EL DATO, PERO NO SE MUESTRA EN EL HTML
                setLoading(false)
            }

            //VALIBOT
            // const weatherResponse = await axios.get(weatherUrl)
            //const result = Weather.safeParse(weatherResponse.data)
            // console.log(result)

        } catch (error) {
            console.log(error)
        }
    }

    const hasWeatherData = useMemo(() => weather.name, [weather]) //DA TRUE SI HAY DATO

    //aca va el HTML
    return {
        weather,
        loading,
        notFound,
        fetchWeather,
        hasWeatherData,
    }
}