import React, { useState, useEffect } from "react";
import axios from "axios";

// UPDATE THIS URL to your actual Render URL
// Example: "https://engineering-backend.onrender.com"
const API_URL = "https://node-branchcomparasion.onrender.com";
const App = () => {
  const [activeTab, setActiveTab] = useState("compare");
  const [branches, setBranches] = useState([]);
  const [sel1, setSel1] = useState("");
  const [sel2, setSel2] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState({ name: "", college: "", degree: "", skills: "" });

  useEffect(() => {
    // Fetches branch list from Render
    axios.get(`${API_URL}/api/branches`)
      .then(res => setBranches(res.data))
      .catch((err) => console.error("Backend unreachable:", err));
  }, []);

  const handleCompare = async () => {
    if (!sel1 || !sel2 || sel1 === sel2) return alert("Select 2 different branches");
    setLoading(true);
    setResult(""); 
    try {
      const { data } = await axios.post(`${API_URL}/api/compare`, { branch1: sel1, branch2: sel2 });
      setResult(data.result);
    } catch (err) { 
      console.error(err);
      alert("Error: Backend might be waking up (Free tier). Wait 30s and try again."); 
    }
    setLoading(false);
  };

  const handleSaveUser = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/api/save-user`, user);
      alert("✅ Profile Saved!");
      setUser({ name: "", college: "", degree: "", skills: "" });
    } catch (err) { alert("❌ Failed to save profile to Render"); }
  };

  const styles = {
    container: { height: "100vh", width: "100vw", background: "#0f172a", color: "white", padding: "20px", display: "flex", flexDirection: "column", overflow: "hidden", position: "fixed", top: 0, left: 0 },
    glass: { background: "rgba(255,255,255,0.05)", backdropFilter: "blur(10px)", borderRadius: "24px", padding: "25px", maxWidth: "850px", margin: "0 auto", display: "flex", flexDirection: "column", flex: 1, overflow: "hidden", border: "1px solid rgba(255,255,255,0.1)", width: "100%" },
    input: { width: "100%", padding: "12px", marginBottom: "12px", borderRadius: "10px", border: "none", outline: "none", background: "#1e293b", color: "white" },
    btn: (color) => ({ width: "100%", padding: "14px", background: color, color: "white", borderRadius: "10px", fontWeight: "bold", border: "none", cursor: "pointer" }),
    resultBox: { flex: 1, overflowY: "auto", marginTop: "15px", padding: "20px", background: "rgba(0,0,0,0.4)", borderRadius: "15px", whiteSpace: "pre-wrap", borderLeft: "5px solid #3b82f6", textAlign: "left", lineHeight: "1.6" }
  };

  return (
    <div style={styles.container}>
      <h1 style={{ textAlign: "center", marginBottom: "15px" }}>Edu<span style={{ color: "#3b82f6" }}>Compare</span></h1>
      
      <div style={{ display: "flex", justifyContent: "center", gap: "10px", marginBottom: "20px" }}>
        <button onClick={() => setActiveTab("compare")} style={{ padding: "10px 20px", borderRadius: "20px", background: activeTab === "compare" ? "#3b82f6" : "#334155", color: "white", border: "none", cursor: "pointer" }}>⚖️ Compare</button>
        <button onClick={() => setActiveTab("user")} style={{ padding: "10px 20px", borderRadius: "20px", background: activeTab === "user" ? "#3b82f6" : "#334155", color: "white", border: "none", cursor: "pointer" }}>👤 Profile</button>
      </div>

      <main style={styles.glass}>
        {activeTab === "compare" ? (
          <>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px" }}>
              <select style={styles.input} value={sel1} onChange={e => setSel1(e.target.value)}>
                <option value="">Select Branch 1</option>
                {branches.map(b => <option key={b._id} value={b.name}>{b.name}</option>)}
              </select>
              <select style={styles.input} value={sel2} onChange={e => setSel2(e.target.value)}>
                <option value="">Select Branch 2</option>
                {branches.map(b => <option key={b._id} value={b.name}>{b.name}</option>)}
              </select>
            </div>
            <button style={styles.btn("#3b82f6")} onClick={handleCompare}>
              {loading ? "Analyzing Database..." : "🚀 Compare Careers"}
            </button>
            {result && <div style={styles.resultBox}>{result}</div>}
          </>
        ) : (
          <form onSubmit={handleSaveUser} style={{ overflowY: "auto", padding: "10px" }}>
            <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Student Profile</h2>
            <input placeholder="Name" style={styles.input} value={user.name} onChange={(e) => setUser({ ...user, name: e.target.value })} required />
            <input placeholder="College" style={styles.input} value={user.college} onChange={(e) => setUser({ ...user, college: e.target.value })} required />
            <input placeholder="Degree" style={styles.input} value={user.degree} onChange={(e) => setUser({ ...user, degree: e.target.value })} required />
            <textarea placeholder="Core Skills (e.g. Java, Python, SQL)" style={{ ...styles.input, height: "100px", resize: "none" }} value={user.skills} onChange={(e) => setUser({ ...user, skills: e.target.value })} required />
            <button type="submit" style={styles.btn("#10b981")}>💾 Save Profile</button>
          </form>
        )}
      </main>
    </div>
  );
};

export default App;