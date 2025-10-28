"use client";

import { useState } from "react";

export default function AIModelVisualization() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      title: "Input: Text Prompt",
      description: "User enters: 'A cyberpunk city at sunset'",
      visual: "💬",
      details: "The journey begins with a natural language description of the desired image."
    },
    {
      title: "Text Encoding",
      description: "Text converted to mathematical embeddings",
      visual: "🔢",
      details: "The prompt is converted into a high-dimensional vector that captures semantic meaning."
    },
    {
      title: "Diffusion Process",
      description: "Starting from random noise, gradually removing noise",
      visual: "🌊",
      details: "The model iteratively denoises random pixels, guided by the text embedding and learned patterns."
    },
    {
      title: "Pattern Application",
      description: "Applying learned artistic patterns from training data",
      visual: "🎨",
      details: "This is where training data influences output—the model applies patterns learned from billions of images."
    },
    {
      title: "Output: Generated Image",
      description: "Final AI-generated artwork",
      visual: "🖼️",
      details: "The result is a new image that matches the prompt, built from learned patterns."
    }
  ];

  return (
    <div className="bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 p-8 rounded-xl">
      <h3 className="text-2xl font-bold mb-6 text-center">The AI Art Generation Pipeline</h3>

      {/* Visual Steps */}
      <div className="flex justify-between items-center mb-8 relative">
        {/* Progress line */}
        <div className="absolute top-8 left-0 right-0 h-1 bg-gray-300 dark:bg-gray-700 -z-10" />
        <div
          className="absolute top-8 left-0 h-1 bg-purple-600 -z-10 transition-all duration-500"
          style={{ width: `${(activeStep / (steps.length - 1)) * 100}%` }}
        />

        {steps.map((step, index) => (
          <button
            key={index}
            onClick={() => setActiveStep(index)}
            className={`flex flex-col items-center transition-all ${
              activeStep === index ? "scale-110" : "scale-100 opacity-60"
            }`}
          >
            <div
              className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl transition-colors ${
                activeStep === index
                  ? "bg-purple-600 text-white"
                  : "bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-700"
              }`}
            >
              {step.visual}
            </div>
            <div className="text-xs mt-2 text-center max-w-[80px] font-medium">
              Step {index + 1}
            </div>
          </button>
        ))}
      </div>

      {/* Active Step Details */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg">
        <h4 className="text-xl font-bold mb-2">{steps[activeStep].title}</h4>
        <p className="text-purple-600 dark:text-purple-400 mb-3 font-medium">
          {steps[activeStep].description}
        </p>
        <p className="text-gray-700 dark:text-gray-300">{steps[activeStep].details}</p>

        {activeStep === 3 && (
          <div className="mt-4 p-4 bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-500 rounded">
            <p className="text-sm text-yellow-900 dark:text-yellow-200">
              <strong>⚠️ Attribution Issue:</strong> At this step, the model uses patterns
              learned from millions of artworks, but there's no mechanism to credit or
              compensate the original artists whose work contributed to these patterns.
            </p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex justify-between mt-6">
        <button
          onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
          disabled={activeStep === 0}
          className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded disabled:opacity-30 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
        >
          ← Previous
        </button>
        <button
          onClick={() => setActiveStep(Math.min(steps.length - 1, activeStep + 1))}
          disabled={activeStep === steps.length - 1}
          className="px-4 py-2 bg-purple-600 text-white rounded disabled:opacity-30 hover:bg-purple-700 transition-colors"
        >
          Next →
        </button>
      </div>
    </div>
  );
}
