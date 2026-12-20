import ControlledForm from "./components/ControlledForm";
import UncontrolledForm from "./components/UncontrolledForm";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

function App() {
  return (
    <div className="container py-4">
      <ControlledForm />
      <hr className="my-5" />
      <UncontrolledForm />
    </div>
  );
}

export default App;
