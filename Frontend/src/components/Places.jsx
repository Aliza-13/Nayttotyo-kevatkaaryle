import React, { useState, useEffect } from "react";

function Places() {
  const [locations, setLocations] = useState([]);
  const [nextSale, setNextSale] = useState(null);
  const [locationsError, setLocationsError] = useState(false);
  const [salesError, setSalesError] = useState(false);

  const [markerPosition, setMarkerPosition] = useState({
    x: 55,
    y: 45,
  });

  useEffect(() => {
    fetch("https://nayttotyo-kevatkaaryle-backend.onrender.com/api/locations")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Backend-virhe");
        }
        return response.json();
      })
      .then((data) => {
        console.log("Backendilta saadut paikat", data);
        setLocations(data.locations);
      })
      .catch((error) => {
        console.error("Virhe paikkojen haussa:", error);
        setLocationsError(true);
      });
  }, []);

  useEffect(() => {
    fetch("https://nayttotyo-kevatkaaryle-backend.onrender.com/api/sales/next")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Backend-virhe");
        }
        return response.json();
      })
      .then((data) => setNextSale(data))
      .catch((error) => {
        console.error("Virhe myyntitietojen haussa:", error);
        setSalesError(true);
      });
  }, []);

  return (
    <div className="place-page">
      <h1 className="place-title">Myyntipaikat</h1>
      <div className="place-location">
        Tässä näytämme paikat missä myydään ja milloin
      </div>

      <div className="place-list">
        {locationsError ? (
          <p>Myyntipaikkojen lataaminen epäonnistui. Yritä myöhemmin uudelleen.</p>
        ) : (
          locations.map((location) => (
            <div className="place-item" key={location.id}>
              {location.name}
            </div>
          ))
        )}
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
          {salesError ? (
            <p>Myyntitietojen lataaminen epäonnistui. Yritä myöhemmin uudelleen.</p>
          ) : nextSale ? (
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
