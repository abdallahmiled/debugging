// App.js
import React, { useState } from 'react';
import Header from './Header';
import Counter from './Counter';

function App() {
  const [name, setName] = useState("Amal");
  return (
    <div>
      <Header username={name} />
      <Counter />
    </div>
  );
}

export default App;
