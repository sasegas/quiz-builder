import QuizForm from "@/components/QuizForm/QuizForm";

interface Question {
	id: number;
	text: string;
	type: "boolean" | "input" | "checkbox";
	options: string[];
	correctAnswer: string | boolean | string[];
}

interface Quiz {
	id: number;
	title: string;
	description: string;
	questions: Question[];
}

export default async function QuizPage({
	params,
}: {
	params: Promise<{ id: string }>;
}) {
	const resolvedParams = await params;
	const quizId = parseInt(resolvedParams.id, 10);

	const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/quizzes/${quizId}`, {
		cache: "no-store",
	});

	if (!res.ok) {
		return <div>Quiz not found or server error.</div>;
	}

	const quiz: Quiz = await res.json();

	return (
		<div style={{ padding: "20px" }}>
			<h1>{quiz.title}</h1>
			<QuizForm questions={quiz.questions} />
		</div>
	);
}
