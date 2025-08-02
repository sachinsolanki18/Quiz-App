import React, { useState } from 'react';
import './App.css';

// Quiz data
const quizData = [
  {
    question: "Which social media platform introduced 'Reels' as a feature to rival TikTok?",
    options: ["Snapchat", "Instagram", "Facebook", "YouTube"],
    answer: "Instagram"
  },
  {
    question: "What does 'FOMO' stand for?",
    options: [
      "Fear of Missing Out",
      "Feeling Overloaded Mostly Online",
      "Focus on My Objectives",
      "Fast Overwhelming Meme Overflow"
    ],
    answer: "Fear of Missing Out"
  },
  {
    question: "Who is the most-followed person on Instagram as of 2025?",
    options: ["Cristiano Ronaldo", "Selena Gomez", "Lionel Messi", "Kylie Jenner"],
    answer: "Cristiano Ronaldo"
  },
  {
    question: "Which app became viral in 2020 for short lip-sync and dance videos?",
    options: ["Vine", "Byte", "TikTok", "Dubsmash"],
    answer: "TikTok"
  },
  {
    question: "Which term describes a fake online personality created using AI?",
    options: ["Botfluencer", "Cyberghost", "Deepfake", "Virtual Influencer"],
    answer: "Virtual Influencer"
  },
  {
    question: "What is the name of Elon Musk’s AI company launched in 2023?",
    options: ["OpenAI", "Neuralink", "xAI", "TeslaGPT"],
    answer: "xAI"
  },
  {
    question: "What does the slang 'rizz' mean in Gen Z lingo?",
    options: ["Energy drink", "Game or charisma", "Lazy", "Fashion trend"],
    answer: "Game or charisma"
  },
  {
    question: "Which K-pop group had the highest-charting Billboard hit in the US in recent years?",
    options: ["EXO", "BLACKPINK", "TWICE", "BTS"],
    answer: "BTS"
  },
  {
    question: "What is BeReal primarily used for?",
    options: ["Scheduling", "Photo editing", "Spontaneous selfies", "Live streaming"],
    answer: "Spontaneous selfies"
  },
  {
    question: "Which phrase is often used to express disbelief or amazement in Gen Z memes?",
    options: ["Cap", "On god", "Sheesh", "Slay"],
    answer: "Sheesh"
  }
];

function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (selectedOption) => {
    const correct = quizData[currentQuestion].answer;
    if (selectedOption === correct) setScore(score + 1);

    const next = currentQuestion + 1;
    if (next < quizData.length) {
      setCurrentQuestion(next);
    } else {
      setShowResult(true);
    }
  };

  return (
    <div className="App">
      <h1>Quiz App </h1>
      <img
        src="/quiz.png"
        alt="Quiz Banner"
        style={{
          width: '180px',
          height: 'auto',
          borderRadius: '8px',
          marginTop: '-79px',
          boxShadow: 'transparent 0px 0px 10px',
          marginLeft: '59rem',
        }}
      />

     <div className="quiz-section">
  {showResult ? (
    <div className="result-container">
      <div className="result-card">
        <h2>🎉 Quiz Completed! 🎉</h2>
        <p className="score">Your Score: <strong>{score} / {quizData.length}</strong></p>
        <p className="message">
          {score === quizData.length
            ? "Perfect score! You're a genius! 💯"
            : score >= quizData.length / 2
            ? "Well done! 😎 Keep it up."
            : "Keep practicing! 💪 You got this!"}
        </p>
        <button className="retry-btn" onClick={() => {
          setScore(0);
          setCurrentQuestion(0);
          setShowResult(false);
        }}>
          🔁 Retry Quiz
        </button>
      </div>
    </div>
  ) : (
    <div className="border-anim">
      <div className="question-card">
        <h2>{quizData[currentQuestion].question}</h2>
        <ul>
          {quizData[currentQuestion].options.map((option, idx) => (
            <li key={idx}>
              <button onClick={() => handleAnswer(option)}>{option}</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )}
</div>
    </div>
  );
}
export default App;