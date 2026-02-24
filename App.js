console.log("APP RUNNING NEW CODE");
import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Services from "./components/Services";
import Report from "./components/Report";
import Admin from "./components/Admin";

function App() {
  const [page, setPage] = useState("home");
  const [reports, setReports] = useState([]);

  const addReport = (report) => {
    setReports([...reports, report]);
  };

  return (
    <div>
      <Navbar setPage={setPage} />

      {page === "home" && <Home setPage={setPage} />}
      {page === "services" && <Services setPage={setPage}  />}
      {page === "report" && <Report addReport={addReport} />}
      {page === "admin" && <Admin reports={reports} />}
    </div>
  );
}

export default App;