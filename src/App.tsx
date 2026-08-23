import { Routes, Route, Link } from "react-router-dom";
import "./App.css";
import "./Count.css";
import PhoneBook from "./pages/PhoneBook";
import Count from "./pages/Count";

function App() {
  return (
    <>
      <nav className="main-nav">
        <Link to="/">연락처</Link>
        <div className="separator">{" | "}</div>
        <Link to="/count">카운터</Link>
      </nav>

      <Routes>
        <Route path="/count" element={<Count />} />
        <Route path="/" element={<PhoneBook />} />
      </Routes>
    </>
  );
}

export default App;
