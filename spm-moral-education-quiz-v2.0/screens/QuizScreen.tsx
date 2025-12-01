import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Question, Option } from '../types';
import DualLanguageText from '../components/DualLanguageText';
import Modal from '../components/Modal';

interface QuizScreenProps {
  questions: Question[];
  onFinishQuiz: (score: number, timeTaken: number) => void;
  onExit: () => void;
}

const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
  const secs = (seconds % 60).toString().padStart(2, '0');
  return `${mins}:${secs}`;
};

// Fisher-Yates shuffle algorithm
const shuffleArray = <T,>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};


const QuizScreen: React.FC<QuizScreenProps> = ({ questions, onFinishQuiz, onExit }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [isExitModalOpen, setIsExitModalOpen] = useState(false);
  const fillBlankInputRef = useRef<HTMLInputElement>(null);
  
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    timerRef.current = window.setInterval(() => {
      setElapsedTime(prev => prev + 1);
    }, 1000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const currentQuestion = questions[currentQuestionIndex];

  const shuffledOptions = useMemo(() => {
    if (currentQuestion.options) {
        return shuffleArray(currentQuestion.options);
    }
    return [];
  }, [currentQuestion]);

  const isCorrect = selectedAnswer?.trim().toLowerCase() === currentQuestion.answer.toLowerCase();

  const handleAnswer = (answer: string) => {
    if (isAnswered) return;
    setSelectedAnswer(answer);
    setIsAnswered(true);
    if (answer.trim().toLowerCase() === currentQuestion.answer.toLowerCase()) {
      setScore(prev => prev + 1);
    }
  };
  
  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
      if(fillBlankInputRef.current) {
        fillBlankInputRef.current.value = "";
      }
    } else {
      if(timerRef.current) clearInterval(timerRef.current);
      onFinishQuiz(score, elapsedTime);
    }
  };

  const renderOptions = () => {
    switch (currentQuestion.type) {
      case 'mcq':
      case 'true-false':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
            {shuffledOptions.map((option: Option, index: number) => {
              const isSelected = selectedAnswer === option.ms;
              const isTheCorrectAnswer = option.ms === currentQuestion.answer;
              
              let buttonClass = 'bg-slate-700 hover:bg-slate-600 border-slate-600 text-slate-100';
              if (isAnswered) {
                if (isTheCorrectAnswer) {
                  buttonClass = 'bg-green-600 border-green-500 text-white scale-105 shadow-lg';
                } else if (isSelected && !isCorrect) {
                  buttonClass = 'bg-red-600 border-red-500 text-white';
                } else {
                  buttonClass = 'bg-slate-700 border-slate-700 text-slate-400 opacity-60';
                }
              }
              
              return (
                <button
                  key={index}
                  onClick={() => handleAnswer(option.ms)}
                  disabled={isAnswered}
                  className={`w-full text-left p-4 border rounded-lg shadow-sm transition-all duration-300 ${buttonClass}`}
                >
                  <DualLanguageText text={option} />
                </button>
              );
            })}
          </div>
        );
      case 'fill-in-blank':
        return (
            <div className="mt-6 flex flex-col items-center">
                 <input
                    ref={fillBlankInputRef}
                    type="text"
                    disabled={isAnswered}
                    className="w-full max-w-sm p-3 bg-slate-600 border border-slate-500 rounded-lg shadow-sm focus:ring-2 focus:ring-cyan-500 text-white"
                    placeholder="Taip jawapan / Type answer"
                 />
                 {!isAnswered && (
                     <button 
                        onClick={() => handleAnswer(fillBlankInputRef.current?.value || '')}
                        className="mt-4 px-8 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold rounded-lg hover:opacity-90 transition-opacity"
                    >
                         Hantar / Submit
                     </button>
                 )}
            </div>
        )
      default:
        return null;
    }
  };

  return (
    <div className="w-full">
        <button onClick={() => setIsExitModalOpen(true)} className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors text-sm mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span className="text-sm">
                Keluar Kuiz / <span className="text-sky-400 text-xs">Exit Quiz</span>
            </span>
        </button>

        <header className="mb-8 grid grid-cols-3 gap-4 text-white items-start">
            <div className="text-left">
                <DualLanguageText text={{ ms: `Soalan ${currentQuestionIndex + 1} / ${questions.length}`, en: `Question ${currentQuestionIndex + 1} / ${questions.length}` }} as="p" className="text-sm font-semibold" englishClassName="text-xs font-normal opacity-80" />
                <div className="w-full bg-slate-700 rounded-full h-2 mt-2">
                    <div className="bg-cyan-400 h-2 rounded-full transition-all duration-500" style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}></div>
                </div>
            </div>
            <div className="text-center">
                <DualLanguageText text={{ ms: `Skor`, en: `Score` }} as="p" className="text-sm font-semibold" englishClassName="text-xs font-normal opacity-80" />
                <p className="font-bold text-lg">{score}</p>
            </div>
            <div className="text-right">
                <DualLanguageText text={{ ms: `Masa`, en: `Time` }} as="p" className="text-sm font-semibold" englishClassName="text-xs font-normal opacity-80" />
                <p className="font-bold text-lg">{formatTime(elapsedTime)}</p>
            </div>
        </header>
      
      <main>
        <div className="bg-slate-800 p-6 rounded-lg shadow-inner mb-4">
            <DualLanguageText text={currentQuestion.topic} as="p" className="text-sm font-semibold text-cyan-400 mb-2" englishClassName="text-xs" />
            <DualLanguageText text={currentQuestion.question} as="h2" className="text-2xl font-bold text-white"/>
        </div>
        
        {renderOptions()}

        {isAnswered && (
          <div className="mt-6 p-4 rounded-lg animate-fade-in">
            <div className="text-center mb-4">
                {isCorrect ? (
                  <h3 className="text-2xl font-bold text-green-400">Betul! / Correct!</h3>
                ) : (
                  <div className="text-2xl font-bold text-red-400">
                    <DualLanguageText text={{ms: "Salah", en: "Incorrect"}} as="p" />
                     <div className="mt-2 border border-red-500 rounded-lg p-3 max-w-md mx-auto">
                        <DualLanguageText 
                            text={{
                                ms: `Jawapan Sebenar: ${currentQuestion.answer}`, 
                                en: `Correct Answer: ${currentQuestion.answer}`
                            }} 
                            as="p"
                            className="text-lg text-slate-300"
                            englishClassName="text-base"
                        />
                    </div>
                  </div>
                )}
            </div>

            <div className="mt-4 bg-black text-slate-200 p-4 rounded-lg">
                <p>
                    <strong className="text-white">Penjelasan:</strong> {currentQuestion.explanation.ms}
                    <br />
                    <span className="text-sky-400">
                        <strong className="text-sky-400">Explanation:</strong> {currentQuestion.explanation.en}
                    </span>
                </p>
            </div>
            <div className="text-center mt-6">
                <button
                    onClick={handleNext}
                    className="w-full max-w-sm px-10 py-3 bg-gradient-to-r from-fuchsia-600 to-purple-600 text-white font-bold rounded-lg shadow-lg hover:opacity-90 transition-opacity transform hover:scale-105"
                >
                    <DualLanguageText 
                        text={
                            currentQuestionIndex < questions.length - 1 
                                ? {ms: "Soalan Seterusnya", en: "Next Question"} 
                                : {ms: "Lihat Keputusan", en: "See Results"}
                        }
                        as="span"
                        className="text-lg"
                        englishClassName="text-sm"
                    />
                </button>
            </div>
          </div>
        )}
      </main>

      <Modal 
        isOpen={isExitModalOpen}
        title={{ms: "Anda pasti mahu keluar?", en: "Are you sure you want to exit?"}}
        onConfirm={onExit}
        onCancel={() => setIsExitModalOpen(false)}
        confirmText={{ms: "Ya, Keluar", en: "Yes, Exit"}}
        cancelText={{ms: "Batal", en: "Cancel"}}
      />
    </div>
  );
};

export default QuizScreen;