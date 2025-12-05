
// import { useState, useEffect } from "react";

// export default function Rfps() {
//   const [rfps, setRfps] = useState([]);
//   const [vendors, setVendors] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);

//   // form fields
//   const [title, setTitle] = useState("");
//   const [naturalText, setNaturalText] = useState("");
//   const [budget, setBudget] = useState("");
//   const [selectedVendorIds, setSelectedVendorIds] = useState([]);

//   useEffect(() => {
//     fetchData();
//   }, []);

//   async function fetchData() {
//     try {
//       setLoading(true);
//       const [rRes, vRes] = await Promise.all([
//         fetch("http://localhost:5000/api/rfp"),
//         fetch("http://localhost:5000/api/vendors")
//       ]);
//       const [rData, vData] = await Promise.all([rRes.json(), vRes.json()]);
//       setRfps(rData);
//       setVendors(vData);
//     } catch (e) {
//       console.error(e);
//       alert("Failed to fetch data");
//     } finally {
//       setLoading(false);
//     }
//   }

//   const toggleVendor = (id) => {
//     setSelectedVendorIds((prev) => (prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]));
//   };

//   const handleCreate = async (e) => {
//     e.preventDefault();
//     if (!naturalText.trim()) return alert("Please provide RFP description (natural text).");

//     try {
//       setSaving(true);
//       const payload = {
//         text: naturalText,
//         title: title || undefined,
//         budget: budget ? Number(budget) : undefined,
//         vendorIds: selectedVendorIds
//       };

//       const res = await fetch("http://localhost:5000/api/rfp", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(payload)
//       });

//       if (!res.ok) {
//         // const err = await res.json();
//         // throw new Error(err.message || "Failed to create RFP");
//         const text = await res.text();
//         console.log("Server error:", text);
//         throw new Error(text);
//       }

//       setTitle("");
//       setNaturalText("");
//       setBudget("");
//       setSelectedVendorIds([]);
//       await fetchData();
//     } catch (err) {
//       console.error(err);
//       alert(err.message || "Save failed");
//     } finally {
//       setSaving(false);
//     }
//   };

//   return (
//     <div style={{ padding: 20 }}>
//       <h1>RFPs</h1>

//       <div style={{ display: "flex", gap: 24, alignItems: "flex-start" }}>
//         {/* Create RFP form */}
//         <form onSubmit={handleCreate} style={rfpFormStyle}>
//           <h3 style={{ marginTop: 0 }}>Create New RFP</h3>

//           <label style={labelStyle}>Title (optional)</label>
//           <input value={title} onChange={(e) => setTitle(e.target.value)} style={inputStyle} />

//           <label style={labelStyle}>Natural description *</label>
//           <textarea value={naturalText} onChange={(e) => setNaturalText(e.target.value)} rows={4} style={{ ...inputStyle, resize: "vertical" }} />

//           <label style={labelStyle}>Budget (number)</label>
//           <input value={budget} onChange={(e) => setBudget(e.target.value)} style={inputStyle} type="number" />

//           <label style={labelStyle}>Select Vendors (optional)</label>
//           <div style={{ maxHeight: 160, overflowY: "auto", border: "1px solid #eee", padding: 8, borderRadius: 6 }}>
//             {vendors.length === 0 ? <div style={{ color: "#666" }}>No vendors</div> :
//               vendors.map(v => (
//                 <label key={v._id} style={{ display: "flex", gap: 10, alignItems: "center", padding: 6 }}>
//                   <input type="checkbox" checked={selectedVendorIds.includes(v._id)} onChange={() => toggleVendor(v._id)} />
//                   <span>{v.name} — {v.email}</span>
//                 </label>
//               ))
//             }
//           </div>

//           <div style={{ marginTop: 12 }}>
//             <button type="submit" style={buttonStyle} disabled={saving}>{saving ? "Creating..." : "Create RFP"}</button>
//           </div>
//         </form>

//         {/* RFP list */}
//         <div style={{ flex: 1 }}>
//           <h3 style={{ marginTop: 0 }}>Existing RFPs</h3>
//           {loading ? (
//             <div>Loading...</div>
//           ) : rfps.length === 0 ? (
//             <div>No RFPs found.</div>
//           ) : (
//             <table style={{ width: "100%", borderCollapse: "collapse" }}>
//               <thead>
//                 <tr style={{ textAlign: "left", borderBottom: "2px solid #eee" }}>
//                   <th style={thStyle}>Title</th>
//                   <th style={thStyle}>Description</th>
//                   <th style={thStyle}>Budget</th>
//                   <th style={thStyle}>Created</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {rfps.map(r => (
//                   <tr key={r._id}>
//                     <td style={tdStyle}>{r.title || "-"}</td>
//                     <td style={tdStyle}>{(r.natural_text || "").length > 100 ? (r.natural_text.slice(0, 100) + "...") : r.natural_text}</td>
//                     <td style={tdStyle}>{r.budget ? `₹${r.budget}` : "-"}</td>
//                     <td style={tdStyle}>{new Date(r.createdAt).toLocaleString()}</td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// /* styles */
// const rfpFormStyle = { width: 420, padding: 16, border: "1px solid #e6e6e6", borderRadius: 8, background: "#fff" };
// const labelStyle = { display: "block", marginTop: 8, fontSize: 13, color: "#333" };
// const inputStyle = { width: "100%", padding: "8px 10px", marginTop: 6, borderRadius: 6, border: "1px solid #ccc" };
// const buttonStyle = { padding: "8px 12px", background: "#0b74de", color: "#fff", border: "none", borderRadius: 6, cursor: "pointer" };
// const thStyle = { padding: "10px 6px" };
// const tdStyle = { padding: "10px 6px", borderBottom: "1px solid #f2f2f2" };


// frontend/src/pages/Rfps.jsx
import { useState, useEffect } from "react";

export default function Rfps() {
  const [rfps, setRfps] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // form fields
  const [title, setTitle] = useState("");
  const [naturalText, setNaturalText] = useState("");
  const [budget, setBudget] = useState("");
  const [selectedVendorIds, setSelectedVendorIds] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      setLoading(true);
      const [rRes, vRes] = await Promise.all([
        fetch("http://localhost:5000/api/rfp"),
        fetch("http://localhost:5000/api/vendors")
      ]);
      const [rData, vData] = await Promise.all([rRes.json(), vRes.json()]);
      setRfps(rData);
      setVendors(vData);
    } catch (e) {
      console.error(e);
      alert("Failed to fetch data");
    } finally {
      setLoading(false);
    }
  }

  const toggleVendor = (id) => {
    setSelectedVendorIds((prev) => (prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]));
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!naturalText.trim()) return alert("Please provide RFP description (natural text).");

    try {
      setSaving(true);
      const payload = {
        text: naturalText,
        title: title || undefined
      };

      const res = await fetch("http://localhost:5000/api/rfp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        const text = await res.text();
        console.log("Server error:", text);
        throw new Error(text);
      }

      setTitle("");
      setNaturalText("");
      setBudget("");
      setSelectedVendorIds([]);
      await fetchData();
    } catch (err) {
      console.error(err);
      alert(err.message || "Save failed");
    } finally {
      setSaving(false);
    }
  };

  // NEW: send one RFP to selected vendors or all vendors
  const sendRfp = async (rfpId) => {
    const wantAll = window.confirm("Send this RFP to ALL vendors? (Cancel to send only to checked vendors in the left panel)");
    let body = {};
    if (!wantAll) {
      if (!selectedVendorIds.length) return alert("Select one or more vendors in the left panel to send to, or choose OK to send to all.");
      body.vendorIds = selectedVendorIds;
    }
    try {
      const res = await fetch(`http://localhost:5000/api/rfp/${rfpId}/send`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Send failed");
      alert("Send attempted. Check console for results.");
      console.log("Send results:", data);
    } catch (e) {
      console.error(e);
      alert("Send failed: " + (e.message || ""));
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>RFPs</h1>

      <div style={{ display: "flex", gap: 24, alignItems: "flex-start" }}>
        {/* Create RFP form */}
        <form onSubmit={handleCreate} style={rfpFormStyle}>
          <h3 style={{ marginTop: 0 }}>Create New RFP</h3>

          <label style={labelStyle}>Title (optional)</label>
          <input value={title} onChange={(e) => setTitle(e.target.value)} style={inputStyle} />

          <label style={labelStyle}>Natural description *</label>
          <textarea value={naturalText} onChange={(e) => setNaturalText(e.target.value)} rows={4} style={{ ...inputStyle, resize: "vertical" }} />

          <label style={labelStyle}>Budget (number)</label>
          <input value={budget} onChange={(e) => setBudget(e.target.value)} style={inputStyle} type="number" />

          <label style={labelStyle}>Select Vendors (optional)</label>
          <div style={{ maxHeight: 160, overflowY: "auto", border: "1px solid #eee", padding: 8, borderRadius: 6 }}>
            {vendors.length === 0 ? <div style={{ color: "#666" }}>No vendors</div> :
              vendors.map(v => (
                <label key={v._id} style={{ display: "flex", gap: 10, alignItems: "center", padding: 6 }}>
                  <input type="checkbox" checked={selectedVendorIds.includes(v._id)} onChange={() => toggleVendor(v._id)} />
                  <span>{v.name} — {v.email}</span>
                </label>
              ))
            }
          </div>

          <div style={{ marginTop: 12 }}>
            <button type="submit" style={buttonStyle} disabled={saving}>{saving ? "Creating..." : "Create RFP"}</button>
          </div>
        </form>

        {/* RFP list */}
        <div style={{ flex: 1 }}>
          <h3 style={{ marginTop: 0 }}>Existing RFPs</h3>
          {loading ? (
            <div>Loading...</div>
          ) : rfps.length === 0 ? (
            <div>No RFPs found.</div>
          ) : (
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ textAlign: "left", borderBottom: "2px solid #eee" }}>
                  <th style={thStyle}>Title</th>
                  <th style={thStyle}>Description</th>
                  <th style={thStyle}>Budget</th>
                  <th style={thStyle}>Created</th>
                  <th style={thStyle}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {rfps.map(r => (
                  <tr key={r._id}>
                    <td style={tdStyle}>{r.title || "-"}</td>
                    <td style={tdStyle}>{(r.natural_text || "").length > 100 ? (r.natural_text.slice(0, 100) + "...") : r.natural_text}</td>
                    <td style={tdStyle}>{r.budget ? `₹${r.budget}` : "-"}</td>
                    <td style={tdStyle}>{new Date(r.createdAt).toLocaleString()}</td>
                    <td style={tdStyle}>
                      <button style={{...smallBtn}} onClick={() => sendRfp(r._id)}>Send</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

/* styles */
const rfpFormStyle = { width: 420, padding: 16, border: "1px solid #e6e6e6", borderRadius: 8, background: "#fff" };
const labelStyle = { display: "block", marginTop: 8, fontSize: 13, color: "#333" };
const inputStyle = { width: "100%", padding: "8px 10px", marginTop: 6, borderRadius: 6, border: "1px solid #ccc" };
const buttonStyle = { padding: "8px 12px", background: "#0b74de", color: "#fff", border: "none", borderRadius: 6, cursor: "pointer" };
const thStyle = { padding: "10px 6px" };
const tdStyle = { padding: "10px 6px", borderBottom: "1px solid #f2f2f2" };
const smallBtn = { padding: "6px 8px", background: "#0b74de", color: "#fff", border: "none", borderRadius: 6, cursor: "pointer" };
