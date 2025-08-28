import Nav from "../components/Nav";
import { ComposableMap, Geographies, Geography, Marker } from "react-simple-maps";

const geoUrl =
  "https://raw.githubusercontent.com/deldersveld/topojson/master/world-countries.json";

const conflicts = [
  { name: "Афганистан", coordinates: [66, 33] },
  { name: "Ирак", coordinates: [44, 33] },
  { name: "Украина", coordinates: [32, 49] },
  { name: "Сирия", coordinates: [38, 35] },
  // Добавьте другие регионы
];

export default function MapPage() {
  return (
    <>
      <Nav />
      <div className="container">
        <h2>Интерактивная карта конфликтов</h2>
        <ComposableMap>
          <Geographies geography={geoUrl}>
            {({ geographies }) =>
              geographies.map((geo) => (
                <Geography key={geo.rsmKey} geography={geo} fill="#ddd" stroke="#fff" />
              ))
            }
          </Geographies>
          {conflicts.map((conflict, idx) => (
            <Marker key={idx} coordinates={conflict.coordinates}>
              <circle r={6} fill="#2d3e50" />
              <text y={-10} fontSize={14} textAnchor="middle">
                {conflict.name}
              </text>
            </Marker>
          ))}
        </ComposableMap>
      </div>
    </>
  );
}