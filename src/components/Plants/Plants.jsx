import React from "react";
import "./Plants.css";
import Plant from "./Plant.jsx";
function Plants({ plants, addToCart }) {
  return (
    <section className="plants">
      <h2>Plants</h2>
      <ul>
        {plants.map((plant) => (
          <Plant key={plants.id} plant={plant} addToCart={addToCart} />
        ))}
      </ul>
    </section>
  );
}

export default Plants;
