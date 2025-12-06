export type SearchType = {
    city: string
    country: string
}

export type CountryType = {
    name: string
    code: string
}

export type Weather = {
    name: string
    main: {
        temp: number
        temp_min: number
        temp_max: number
    }
}

export const formatTemperature = (temp: number): number => {
    const kelvin = 273.15
    return parseInt((temp - kelvin).toString())
}