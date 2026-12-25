import { useEffect, useState } from "react";
export default function App() {

  const [fact, getFact] = useState("");
  const [count, setCount] = useState(0);
  async function getData() {
   const res = await fetch("https://uselessfacts.jsph.pl/api/v2/facts/random");
   const data = await res.json();
   getFact(data.text);
   setCount(count+1);
  }

  useEffect(function() {
    getData()
  },[]);

  return (
  <div>
    <h1>{fact}</h1>
    <button onClick={getData}>Click here</button>
    <p>You have clicked this {count} times </p>
  </div>
  );
}