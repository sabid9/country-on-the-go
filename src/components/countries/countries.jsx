import { use, useState } from "react";
import Country from "./country/country";
import './countries.css'

export default function Countries({ promisedCountries }) {
    const countriesObject = use(promisedCountries);
    const countries = countriesObject.countries;

    const [visitedCountries, setVisitedCountries] = useState([]);

    

    const handleVisitedCountries = (country) => {
            
            const newVisitedCountries = [...visitedCountries, country];
            setVisitedCountries(newVisitedCountries);
    }

    return (
        <div className="countries">
            <div>
                <h2>Travelling Countries: {countries.length} </h2>
                <h2>Travelled so far: {visitedCountries.length}</h2>
                <ol>
                    {visitedCountries.map((country, index) => <li key={index}> {country.name.common}</li>)}
                </ol>
            </div>
            {
                countries.map(country=> <Country key={country.cca3.cca3} 
                    country = {country} 
                    handleVisitedCountries = {handleVisitedCountries}></Country>)
            }
        </div>
    )
}
        