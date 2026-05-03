import { useState } from 'react';
import { useHeroes } from '../hooks/useApi';
import { motion, AnimatePresence } from 'framer-motion';

function QuizPage() {
  const { data: heroes, loading, error } = useHeroes();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [showResult, setShowResult] = useState(false);

  const questions = [
    {
      question: "What's your preferred playstyle?",
      options: [
        { label: "Aggressive - I like to dominate my lane", tags: ['Assassin', 'Fighter'] },
        { label: "Defensive - I protect my team", tags: ['Tank', 'Support'] },
        { label: "Strategic - I control the battlefield", tags: ['Mage'] },
        { label: "Patient - I wait for the right moment", tags: ['Marksman'] },
      ],
    },
    {
      question: "Which lane do you prefer?",
      options: [
        { label: "Gold Lane (ADC)", tags: ['Marksman'] },
        { label: "Mid Lane (APC)", tags: ['Mage', 'Assassin'] },
        { label: "Exp Lane (Solo)", tags: ['Fighter', 'Tank'] },
        { label: "Roam (Support)", tags: ['Support', 'Tank'] },
      ],
    },
    {
      question: "How do you want to impact team fights?",
      options: [
        { label: "Deal massive damage", tags: ['Marksman', 'Mage'] },
        { label: "Jump on enemies", tags: ['Assassin', 'Fighter'] },
        { label: "Protect allies", tags: ['Support', 'Tank'] },
        { label: "Control the crowd", tags: ['Mage', 'Tank'] },
      ],
    },
    {
      question: "What's your mobility preference?",
      options: [
        { label: "High mobility - I can escape easily", tags: ['Assassin'] },
        { label: "Some mobility - I can reposition", tags: ['Marksman', 'Fighter'] },
        { label: "Low mobility - I'm tough to kill", tags: ['Tank'] },
        { label: "No mobility - I support from afar", tags: ['Mage', 'Support'] },
      ],
    },
    {
      question: "Pick your ideal game phase:",
      options: [
        { label: "Early game dominator", tags: ['Assassin', 'Fighter'] },
        { label: "Late game hyper carry", tags: ['Marksman'] },
        { label: "Mid game team fighter", tags: ['Mage', 'Tank'] },
        { label: "Full game support", tags: ['Support'] },
      ],
    },
  ];

  const handleAnswer = (tags) => {
    setAnswers([...answers, tags]);
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResult(true);
    }
  };

  const calculateResult = () => {
    if (!heroes) return null;
    
    // Flatten all answer tags
    const allTags = answers.flat();
    
    // Count role frequency
    const roleCounts = {};
    allTags.forEach(tag => {
      roleCounts[tag] = (roleCounts[tag] || 0) + 1;
    });
    
    // Find most common role
    const dominantRole = Object.entries(roleCounts)
      .sort((a, b) => b[1] - a[1])[0]?.[0];
    
    // Find heroes matching the dominant role
    const matchingHeroes = heroes
      .filter(hero => hero.role === dominantRole)
      .slice(0, 3);
    
    return {
      role: dominantRole,
      heroes: matchingHeroes,
    };
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setShowResult(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="animate-spin text-4xl">🎮</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-400 mb-4">Error: {error}</p>
      </div>
    );
  }

  if (showResult) {
    const result = calculateResult();
    
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl mx-auto"
      >
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">🎉 Your Result!</h1>
          <p className="text-gray-400">Based on your playstyle, we recommend:</p>
          <div className="mt-4 inline-block px-4 py-2 bg-purple-600 rounded-xl">
            <span className="text-white font-bold">{result?.role}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {result?.heroes?.map((hero, index) => (
            <motion.div
              key={hero.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="bg-gray-800 rounded-xl p-4 text-center"
            >
              <div className="w-20 h-20 mx-auto bg-gradient-to-br from-purple-900 to-blue-900 rounded-full flex items-center justify-center mb-3">
                <span className="text-4xl opacity-50">{hero.name?.charAt(0)}</span>
              </div>
              <h3 className="text-white font-bold">{hero.name}</h3>
              <p className="text-gray-400 text-sm">{hero.role}</p>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <button
            onClick={resetQuiz}
            className="px-8 py-3 bg-purple-600 text-white rounded-xl font-semibold hover:bg-purple-700 transition-colors"
          >
            Take Quiz Again
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">Hero Quiz</h1>
        <p className="text-gray-400">Find your perfect hero match</p>
      </div>

      {/* Progress */}
      <div className="flex gap-2 mb-8">
        {questions.map((_, index) => (
          <div
            key={index}
            className={`h-2 flex-1 rounded-full transition-colors ${
              index <= currentQuestion ? 'bg-purple-600' : 'bg-gray-700'
            }`}
          />
        ))}
      </div>

      {/* Question */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestion}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="bg-gray-800 rounded-xl p-6"
        >
          <div className="mb-6">
            <span className="text-gray-500 text-sm">
              Question {currentQuestion + 1} of {questions.length}
            </span>
            <h2 className="text-2xl font-bold text-white mt-2">
              {questions[currentQuestion].question}
            </h2>
          </div>

          <div className="space-y-3">
            {questions[currentQuestion].options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(option.tags)}
                className="w-full text-left p-4 bg-gray-700 hover:bg-gray-600 rounded-xl transition-colors"
              >
                <span className="text-white">{option.label}</span>
              </button>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default QuizPage;
