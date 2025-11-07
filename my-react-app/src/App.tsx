import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Saludo from "./components/Saludo";
import Contador from "./components/Contador";
import Formulario from "./components/Formulario";
function App() {
 return (
 <BrowserRouter>
 <nav style={{ margin: "1rem" }}>
  <Link to="/">Inicio</Link> |{" "}
  <Link to="/contador">Contador</Link> |{" "}
  <Link to="/formulario">Formulario</Link>
 </nav>
 <Routes>
  <Route path="/" element={<Saludo nombre="Estudiante" />} />
  <Route path="/contador" element={<Contador />} />
  <Route path="/formulario" element={<Formulario />} />
 </Routes>
 </BrowserRouter>
 );
}
export default App;
