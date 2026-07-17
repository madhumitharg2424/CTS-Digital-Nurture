import { useState } from "react";

function App() {

  const [count, setCount] = useState(0);
  const [rupees, setRupees] = useState("");
  const [euro, setEuro] = useState("");

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  const sayHello = () => {
    alert("Hello CTS Deep Skilling");
  };

  const increaseAndHello = () => {
    increment();
    sayHello();
  };

  const sayWelcome = (msg) => {
    alert(msg);
  };

  const syntheticEvent = () => {
    alert("I was clicked");
  };

  const convertCurrency = () => {
    const result = (Number(rupees) / 90).toFixed(2);
    setEuro(result);
  };

  return (
    <div style={{ padding: "20px" }}>

      <h1>Event Examples App</h1>

      <h2>Counter : {count}</h2>

      <button onClick={increaseAndHello}>
        Increment
      </button>

      <button onClick={decrement}>
        Decrement
      </button>

      <br /><br />

      <button onClick={() => sayWelcome("Welcome React")}>
        Say Welcome
      </button>

      <br /><br />

      <button onClick={syntheticEvent}>
        Synthetic Event
      </button>

      <hr />

      <h2>Currency Convertor</h2>

      <input
        type="number"
        placeholder="Enter Rupees"
        value={rupees}
        onChange={(e) => setRupees(e.target.value)}
      />

      <br /><br />

      <button onClick={convertCurrency}>
        Convert
      </button>

      <h3>Euro : {euro}</h3>

    </div>
  );
}

export default App;