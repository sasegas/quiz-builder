import { Question } from "@/components/QuizQuestion/QuizQuestion";

export const validateQuiz = (title: string, questions: Question[]): string | null => {
	if (!title.trim()) return "Please enter a quiz title.";
	if (questions.length === 0) return "Please add at least one question.";

	for (let i = 0; i < questions.length; i++) {
		const q = questions[i];

		if (!q.text.trim()) {
			return `Question ${i + 1} is missing text.`;
		}

		if (q.type === "input") {
			if (typeof q.correctAnswer === "string" && !q.correctAnswer.trim()) {
				return `Question ${i + 1} is missing a correct answer.`;
			}
		}

		if (q.type === "checkbox") {
			if (q.options.length === 0) return `Question ${i + 1} needs at least one option.`;
			if (q.options.some(opt => !opt.trim())) return `Question ${i + 1} has empty options.`;
			if (Array.isArray(q.correctAnswer) && q.correctAnswer.length === 0) {
				return `Question ${i + 1}: Please select at least one correct option.`;
			}
		}
	}

	return null;
};