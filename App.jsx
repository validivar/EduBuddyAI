import { useState } from "react";
import { simplifyNotes, generateQuiz, explainGap } from "./api";

export default function App() {
  const [notes, setNotes] = useState("");
  const [summary, setSummary] = useState("");
  const [quiz, setQuiz] = useState([]);
  const [gapExplanation, setGapExplanation] = useState("");

  const handleSimplify = async () => {
    const res = await simplifyNotes(notes);
    setSummary(res.summary);
  };

  const handleQuiz = async () => {
    const res = await generateQuiz(notes);
    setQuiz(res.quiz);
  };

  const handleWrongAnswer = async (concept) => {
    const res = await explainGap(concept);
    setGapExplanation(res.explanation);
  };

  return (
    <div style={{ padding: 20, fontFamily: "sans-serif" }}>
      <h1>EduBuddyAI</h1>

      <textarea
        rows={6}
        style={{ width: "100%" }}
        placeholder="Paste your study notes..."
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
      />

      <button onClick={handleSimplify}>Simplify Notes</button>
      <button onClick={handleQuiz}>Generate Quiz</button>

      {summary && (
        <>
          <h3>Summary</h3>
          <pre>{summary}</pre>
        </>
      )}

      {quiz.length > 0 && (
        <>
          <h3>Quiz</h3>
          {quiz.map((q, i) => (
            <div key={i}>
              <p>{q.question}</p>
              {q.options.map((opt) => (
                <button
                  key={opt}
                  onClick={() => handleWrongAnswer(q.question)}
                >
                  {opt}
                </button>
              ))}
            </div>
          ))}
        </>
      )}

      {gapExplanation && (
  <div
    style={{
      marginTop: 20,
      padding: 15,
      borderRadius: 8,
      backgroundColor: "#fff3cd",
      border: "1px solid #ffecb5"
    }}
  >
    <h3 style={{ color: "#856404" }}>
      ⚠️ Knowledge Gap Radar
    </h3>
    <p style={{ fontWeight: "bold" }}>
      You may need to review this concept:
    </p>
    <p>{gapExplanation}</p>

    <button
      style={{
        marginTop: 10,
        backgroundColor: "#856404",
        color: "white",
        padding: "8px 12px",
        border: "none",
        borderRadius: 4
      }}
      onClick={() => setGapExplanation("")}
    >
      Retry Quiz
    </button>
  </div>
)}
