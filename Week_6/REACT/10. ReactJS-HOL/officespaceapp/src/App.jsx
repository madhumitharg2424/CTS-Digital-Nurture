function App() {

  const offices = [
    {
      name: "CTS Chennai",
      rent: 55000,
      address: "Chennai"
    },
    {
      name: "CTS Bangalore",
      rent: 75000,
      address: "Bangalore"
    },
    {
      name: "CTS Hyderabad",
      rent: 65000,
      address: "Hyderabad"
    }
  ];

  return (
    <div>

      <h1>Office Space Rental App</h1>

      <img
        src="https://images.unsplash.com/photo-1497366754035-f200968a6e72"
        alt="office"
        width="400"
      />

      <hr />

      {
        offices.map((office,index) => (

          <div key={index}>

            <h2>{office.name}</h2>

            <p
              style={{
                color:
                  office.rent < 60000
                  ? "red"
                  : "green"
              }}
            >
              Rent : {office.rent}
            </p>

            <p>
              Address : {office.address}
            </p>

            <hr />

          </div>

        ))
      }

    </div>
  );
}

export default App;