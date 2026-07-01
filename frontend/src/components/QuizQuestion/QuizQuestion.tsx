import styles from "./CreateQuiz.module.css";

type BooleanQuestion = {
  type: "boolean";
  text: string;
  options: ["True", "False"];
  correctAnswer: boolean;
};

type InputQuestion = {
  type: "input";
  text: string;
  options: [];
  correctAnswer: string;
};

type CheckboxQuestion = {
  type: "checkbox";
  text: string;
  options: string[];
  correctAnswer: string[];
};
interface QuizQuestionProps {
  question: Question;
  index: number;
  onRemove: () => void;
  onTextChange: (text: string) => void;
  onUpdateCorrect: (answer: Question["correctAnswer"]) => void;
  onAddOption: () => void;
  onOptionChange: (oIndex: number, val: string) => void;
}

export type Question = BooleanQuestion | InputQuestion | CheckboxQuestion;

export default function QuizQuestion({
  question: q,
  index,
  onRemove,
  onTextChange,
  onUpdateCorrect,
  onAddOption,
  onOptionChange,
}: QuizQuestionProps) {
  return (
    <div className={styles.questionCard}>
      <div className={styles.header}>
        <h4>
          Question {index + 1} ({q.type})
        </h4>
        <button
          type="button"
          className={styles.removeButton}
          onClick={onRemove}
        >
          Remove
        </button>
      </div>

      <input
        type="text"
        placeholder="Question text..."
        value={q.text}
        onChange={(e) => onTextChange(e.target.value)}
        className={styles.textInput}
      />

      <div className={styles.correctAnswerSection}>
        <label>Correct answer:</label>

        {q.type === "boolean" && (
          <select
            value={String(q.correctAnswer)}
            onChange={(e) => onUpdateCorrect(e.target.value === "true")}
          >
            <option value="true">True</option>
            <option value="false">False</option>
          </select>
        )}

        {q.type === "input" && (
          <input
            type="text"
            value={q.correctAnswer as string}
            onChange={(e) => onUpdateCorrect(e.target.value)}
          />
        )}

        {q.type === "checkbox" && (
          <div>
            {q.options.map((opt, oIndex) => (
              <div key={oIndex} className={styles.optionLabel}>
                <input
                  type="checkbox"
                  checked={(q.correctAnswer as string[]).includes(opt)}
                  onChange={(e) => {
                    const current = q.correctAnswer as string[];
                    const next = e.target.checked
                      ? [...current, opt]
                      : current.filter((v) => v !== opt);
                    onUpdateCorrect(next);
                  }}
                />
                <input
                  type="text"
                  value={opt}
                  onChange={(e) => onOptionChange(oIndex, e.target.value)}
                  placeholder={`Option ${oIndex + 1}`}
                />
              </div>
            ))}
            <button
              type="button"
              className={styles.addOptionBtn}
              onClick={onAddOption}
            >
              + Add option
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
