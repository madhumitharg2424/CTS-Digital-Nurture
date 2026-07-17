import { useState } from "react";

function App() {

  const [name, setName] = useState("");
  const [tickets, setTickets] = useState("");
  const [message, setMessage] = useState("");

  const bookTicket = () => {

    if (name === "" || tickets === "") {
      alert("Enter all details");
      return;
    }

    setMessage(
      `Ticket Booked Successfully for ${name}. Number of Tickets: ${tickets}`
    );
  };

  return (
    <div style={{ padding: "20px" }}>

      <h1>Ticket Booking App</h1>

      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <input
        type="number"
        placeholder="Number of Tickets"
        value={tickets}
        onChange={(e) => setTickets(e.target.value)}
      />

      <br /><br />

      <button onClick={bookTicket}>
        Book Ticket
      </button>

      <hr />

      <h3>{message}</h3>

    </div>
  );
}

export default App;