import { useState } from "react";
import { Question } from "@/components/QuizQuestion/QuizQuestion";

export function useQuizForm() {
	const [title, setTitle] = useState("");
	const [questions, setQuestions] = useState<Question[]>([]);

	const addQuestion = (type: Question["type"]) => {
		if (type === "boolean") {
			setQuestions([...questions, { type, text: "", options: ["True", "False"], correctAnswer: true }]);
		} else if (type === "input") {
			setQuestions([...questions, { type, text: "", options: [], correctAnswer: "" }]);
		} else {
			setQuestions([...questions, { type, text: "", options: ["Option 1"], correctAnswer: [] }]);
		}
	};

	const removeQuestion = (index: number) => {
		setQuestions((prev) => prev.filter((_, i) => i !== index));
	};

	const handleTextChange = (index: number, newText: string) => {
		setQuestions((prev) => prev.map((q, i) => (i === index ? { ...q, text: newText } : q)));
	};

	const handleOptionChange = (qIndex: number, oIndex: number, value: string) => {
		setQuestions((prev) =>
			prev.map((q, i) => {
				if (i === qIndex && q.type === "checkbox") {
					const oldText = q.options[oIndex];
					const newOptions = [...q.options];
					newOptions[oIndex] = value;

					let newCorrectAnswer = q.correctAnswer as string[];
					if (newCorrectAnswer.includes(oldText)) {
						newCorrectAnswer = newCorrectAnswer.map((ans) => (ans === oldText ? value : ans));
					}

					return { ...q, options: newOptions, correctAnswer: newCorrectAnswer };
				}
				return q;
			}),
		);
	};

	const updateCorrectAnswer = (index: number, newAnswer: Question["correctAnswer"]) => {
		setQuestions((prev) =>
			prev.map((q, i) => {
				if (i !== index) return q;
				return { ...q, correctAnswer: newAnswer } as Question;
			}),
		);
	};

	const addOption = (index: number) => {
		setQuestions((prev) =>
			prev.map((q, i) => {
				if (i === index && q.type === "checkbox") {
					const nextOptionNumber = q.options.length + 1;
					return { ...q, options: [...q.options, `Option ${nextOptionNumber}`] };
				}
				return q;
			}),
		);
	};

	return {
		title,
		setTitle,
		questions,
		addQuestion,
		removeQuestion,
		handleTextChange,
		handleOptionChange,
		updateCorrectAnswer,
		addOption,
	};
}