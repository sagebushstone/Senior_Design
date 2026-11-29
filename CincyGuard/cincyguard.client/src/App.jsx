import './App.css';

import { useState, useEffect } from 'react';

import Filters from './components/Filters';
import CrimeDetails from './components/CrimeDetails';
import Map from './components/Map';


function App() {
    const [crimes, setCrimes] = useState([]);
    //const [selectedCrime, setSelectedCrime] = useState(null);

    useEffect(() => {
        // Fetch crime data

        const getCrimeData = async () => {


            // Simulate an API call - try/catch block to handle errors
            try {
                //const response = await fetch('/api/Crime/GetCrimeData');
                const response = await fetch('https://localhost:7060/api/Crime/GetCrimeData')
                const data = await response.json();
                setCrimes(data);

                console.log('Crime Incidents:', data);
            }

            catch (error) {
                console.error('Failed to load Crime Incidents:', error);
            }

        };

        getCrimeData();
    }, []);








    // display structure for the app with header, filters, crime details, and map
    return (
        <div>
            <header>
                CincyGuard
            </header>
        
            <div className="dashboard-container">

                <div className="left-panel">
                    <Filters />

                    {/* Crime Details */}
                    <CrimeDetails crimes={crimes} />


                </div>
             
                <Map crimes={crimes} />

            </div>
        
        </div>
    );
}

export default App;