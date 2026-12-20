import { Routes,Route, Link } from "react-router-dom";
import Doctors  from "./pages/Doctors"
import Book  from "./pages/Book"
import Appointments  from "./pages/Appointments"
import "./App.css";

function App() {

  return (
    <>
    <nav>
      <Link to="/">Doctors</Link>
      <Link to="/appointments">My appointments</Link>
    </nav>
    <Routes>
      <Route path="/" element={<Doctors />} />
      <Route path="/book/:id" element={<Book />} />
      <Route path="/appointments" element={<Appointments />} />
    </Routes>
    </>
  )
}

export default App;
