function IndianPlayers() {

  const team = [
    "Virat",
    "Rohit",
    "Gill",
    "Rahul",
    "Pant",
    "Jadeja"
  ];

  const [p1,p2,p3,p4,p5,p6] = team;

  const t20Players = [
    "Virat",
    "Rohit",
    "Surya"
  ];

  const ranjiPlayers = [
    "Sarfaraz",
    "Pujara"
  ];

  const merged = [
    ...t20Players,
    ...ranjiPlayers
  ];

  return (
    <>
      <h2>Odd Team Players</h2>

      <p>{p1}</p>
      <p>{p3}</p>
      <p>{p5}</p>

      <h2>Even Team Players</h2>

      <p>{p2}</p>
      <p>{p4}</p>
      <p>{p6}</p>

      <h2>Merged Players</h2>

      {merged.map((player,index) => (
        <p key={index}>{player}</p>
      ))}
    </>
  );
}

export default IndianPlayers;