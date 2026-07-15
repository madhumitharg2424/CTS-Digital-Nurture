function ScoreCalculator() {

  const mark1 = 85;
  const mark2 = 90;
  const mark3 = 95;

  const total = mark1 + mark2 + mark3;
  const average = total / 3;

  return (
    <div>
      <h2>Student Score Details</h2>

      <p>Mark 1 : {mark1}</p>
      <p>Mark 2 : {mark2}</p>
      <p>Mark 3 : {mark3}</p>

      <h3>Total : {total}</h3>
      <h3>Average : {average}</h3>
    </div>
  );
}

export default ScoreCalculator;