import { useState, useEffect } from "react";
import axios from "axios";

// ✅ AUTO-DETECTS LOCAL/PRODUCTION - Works everywhere!
const getApiUrl = () => {
  return import.meta.env.DEV 
    ? "http://localhost:8000"
    : "https://node-branchcomparasion.onrender.com";
};

const API_BASE_URL = getApiUrl();

function App() {
  const [activeTab, setActiveTab] = useState("compare");
  const [dbBranches, setDbBranches] = useState([]);
  const [branch1, setBranch1] = useState("");
  const [branch2, setBranch2] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  
  // User form states
  const [userName, setUserName] = useState("");
  const [userCollege, setUserCollege] = useState("");
  const [userDegree, setUserDegree] = useState("");
  const [userSkills, setUserSkills] = useState("");

  useEffect(() => {
    fetchBranches();
  }, []);

  const fetchBranches = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/api/branches`, { timeout: 10000 });
      const cleanBranches = res.data.filter(b => b.name !== 'Vs');
      setDbBranches(cleanBranches);
    } catch (err) { 
      console.error("Backend error:", err.message);
    }
  };

  const handleCompare = async () => {
    if(!branch1 || !branch2) return alert("Please select two branches");
    if(branch1 === branch2) return alert("Please select DIFFERENT branches!");
    
    setLoading(true);
    try {
      const res = await axios.post(`${API_BASE_URL}/api/compare`, { branch1, branch2 });
      setResult(res.data.result);
    } catch (err) { 
      console.error("Compare error:", err);
      alert("Compare failed. Check console.");
    }
    setLoading(false);
  };

  const handleUserFormSubmit = async (e) => {
    e.preventDefault();
    
    if (!userName || !userCollege || !userDegree) {
      return alert("Please fill Name, College, and Degree");
    }

    try {
      await axios.post(`${API_BASE_URL}/api/save-user`, {
        name: userName,
        college: userCollege,
        degree: userDegree,
        skills: userSkills
      });
      
      alert(`✅ Thank you ${userName} from ${userCollege}!\nSaved to database! 🎓`);
      
      setUserName(""); 
      setUserCollege(""); 
      setUserDegree(""); 
      setUserSkills("");
      setActiveTab("compare");
      
    } catch (err) {
      console.error("Save error:", err);
      alert("Failed to save. Check if backend has /api/save-user route.");
    }
  };

  const inputStyle = { 
    padding: "14px", margin: "10px 0", width: "100%", maxWidth: "400px", 
    borderRadius: "10px", border: "none", fontSize: "16px", display: "block",
    marginLeft: "auto", marginRight: "auto", background: "rgba(255,255,255,0.9)", color: "#333"
  };

  const selectStyle = {
    ...inputStyle, padding: "16px 20px", background: "rgba(255,255,255,0.95)",
    color: "#1f2937", border: "2px solid rgba(255,255,255,0.3)"
  };

  const mainBtnStyle = { 
    padding: "16px 50px", background: "linear-gradient(135deg, #2563eb, #7c3aed)", 
    color: "white", border: "none", borderRadius: "50px", cursor: "pointer", 
    marginTop: "20px", fontSize: "1.1rem", fontWeight: "bold"
  };

  const backBtnStyle = {
    marginTop: "20px", padding: "10px 20px", background: "#edf2f7", 
    border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "bold"
  };

  const tabBtnStyle = (active) => ({
    padding: "10px 25px", background: active ? "white" : "rgba(255,255,255,0.1)", 
    color: active ? "#1e3a8a" : "white", border: "1px solid rgba(255,255,255,0.4)", 
    borderRadius: "12px", cursor: "pointer", fontWeight: "bold"
  });

  const mirrorBoxStyle = {
    background: "rgba(255, 255, 255, 0.12)", padding: "50px 30px", 
    borderRadius: "24px", border: "1px solid rgba(255, 255, 255, 0.2)", 
    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)"
  };

  const resultBoxStyle = {
    background: "rgba(255,255,255,0.95)", color: "#1a202c", padding: "30px", 
    borderRadius: "15px", textAlign: "left", boxShadow: "0 10px 30px rgba(0,0,0,0.5)"
  };

  return (
    <div style={{
      height: "100vh", width: "100vw", position: "fixed", top: 0, left: 0,
      backgroundImage: "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://img.freepik.com/free-photo/career-work-job-employment-recruitment-concept_53876-124291.jpg')",
      backgroundSize: "cover", backgroundPosition: "center", backgroundAttachment: "fixed",
      fontFamily: "'Segoe UI', Roboto, sans-serif", color: "white", overflowY: "auto",
      textAlign: "center"
    }}>
      <div style={{ maxWidth: "800px", margin: "0 auto", padding: "60px 20px" }}>
        <h1 style={{ fontSize: "2.5rem", textShadow: "0 5px 15px rgba(0,0,0,0.5)", marginBottom: "20px" }}>
          Engineering Branch Expert
        </h1>

        <div style={{ marginBottom: "30px", display: "flex", justifyContent: "center", gap: "10px", flexWrap: "wrap" }}>
          <button onClick={() => {setActiveTab("compare"); setResult("");}} style={tabBtnStyle(activeTab === "compare")}>
            ⚖️ Compare Branches
          </button>
          <button onClick={() => setActiveTab("user")} style={tabBtnStyle(activeTab === "user")}>
            👤 User Info
          </button>
        </div>

        {activeTab === "compare" && (
          <div style={mirrorBoxStyle}>
            {!result ? (
              <>
                <h3 style={{ marginBottom: "20px" }}>Analyze Career Paths</h3>
                <div style={{ display: "flex", gap: "20px", justifyContent: "center", flexWrap: "wrap" }}>
                  <select value={branch1} onChange={(e) => setBranch1(e.target.value)} style={selectStyle}>
                    <option value="">🎓 Select Branch 1</option>
                    {dbBranches.map(b => (
                      <option key={b.name} value={b.name}>{b.name}</option>
                    ))}
                  </select>
                  <select value={branch2} onChange={(e) => setBranch2(e.target.value)} style={selectStyle}>
                    <option value="">🎓 Select Branch 2</option>
                    {dbBranches.map(b => (
                      <option key={b.name} value={b.name}>{b.name}</option>
                    ))}
                  </select>
                </div>
                <button onClick={handleCompare} style={mainBtnStyle} disabled={loading}>
                  {loading ? "⌛ Analyzing..." : "🚀 Compare Branches"}
                </button>
              </>
            ) : (
              <div style={resultBoxStyle}>
                <div style={{ whiteSpace: "pre-wrap", lineHeight: "1.6" }}>
                  {result}
                </div>
                <button onClick={() => setResult("")} style={backBtnStyle}>
                  ← Compare Others
                </button>
              </div>
            )}
          </div>
        )}

        {activeTab === "user" && (
          <div style={mirrorBoxStyle}>
            <h3 style={{ marginBottom: "25px" }}>👤 Student Information</h3>
            <form onSubmit={handleUserFormSubmit} style={{ maxWidth: "500px", margin: "0 auto" }}>
              <input 
                placeholder="👤 Full Name *" 
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                style={inputStyle} 
                required 
              />
              <input 
                placeholder="🏫 College Name *" 
                value={userCollege}
                onChange={(e) => setUserCollege(e.target.value)}
                style={inputStyle} 
                required 
              />
              <input 
                placeholder="🎓 Degree (e.g. B.Tech CSE) *" 
                value={userDegree}
                onChange={(e) => setUserDegree(e.target.value)}
                style={inputStyle} 
                required 
              />
              <input 
                placeholder="💻 Skills (e.g. Python, DSA, Git)" 
                value={userSkills}
                onChange={(e) => setUserSkills(e.target.value)}
                style={inputStyle} 
              />
              <button type="submit" style={{...mainBtnStyle, width: "100%", background: "#10b981"}}>
                ✅ Submit Information
              </button>
            </form>
          </div>
        )}

        <div style={{ marginTop: "30px", opacity: 0.8 }}>
          📊 {dbBranches.length} branches available
        </div>
      </div>
    </div>
  );
}

export default App;
