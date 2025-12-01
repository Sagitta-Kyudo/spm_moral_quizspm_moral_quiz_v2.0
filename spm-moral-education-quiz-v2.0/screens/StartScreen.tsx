import React, { useState } from 'react';
import { LanguagePair } from '../types';
import DualLanguageText from '../components/DualLanguageText';

interface StartScreenProps {
  topics: LanguagePair[];
  onStartQuiz: (topic: string) => void;
}

const StartScreen: React.FC<StartScreenProps> = ({ topics, onStartQuiz }) => {
  const [selectedTopic, setSelectedTopic] = useState<string>("Semua Topik");

  const handleStart = () => {
    onStartQuiz(selectedTopic);
  };

  return (
    <div className="text-center">
       <div className="flex items-center justify-center gap-3 mb-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.311a12.06 12.06 0 00-4.5 0m3.75 2.311a12.06 12.06 0 01-4.5 0M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-fuchsia-500 text-transparent bg-clip-text">
                SPM Moral v2.0
            </h1>
      </div>
      <DualLanguageText
        text={{ ms: "Ulang Kaji Pantas", en: "Quick Revision" }}
        as="p"
        className="text-xl text-slate-200 mb-10"
        englishClassName="text-lg"
      />

      <div className="mb-8 max-w-md mx-auto">
        <div className="text-lg text-slate-300 mb-2">
            <DualLanguageText text={{ ms: "Pilih Topik:", en: "Select Topic:"}} as="span" englishClassName="text-base" />
        </div>
        <select
          id="topic-select"
          value={selectedTopic}
          onChange={(e) => setSelectedTopic(e.target.value)}
          className="w-full p-3 bg-slate-700 border border-slate-600 rounded-lg shadow-sm focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"
        >
          <option value="Semua Topik">Semua Topik (Rawak) / All Topics (Random)</option>
          {topics.map((topic, index) => (
            <option key={index} value={topic.ms}>
              {topic.ms} / {topic.en}
            </option>
          ))}
        </select>
      </div>
      <button
        onClick={handleStart}
        className="w-full max-w-md bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold py-4 px-6 rounded-lg shadow-lg hover:opacity-90 transition-opacity transform hover:scale-105"
      >
        <DualLanguageText 
          text={{ ms: "Mula Kuiz", en: "Start Quiz" }} 
          as="span" 
          className="text-xl"
          englishClassName="text-base"
        />
      </button>
    </div>
  );
};

export default StartScreen;