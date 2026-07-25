function CohortCard(props) {
  return (
    <div style={{
      border: "1px solid black",
      padding: "10px",
      margin: "10px",
      width: "300px"
    }}>
      <h2>{props.name}</h2>

      <p>Trainer : {props.trainer}</p>

      <p>Technology : {props.technology}</p>

      <p>Strength : {props.strength}</p>
    </div>
  );
}

export default CohortCard;