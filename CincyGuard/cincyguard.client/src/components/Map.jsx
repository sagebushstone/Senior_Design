import {
    MapContainer,
    TileLayer,
    Marker,
    Popup
} from 'react-leaflet'; import 'leaflet/dist/leaflet.css';

function Map({ crimes }) {

    console.log(crimes[0]);

    return (
        <div className="map">

            {/* <iframe
                title="UC Campus Map"
                width="100%"
                height="700"
                style={{ border: "none" }}
                src="https://www.openstreetmap.org/export/embed.html?bbox=-84.5200%2C39.1280%2C-84.5100%2C39.1360&layer=mapnik"
            /> */}


            {/* MapContainer component from react-leaflet to display the map */}
            <MapContainer 
                center={[39.132, -84.515]}
                zoom={15}
                style={{ width: '100%', height: '700px' }}>

                <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution='&copy; OpenStreetMap contributors'
                />


                {/* Map Markers for each crime with valid latitude and longitude - limit on amount, with popup information */}
                {crimes
                    .filter(crime => crime.lat_x && crime.lon_x)
                    .slice(0, 100)
                    .map(crime => (
                        <Marker
                            key={crime.id}
                            position={[
                                Number(crime.lat_x),
                                Number(crime.lon_x)
                            ]}
                        >

                            <Popup>
                                <strong>{crime.starscategory}</strong>
                                <br />
                                {crime.addressx}
                                <br />
                                {crime.reportstatus}
                            </Popup>

                        </Marker>
                    ))}


            </MapContainer>


           



        </div>
    );
}


export default Map;
