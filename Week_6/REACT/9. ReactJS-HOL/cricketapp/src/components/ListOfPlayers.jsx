function ListOfPlayers() {

  const players = [
    { name: "Virat", score: 90 },
    { name: "Rohit", score: 80 },
    { name: "Gill", score: 65 },
    { name: "Rahul", score: 50 },
    { name: "Pant", score: 95 },
    { name: "Jadeja", score: 72 },
    { name: "Hardik", score: 45 },
    { name: "Ashwin", score: 60 },
    { name: "Bumrah", score: 85 },
    { name: "Shami", score: 55 },
    { name: "Siraj", score: 40 }
  ];

  const lowScore = players.filter(
    player => player.score < 70
  );

  return (
    <>
      <h2>All Players</h2>

      {players.map((player,index) => (
        <p key={index}>
          {player.name} - {player.score}
        </p>
      ))}

      <h2>Players Below 70</h2>

      {lowScore.map((player,index) => (
        <p key={index}>
          {player.name} - {player.score}
        </p>
      ))}
    </>
  );
}

export default ListOfPlayers;