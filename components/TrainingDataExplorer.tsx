"use client";

import { useState } from "react";

export default function TrainingDataExplorer() {
  const [selectedDataset, setSelectedDataset] = useState("laion");

  const datasets = {
    laion: {
      name: "LAION-5B",
      size: "5.85 billion",
      description: "One of the largest publicly available image-text datasets",
      sources: ["Web scraping", "Common Crawl"],
      concerns: [
        "Contains copyrighted artworks without permission",
        "Includes artist portfolios from ArtStation, DeviantArt",
        "No opt-out mechanism for artists",
        "Used to train Stable Diffusion"
      ],
      stats: {
        images: "5.85B",
        artists: "~1M+",
        consent: "0%"
      }
    },
    midjourney: {
      name: "Midjourney Dataset",
      size: "~650 million (estimated)",
      description: "Proprietary dataset used by Midjourney",
      sources: ["Internet scraping", "Undisclosed sources"],
      concerns: [
        "Training data sources not publicly disclosed",
        "Known to include copyrighted artwork",
        "No transparency about which artists' work is included",
        "Generates art in specific artist styles"
      ],
      stats: {
        images: "~650M",
        artists: "Unknown",
        consent: "Unknown"
      }
    },
    dalle: {
      name: "DALL-E Dataset",
      size: "~250 million (estimated)",
      description: "OpenAI's proprietary dataset",
      sources: ["Internet images", "Licensed content (some)", "Shutterstock partnership"],
      concerns: [
        "Limited transparency about training data",
        "Some licensed content mixed with scraped data",
        "Still includes uncompensated artist work",
        "Better filtering than competitors but not perfect"
      ],
      stats: {
        images: "~250M",
        artists: "Unknown",
        consent: "Partial"
      }
    }
  };

  const currentDataset = datasets[selectedDataset as keyof typeof datasets];

  return (
    <div className="bg-white dark:bg-gray-800 p-8 rounded-xl border border-gray-200 dark:border-gray-700">
      <h3 className="text-2xl font-bold mb-6">Training Data Explorer</h3>

      {/* Dataset Selector */}
      <div className="flex gap-4 mb-8">
        {Object.entries(datasets).map(([key, dataset]) => (
          <button
            key={key}
            onClick={() => setSelectedDataset(key)}
            className={`flex-1 p-4 rounded-lg border-2 transition-all ${
              selectedDataset === key
                ? "border-purple-600 bg-purple-50 dark:bg-purple-900/20"
                : "border-gray-200 dark:border-gray-700 hover:border-gray-300"
            }`}
          >
            <div className="font-bold">{dataset.name}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">{dataset.size} images</div>
          </button>
        ))}
      </div>

      {/* Dataset Details */}
      <div className="space-y-6">
        <div>
          <h4 className="text-lg font-bold mb-2">Overview</h4>
          <p className="text-gray-700 dark:text-gray-300">{currentDataset.description}</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-center">
            <div className="text-2xl font-bold text-blue-600">{currentDataset.stats.images}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Total Images</div>
          </div>
          <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg text-center">
            <div className="text-2xl font-bold text-purple-600">{currentDataset.stats.artists}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Artists Affected</div>
          </div>
          <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg text-center">
            <div className="text-2xl font-bold text-red-600">{currentDataset.stats.consent}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Gave Consent</div>
          </div>
        </div>

        {/* Sources */}
        <div>
          <h4 className="text-lg font-bold mb-2">Data Sources</h4>
          <div className="flex flex-wrap gap-2">
            {currentDataset.sources.map((source, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-full text-sm"
              >
                {source}
              </span>
            ))}
          </div>
        </div>

        {/* Concerns */}
        <div>
          <h4 className="text-lg font-bold mb-2">Key Concerns</h4>
          <ul className="space-y-2">
            {currentDataset.concerns.map((concern, index) => (
              <li key={index} className="flex items-start">
                <span className="text-red-500 mr-2 mt-1">⚠</span>
                <span className="text-gray-700 dark:text-gray-300">{concern}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Visual Representation */}
        <div className="p-6 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg">
          <h4 className="text-lg font-bold mb-4">Data Composition Estimate</h4>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Professional Artwork</span>
                <span className="font-bold">30%</span>
              </div>
              <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div className="h-full bg-purple-600" style={{ width: "30%" }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Stock Photos</span>
                <span className="font-bold">25%</span>
              </div>
              <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div className="h-full bg-blue-600" style={{ width: "25%" }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Social Media Content</span>
                <span className="font-bold">20%</span>
              </div>
              <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div className="h-full bg-pink-600" style={{ width: "20%" }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Product Images</span>
                <span className="font-bold">15%</span>
              </div>
              <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div className="h-full bg-green-600" style={{ width: "15%" }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Other</span>
                <span className="font-bold">10%</span>
              </div>
              <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div className="h-full bg-gray-600" style={{ width: "10%" }} />
              </div>
            </div>
          </div>
          <p className="text-xs text-gray-600 dark:text-gray-400 mt-4">
            * These are estimated proportions based on available research and may vary by specific dataset
          </p>
        </div>
      </div>
    </div>
  );
}
