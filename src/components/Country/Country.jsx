import React, { useState } from 'react';
import './Country.css'

const Country = ({ country, handleVisitedCountries, handleVisitedFlag }) => {
    const [visited, setVisited] = useState(false);

    const visitedHandler = () => {
        setVisited(!visited);
        handleVisitedCountries(country);
    }
    return (
        <div className={`country ${visited && 'country-visited'}`}>
            <h3>Name: {country.name.common}</h3>
            <img src={country.flags.png} alt="" />
            <p>Independent: {country.independent ? 'Yes' : 'Not Yet'} </p>
            <p>Population: {country.population} </p>
            <button onClick={visitedHandler}>{visited ? 'Visit' : 'Not Visit'}</button>
        <button onClick={()=>handleVisitedFlag(country.flags.png)}>Add Visited Flag</button>
        </div>
    );
};

export default Country;