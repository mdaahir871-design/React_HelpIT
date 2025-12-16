import { useState } from "react";
import { getSupportByLevel } from "../util/assignSupport";


function CreateCase({ setCases }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [createdBy, setCreatedBy] = useState("");
  const [category, setCategory] = useState("");
  const [priority, setPriority] = useState("");

  const [supportLevel, setSupportLevel] = useState("");
  const [assignedTo, setAssignedTo] = useState("");

  const status = "Åpen";

  const supportOptions = getSupportByLevel(supportLevel);

  async function handleSubmit(e) {
    e.preventDefault();

    const createdDate = new Date().toISOString().split("T")[0];

    const newCase = {
      title,
      description,
      createdBy,
      createdDate,
      caseInfo: {
        category,
        priority,
        assignedTo,
        status
      }
    };

    try {
      const response = await fetch("http://localhost:3002/api/v1.1/cases", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newCase)
      });

      if (!response.ok) throw new Error("POST feilet");

      const updatedResponse = await fetch("http://localhost:3002/api/v1.1/cases");
      const updatedCases = await updatedResponse.json();

      setCases(updatedCases);

      // reset skjema
      setTitle("");
      setDescription("");
      setCreatedBy("");
      setCategory("");
      setPriority("");
      setSupportLevel("");
      setAssignedTo("");

    } catch (error) {
      console.error(error);
      alert("Kunne ikke opprette sak");
    }
  }

  return (
    <div className="Create-Case">
      <h2>Create Support Case</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Tittel på problemet"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          placeholder="Beskriv problemet"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Hvem oppretter saken?"
          value={createdBy}
          onChange={(e) => setCreatedBy(e.target.value)}
          required
        />

        <select value={category} onChange={(e) => setCategory(e.target.value)} required>
          <option value="" disabled>Velg kategori</option>
          <option value="Nettverk">Nettverk</option>
          <option value="Maskinvare">Maskinvare</option>
          <option value="Programvare">Programvare</option>
          <option value="E-post">E-post</option>
          <option value="Tilgang">Tilgang</option>
          <option value="Ytelse">Ytelse</option>
          <option value="Annet">Annet</option>
        </select>

        <select value={priority} onChange={(e) => setPriority(e.target.value)} required>
          <option value="" disabled>Velg prioritet</option>
          <option value="Lav">Lav</option>
          <option value="Middels">Middels</option>
          <option value="Høy">Høy</option>
        </select>

        {/* SUPPORT NIVÅ */}
        <select
          value={supportLevel}
          onChange={(e) => {
            setSupportLevel(e.target.value);
            setAssignedTo("");
          }}
          required
        >
          <option value="" disabled>Velg support-nivå</option>
          <option value="First line">First line</option>
          <option value="Second line">Second line</option>
          <option value="Third line">Third line</option>
        </select>

        {/* SUPPORT PERSON */}
        <select
          value={assignedTo}
          onChange={(e) => setAssignedTo(e.target.value)}
          required
          disabled={!supportLevel}
        >
          <option value="">Velg support-person</option>
          {supportOptions.map(person => (
            <option key={person} value={person}>
              {person}
            </option>
          ))}
        </select>

        <button type="submit">Create Case</button>
      </form>
    </div>
  );
}

export default CreateCase;
