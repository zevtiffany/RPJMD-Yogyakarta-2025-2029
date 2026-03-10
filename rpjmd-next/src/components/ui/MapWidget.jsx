"use client";

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default Leaflet icon paths in Next.js
import L from 'leaflet';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon.src || icon,
    shadowUrl: iconShadow.src || iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

export default function MapWidget() {
    const JOGJA_COORDS = [-7.8014, 110.3648];

    const kemantrenData = [
        { name: "Jetis", coords: [-7.7828, 110.3670], populasi: "23,456", stunting: "8%" },
        { name: "Gondokusuman", coords: [-7.7865, 110.3805], populasi: "28,123", stunting: "12%" },
        { name: "Tegalrejo", coords: [-7.7850, 110.3540], populasi: "25,890", stunting: "10%" },
        { name: "Danurejan", coords: [-7.7946, 110.3702], populasi: "18,432", stunting: "9%" },
        { name: "Gedongtengen", coords: [-7.7941, 110.3592], populasi: "21,104", stunting: "15%" },
        { name: "Ngampilan", coords: [-7.8016, 110.3582], populasi: "16,845", stunting: "11%" },
        { name: "Wirobrajan", coords: [-7.8032, 110.3510], populasi: "20,567", stunting: "13%" },
        { name: "Mantrijeron", coords: [-7.8170, 110.3594], populasi: "24,321", stunting: "14%" },
        { name: "Kraton", coords: [-7.8090, 110.3630], populasi: "19,234", stunting: "7%" },
        { name: "Gondomanan", coords: [-7.8020, 110.3695], populasi: "15,678", stunting: "10%" },
        { name: "Pakualaman", coords: [-7.8020, 110.3765], populasi: "12,345", stunting: "8%" },
        { name: "Mergangsan", coords: [-7.8155, 110.3740], populasi: "22,890", stunting: "12%" },
        { name: "Umbulharjo", coords: [-7.8180, 110.3880], populasi: "35,678", stunting: "16%" },
        { name: "Kotagede", coords: [-7.8280, 110.3950], populasi: "27,456", stunting: "14%" }
    ];

    return (
        <MapContainer
            center={JOGJA_COORDS}
            zoom={13}
            scrollWheelZoom={false}
            style={{ height: '400px', width: '100%', borderRadius: '1rem' }}
            className="z-0 border-4 border-white shadow-inner"
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {kemantrenData.map((k, index) => (
                <Marker key={index} position={k.coords}>
                    <Popup className="custom-popup">
                        <div className="text-center font-sans">
                            <h4 className="font-bold text-navy border-b border-slate-200 pb-1 mb-2 text-sm">{k.name}</h4>
                            <div className="flex justify-between text-xs mb-1">
                                <span className="text-silver">Populasi:</span>
                                <span className="font-semibold text-slate-700">{k.populasi}</span>
                            </div>
                            <div className="flex justify-between text-xs">
                                <span className="text-silver">Prv. Stunting:</span>
                                <span className="font-bold text-red-500">{k.stunting}</span>
                            </div>
                        </div>
                    </Popup>
                </Marker>
            ))}
        </MapContainer>
    );
}
