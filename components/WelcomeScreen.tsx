import React from 'react';
import BotIcon from './icons/BotIcon';

interface WelcomeScreenProps {
  onStart: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-900 text-white p-6 text-center">
      <div className="bg-gray-800 p-8 rounded-2xl shadow-2xl max-w-2xl w-full border border-gray-700">
        <div className="flex justify-center mb-6">
          <div className="bg-gradient-to-r from-indigo-500 to-teal-500 p-3 rounded-full">
            <BotIcon className="w-10 h-10 text-white" />
          </div>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-teal-400">
          Welcome to the DevOps Pipeline Tutor
        </h1>
        <p className="text-gray-300 mb-6 text-lg">
          You're about to shadow a senior developer from a real open-source organization. They are facing a problem in their CI/CD pipeline and will think out loud with you to solve it.
        </p>
        <div className="text-left bg-gray-900/50 p-6 rounded-lg border border-gray-700">
          <h2 className="text-xl font-semibold mb-3 text-white">Your Mission:</h2>
          <ol className="list-decimal list-inside space-y-2 text-gray-400">
            <li>
              <span className="font-semibold text-gray-300">Engage:</span> Ask at least 5 questions to understand the problem and the pipeline.
            </li>
            <li>
              <span className="font-semibold text-gray-300">Analyze:</span> Pay close attention to the clues your mentor provides.
            </li>
            <li>
              <span className="font-semibold text-gray-300">Identify:</span> After your conversation, pinpoint which stage of the DevOps pipeline is causing the issue.
            </li>
          </ol>
        </div>
        <button
          onClick={onStart}
          className="mt-8 w-full bg-indigo-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-indigo-500 transition-transform transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-indigo-500/50"
        >
          Let's Get Started
        </button>
      </div>
    </div>
  );
};

export default WelcomeScreen;
