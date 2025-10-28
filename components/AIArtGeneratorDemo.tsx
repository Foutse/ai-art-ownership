"use client";

import { useState } from "react";

export default function AIArtGeneratorDemo() {
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);
  const [attributionData, setAttributionData] = useState<any>(null);

  const examplePrompts = [
    "A cyberpunk city at sunset",
    "Fantasy dragon in Greg Rutkowski style",
    "Portrait in anime style",
    "Sci-fi spaceship concept art",
  ];

  const handleGenerate = async () => {
    if (!prompt) return;

    setIsGenerating(true);
    setGenerated(false);

    // Simulate AI generation delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Simulate attribution tracking
    const mockAttributionData = {
      trainingImagesUsed: Math.floor(Math.random() * 500) + 100,
      topInfluences: [
        { artist: "Unknown Artist 1", similarity: 34, source: "ArtStation" },
        { artist: "Unknown Artist 2", similarity: 28, source: "DeviantArt" },
        { artist: "Unknown Artist 3", similarity: 19, source: "Pinterest" },
        { artist: "Unknown Artist 4", similarity: 12, source: "Web Scrape" },
        { artist: "Unknown Artist 5", similarity: 7, source: "Unknown" },
      ],
      styleDetected: prompt.toLowerCase().includes("style") ? "Yes" : "No",
      copyrightedContent: Math.random() > 0.3 ? "Likely" : "Possible",
    };

    setAttributionData(mockAttributionData);
    setIsGenerating(false);
    setGenerated(true);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8">
      <h3 className="text-2xl font-bold mb-4">AI Art Generator Demo</h3>
      <p className="text-gray-600 dark:text-gray-400 mb-6">
        This demo simulates AI art generation and shows what attribution tracking could look like.
        Note: No real AI is being used here—this is a prototype to demonstrate the concept.
      </p>

      {/* Prompt Input */}
      <div className="mb-6">
        <label className="block font-semibold mb-2">Enter your prompt:</label>
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Describe the image you want to generate..."
          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 focus:ring-2 focus:ring-purple-600 focus:border-transparent"
          onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
        />
      </div>

      {/* Example Prompts */}
      <div className="mb-6">
        <div className="text-sm font-semibold mb-2">Try these examples:</div>
        <div className="flex flex-wrap gap-2">
          {examplePrompts.map((example, index) => (
            <button
              key={index}
              onClick={() => setPrompt(example)}
              className="px-3 py-1 text-sm bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-full transition-colors"
            >
              {example}
            </button>
          ))}
        </div>
      </div>

      {/* Generate Button */}
      <button
        onClick={handleGenerate}
        disabled={!prompt || isGenerating}
        className="w-full px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors mb-6"
      >
        {isGenerating ? "Generating..." : "Generate Image"}
      </button>

      {/* Loading State */}
      {isGenerating && (
        <div className="mb-6 p-6 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
          <div className="flex items-center justify-center space-x-3">
            <div className="w-3 h-3 bg-purple-600 rounded-full animate-bounce" style={{ animationDelay: "0s" }} />
            <div className="w-3 h-3 bg-purple-600 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }} />
            <div className="w-3 h-3 bg-purple-600 rounded-full animate-bounce" style={{ animationDelay: "0.4s" }} />
          </div>
          <p className="text-center mt-4 text-gray-700 dark:text-gray-300">
            Analyzing prompt and applying learned patterns...
          </p>
        </div>
      )}

      {/* Generated Result */}
      {generated && attributionData && (
        <div className="space-y-6">
          {/* Mock Generated Image */}
          <div className="aspect-video bg-gradient-to-br from-purple-300 via-pink-300 to-blue-300 dark:from-purple-700 dark:via-pink-700 dark:to-blue-700 rounded-lg flex items-center justify-center border-2 border-gray-300 dark:border-gray-600">
            <div className="text-center p-8">
              <div className="text-6xl mb-4">🎨</div>
              <p className="text-lg font-semibold text-gray-800 dark:text-gray-200">
                Generated: "{prompt}"
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                (Simulated AI-generated image)
              </p>
            </div>
          </div>

          {/* Attribution Tracking Panel */}
          <div className="p-6 bg-yellow-50 dark:bg-yellow-900/20 border-2 border-yellow-400 dark:border-yellow-600 rounded-lg">
            <h4 className="text-xl font-bold mb-4 flex items-center">
              <span className="text-2xl mr-2">⚠️</span>
              Attribution Analysis (What Current AI Models Don't Show You)
            </h4>

            <div className="space-y-4">
              {/* Training Images Used */}
              <div>
                <div className="font-semibold mb-2">Training Images Analyzed:</div>
                <div className="text-3xl font-bold text-purple-600">
                  {attributionData.trainingImagesUsed.toLocaleString()}
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  images from the training dataset were referenced to generate this output
                </p>
              </div>

              {/* Top Influences */}
              <div>
                <div className="font-semibold mb-3">Top Artistic Influences Detected:</div>
                <div className="space-y-2">
                  {attributionData.topInfluences.map((influence: any, index: number) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded border border-gray-200 dark:border-gray-700">
                      <div className="flex-1">
                        <div className="font-medium">{influence.artist}</div>
                        <div className="text-xs text-gray-500">Source: {influence.source}</div>
                      </div>
                      <div className="flex items-center">
                        <div className="w-32 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden mr-2">
                          <div
                            className="h-full bg-gradient-to-r from-purple-600 to-pink-600"
                            style={{ width: `${influence.similarity}%` }}
                          />
                        </div>
                        <span className="text-sm font-bold">{influence.similarity}%</span>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">
                  * In reality, current AI models cannot provide this attribution data
                </p>
              </div>

              {/* Copyright Warning */}
              <div className="p-4 bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 rounded">
                <div className="font-semibold text-red-900 dark:text-red-200 mb-1">
                  Copyright Risk: {attributionData.copyrightedContent}
                </div>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  This generation likely used patterns learned from copyrighted artworks.
                  Artists whose work influenced this output received no attribution or compensation.
                </p>
              </div>

              {/* The Problem Explanation */}
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded">
                <h5 className="font-bold mb-2">Why This Matters:</h5>
                <ul className="text-sm space-y-1 text-gray-700 dark:text-gray-300">
                  <li>• Current AI models don't track or credit source artists</li>
                  <li>• No compensation system exists for artists whose work was used in training</li>
                  <li>• Users generating AI art have no way to know whose work they're building upon</li>
                  <li>• This demo shows what ethical AI attribution could look like</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-4">
            <button
              onClick={() => {
                setGenerated(false);
                setPrompt("");
                setAttributionData(null);
              }}
              className="flex-1 px-4 py-2 border-2 border-purple-600 text-purple-600 rounded-lg font-semibold hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-colors"
            >
              Generate Another
            </button>
            <button
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              onClick={() => alert("In a real system, this would show which artists to credit and compensate!")}
            >
              View Full Attribution Report
            </button>
          </div>
        </div>
      )}

      {/* Educational Note */}
      {!generated && !isGenerating && (
        <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700">
          <h4 className="font-bold mb-2">How This Demo Works:</h4>
          <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">
            This is a <strong>simulation</strong> to demonstrate what an ethical AI art system with
            attribution tracking could look like. Real AI models like Stable Diffusion and DALL-E:
          </p>
          <ul className="text-sm space-y-1 text-gray-600 dark:text-gray-400">
            <li>✗ Don't show which training images influenced outputs</li>
            <li>✗ Don't track or credit source artists</li>
            <li>✗ Don't provide compensation mechanisms</li>
            <li>✗ Don't warn about potential copyright issues</li>
          </ul>
        </div>
      )}
    </div>
  );
}
