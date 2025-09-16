
import Saludo from "./Saludo";
import "./App.css";

function App() {
  const nombre = "Juan";

  return (
    <>
       <Saludo nombre={nombre}>Hola</Saludo>
      <Saludo nombre="Ana">Hello</Saludo>
      <Saludo nombre="Carlos">Salut</Saludo>
      <Saludo nombre="Lucía">Ciao</Saludo>
    </>
  );
}

export default App;

