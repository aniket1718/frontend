import { useState, useEffect } from "react";
import axios from "axios";

// ✅ CHANGE THIS TO YOUR ACTUAL RENDER URL
const API_BASE_URL = "https://node-branchcomparasion.onrender.com";

function App() {
  const [activeTab, setActiveTab] = useState("compare");
  const [dbBranches, setDbBranches] = useState([]);
  const [branch1, setBranch1] = useState("");
  const [branch2, setBranch2] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  
  const [newName, setNewName] = useState("");
  const [newSalary, setNewSalary] = useState("");
  const [newSubjects, setNewSubjects] = useState("");

  useEffect(() => {
    fetchBranches();
  }, []);

  const fetchBranches = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/api/branches`);
      setDbBranches(res.data);
    } catch (err) { 
      console.error("Fetch error - check if Backend is awake on Render"); 
    }
  };

  const handleCompare = async () => {
    if(!branch1 || !branch2) return alert("Please select two branches");
    setLoading(true);
    try {
      const res = await axios.post(`${API_BASE_URL}/api/compare`, { branch1, branch2 });
      setResult(res.data.result);
    } catch (err) { 
      alert("Compare failed. Backend might be sleeping."); 
    }
    setLoading(false);
  };

  const handleAddBranch = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_BASE_URL}/api/add-branch`, {
        name: newName, salary: newSalary, subjects: newSubjects
      });
      alert("✅ Data saved to Supabase!");
      setNewName(""); setNewSalary(""); setNewSubjects("");
      fetchBranches(); 
    } catch (err) { 
      alert("Failed to add data."); 
    }
  };

  return (
    <div style={{
      // --- PERFECT MONITOR FIT ---
      height: "100vh", 
      width: "100vw", 
      position: "fixed", 
      top: 0, 
      left: 0,
      backgroundImage: "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://img.freepik.com/free-photo/career-work-job-employment-recruitment-concept_53876-124291.jpg')",
      backgroundSize: "cover", 
      backgroundPosition: "center", 
      backgroundAttachment: "fixed",
      backgroundRepeat: "no-repeat",
      fontFamily: "'Segoe UI', Roboto, sans-serif", 
      color: "white", 
      overflowY: "auto", 
      textAlign: "center"
    }}>
      <div style={{ maxWidth: "800px", margin: "0 auto", padding: "60px 20px" }}>
        <h1 style={{ fontSize: "2.5rem", textShadow: "0 5px 15px rgba(0,0,0,0.5)" }}>
          Engineering Branch Expert
        </h1>

        {/* Tab Switcher */}
        <div style={{ marginBottom: "30px", display: "flex", justifyContent: "center", gap: "10px" }}>
          <button onClick={() => {setActiveTab("compare"); setResult("");}} style={tabBtnStyle(activeTab === "compare")}>Compare</button>
          <button onClick={() => setActiveTab("add")} style={tabBtnStyle(activeTab === "add")}>+ Add New Data</button>
        </div>

        {activeTab === "compare" ? (
          <div style={mirrorBoxStyle}>
            {!result ? (
              <>
                <h3 style={{ marginBottom: "20px" }}>Analyze Career Paths</h3>
                <select value={branch1} onChange={(e) => setBranch1(e.target.value)} style={inputStyle}>
                  <option value="">🎓 Select Branch 1</option>
                  {dbBranches.map(b => <option key={b.name} value={b.name} style={{color: "#000"}}>{b.name}</option>)}
                </select>
                <select value={branch2} onChange={(e) => setBranch2(e.target.value)} style={inputStyle}>
                  <option value="">🎓 Select Branch 2</option>
                  {dbBranches.map(b => <option key={b.name} value={b.name} style={{color: "#000"}}>{b.name}</option>)}
                </select>
                <button onClick={handleCompare} style={mainBtnStyle}>
                  {loading ? "⌛ AI Analyzing..." : "Compare Branches"}
                </button>
              </>
            ) : (
              <div style={{ background: "rgba(255,255,255,0.95)", color: "#1a202c", padding: "30px", borderRadius: "15px", textAlign: "left", boxShadow: "0 10px 30px rgba(0,0,0,0.5)" }}>
                <div style={{ whiteSpace: "pre-wrap", lineHeight: "1.6" }}>{result}</div>
                <button onClick={() => setResult("")} style={backBtnStyle}>← Compare Others</button>
              </div>
            )}
          </div>
        ) : (
          <div style={mirrorBoxStyle}>
            <h3 style={{ marginBottom: "20px" }}>Add New Branch to Database</h3>
            <form onSubmit={handleAddBranch}>
              <input placeholder="Branch Name (e.g. Robotics)" value={newName} onChange={e => setNewName(e.target.value)} style={inputStyle} required />
              <input placeholder="Salary Range (e.g. 8L - 20L)" value={newSalary} onChange={e => setNewSalary(e.target.value)} style={inputStyle} required />
              <input placeholder="Subjects (comma separated)" value={newSubjects} onChange={e => setNewSubjects(e.target.value)} style={inputStyle} required />
              <button type="submit" style={{ ...mainBtnStyle, background: "#10b981" }}>Save to Supabase</button>
            </form>
            
            {/* Quick View of current data */}
            <div style={{ marginTop: "30px", opacity: 0.8, fontSize: "0.9rem" }}>
               Currently in DB: {dbBranches.length} Branches
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// --- Styles ---
const mirrorBoxStyle = {
  background: "rgba(255, 255, 255, 0.12)", 
  padding: "50px 30px", 
  borderRadius: "24px",
  border: "1px solid rgba(255, 255, 255, 0.2)", 
  boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
  backdropFilter: "none" // Removed blur as per your request
};

const inputStyle = { 
  padding: "14px", 
  margin: "10px 0", 
  width: "100%", 
  maxWidth: "400px", 
  borderRadius: "10px", 
  border: "none", 
  fontSize: "16px",
  display: "block",
  marginLeft: "auto",
  marginRight: "auto"
};

const mainBtnStyle = { 
  padding: "16px 50px", 
  background: "linear-gradient(135deg, #2563eb, #7c3aed)", 
  color: "white", 
  border: "none", 
  borderRadius: "50px", 
  cursor: "pointer", 
  marginTop: "20px",
  fontSize: "1.1rem",
  fontWeight: "bold",
  transition: "0.3s"
};

const backBtnStyle = {
  marginTop: "20px", padding: "10px 20px", background: "#edf2f7", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "bold"
};

const tabBtnStyle = (active) => ({
  padding: "10px 25px", 
  background: active ? "white" : "rgba(255,255,255,0.1)", 
  color: active ? "#1e3a8a" : "white",
  border: "1px solid rgba(255,255,255,0.4)", 
  borderRadius: "12px", 
  cursor: "pointer",
  fontWeight: "bold",
  transition: "0.3s"
});

export default App;