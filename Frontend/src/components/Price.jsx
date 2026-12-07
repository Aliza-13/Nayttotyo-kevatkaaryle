import React, { useState, useEffect } from "react";

function Price() {
  const [prices, setPrices] = useState(null);

  useEffect(() => {
    fetch("http://localhost:3001/api/prices")
      .then((response) => response.json())
      .then((data) => setPrices(data))
      .catch((error) => console.error("virhe hinnastojen hakemisessa", error));
  }, []);

  if (!prices) {
    return <p>Ladataan hinnastoa...</p>;
  }

  return (
    <div className="price-page">
      <h1 className="price-title">Hinnasto</h1>

      <div className="price-container">
        {/* Vasen hinnasto */}
        <div className="price-box">
          <ul>
            {prices.offers.map((offer) => (
              <li key={offer.quantity}>
                <p>
                  {offer.quantity} kpl: {offer.price} euroa
                </p>
              </li>
            ))}
          </ul>
        </div>

        {/* Oikean puolen hinnasto */}
        <div className="price-box">
          <p className="price-description">Ilman kolmen kappaleen tarjousta</p>
          <ul>
            {prices.singleItems.map((item) => (
              <li key={item.quantity}>
                <p>
                  {item.quantity} kpl: {item.price} euroa
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="price-info">
        Eli jos ostat vaikka 4 kpl saat viidellä eurolla sen kolme ja siihen
        lisätään 2 euroa siitä neljännestä kääryleestä
      </p>
      <p>Maksaa voi: {prices.paymentMethods.join(" tai ")}</p>
    </div>
  );
}

export default Price;
