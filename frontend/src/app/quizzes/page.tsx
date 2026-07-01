"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import styles from "./QuizListPage.module.css";

interface QuizListDto {
	id: number;
	title: string;
	questionsCount: number;
}

export default function QuizListPage() {
	const [quizzes, setQuizzes] = useState<QuizListDto[]>([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const loadData = async () => {
			try {
				setLoading(true);
				const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/quizzes`);
				const data = await res.json();

				setQuizzes(data);
				setLoading(false);
			} catch (error) {
				console.error("Loading error:", error);
				setLoading(false);
			}
		};

		loadData();
	}, []);

	const handleDelete = async (id: number) => {
		if (!confirm("Are you sure you want to delete this quiz?")) return;

		try {
			await fetch(`${process.env.NEXT_PUBLIC_API_URL}/quizzes/${id}`, {
				method: "DELETE",
			});

			setQuizzes(quizzes.filter((q) => q.id !== id));
		} catch (error) {
			console.error("Error deleting quiz:", error);
		}
	};

	if (loading) return <div className={styles.loading}>Loading...</div>;

	return (
		<div className={styles.container}>
			<h1>Quiz List</h1>

			<Link href="/create" className={styles.createButton}>
				Create Quiz
			</Link>

			{quizzes.length === 0 ? (
				<div>
					<p>No quizzes yet.</p>
				</div>
			) : (
				quizzes.map((quiz) => (
					<div key={quiz.id} className={styles.quizCard}>
						<Link href={`/quizzes/${quiz.id}`} className={styles.quizLink}>
							<h3 className={styles.quizTitle}>{quiz.title}</h3>
							<small className={styles.quizMeta}>
								Number of questions: {quiz.questionsCount}
							</small>
						</Link>

						<button
							onClick={() => handleDelete(quiz.id)}
							className={styles.deleteButton}
							title="Delete"
						>
							Delete
						</button>
					</div>
				))
			)}
		</div>
	);
}
