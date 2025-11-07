import { useEffect, useState } from "react";

const riddles = [
	{
		title: "Загадка 1",
		riddle: "Що має очі, але не бачить?",
		answer: "картопля",
		hint: "Це овоч",
	},
	{
		title: "Загадка 2",
		riddle: "Що йде, але ніколи не рухається з місця?",
		answer: "час",
		hint: "Його не можна побачити, але він завжди йде",
	},
	{
		title: "Загадка 3",
		riddle: "Що повне дірок, але тримає воду?",
		answer: "губка",
		hint: "Використовується для миття",
	},
];

function App() {
	const [currentRiddleIndex, setCurrentRiddleIndex] = useState(0);
	const [userAnswer, setUserAnswer] = useState("");
	const [showHint, setShowHint] = useState(false);
	const [feedback, setFeedback] = useState("");
	const [isHintAvailable, setIsHintAvailable] = useState(false);
	const [progress, setProgress] = useState(0);

	const currentRiddle = riddles[currentRiddleIndex];

	useEffect(() => {
		setIsHintAvailable(false);
		setProgress(0);
		setShowHint(false);

		const totalSeconds = 3 * 60;
		const interval = setInterval(() => {
			setProgress((prev) => {
				const newProgress = prev + 100 / totalSeconds;
				if (newProgress >= 100) {
					clearInterval(interval);
					setIsHintAvailable(true);
					return 100;
				}
				return newProgress;
			});
		}, 1000);

		return () => clearInterval(interval);
	}, [currentRiddleIndex]);

	const handleCheckAnswer = () => {
		if (userAnswer.toLowerCase() === currentRiddle.answer) {
			setFeedback("Правильно!");
			setTimeout(() => {
				if (currentRiddleIndex < riddles.length - 1) {
					setCurrentRiddleIndex(currentRiddleIndex + 1);
					setUserAnswer("");
					setShowHint(false);
					setFeedback("");
				} else {
					setFeedback("Ви відгадали всі загадки!");
				}
			}, 1000);
		} else {
			setFeedback("Неправильно, спробуйте ще раз.");
		}
	};

	return (
		<div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-4">
			<div className="bg-gray-800 p-8 rounded-lg shadow-lg w-full max-w-md">
				<h1 className="text-3xl font-bold mb-4 text-center">
					{currentRiddle.title}
				</h1>
				<p className="text-lg mb-6 text-center">
					{currentRiddle.riddle}
				</p>
				<div className="flex flex-col gap-4">
					<input
						type="text"
						value={userAnswer}
						onChange={(e) => setUserAnswer(e.target.value)}
						placeholder="Ваша відповідь"
						className="p-3 bg-gray-700 rounded-md border border-gray-600 focus:outline-none focus:border-blue-500"
					/>
					<button
						onClick={handleCheckAnswer}
						className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-md transition-colors"
					>
						Перевірити
					</button>
					<button
						onClick={() => setShowHint(!showHint)}
						className={`relative overflow-hidden bg-gray-600 hover:bg-gray-700 text-white font-bold py-3 px-4 rounded-md transition-colors duration-500 ${
							!isHintAvailable ? "cursor-not-allowed" : ""
						}`}
						disabled={!isHintAvailable}
					>
						<div
							className="absolute top-0 left-0 h-full bg-blue-500/50"
							style={{
								width: `${progress}%`,
								transition: "width 1s linear",
							}}
						/>
						<span className="relative">
							{showHint
								? "Сховати підказку"
								: "Показати підказку"}
						</span>
					</button>
				</div>
				{showHint && (
					<p className="mt-4 text-center text-gray-400">
						Підказка: {currentRiddle.hint}
					</p>
				)}
				{feedback && (
					<p className="mt-4 text-center font-bold">{feedback}</p>
				)}
			</div>
		</div>
	);
}

export default App;
