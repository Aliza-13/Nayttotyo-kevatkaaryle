import React, { useState, useEffect } from "react";

function Food() {
  const [food, setFood] = useState(null);

  useEffect(() => {
    fetch("http://localhost:3001/api/food")
      .then((response) => response.json())
      .then((data) => setFood(data))
      .catch((error) => console.error("Virhe reseptin haussa", error));
  }, []);

  if (!food) {
    return <p>Ladataan reseptiä...</p>;
  }

  return (
    <div className="food-page">
      <h1 className="food-title">{food.title}</h1>
      <p className="food-subtitle">
        Tämä tieto on esimerkiksi erikoisruokavalioisille
      </p>

      <div className="food-container">
        <div className="food-card">
          <h2>Ainesosat</h2>
          <p className="food-description">Ainesosat:</p>
          <ul className="ingredient-list">
            {food.ingredients.map((ingredients, index) => (
              <li key={index}>
                <p>{ingredients}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="food-card">
          <h2>Valmistus/muuta tietoa</h2>

          <ol className="preparation-list">
            {food.preparation.map((step, index) => (
              <li key={index}>
                <p>{step}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="food-tip">
          <h3>Pieni vinkki asiakkaalle</h3>
          <p>{food.tip}</p>
        </div>
      </div>
    </div>
  );
}

export default Food;
