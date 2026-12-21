import "./App.css";

import FirstComponent from "./components/FirstComponent";

import TempleteExpression from "./components/TempleteExpression";

// Eventos:
import Events from "./components/Events";

function App() {
  return (
    <div className="App">
      <h1>Fundamentos do React</h1>
      <FirstComponent />
      <TempleteExpression />
      <Events />
    </div>
  );
}

export default App;
