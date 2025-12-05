// frontend-management/src/pages/Vendors.jsx
import { useEffect, useState } from "react";

// const handleSendRfp = async (vendor) => {
//   const rfpId = prompt("Enter RFP ID to send");

//   if (!rfpId) return alert("No RFP ID entered");

//   try {
//     const res = await fetch("http://localhost:5000/api/rfp/send-email", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({
//         vendorId: vendor._id,
//         rfpId
//       })
//     });

//     const data = await res.json();

//     if (!res.ok) {
//       console.error(data);
//       return alert("Failed to send email: " + data.message);
//     }

//     alert("RFP email sent successfully to " + vendor.email);
//   } catch (err) {
//     console.error(err);
//     alert("Failed to send email");
//   }
// };


// const sendEmailToVendor = async (vendorId, email) => {
//   const rfpId = prompt("Enter RFP ID to send:");

//   if (!rfpId) return alert("RFP ID required.");

//   try {
//     const res = await fetch(`http://localhost:5000/api/rfp/send/${rfpId}`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ vendorIds: [vendorId] })
//     });

//     const data = await res.json();
//     alert(`RFP Email sent to ${email}`);
//   } catch (err) {
//     console.error(err);
//     alert("Failed to send email");
//   }
// };


export default function Vendors() {
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ name: "", email: "", category: "", contact: "" });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const fetchVendors = async () => {
    try {
      setLoading(true);
      const res = await fetch("http://localhost:5000/api/vendors");
      const data = await res.json();
      setVendors(data);
    } catch (e) {
      console.error(e);
      setError("Failed to load vendors");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVendors();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) {
      return alert("Name and email are required");
    }
    try {
      setSaving(true);
      setError("");
      const res = await fetch("http://localhost:5000/api/vendors", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "Failed to create vendor");
      }
      setForm({ name: "", email: "", category: "", contact: "" });
      await fetchVendors();
    } catch (err) {
      console.error(err);
      setError(err.message || "Save failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Vendors</h1>

      <section style={{ display: "flex", gap: 24, alignItems: "flex-start" }}>
        {/* Add vendor form */}
        <form onSubmit={handleSubmit} style={formStyle}>
          <h3 style={{ marginTop: 0 }}>Add Vendor</h3>

          <label style={labelStyle}>Name*</label>
          <input name="name" value={form.name} onChange={handleChange} style={inputStyle} />

          <label style={labelStyle}>Email*</label>
          <input name="email" value={form.email} onChange={handleChange} style={inputStyle} />

          <label style={labelStyle}>Category</label>
          <input name="category" value={form.category} onChange={handleChange} style={inputStyle} />

          <label style={labelStyle}>Contact</label>
          <input name="contact" value={form.contact} onChange={handleChange} style={inputStyle} />

          <div style={{ marginTop: 12 }}>
            <button type="submit" style={buttonStyle} disabled={saving}>
              {saving ? "Saving..." : "Add Vendor"}
            </button>
          </div>

          {error && <div style={{ color: "red", marginTop: 8 }}>{error}</div>}
        </form>

        {/* Vendors list */}
        <div style={{ flex: 1 }}>
          <h3 style={{ marginTop: 0 }}>Vendor List</h3>
          {loading ? (
            <div>Loading vendors...</div>
          ) : vendors.length === 0 ? (
            <div>No vendors found.</div>
          ) : (
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ textAlign: "left", borderBottom: "2px solid #eee" }}>
                  <th style={thStyle}>Name</th>
                  <th style={thStyle}>Email</th>
                  <th style={thStyle}>Category</th>
                  <th style={thStyle}>Contact</th>
                </tr>
              </thead>
              <tbody>
                {vendors.map((v) => (
                  <tr key={v._id}>
                    <td style={tdStyle}>{v.name}</td>
                    <td style={tdStyle}>{v.email}</td>
                    <td style={tdStyle}>{v.category || "-"}</td>
                    <td style={tdStyle}>{v.contact || "-"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </section>
    </div>
  );
}

/* Minimal inline styles */
const formStyle = {
  width: 360,
  padding: 16,
  border: "1px solid #e6e6e6",
  borderRadius: 8,
  background: "#fff"
};
const labelStyle = { display: "block", marginTop: 8, fontSize: 13, color: "#333" };
const inputStyle = { width: "100%", padding: "8px 10px", marginTop: 6, borderRadius: 6, border: "1px solid #ccc" };
const buttonStyle = { padding: "8px 12px", background: "#0b74de", color: "#fff", border: "none", borderRadius: 6, cursor: "pointer" };
const thStyle = { padding: "10px 6px" };
const tdStyle = { padding: "10px 6px", borderBottom: "1px solid #f2f2f2" };
