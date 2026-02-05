import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  // ❌ Erreur intentionnelle (pour le débogage) : mauvaise mise à jour de l'état
  const increment = () => setCount(prev => prev + 1); // ✅ Mise à jour correcte


  return (
    <div>
      <p>Compteur : {count}</p>
      <button onClick={increment}>Incrémenter</button>
    </div>
  );
}

export default Counter;
