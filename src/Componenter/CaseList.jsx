function CaseList({ cases, selectedCase, setSelectedCase }) {
  return (
    <div className="case-list">
      {cases.map((supportCase) => (
        <div
          key={supportCase.id}
          className={`case ${
            selectedCase?.id === supportCase.id ? "active" : ""
          }`}
          onClick={() => setSelectedCase(supportCase)}
        >
          <h3>{supportCase.title}</h3>
          <p>{supportCase.description}</p>

          <p>
            <strong>Opprettet av:</strong> {supportCase.createdBy}
          </p>

          <p>
            <strong>Status:</strong>{" "}
            {supportCase.caseInfo?.status ?? "Åpen"}
          </p>

          <p>
            <strong>Assigned to:</strong>{" "}
            {supportCase.caseInfo?.assignedTo ?? "Ikke tildelt"}
          </p>

          <p>
            <strong>Priority:</strong>{" "}
            {supportCase.caseInfo?.priority ?? "Ikke satt"}
          </p>
        </div>
      ))}
    </div>
  );
}

export default CaseList;

