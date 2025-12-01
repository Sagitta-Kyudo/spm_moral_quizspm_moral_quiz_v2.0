import React from 'react';
import DualLanguageText from '../components/DualLanguageText';

interface ResultsScreenProps {
  score: number;
  totalQuestions: number;
  timeTaken: number; // in seconds
  onRestart: () => void;
}

const formatTimeResult = (seconds: number): { ms: string, en: string } => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    const msStr = `${mins} minit ${secs} saat`;
    const enStr = `${mins} minutes ${secs} seconds`;
    return { ms: msStr, en: enStr };
};

const ResultsScreen: React.FC<ResultsScreenProps> = ({ score, totalQuestions, timeTaken, onRestart }) => {
    const timeText = formatTimeResult(timeTaken);
    
  return (
    <div className="text-center p-6 rounded-lg">
      <DualLanguageText 
        text={{ms: "Keputusan Kuiz", en: "Quiz Results"}}
        as="h1"
        className="text-3xl font-bold mb-4 text-white"
        englishClassName="text-2xl"
      />
      
      <div className="my-8">
        <p className="text-lg text-slate-300">
            <DualLanguageText text={{ms: "Skor Anda", en: "Your Score"}} as="span" />
        </p>
        <p className="text-6xl font-bold my-2 bg-gradient-to-r from-cyan-400 to-fuchsia-500 text-transparent bg-clip-text">{score} / {totalQuestions}</p>
      </div>

      <div className="my-8">
        <p className="text-lg text-slate-300">
            <DualLanguageText text={{ms: "Masa Diambil", en: "Time Taken"}} as="span"/>
        </p>
        <DualLanguageText text={timeText} as="p" className="text-2xl font-semibold text-slate-200 my-2" />
      </div>

      <button
        onClick={onRestart}
        className="w-full max-w-md bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold py-4 px-6 rounded-lg shadow-lg hover:opacity-90 transition-opacity transform hover:scale-105"
      >
        <DualLanguageText text={{ms: "Cuba Lagi", en: "Try Again"}} as="span" className="text-xl" englishClassName="text-base" />
      </button>
    </div>
  );
};

export default ResultsScreen;