import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
} from "react-simple-maps";

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-50m.json";

// coordinates are [longitude, latitude]
const cities = [
  { name: "Lagos", coordinates: [3.38, 6.52] },
  { name: "Abuja", coordinates: [7.49, 9.06] },
  { name: "Enugu", coordinates: [7.51, 6.46] },
  { name: "Kaduna", coordinates: [7.44, 10.52] },
];

export default function NigeriaMap() {
  return (
    <ComposableMap
      projection="geoMercator"
      projectionConfig={{ center: [8.7, 9.1], scale: 2800 }}
      className="mx-auto h-auto w-full max-w-md"
    >
      <Geographies geography={geoUrl}>
        {({ geographies }) =>
          geographies
            .filter((geo) => geo.properties.name === "Nigeria")
            .map((geo) => (
              <Geography
                key={geo.rsmKey}
                geography={geo}
                fill="#bfe3cc"
                stroke="#123d2a"
                strokeWidth={0.8}
                style={{
                  default: { outline: "none" },
                  hover: { outline: "none", fill: "#a8d8b9" },
                  pressed: { outline: "none" },
                }}
              />
            ))
        }
      </Geographies>

      {cities.map(({ name, coordinates }) => (
        <Marker key={name} coordinates={coordinates}>
          <circle r={6} fill="#123d2a" stroke="#e7c66f" strokeWidth={2} />
          <text
            y={-12}
            textAnchor="middle"
            style={{ fontSize: 12, fontWeight: 600, fill: "#123d2a" }}
          >
            {name}
          </text>
        </Marker>
      ))}
    </ComposableMap>
  );
}
