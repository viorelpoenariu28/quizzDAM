'use client';

import { useState, useEffect } from 'react';
import { questions, shuffleArray, getGrade } from '@/lib/questions';

export default function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [quizQuestions, setQuizQuestions] = useState([]);
  const [questionCount, setQuestionCount] = useState(30);
  const [quizStarted, setQuizStarted] = useState(false);
  const [showCorrectAnswer, setShowCorrectAnswer] = useState(false);
  const [wrongAnswers, setWrongAnswers] = useState([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const startQuiz = (count) => {
    const shuffled = shuffleArray(questions).slice(0, count);
    setQuizQuestions(shuffled);
    setQuestionCount(count);
    setQuizStarted(true);
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
    setSelectedAnswer(null);
    setAnswered(false);
    setWrongAnswers([]);
  };

  const handleAnswerClick = (answerIndex) => {
    if (answered) return;
    
    setSelectedAnswer(answerIndex);
    setAnswered(true);
    setShowCorrectAnswer(true);
    
    if (answerIndex === quizQuestions[currentQuestion].correct) {
      setScore(score + 1);
    } else {
      setWrongAnswers([...wrongAnswers, {
        question: quizQuestions[currentQuestion].question,
        yourAnswer: quizQuestions[currentQuestion].options[answerIndex],
        correctAnswer: quizQuestions[currentQuestion].options[quizQuestions[currentQuestion].correct]
      }]);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestion + 1 < quizQuestions.length) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setAnswered(false);
      setShowCorrectAnswer(false);
    } else {
      setShowResult(true);
    }
  };

  const restartQuiz = () => {
    setQuizStarted(false);
    setShowResult(false);
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer(null);
    setAnswered(false);
    setWrongAnswers([]);
  };

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-white text-xl">Se încarcă...</div>
      </div>
    );
  }

  // Start Screen
  if (!quizStarted) {
    return (
      <div className="min-h-screen flex items-center justify-center p-5">
        <div className="max-w-xl w-full animate-fadeIn">
          <div className="bg-white/[0.03] backdrop-blur-xl rounded-3xl p-12 border border-white/10 shadow-2xl">
            <div className="w-24 h-24 bg-gradient-to-br from-[#3ddc84] to-[#00bfa5] rounded-3xl mx-auto mb-8 flex items-center justify-center text-5xl shadow-lg shadow-[#3ddc84]/30 animate-pulse-slow">
              📱
            </div>
            
            <h1 className="text-4xl font-bold text-center mb-4 bg-gradient-to-r from-[#3ddc84] to-[#00bfa5] bg-clip-text text-transparent">
              Android Quiz
            </h1>
            
            <p className="text-white/60 text-center text-lg mb-10 leading-relaxed">
              Testează-ți cunoștințele despre dezvoltarea aplicațiilor Android!
              <br />
              <span className="text-white/40 text-sm">
                Total întrebări disponibile: {questions.length}
              </span>
            </p>

            <div className="mb-8">
              <p className="text-white/50 text-center mb-4 text-sm">
                Selectează numărul de întrebări:
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                {[10, 20, 30, 50, 100, questions.length].map(count => (
                  <button
                    key={count}
                    onClick={() => startQuiz(Math.min(count, questions.length))}
                    className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:-translate-y-1 ${
                      count === questions.length 
                        ? 'bg-gradient-to-r from-amber-500 to-amber-600 shadow-lg shadow-amber-500/30 hover:shadow-amber-500/50'
                        : 'bg-gradient-to-r from-[#3ddc84] to-[#00bfa5] shadow-lg shadow-[#3ddc84]/30 hover:shadow-[#3ddc84]/50'
                    } text-white`}
                  >
                    {count === questions.length ? `Toate (${count})` : count}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Result Screen
  if (showResult) {
    const { grade, color, message } = getGrade(score, quizQuestions.length);
    const percentage = Math.round((score / quizQuestions.length) * 100);
    
    return (
      <div className="min-h-screen flex items-center justify-center p-5">
        <div className="max-w-2xl w-full animate-fadeIn">
          <div className="bg-white/[0.03] backdrop-blur-xl rounded-3xl p-12 border border-white/10 text-center shadow-2xl">
            <div 
              className="w-32 h-32 rounded-full mx-auto mb-8 flex items-center justify-center text-5xl font-extrabold text-white"
              style={{ 
                background: `linear-gradient(135deg, ${color}, ${color}88)`,
                boxShadow: `0 10px 40px ${color}44`
              }}
            >
              {grade}
            </div>

            <h2 className="text-3xl text-white mb-3">{message}</h2>

            <p className="text-5xl font-bold mb-3" style={{ color }}>
              {score} / {quizQuestions.length}
            </p>
            
            <p className="text-white/50 text-xl mb-10">
              {percentage}% răspunsuri corecte
            </p>

            <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden mb-10">
              <div 
                className="h-full rounded-full transition-all duration-1000"
                style={{ 
                  width: `${percentage}%`,
                  background: `linear-gradient(90deg, ${color}, ${color}88)`
                }}
              />
            </div>

            {wrongAnswers.length > 0 && (
              <div className="mb-8 text-left max-h-72 overflow-y-auto p-5 bg-red-500/10 rounded-2xl border border-red-500/20">
                <h3 className="text-red-400 mb-4 font-semibold">
                  Răspunsuri greșite ({wrongAnswers.length}):
                </h3>
                {wrongAnswers.map((item, idx) => (
                  <div key={idx} className="mb-4 p-4 bg-black/20 rounded-xl text-sm animate-slideIn" style={{ animationDelay: `${idx * 50}ms` }}>
                    <p className="text-white/80 mb-2">
                      <strong>Întrebare:</strong> {item.question}
                    </p>
                    <p className="text-red-400 mb-1">
                      <strong>Răspunsul tău:</strong> {item.yourAnswer}
                    </p>
                    <p className="text-emerald-400">
                      <strong>Răspuns corect:</strong> {item.correctAnswer}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <button
              onClick={restartQuiz}
              className="px-12 py-4 text-lg font-semibold rounded-xl bg-gradient-to-r from-[#3ddc84] to-[#00bfa5] text-white shadow-lg shadow-[#3ddc84]/30 hover:shadow-[#3ddc84]/50 transition-all duration-300 transform hover:-translate-y-1"
            >
              🔄 Quiz Nou
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Quiz Screen
  const question = quizQuestions[currentQuestion];
  const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;

  return (
    <div className="min-h-screen p-5">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8 px-2">
          <div className="flex items-center gap-3">
            <span className="bg-gradient-to-r from-[#3ddc84] to-[#00bfa5] px-4 py-2 rounded-full text-white font-semibold text-sm">
              {currentQuestion + 1} / {quizQuestions.length}
            </span>
            <span className="text-white/50 text-sm">
              Scor: {score}
            </span>
          </div>
          
          <button
            onClick={restartQuiz}
            className="bg-white/10 px-4 py-2 rounded-lg text-white/60 hover:bg-white/15 hover:text-white transition-all text-sm"
          >
            ✕ Ieșire
          </button>
        </div>

        {/* Progress bar */}
        <div className="w-full h-1.5 bg-white/10 rounded-full mb-8 overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-[#3ddc84] to-[#00bfa5] rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Question Card */}
        <div className="bg-white/[0.03] backdrop-blur-xl rounded-3xl p-10 border border-white/10 shadow-2xl animate-fadeIn">
          <h2 className="text-white text-xl font-medium leading-relaxed mb-10">
            {question.question}
          </h2>

          <div className="flex flex-col gap-3">
            {question.options.map((option, index) => {
              let buttonClasses = "p-5 text-left border-2 rounded-2xl transition-all duration-300 flex items-center gap-4 ";
              let letterClasses = "w-10 h-10 rounded-xl flex items-center justify-center font-semibold text-sm flex-shrink-0 ";
              
              if (showCorrectAnswer && index === question.correct) {
                buttonClasses += "bg-emerald-500/20 border-emerald-500 text-emerald-400";
                letterClasses += "bg-emerald-500 text-white";
              } else if (showCorrectAnswer && index === selectedAnswer && index !== question.correct) {
                buttonClasses += "bg-red-500/20 border-red-500 text-red-400";
                letterClasses += "bg-red-500 text-white";
              } else {
                buttonClasses += "bg-white/[0.02] border-white/10 text-white/85 hover:bg-[#3ddc84]/10 hover:border-[#3ddc84] hover:translate-x-1";
                letterClasses += "bg-white/10 text-white/60";
              }

              return (
                <button
                  key={index}
                  onClick={() => handleAnswerClick(index)}
                  disabled={answered}
                  className={buttonClasses}
                >
                  <span className={letterClasses}>
                    {showCorrectAnswer && index === question.correct ? '✓' :
                     showCorrectAnswer && index === selectedAnswer && index !== question.correct ? '✗' :
                     String.fromCharCode(65 + index)}
                  </span>
                  <span className="flex-1">{option}</span>
                </button>
              );
            })}
          </div>

          {answered && (
            <div className="mt-8 flex justify-center animate-fadeIn">
              <button
                onClick={handleNextQuestion}
                className="px-12 py-4 text-lg font-semibold rounded-xl bg-gradient-to-r from-[#3ddc84] to-[#00bfa5] text-white shadow-lg shadow-[#3ddc84]/30 hover:shadow-[#3ddc84]/50 transition-all duration-300 transform hover:-translate-y-1"
              >
                {currentQuestion + 1 < quizQuestions.length ? 'Următoarea întrebare →' : 'Vezi rezultatul'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
