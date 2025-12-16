import { useState, useEffect } from "react";
import "./App.css";

import CreateCase from "./Componenter/CreateCase";
import CaseList from "./Componenter/CaseList";
import SelectedCase from "./Componenter/SelectedCase";

function App() {
  const [cases, setCases] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCase, setSelectedCase] = useState(null);

  // FILTRER SAKER BASERT PÅ SEARCH
  const filteredCases = cases.filter(c =>
    c.title.toLowerCase().includes(search.toLowerCase()) ||
    c.description.toLowerCase().includes(search.toLowerCase())
  );

  // HENT SAKER FRA BACKEND
  async function fetchData() {
    try {
      const response = await fetch(
        "http://localhost:3002/api/v1.1/cases"
      );
      const data = await response.json();
      setCases(data);
    } catch (error) {
      console.error("Error fetching cases:", error);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  // OPPDATER SAK (STATUS / LØSNING)
  const handleUpdateCase = (updatedCase) => {
    setCases(prev =>
      prev.map(c =>
        c.id === updatedCase.id ? updatedCase : c
      )
    );
    setSelectedCase(updatedCase);
  };

  // SLETT SAK
  const handleDeleteCase = (id) => {
    setCases(prev => prev.filter(c => c.id !== id));
    setSelectedCase(null);
  };

  return (
    <div className="content">
      <h1>Support Cases</h1>

      <input
        className="search"
        type="text"
        placeholder="Search support case..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="app">
        <CreateCase setCases={setCases} />

        <CaseList
          cases={filteredCases}
          selectedCase={selectedCase}
          setSelectedCase={setSelectedCase}
        />

        <SelectedCase
          selectedCase={selectedCase}
          onUpdate={handleUpdateCase}
          onDelete={handleDeleteCase}
        />
      </div>
    </div>
  );
}

export default App;
