import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [feedback, setFeedback] = useState("");
  const [feedbacks, setFeedbacks] = useState([]);
  const [message, setMessage] = useState("");

  const fetchFeedbacks = async () => {
    const res = await fetch("http://127.0.0.1:8000/feedbacks");
    const data = await res.json();
    setFeedbacks(data);
  };

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newFeedback = { name, email, feedback };

    const res = await fetch("http://127.0.0.1:8000/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newFeedback),
    });

    if (res.ok) {
      setName("");
      setEmail("");
      setFeedback("");
      setMessage("✅ Feedback submitted successfully!");
      fetchFeedbacks();
    } else {
      setMessage("❌ Failed to submit feedback!");
    }

    setTimeout(() => setMessage(""), 3000);
  };
  const isNameValid = /^[A-Za-z\s]+$/.test(name);

  return (
    <div className="container">
      <h2 className="head">Feedback Form</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        {!isNameValid && name.length > 0 && (
          <p id="nameid" style={{ color: "red" }}>⚠️ Name must be in letters only</p>
        )}

        <input
          type="email"
          placeholder="Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <textarea
          placeholder="Your Feedback"
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          required
        ></textarea>
        <button
          type="submit"
          disabled={!isNameValid}
          style={{
            backgroundColor: isNameValid ? "blue" : "gray",
            color: "white",
            cursor: isNameValid ? "pointer" : "not-allowed",
            padding: "10px 20px",
            border: "none",
            borderRadius: "5px",
          }}
        >
          Submit
        </button>
      </form>

      {message && <p className="message">{message}</p>}

      <h3 className="head">All Feedbacks📝</h3>
      <table className="feedback-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Feedback</th>
          </tr>
        </thead>
        <tbody>
          {feedbacks.map((fb) => (
            <tr key={fb.id}>
              <td>{fb.id}</td>
              <td>{fb.name}</td>
              <td>{fb.email}</td>
              <td>{fb.feedback}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
