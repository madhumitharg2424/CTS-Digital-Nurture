import { useState } from "react";

function App() {

  const [mark1, setMark1] = useState("");
  const [mark2, setMark2] = useState("");
  const [mark3, setMark3] = useState("");

  const [total, setTotal] = useState(0);
  const [average, setAverage] = useState(0);

  const calculateScore = () => {
    const m1 = Number(mark1);
    const m2 = Number(mark2);
    const m3 = Number(mark3);

    const sum = m1 + m2 + m3;

    setTotal(sum);
    setAverage((sum / 3).toFixed(2));
  };

  return (
    <div>
      <h1>Score Calculator App</h1>

      <div>
        <label>Mark 1 : </label>
        <input
          type="number"
          value={mark1}
          onChange={(e) => setMark1(e.target.value)}
        />
      </div>

      <br />

      <div>
        <label>Mark 2 : </label>
        <input
          type="number"
          value={mark2}
          onChange={(e) => setMark2(e.target.value)}
        />
      </div>

      <br />

      <div>
        <label>Mark 3 : </label>
        <input
          type="number"
          value={mark3}
          onChange={(e) => setMark3(e.target.value)}
        />
      </div>

      <br />

      <button onClick={calculateScore}>
        Calculate
      </button>

      <h2>Total : {total}</h2>
      <h2>Average : {average}</h2>
    </div>
  );
}

export default App;