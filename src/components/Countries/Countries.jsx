import { use, useState } from 'react';
import Country from '../Country/Country';
import './Countries.css'

const Countries = ({ countriesPromise }) => {

    const [visitedCountries, setVisitedCountries] = useState([]);

    const [visitedFlag, setVisitedFlag] = useState([]);

    const handleVisitedFlag = (flags) => {
        console.log('flag is added', flags);
        const newFlag = [...visitedFlag, flags];
        setVisitedFlag(newFlag);
    }


    const handleVisitedCountries = (country) => {
        console.log("Country Visited Added", country);
        const newCountry = [...visitedCountries, country];
        setVisitedCountries(newCountry);

    }

    const countries = use(countriesPromise);

    return (
        <div className='container'>
            
            <h1>Traveling Countries: {countries.length}</h1>
            <h3>Traveled So Far: {visitedCountries.length} </h3>

            <div>
                <h3>Visited Flag: {visitedFlag.length}</h3>
                {
                    visitedFlag.map(flags => <img src={flags}/>)
                }
            </div>

            <ol>
                {
                    visitedCountries.map(country => <li>{country.name.common}</li>)
                }
            </ol>

            <div className='countries'>
                {
                    countries.map(country => <Country key={country.cca3}
                        handleVisitedCountries={handleVisitedCountries}
                        country={country}
                        handleVisitedFlag={handleVisitedFlag}
                    > </Country>)
                }
            </div>
        </div>
    );
};

export default Countries;
