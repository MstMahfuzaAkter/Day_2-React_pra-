import React, { use, useState } from 'react';
import Country from '../Country/Country';
import './Countries.css'
const Countries = ({ countriesPromise }) => {
    const countriesData = use(countriesPromise)
    const countries = countriesData.countries


    const [visitedCountries, setVisitedCountries] = useState([])
    const [visitedFlags, setVisitedFlags] = useState([])

    const handleVisitedCountries = (country) => {
        //console.log('clicked',country.name.common);
        const newVisitedContries = [...visitedCountries, country]
        setVisitedCountries(newVisitedContries)

    }

    const handleVisitedFlag = (flag) => {
        console.log('ok',flag);
        const newVisitedFlag=[...visitedFlags,flag]
        setVisitedFlags(newVisitedFlag)

    }
    return (
        <>

            <h1>In the countries:{countries.length}</h1>
            <h3>Total country visited:{visitedCountries.length}</h3>
            <h3>Total visited flag:{ visitedFlags.length}</h3>
            <ol>
                {
                    visitedCountries.map(visitedCountry => <li key={visitedCountry.cca3.cca3}>
                        {visitedCountry.name.common}</li>)
                }
            </ol>
            <div className='grid grid-cols-3'>
                {
                    visitedFlags.map((flag,index) => <img key={index} src={flag}></img>)
                }
            </div>
            <div className='countries'>
                {

                    countries.map(country => <Country key={country.cca3.cca3} country={country} handleVisitedCountries={handleVisitedCountries} handleVisitedFlag={handleVisitedFlag}></Country>)
                }
            </div>
        </>
    );
};

export default Countries;