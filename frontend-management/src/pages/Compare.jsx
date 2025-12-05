// import { useState } from "react";

// export default function Compare() {
//   const [rfpId, setRfpId] = useState("");
//   const [result, setResult] = useState(null);

//   const handleCompare = async () => {
//     if (!rfpId) return alert("Enter RFP ID");

//     const res = await fetch(`http://localhost:5000/api/proposals/compare/${rfpId}`);
//     const data = await res.json();
//     setResult(data);
//   };

//   return (
//     <div>
//       <h2>Compare Proposals</h2>

//       <input
//         type="text"
//         value={rfpId}
//         onChange={(e) => setRfpId(e.target.value)}
//         placeholder="Enter RFP ID"
//         style={{ padding: "8px", width: "300px" }}
//       />

//       <button onClick={handleCompare} style={{ marginLeft: "10px", padding: "8px 12px" }}>
//         Compare
//       </button>

//       <hr />

//       {result && (
//         <div>
//           <h3>AI Recommendation</h3>
//           <p>{result.ai?.recommendation}</p>

//           <h3>Proposals</h3>
//           {result.proposals.map((p) => (
//             <div key={p._id} className="card">
//               <h4>{p.vendorId?.name}</h4>
//               <p><strong>Summary:</strong> {p.ai_summary}</p>
//               <p><strong>Score:</strong> {p.ai_score}</p>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

import { useEffect, useState } from "react";

export default function Compare() {
  const [rfps, setRfps] = useState([]);
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch("http://localhost:5000/api/rfp")
      .then((r) => r.json())
      .then((data) => setRfps(data))
      .catch((e) => console.error(e));
  }, []);

  const doCompare = async () => {
    if (!a || !b) return alert("Select two RFPs to compare");
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:5000/api/rfp/compare?id1=${a}&id2=${b}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Compare failed");
      setResult(data);
    } catch (e) {
      console.error(e);
      alert(e.message || "Compare failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Compare Two RFPs</h1>

      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <select value={a} onChange={(e) => setA(e.target.value)} style={selectStyle}>
          <option value="">Select RFP A</option>
          {rfps.map((r) => <option key={r._id} value={r._id}>{r.title || r._id}</option>)}
        </select>

        <select value={b} onChange={(e) => setB(e.target.value)} style={selectStyle}>
          <option value="">Select RFP B</option>
          {rfps.map((r) => <option key={r._id} value={r._id}>{r.title || r._id}</option>)}
        </select>

        <button onClick={doCompare} style={buttonStyle} disabled={loading}>
          {loading ? "Comparing..." : "Compare"}
        </button>
      </div>

      {result && (
        <div style={{ marginTop: 20 }}>
          <h3>Summary</h3>
          <pre style={{ background: "#f9f9f9", padding: 12 }}>{JSON.stringify(result.summary, null, 2)}</pre>

          <h3>RFP A (detailed)</h3>
          <div style={cardStyle}>
            <strong>{result.a.title}</strong>
            <p>{result.a.natural_text}</p>
            <p>Budget: {result.a.budget || "-"}</p>
          </div>

          <h3>RFP B (detailed)</h3>
          <div style={cardStyle}>
            <strong>{result.b.title}</strong>
            <p>{result.b.natural_text}</p>
            <p>Budget: {result.b.budget || "-"}</p>
          </div>
        </div>
      )}
    </div>
  );
}

const selectStyle = { padding: "8px 10px", borderRadius: 6, border: "1px solid #ccc" };
const buttonStyle = { padding: "8px 12px", background: "#0b74de", color: "#fff", border: "none", borderRadius: 6, cursor: "pointer" };
const cardStyle = { padding: 12, border: "1px solid #eee", borderRadius: 6, background: "#fff", marginBottom: 12 };
