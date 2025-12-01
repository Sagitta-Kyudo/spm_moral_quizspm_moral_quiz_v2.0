import React, { useState, useMemo } from 'react';
import { GameState, Question, LanguagePair } from './types';
import { allQuestions } from './data/questions';
import StartScreen from './screens/StartScreen';
import QuizScreen from './screens/QuizScreen';
import ResultsScreen from './screens/ResultsScreen';

const QUIZ_LENGTH = 25;

// Fisher-Yates shuffle algorithm
const shuffleArray = <T,>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.Start);
  const [quizQuestions, setQuizQuestions] = useState<Question[]>([]);
  const [finalScore, setFinalScore] = useState(0);
  const [timeTaken, setTimeTaken] = useState(0);

  const topics: LanguagePair[] = useMemo(() => {
    const uniqueTopics = new Map<string, LanguagePair>();
    allQuestions.forEach(q => {
      if (!uniqueTopics.has(q.topic.ms)) {
        uniqueTopics.set(q.topic.ms, q.topic);
      }
    });
    return Array.from(uniqueTopics.values());
  }, []);

  const handleStartQuiz = (topicMs: string) => {
    const filteredQuestions = topicMs === 'Semua Topik' 
      ? allQuestions 
      : allQuestions.filter(q => q.topic.ms === topicMs);
      
    const selectedQuestions = shuffleArray(filteredQuestions).slice(0, QUIZ_LENGTH);
    setQuizQuestions(selectedQuestions);
    setGameState(GameState.Quiz);
  };

  const handleFinishQuiz = (score: number, time: number) => {
    setFinalScore(score);
    setTimeTaken(time);
    setGameState(GameState.Results);
  };

  const handleRestart = () => {
    setGameState(GameState.Start);
    setQuizQuestions([]);
    setFinalScore(0);
    setTimeTaken(0);
  };

  const renderContent = () => {
    switch (gameState) {
      case GameState.Quiz:
        return <QuizScreen questions={quizQuestions} onFinishQuiz={handleFinishQuiz} onExit={handleRestart} />;
      case GameState.Results:
        return <ResultsScreen score={finalScore} totalQuestions={quizQuestions.length} timeTaken={timeTaken} onRestart={handleRestart} />;
      case GameState.Start:
      default:
        return <StartScreen topics={topics} onStartQuiz={handleStartQuiz} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 font-sans text-white">
        <div className="w-full max-w-3xl mx-auto bg-slate-800 rounded-xl shadow-2xl p-6 md:p-8">
            {renderContent()}
        </div>
    </div>
  );
};

export default App;