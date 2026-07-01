"use client";

import { useState } from "react";
import styles from "./QuizForm.module.css";

interface Question {
  id: number;
  text: string;
  type: "boolean" | "input" | "checkbox";
  options: string[];
  correctAnswer: AnswerValue;
}

type AnswerValue = string | boolean | string[];

export default function QuizForm({ questions }: { questions: Question[] }) {
  const [answers, setAnswers] = useState<Record<number, AnswerValue>>({});
  const [results, setResults] = useState<Record<number, boolean> | null>(null);

  const handleAnswerChange = (qId: number, value: AnswerValue) => {
    setAnswers((prev) => ({ ...prev, [qId]: value }));
  };

  const handleSubmit = () => {
    const newResults: Record<number, boolean> = {};

    questions.forEach((q) => {
      const userAnswer = answers[q.id];
      const correct = q.correctAnswer;

      if (Array.isArray(correct) && Array.isArray(userAnswer)) {
        newResults[q.id] =
          correct.length === userAnswer.length &&
          correct.every((val) => userAnswer.includes(val));
      } else {
        newResults[q.id] = userAnswer === correct;
      }
    });

    setResults(newResults);
  };

  return (
    <div className={styles.container}>
      <div className={styles.formWrapper}>
        {questions.map((q, index) => {
          const isCorrect = results ? results[q.id] : null;
          return (
            <div key={q.id} className={styles.questionCard}>
              <h3 className={styles.questionTitle}>
                {index + 1}. {q.text}
              </h3>

              {q.type === "input" && (
                <input
                  type="text"
                  className={styles.textInput}
                  onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                  placeholder="Your answer..."
                />
              )}

              {q.type === "boolean" && (
                <div className={styles.booleanWrapper}>
                  {["True", "False"].map((opt) => (
                    <label
                      key={opt}
                      style={{
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        gap: "5px",
                      }}
                    >
                      <input
                        type="radio"
                        name={`q-${q.id}`}
                        value={opt}
                        onChange={() =>
                          handleAnswerChange(q.id, opt === "True")
                        }
                      />
                      {opt}
                    </label>
                  ))}
                </div>
              )}

              {q.type === "checkbox" &&
                q.options.map((opt) => (
                  <label key={opt} className={styles.optionLabel}>
                    <input
                      type="checkbox"
                      style={{ marginRight: "8px" }}
                      checked={(Array.isArray(answers[q.id])
                        ? (answers[q.id] as string[])
                        : []
                      ).includes(opt)}
                      onChange={(e) => {
                        const current = Array.isArray(answers[q.id])
                          ? (answers[q.id] as string[])
                          : [];
                        const next = e.target.checked
                          ? [...current, opt]
                          : current.filter((i: string) => i !== opt);
                        handleAnswerChange(q.id, next);
                      }}
                    />
                    {opt}
                  </label>
                ))}
              {isCorrect !== null && (
                <p
                  style={{
                    color: isCorrect ? "green" : "red",
                    fontWeight: "bold",
                  }}
                >
                  {isCorrect
                    ? "Correct!"
                    : `Incorrect. Correct answer: ${q.correctAnswer}`}
                </p>
              )}
            </div>
          );
        })}

        <button className={styles.submitButton} onClick={handleSubmit}>
          Submit results
        </button>

        <button
          className={styles.submitButton}
          onClick={() => (window.location.href = "/quizzes")}
        >
          View other quizzes
        </button>
      </div>
    </div>
  );
}
