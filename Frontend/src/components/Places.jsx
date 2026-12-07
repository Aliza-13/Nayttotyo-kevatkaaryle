import React, { useState, useEffect } from "react";

function Places() {
  const [locations, setLocations] = useState([]);
  const [nextSale, setNextSale] = useState(null);

  const [markerPosition, setMarkerPosition] = useState({
    x: 55,
    y: 45,
  });

  useEffect(() => {
    fetch("http://localhost:3001/api/locations")
      .then((response) => response.json())
      .then((data) => {
        console.log("Backendilta saadut paikat", data);
        setLocations(data.locations);
      })
      .catch((error) => console.error("virhe paikan hakemisessa", error));
  }, []);

  useEffect(() => {
    fetch("http://localhost:3001/api/sales/next")
      .then((response) => response.json())
      .then((data) => setNextSale(data))
      .catch((error) => console.error("virhe myyntitietojen haussa:", error));
  }, []);

  return (
    <div className="place-page">
      <h1 className="place-title">Myyntipaikat</h1>
      <div className="place-location">
        Tässä näytämme paikat missä myydään ja milloin
      </div>
      <div className="place-list">
        {locations.map((location) => (
          <div className="place-item" key={location.id}>
            {location.name}
          </div>
        ))}
      </div>

      <div className="place-map">
        <h2>Kartta myyntipaikoista</h2>

        <div
          className="map-image"
          onClick={(event) => {
            const rect = event.currentTarget.getBoundingClientRect();

            const x = ((event.clientX - rect.left) / rect.width) * 100;
            const y = ((event.clientY - rect.top) / rect.height) * 100;

            setMarkerPosition({ x, y });
          }}
        >
          <img src="/images/map.jpg" alt="kartta"></img>

          <span
            className="map-marker"
            style={{
              left: `${markerPosition.x}%`,
              top: `${markerPosition.y}%`,
            }}
          >
            📍
          </span>
        </div>
      </div>

      <div className="place-next">
        <h2>Merkintä seuraavasta myyntipäivästä</h2>

        <div className="next-info">
          {nextSale ? (
            <>
              <p>
                <strong>Päivämäärä:</strong> {nextSale.date || "Ei ilmoitettu"}
              </p>

              <p>
                <strong>Myyntipaikka:</strong>{" "}
                {nextSale.location || "Ei ilmoitettu"}
              </p>

              <p>
                <strong>Kellonaika:</strong>{" "}
                {nextSale.startTime && nextSale.endTime
                  ? `${nextSale.startTime}-${nextSale.endTime}`
                  : "Ei ilmoitettu"}
              </p>
            </>
          ) : (
            <p>Ladataan myyntitietoja...</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Places;
