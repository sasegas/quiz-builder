"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import QuizQuestion from "@/components/QuizQuestion/QuizQuestion";
import QuizToolbar from "@/components/QuizToolbar/QuizToolbar";

import styles from "./Create.module.css";
import { validateQuiz } from "../../../utils/validateQuiz";
import { useQuizForm } from "../../../hooks/useQuizForm";

export default function CreateQuiz() {
	const router = useRouter();
	const [error, setError] = useState<string | null>(null);

	const {
		title, setTitle, questions, addQuestion, removeQuestion,
		handleTextChange, handleOptionChange, updateCorrectAnswer, addOption,
	} = useQuizForm();

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setError(null);

		// 1. Використовуємо винесену функцію валідації
		const validationError = validateQuiz(title, questions);
		if (validationError) {
			setError(validationError);
			return;
		}

		const quizData = {
			title: title.trim(),
			questions: questions.map((q) => ({
				text: q.text.trim(),
				type: q.type,
				options: q.options ? q.options.map(o => o.trim()) : [],
				correctAnswer: q.correctAnswer,
			})),
		};

		try {
			const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/quizzes`, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(quizData),
			});

			if (!response.ok) {
				const errorData = await response.json();
				setError(errorData.message || "Error saving the quiz on the server.");
				return;
			}

			router.push("/quizzes");
		} catch (err) {
			console.error("Network error:", err);
			setError("Failed to connect to the server.");
		}
	};

	return (
		<div className={styles.container}>
			<h1>Create Quiz</h1>

			{error && (
				<div className={styles.errorMessage}>
					⚠️ {error}
				</div>
			)}

			<form onSubmit={handleSubmit}>
				<input
					value={title}
					className={styles.titleInput}
					onChange={(e) => {
						setTitle(e.target.value);
						setError(null);
					}}
					placeholder="Title..."
				/>

				{/* Використовуємо винесений тулбар */}
				<QuizToolbar onAddQuestion={addQuestion} />

				{questions.map((q, index) => (
					<QuizQuestion
						key={index}
						question={q}
						index={index}
						onRemove={() => { removeQuestion(index); setError(null); }}
						onTextChange={(text) => { handleTextChange(index, text); setError(null); }}
						onUpdateCorrect={(ans) => { updateCorrectAnswer(index, ans); setError(null); }}
						onAddOption={() => addOption(index)}
						onOptionChange={(oIndex, val) => { handleOptionChange(index, oIndex, val); setError(null); }}
					/>
				))}

				<button type="submit" className={styles.saveButton}>
					Save Quiz
				</button>
			</form>
		</div>
	);
}