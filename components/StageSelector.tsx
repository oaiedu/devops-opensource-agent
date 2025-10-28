import React from 'react';

interface StageSelectorProps {
  onSelect: (stage: string) => void;
}

const STAGES = [
  "Plan", "Code", "Build", "Test", 
  "Release", "Deploy", "Operate", "Monitor"
];

const StageSelector: React.FC<StageSelectorProps> = ({ onSelect }) => {
  return (
    <div className="bg-gray-800/70 backdrop-blur-sm p-4 border-t border-gray-700">
      <div className="max-w-4xl mx-auto">
        <h3 className="text-center text-lg font-semibold mb-3 text-gray-200">
          Which DevOps stage do you think the problem is in?
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
          {STAGES.map((stage) => (
            <button
              key={stage}
              onClick={() => onSelect(stage)}
              className="p-3 bg-gray-700 text-gray-200 rounded-lg text-center font-medium hover:bg-indigo-600 hover:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-200 ease-in-out transform hover:-translate-y-1"
            >
              {stage}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StageSelector;
