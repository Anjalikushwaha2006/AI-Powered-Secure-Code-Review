import { useState } from "react";

const starterCode = `public class Main {
    public static void main(String[] args) {
        String name = "Anjali";
        System.out.println("Hello " + name);
    }
}`;

export default function App() {
  const [code, setCode] = useState(starterCode);
  const [language, setLanguage] = useState("Java");
  const [report, setReport] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function analyzeCode() {
    setError("");
    setReport(null);
    setLoading(true);
    try {
      const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const response = await fetch(`${API_URL}/api/review`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ code, language })
});
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Review request failed.");
      setReport(data);
    } catch (err) {
      setError(err.message || "Could not connect to the backend.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app-shell">
      <header className="header">
        <div className="logo">CR</div>
        <div><strong>CodeReview AI</strong><small>Understand code. Review securely.</small></div>
        <span className="header-pill">TECHNICAL SEMINAR PROTOTYPE</span>
      </header>

      <section className="hero">
        <div className="eyebrow">AI-POWERED CODE UNDERSTANDING</div>
        <h1>Make your code<br/><span>easier to understand.</span></h1>
        <p>Submit a code snippet to receive an explanation, possible issues, and suggestions powered by Gemini.</p>
      </section>

      <main className="columns">
        <section className="card">
          <div className="card-title">
            <div><span className="number">01</span><h2>Source code</h2></div>
            <select value={language} onChange={e => setLanguage(e.target.value)}>
              {["Java", "JavaScript", "Python", "C", "C++", "Other"].map(item => <option key={item}>{item}</option>)}
            </select>
          </div>
          <textarea value={code} onChange={e => setCode(e.target.value)} spellCheck="false" aria-label="Paste source code"/>
          <div className="editor-note"><span>{code.length} characters</span><span>Do not paste passwords or private keys.</span></div>
          <button className="analyze" onClick={analyzeCode} disabled={loading || !code.trim()}>
            {loading ? "Analyzing with Gemini..." : "✦  Analyze Code"}
          </button>
          {error && <div className="error">{error}</div>}
        </section>

        <section className="card report-card">
          <div className="card-title"><div><span className="number">02</span><h2>Review report</h2></div><span className="status">● Ready</span></div>
          {!report && !loading && <div className="empty"><div className="empty-symbol">⌘</div><h3>Your report appears here</h3><p>Click Analyze Code to receive the Gemini review.</p></div>}
          {loading && <div className="empty"><div className="spinner"/><h3>Reviewing your code...</h3><p>Gemini is preparing the response.</p></div>}
          {report && <>
            <div className="disclaimer">{report.disclaimer}</div>
            <ReportSection title="SUMMARY"><p>{report.summary}</p></ReportSection>
            <ReportSection title="CODE EXPLANATION"><p>{report.codeExplanation}</p></ReportSection>
            <ReportSection title={`POTENTIAL FINDINGS (${report.findings.length})`}>
              {report.findings.length === 0 ? <p>No clear issue was identified. This does not prove the code is secure.</p> :
                report.findings.map((finding, index) => <article className="finding" key={index}>
                  <div className="finding-heading"><strong>{finding.category}</strong><span className={`severity ${finding.severity.toLowerCase()}`}>{finding.severity}</span></div>
                  <p>{finding.explanation}</p><div className="fix"><b>Suggested fix:</b> {finding.suggestedFix}</div>
                </article>)}
            </ReportSection>
            <ReportSection title="SUGGESTED FIXES">
              {report.suggestedFixes.length ? <ul>{report.suggestedFixes.map((fix, i) => <li key={i}>{fix}</li>)}</ul> : <p>No separate fixes were returned.</p>}
            </ReportSection>
          </>}
        </section>
      </main>
      <footer>AI findings are suggestions, not guarantees. Verify results and test changes before using them.</footer>
    </div>
  );
}

function ReportSection({ title, children }) {
  return <section className="report-section"><div className="section-label">{title}</div>{children}</section>;
}
