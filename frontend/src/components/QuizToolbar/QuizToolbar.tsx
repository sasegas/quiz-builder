import styles from "./QuizToolbar.module.css";

interface QuizToolbarProps {
	onAddQuestion: (type: "boolean" | "input" | "checkbox") => void;
}

export default function QuizToolbar({ onAddQuestion }: QuizToolbarProps) {
	return (
		<div className={styles.toolbar}>
			<button type="button" onClick={() => onAddQuestion("boolean")}>+ True/False</button>
			<button type="button" onClick={() => onAddQuestion("input")}>+ Input</button>
			<button type="button" onClick={() => onAddQuestion("checkbox")}>+ Checkbox</button>
		</div>
	);
}