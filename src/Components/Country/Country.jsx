import { useState } from 'react';
import './Country.css'
const Country = ({ country, handleVisitedCountries, handleVisitedFlag }) => {

    //console.log(handleVisitedCountries);
    const [Visited, setVisited] = useState(false)


    // console.log(country.name.common);
    //console.log(country.flags.flags.png);
    //console.log(country.population.population);
    //console.log(country.languages.languages);
    // console.log(country.cca3.cca3);
    //console.log(country.area.area);

    const handleVisited = () => {
        // if(Visited){
        //     setVisited(false)
        // }
        // else{
        //     setVisited(true)
        // }
        // setVisited(Visited ? false:true)
        setVisited(!Visited ? true : false)
        handleVisitedCountries(country)

    }

    return (
        <>
            <div className={`country ${Visited && 'country-visited'}`}>
                <img src={country.flags?.flags?.png} alt={country.flags.flags.alt} className='max-w-2' />
                <h3>Name:{country.name.common}</h3>
                <p>Population:{country.population.population}</p>
                <p>Area:{country.area.area} <span className='font-bold ml-4'>
                    {country.area.area > 300000 ? 'Big Country' : 'Small Country'}</span></p>
                <button onClick={handleVisited} className='p-2 bg-amber-800 rounded-2xl mt-4'>{Visited ? 'Visited' : 'Not Visited'
                }</button>
                <button onClick={()=>{handleVisitedFlag(country.flags?.flags?.png)}} className='p-2 bg-amber-800 rounded-2xl mt-4 ml-6'>Add visited</button>
            </div>
        </>
    );
};

export default Country;