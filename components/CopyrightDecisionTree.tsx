"use client";

import { useState } from "react";

export default function CopyrightDecisionTree() {
  const [currentStep, setCurrentStep] = useState(0);
  const [path, setPath] = useState<string[]>([]);

  const tree = {
    question: "Is the work created by AI?",
    yes: {
      question: "Was there significant human creative input?",
      yes: {
        question: "Can you identify the human-authored elements?",
        yes: {
          result: "Partial Copyright",
          explanation: "Only the human-authored elements are copyrightable. The AI-generated portions are not protected.",
          color: "yellow"
        },
        no: {
          result: "No Copyright",
          explanation: "If human contributions cannot be distinguished, the work likely has no copyright protection.",
          color: "red"
        }
      },
      no: {
        result: "No Copyright",
        explanation: "Purely AI-generated works cannot be copyrighted in the US (per Thaler v. Perlmutter).",
        color: "red"
      }
    },
    no: {
      question: "Was training data used with permission?",
      yes: {
        question: "Is the output substantially similar to training data?",
        yes: {
          result: "Potential Derivative Work",
          explanation: "May be considered a derivative work of the training data. Original copyright holders have rights.",
          color: "yellow"
        },
        no: {
          result: "Likely Protected",
          explanation: "If created with licensed data and sufficiently transformative, likely copyrightable.",
          color: "green"
        }
      },
      no: {
        question: "Does it qualify as fair use?",
        yes: {
          result: "Uncertain - Courts Deciding",
          explanation: "Fair use for AI training is currently being litigated. No clear precedent yet.",
          color: "yellow"
        },
        no: {
          result: "Copyright Infringement Risk",
          explanation: "Using copyrighted training data without permission or fair use may constitute infringement.",
          color: "red"
        }
      }
    }
  };

  const questions = [
    {
      text: "Is the work created by AI?",
      yesPath: ["yes"],
      noPath: ["no"]
    },
    {
      text: "Was there significant human creative input?",
      yesPath: ["yes", "yes"],
      noPath: ["yes", "no"]
    },
    {
      text: "Can you identify the human-authored elements?",
      yesPath: ["yes", "yes", "yes"],
      noPath: ["yes", "yes", "no"]
    },
    {
      text: "Was training data used with permission?",
      yesPath: ["no", "yes"],
      noPath: ["no", "no"]
    },
    {
      text: "Is the output substantially similar to training data?",
      yesPath: ["no", "yes", "yes"],
      noPath: ["no", "yes", "no"]
    },
    {
      text: "Does it qualify as fair use?",
      yesPath: ["no", "no", "yes"],
      noPath: ["no", "no", "no"]
    }
  ];

  const handleAnswer = (answer: "yes" | "no") => {
    const newPath = [...path, answer];
    setPath(newPath);
    setCurrentStep(currentStep + 1);
  };

  const reset = () => {
    setPath([]);
    setCurrentStep(0);
  };

  const getCurrentQuestion = () => {
    if (path.length === 0) return "Is the work created by AI?";
    if (path[0] === "yes") {
      if (path.length === 1) return "Was there significant human creative input?";
      if (path.length === 2) return "Can you identify the human-authored elements?";
    } else {
      if (path.length === 1) return "Was training data used with permission?";
      if (path.length === 2) return "Is the output substantially similar to training data?";
      if (path[1] === "no" && path.length === 2) return "Does it qualify as fair use?";
    }
    return "";
  };

  const getResult = () => {
    let current: any = tree;
    for (const step of path) {
      current = current[step];
      if (!current) break;
    }
    return current?.result ? current : null;
  };

  const result = getResult();
  const currentQuestion = getCurrentQuestion();

  return (
    <div className="bg-white dark:bg-gray-800 p-8 rounded-xl border border-gray-200 dark:border-gray-700">
      <h3 className="text-2xl font-bold mb-4">Copyright Decision Tree</h3>
      <p className="text-gray-600 dark:text-gray-400 mb-6">
        Navigate through this decision tree to understand copyright implications for different scenarios
      </p>

      {/* Progress */}
      <div className="mb-6">
        <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400 mb-2">
          <span>Progress:</span>
          {path.map((answer, index) => (
            <span key={index} className={`px-2 py-1 rounded ${
              answer === "yes" ? "bg-green-100 text-green-700 dark:bg-green-900/30" : "bg-red-100 text-red-700 dark:bg-red-900/30"
            }`}>
              {answer.toUpperCase()}
            </span>
          ))}
        </div>
        <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-purple-600 transition-all duration-300"
            style={{ width: `${(path.length / 3) * 100}%` }}
          />
        </div>
      </div>

      {!result ? (
        <div className="min-h-[200px] flex flex-col items-center justify-center">
          <div className="text-6xl mb-6">❓</div>
          <div className="text-2xl font-bold text-center mb-8">
            {currentQuestion}
          </div>
          <div className="flex gap-4">
            <button
              onClick={() => handleAnswer("yes")}
              className="px-8 py-4 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors text-lg"
            >
              Yes
            </button>
            <button
              onClick={() => handleAnswer("no")}
              className="px-8 py-4 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-colors text-lg"
            >
              No
            </button>
          </div>
        </div>
      ) : (
        <div className="min-h-[300px]">
          <div className={`p-8 rounded-lg border-4 ${
            result.color === "green"
              ? "bg-green-50 dark:bg-green-900/20 border-green-500"
              : result.color === "yellow"
              ? "bg-yellow-50 dark:bg-yellow-900/20 border-yellow-500"
              : "bg-red-50 dark:bg-red-900/20 border-red-500"
          }`}>
            <div className="text-center mb-6">
              <div className="text-6xl mb-4">
                {result.color === "green" ? "✅" : result.color === "yellow" ? "⚠️" : "❌"}
              </div>
              <h4 className="text-3xl font-bold mb-2">{result.result}</h4>
            </div>
            <p className="text-lg text-gray-700 dark:text-gray-300 text-center mb-6">
              {result.explanation}
            </p>
            <div className="p-4 bg-white dark:bg-gray-800 rounded">
              <h5 className="font-bold mb-2">Your Path:</h5>
              <div className="space-y-1 text-sm">
                {path.map((answer, index) => (
                  <div key={index} className="flex items-center">
                    <span className="text-gray-600 dark:text-gray-400 mr-2">{index + 1}.</span>
                    <span>{questions.find(q =>
                      JSON.stringify(answer === "yes" ? q.yesPath : q.noPath) ===
                      JSON.stringify(path.slice(0, index + 1))
                    )?.text || getCurrentQuestion()}</span>
                    <span className={`ml-2 font-bold ${
                      answer === "yes" ? "text-green-600" : "text-red-600"
                    }`}>
                      → {answer.toUpperCase()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <button
            onClick={reset}
            className="w-full mt-6 px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-colors"
          >
            Try Another Scenario
          </button>
        </div>
      )}

      {/* Disclaimer */}
      <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-900 rounded text-sm text-gray-600 dark:text-gray-400">
        <strong>Disclaimer:</strong> This is a simplified educational tool. Copyright law is complex
        and varies by jurisdiction. For specific cases, consult with a legal professional specializing
        in intellectual property law.
      </div>
    </div>
  );
}
