import { useState, useEffect } from "react";

function SelectedCase({ selectedCase, onUpdate, onDelete }) {
  const [status, setStatus] = useState("");
  const [solution, setSolution] = useState("");
  const [showSolution, setShowSolution] = useState(false);

  useEffect(() => {
    if (selectedCase) {
      setStatus(selectedCase.caseInfo.status);
      setSolution(selectedCase.caseInfo.solution || "");
      setShowSolution(selectedCase.caseInfo.status === "Løst");
    }
  }, [selectedCase]);

  if (!selectedCase) {
    return <div className="case-details empty">Velg en sak</div>;
  }

  const handleStatusChange = async (newStatus) => {
    setStatus(newStatus);
    setShowSolution(newStatus === "Løst");

    const updatedCase = {
      ...selectedCase,
      caseInfo: {
        ...selectedCase.caseInfo,
        status: newStatus
      }
    };

    await fetch(
      `http://localhost:3002/api/v1.1/cases/${selectedCase.id}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedCase)
      }
    );

    onUpdate(updatedCase);
  };

  const handleSaveSolution = async () => {
    const updatedCase = {
      ...selectedCase,
      caseInfo: {
        ...selectedCase.caseInfo,
        status: "",
        solution
      }
    };

    await fetch(
      `http://localhost:3002/api/v1.1/cases/${selectedCase.id}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedCase)
      }
    );

    onUpdate(updatedCase);
    alert("Saken er markert som løst ");
  };

  const handleDelete = async () => {
    await fetch(
      `http://localhost:3002/api/v1.1/cases/${selectedCase.id}`,
      { method: "DELETE" }
    );
    onDelete(selectedCase.id);
  };

  return (
    <div className="case-details">
      <h2>{selectedCase.title}</h2>
      <p className="description">{selectedCase.description}</p>

      <hr />

      <p><b>Status:</b> {selectedCase.caseInfo.status}</p>
      <p><b>Tildelt:</b> {selectedCase.caseInfo.assignedTo}</p>
      <p><b>Prioritet:</b> {selectedCase.caseInfo.priority}</p>
      <p><b>Kategori:</b> {selectedCase.caseInfo.category}</p>
      <p><b>Opprettet av:</b> {selectedCase.createdBy}</p>
      <p><b>Dato:</b> {selectedCase.createdDate}</p>

      {selectedCase.caseInfo.solution && (
        <p><b>Løsning:</b> {selectedCase.caseInfo.solution}</p>
      )}

      <div className="actions">
        <select value={status} onChange={(e) => handleStatusChange(e.target.value)}>
          <option>Ikke startet</option>
          <option>Under behandling</option>
          <option>Løst</option>
        </select>

        <button className="delete-button" onClick={handleDelete}>
          Delete case
        </button>
      </div>

      {showSolution && (
        <div className="solution-box">
          <h4>Løsnings notat</h4>
          <textarea
            placeholder="Beskriv hvordan saken ble løst..."
            value={solution}
            onChange={(e) => setSolution(e.target.value)}
          />
          <button onClick={handleSaveSolution}>
            Lagre løsning
          </button>
        </div>
      )}
    </div>
  );
}

export default SelectedCase;
