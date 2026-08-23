import "./App.css";
import "./Count.css";
import "./PhoneBook.css";
import PhoneBook from "./pages/PhoneBook";
import Count from "./pages/Count";
import { Routes, Route, NavLink } from "react-router-dom";

function App() {
  return (
    <>
      <nav className="main-nav">
        <NavLink to="/" end>
          연락처
        </NavLink>
        <div className="separator">{" | "}</div>
        <NavLink to="/count">카운터</NavLink>
      </nav>

      <Routes>
        <Route path="/count" element={<Count />} />
        <Route path="/" element={<PhoneBook />} />
      </Routes>
    </>
  );
}

export default App;
