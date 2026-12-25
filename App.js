import { useState } from "react";
export default function App() {

  const [fact, getFact] = useState("");
  async function getData() {
   const res = await fetch("https://uselessfacts.jsph.pl/api/v2/facts/random");
   const data = await res.json();
   getFact(data.text);
  }

  return (
  <div>
    <h1>{fact}</h1>
    <button onClick={getData}>Click here</button>
  </div>
  );
}