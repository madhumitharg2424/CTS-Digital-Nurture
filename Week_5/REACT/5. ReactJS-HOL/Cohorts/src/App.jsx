import CohortCard from "./components/CohortCard";

function App() {

  return (
    <div>

      <h1>CTS Cohorts</h1>

      <CohortCard
        name="Java FSE"
        trainer="Ravi"
        technology="Java"
        strength="60"
      />

      <CohortCard
        name="React Batch"
        trainer="Priya"
        technology="React"
        strength="45"
      />

      <CohortCard
        name="Microservices"
        trainer="Kumar"
        technology="Spring Boot"
        strength="40"
      />

    </div>
  );
}

export default App;