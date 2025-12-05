import { useEffect, useState } from "react";

export default function Proposals() {
  const [proposals, setProposals] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/proposals")
      .then(res => res.json())
      .then(data => setProposals(data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div>
      <h2>Proposals</h2>
      <div className="card-list">
        {proposals.length === 0 && <p>No proposals found.</p>}

        {proposals.map((p) => (
          <div key={p._id} className="card">
            <h3>{p.vendorId?.name || "Unknown Vendor"}</h3>
            <p><strong>Email:</strong> {p.vendorId?.email}</p>
            <p><strong>Summary:</strong> {p.ai_summary || "No summary"}</p>
            <p><strong>Score:</strong> {p.ai_score || "N/A"}</p>
            <small>{new Date(p.createdAt).toLocaleString()}</small>
          </div>
        ))}
      </div>
    </div>
  );
}
