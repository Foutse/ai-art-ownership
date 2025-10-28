"use client";

import { useState } from "react";

export default function StyleReplicationDemo() {
  const [selectedArtist, setSelectedArtist] = useState("rutkowski");
  const [showComparison, setShowComparison] = useState(false);

  const artists = {
    rutkowski: {
      name: "Greg Rutkowski",
      specialty: "Fantasy Digital Art",
      promptCount: "93,000+",
      impact: "Extreme",
      description: "Polish digital artist known for detailed fantasy landscapes and characters",
      originalStyle: ["Rich atmospheric lighting", "Epic fantasy themes", "Detailed environments", "Cinematic composition"],
      aiReplication: "AI can now generate images 'in the style of Greg Rutkowski' that closely mimic his distinctive lighting and composition",
      quote: "It's been just a month. What about in a year? I probably won't be able to find my work out there because [the internet] will be flooded with AI art.",
    },
    ortiz: {
      name: "Karla Ortiz",
      specialty: "Concept Art",
      promptCount: "12,000+",
      impact: "High",
      description: "Professional concept artist for films and games (Dr. Strange, Annihilation)",
      originalStyle: ["Character design", "Creature concepts", "Dramatic poses", "Film industry quality"],
      aiReplication: "Her distinctive character design style can be replicated by AI, potentially undercutting her professional commissions",
      quote: "There is no consent, there's no transparency, there's no control over how our work is being used.",
    },
    loish: {
      name: "Loish (Lois van Baarle)",
      specialty: "Character Illustration",
      promptCount: "8,500+",
      impact: "High",
      description: "Dutch illustrator known for expressive female characters with distinctive style",
      originalStyle: ["Soft color palettes", "Flowing hair and fabric", "Expressive eyes", "Watercolor-like texture"],
      aiReplication: "Her instantly recognizable style has been heavily replicated, with users generating 'loish-style' portraits",
      quote: "It feels invasive in a way. Like someone is following you around with a camera.",
    }
  };

  const currentArtist = artists[selectedArtist as keyof typeof artists];

  return (
    <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 p-8 rounded-xl">
      <h3 className="text-2xl font-bold mb-6">Style Replication Explorer</h3>
      <p className="text-gray-700 dark:text-gray-300 mb-6">
        See how AI models can replicate specific artist styles without consent or attribution
      </p>

      {/* Artist Selector */}
      <div className="grid md:grid-cols-3 gap-4 mb-8">
        {Object.entries(artists).map(([key, artist]) => (
          <button
            key={key}
            onClick={() => setSelectedArtist(key)}
            className={`p-4 rounded-lg border-2 transition-all text-left ${
              selectedArtist === key
                ? "border-purple-600 bg-white dark:bg-gray-800"
                : "border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50 hover:border-gray-300"
            }`}
          >
            <div className="font-bold">{artist.name}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">{artist.specialty}</div>
            <div className="text-xs mt-2 text-purple-600 dark:text-purple-400">
              {artist.promptCount} AI prompts
            </div>
          </button>
        ))}
      </div>

      {/* Artist Details */}
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 mb-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h4 className="text-2xl font-bold">{currentArtist.name}</h4>
            <p className="text-gray-600 dark:text-gray-400">{currentArtist.description}</p>
          </div>
          <div className={`px-4 py-2 rounded-full text-sm font-bold ${
            currentArtist.impact === "Extreme"
              ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300"
              : "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300"
          }`}>
            {currentArtist.impact} Impact
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded">
            <div className="text-sm text-gray-600 dark:text-gray-400">AI Prompts Using Style</div>
            <div className="text-2xl font-bold text-purple-600">{currentArtist.promptCount}</div>
          </div>
          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded">
            <div className="text-sm text-gray-600 dark:text-gray-400">Specialty</div>
            <div className="text-lg font-bold text-blue-600">{currentArtist.specialty}</div>
          </div>
        </div>

        {/* Original Style Characteristics */}
        <div className="mb-6">
          <h5 className="font-bold mb-3">Original Style Characteristics:</h5>
          <div className="grid grid-cols-2 gap-2">
            {currentArtist.originalStyle.map((trait, index) => (
              <div key={index} className="flex items-center p-2 bg-green-50 dark:bg-green-900/20 rounded">
                <span className="text-green-600 mr-2">✓</span>
                <span className="text-sm">{trait}</span>
              </div>
            ))}
          </div>
        </div>

        {/* AI Replication Issue */}
        <div className="p-4 bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 rounded mb-4">
          <h5 className="font-bold text-red-900 dark:text-red-200 mb-2">The Problem:</h5>
          <p className="text-gray-800 dark:text-gray-200 text-sm">{currentArtist.aiReplication}</p>
        </div>

        {/* Artist Quote */}
        <div className="p-4 bg-gray-50 dark:bg-gray-900/50 rounded italic border-l-4 border-gray-400">
          <p className="text-gray-700 dark:text-gray-300">"{currentArtist.quote}"</p>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">— {currentArtist.name}</p>
        </div>
      </div>

      {/* Interactive Demo */}
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
        <h4 className="text-xl font-bold mb-4">How It Works</h4>

        <div className="space-y-4">
          <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded font-mono text-sm">
            <span className="text-gray-500">User Prompt:</span>
            <br />
            <span className="text-purple-600">"A fantasy warrior in the style of {currentArtist.name}"</span>
          </div>

          <div className="flex items-center justify-center py-4">
            <div className="text-4xl">⬇️</div>
          </div>

          <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded">
            <div className="font-bold mb-2">AI Model Output:</div>
            <div className="aspect-video bg-gradient-to-br from-purple-200 to-blue-200 dark:from-purple-800 to-blue-800 rounded flex items-center justify-center">
              <div className="text-center p-8">
                <div className="text-6xl mb-4">🎨</div>
                <p className="text-gray-700 dark:text-gray-300">
                  AI-generated image that mimics {currentArtist.name}'s distinctive style
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                  (No attribution, no compensation to original artist)
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={() => setShowComparison(!showComparison)}
            className="w-full px-4 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-semibold"
          >
            {showComparison ? "Hide" : "Show"} Attribution Gap Analysis
          </button>

          {showComparison && (
            <div className="mt-4 p-6 bg-yellow-50 dark:bg-yellow-900/20 border-2 border-yellow-400 dark:border-yellow-600 rounded-lg">
              <h5 className="font-bold mb-4">The Attribution Gap:</h5>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h6 className="font-bold text-green-700 dark:text-green-400 mb-2">
                    Traditional Commissioned Art
                  </h6>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2">✓</span>
                      <span>Artist credited</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2">✓</span>
                      <span>Artist compensated</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2">✓</span>
                      <span>Copyright belongs to artist</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2">✓</span>
                      <span>Artist controls usage</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h6 className="font-bold text-red-700 dark:text-red-400 mb-2">
                    AI Style Replication
                  </h6>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start">
                      <span className="text-red-600 mr-2">✗</span>
                      <span>No credit to original artist</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-600 mr-2">✗</span>
                      <span>No compensation</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-600 mr-2">✗</span>
                      <span>Unclear copyright status</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-600 mr-2">✗</span>
                      <span>Artist has no control</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
