import { useState } from 'react';
import './country.css';

const Country = ({country, handleVisitedCountries}) => {

    const[visited, setVisited]= useState(false);


    const handleVisited = () => {
        if(visited === true){
            setVisited(false);
        }

        else{
                setVisited(true);
            
        }
        handleVisitedCountries(country);
    }
    
    return (
        <div className={`country-box ${visited && "country-visited"}`}>
            <h3>Name: {country.name.common}</h3>
            <h3>Population: {country.population.population}</h3>
            <img src={country.flags.flags.png} alt="" />  
            <button onClick={handleVisited}>
                {
                    visited ? 'Visited' : 'Not Visited'
                }
                </button> 

        </div>
    );
};

export default Country;