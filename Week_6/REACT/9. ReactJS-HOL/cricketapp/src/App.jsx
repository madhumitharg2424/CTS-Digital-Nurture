import ListOfPlayers from "./components/ListOfPlayers";
import IndianPlayers from "./components/IndianPlayers";

function App() {

  const flag = true;

  return (
    <>
      <h1>Cricket App</h1>

      {
        flag
        ? <ListOfPlayers />
        : <IndianPlayers />
      }
    </>
  );
}

export default App;