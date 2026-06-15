import Patient from "./Components/Patients";

function App() {
  return (
    <div>
      <Patient
        patientName="Rahul"
        department="Cardiology"
        initialToken={101}
      />
    </div>
  );
}

export default App;