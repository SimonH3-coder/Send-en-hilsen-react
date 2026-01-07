import { ButtonNameComponent } from "./components/Button/ButtonNameComponent";

import "./App.css";

function App() {
  return (
    <>
      <ButtonNameComponent textvalue="Navnehilsen" buttonColor={"blue"} />
      <ButtonNameComponent textvalue="Mads" buttonColor={"red"} />
      <ButtonNameComponent textvalue="Maja" buttonColor={"yellow"} />
      <ButtonNameComponent textvalue="Simon" buttonColor={"green"} />
    </>
  );
}

export default App;
