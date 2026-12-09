
import { useEffect, useState } from "react";

const API_URL = "http://localhost:5000/api";

function LearningModule({ moduleType, token, onBack }) {
  const [questions, setQuestions] = useState([]);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const isSimulation = moduleType === "simulation";

  const title = isSimulation
    ? "Security Simulations"
    : "Security Assessments";

  // ==========================================
  // LOAD QUESTIONS FROM BACKEND
  // ==========================================

  useEffect(() => {
    let cancelled = false;

    async function fetchQuestions() {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(
          `${API_URL}/learning/questions/${moduleType}`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Could not load questions."
          );
        }

        if (!cancelled) {
          setQuestions(data.questions || []);
          setSelectedAnswers({});
          setResult(null);
        }

      } catch (err) {
        if (!cancelled) {
          setError(err.message);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    if (token) {
      fetchQuestions();
    } else {
      setError("Please login to access this module.");
      setLoading(false);
    }

    return () => {
      cancelled = true;
    };
  }, [moduleType, token]);

  // ==========================================
  // SELECT AN ANSWER
  // ==========================================

  function handleAnswer(questionId, optionIndex) {
    setSelectedAnswers(previous => ({
      ...previous,
      [questionId]: optionIndex
    }));
  }

  // ==========================================
  // SUBMIT ANSWERS
  // ==========================================

  async function handleSubmit() {
    setError("");

    if (Object.keys(selectedAnswers).length !== questions.length) {
      setError("Please answer all questions before submitting.");
      return;
    }

    const answers = questions.map(question => ({
      questionId: question._id,
      selectedOption: selectedAnswers[question._id]
    }));

    setSubmitting(true);

    try {
      const response = await fetch(
        `${API_URL}/learning/submit`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            moduleType,
            answers
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Could not submit your answers."
        );
      }

      setResult(data);

    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <section className="community-section module-page">
        <h1>{title}</h1>
        <p>Loading cybersecurity questions...</p>
      </section>
    );
  }

  // ==========================================
  // RESULT PAGE
  // ==========================================

  if (result) {
    return (
      <section className="community-section module-page">

        <div className="feature-icon">
          {isSimulation ? "🎯" : "📊"}
        </div>

        <p className="section-label">
          VSURAKSHA LEARNING RESULT
        </p>

        <h1>{title} Completed!</h1>

        <div className="community-card">
          <h2>Your Score</h2>

          <h1>
            {result.result.score} / {result.result.totalQuestions}
          </h1>

          <h2>{result.result.percentage}%</h2>

          <p>
            {result.result.percentage >= 80
              ? "Excellent work! You have strong cybersecurity knowledge."
              : result.result.percentage >= 50
                ? "Good effort! Keep learning and improving."
                : "Keep practising. You can improve your cybersecurity knowledge."}
          </p>

          <p>
            <strong>Result:</strong> Saved successfully in MongoDB.
          </p>
        </div>

        <h2>Answer Review</h2>

        {result.review.map((item, index) => (
          <article
            className="community-card"
            key={item.questionId}
          >
            <h3>
              {index + 1}. {item.question}
            </h3>

            <p>
              <strong>Your answer:</strong>{" "}
              {item.options[item.selectedOption]}
            </p>

            <p>
              <strong>Correct answer:</strong>{" "}
              {item.options[item.correctOption]}
            </p>

            <p>
              <strong>Status:</strong>{" "}
              {item.isCorrect ? "Correct ✓" : "Incorrect ✗"}
            </p>

            <p>
              <strong>Explanation:</strong>{" "}
              {item.explanation}
            </p>
          </article>
        ))}

        <button
          type="button"
          className="secondary-btn"
          onClick={onBack}
        >
          ← Back to Dashboard
        </button>

      </section>
    );
  }

  // ==========================================
  // QUESTIONS PAGE
  // ==========================================

  return (
    <section className="community-section module-page">

      <div className="feature-icon">
        {isSimulation ? "🎯" : "📊"}
      </div>

      <p className="section-label">
        VSURAKSHA MODULE
      </p>

      <h1>{title}</h1>

      <p>
        {isSimulation
          ? "Read each real-life cybersecurity situation and choose the safest action."
          : "Test your cybersecurity knowledge by answering the following questions."}
      </p>

      <div className="community-card">
        <h3>Instructions</h3>
        <p>Total questions: {questions.length}</p>
        <p>Choose one answer for every question.</p>
        <p>Your score will be calculated and saved after submission.</p>
      </div>

      {error && (
        <p className="modal-message">
          {error}
        </p>
      )}

      {questions.length === 0 ? (
        <p>No questions are currently available.</p>
      ) : (
        questions.map((question, index) => (
          <article
            className="community-card"
            key={question._id}
          >
            <h3>
              {index + 1}. {question.question}
            </h3>

            {question.options.map((option, optionIndex) => (
              <label
                key={optionIndex}
                style={{
                  display: "block",
                  padding: "10px",
                  margin: "8px 0",
                  border: "1px solid #ccc",
                  borderRadius: "8px",
                  cursor: "pointer"
                }}
              >
                <input
                  type="radio"
                  name={`question-${question._id}`}
                  checked={
                    selectedAnswers[question._id] === optionIndex
                  }
                  onChange={() =>
                    handleAnswer(question._id, optionIndex)
                  }
                  style={{ marginRight: "10px" }}
                />

                {option}
              </label>
            ))}
          </article>
        ))
      )}

      <p>
        Answered: {Object.keys(selectedAnswers).length} / {questions.length}
      </p>

      <button
        type="button"
        className="primary-btn"
        onClick={handleSubmit}
        disabled={
          submitting ||
          questions.length === 0 ||
          Object.keys(selectedAnswers).length !== questions.length
        }
      >
        {submitting ? "Submitting..." : "Submit Answers"}
      </button>

      <button
        type="button"
        className="secondary-btn"
        onClick={onBack}
        style={{ marginLeft: "10px" }}
      >
        ← Back to Dashboard
      </button>

    </section>
  );
}

export default LearningModule;
