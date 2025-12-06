
import { countries } from '../../data/countries'
import { useState } from 'react'
import styles from './Form.module.css'
import type { SearchType } from '../../types'
import Alert from './Alert/Alert'

type FormProps = {
    fetchWeather: (search: SearchType) => Promise<void>
}

export default function Form({ fetchWeather }: FormProps) {
    const [search, setSearch] = useState<SearchType>({
        city: '',
        country: ''
    })
    const [alert, setAlert] = useState<string>('')
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setSearch({
            ...search,
            [e.target.name]: e.target.value
        })
    }
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setAlert("Todos los campos son obligatorios")
        fetchWeather(search)
    }
    return (
        <form
            onSubmit={handleSubmit}
            className={styles.form}
        >
            {alert && <Alert>{alert}</Alert>}
            <div className={styles.field}>
                <label htmlFor='city'>CIUDAD:</label>
                <input type="text"
                    id="city"
                    name="city"
                    placeholder="Ejemplo: Madrid"
                    value={search.city}
                    onChange={handleChange}
                />
            </div>
            <div className={styles.field}>
                <label htmlFor='country'>PAIS:</label>
                <select
                    id="country"
                    name="country"
                    value={search.country}
                    onChange={handleChange}

                >

                    <option value="">Seleccione un pais</option>
                    {countries.map(country => (
                        <option
                            key={country.code}
                            value={country.code}>
                            {country.name}
                        </option>
                    ))}
                </select>
            </div>

            <input className={styles.submit} type="submit" value="Enviar" />
        </form>
    )
}
