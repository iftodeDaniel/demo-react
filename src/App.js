import logo from "./logo.svg";
import "./App.css";
import dayjs from "dayjs";

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>

        <h1>{dayjs().format("dddd")}</h1>
      </header>
    </div>
  );
}

export default App;
