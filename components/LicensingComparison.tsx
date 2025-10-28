"use client";

import { useState } from "react";

export default function LicensingComparison() {
  const [selectedModel, setSelectedModel] = useState<"traditional" | "ai" | "proposed">("traditional");

  const models = {
    traditional: {
      name: "Traditional Licensing",
      description: "How art licensing has worked for decades",
      features: [
        { name: "Direct negotiation", value: "Artist ↔ Client", positive: true },
        { name: "Clear attribution", value: "Always credited", positive: true },
        { name: "Payment", value: "One-time or royalty", positive: true },
        { name: "Usage rights", value: "Explicitly defined", positive: true },
        { name: "Enforcement", value: "Legal system", positive: true },
        { name: "Scalability", value: "Low - manual process", positive: false }
      ],
      example: {
        scenario: "Film studio wants concept art",
        process: [
          "Studio contacts artist",
          "Negotiate terms and payment",
          "Sign licensing agreement",
          "Artist creates work",
          "Studio pays agreed fee",
          "Artist credited in film"
        ],
        result: "Artist receives ~$500-$5000 per piece + credit"
      }
    },
    ai: {
      name: "Current AI Licensing Reality",
      description: "How AI companies currently handle artist work",
      features: [
        { name: "Artist consent", value: "Not required", positive: false },
        { name: "Attribution", value: "None", positive: false },
        { name: "Payment", value: "None", positive: false },
        { name: "Usage rights", value: "Claimed as fair use", positive: false },
        { name: "Enforcement", value: "Difficult/expensive", positive: false },
        { name: "Scalability", value: "Unlimited - automated", positive: true }
      ],
      example: {
        scenario: "AI company trains model on artist work",
        process: [
          "Scrape artwork from internet",
          "Include in training dataset",
          "Train AI model",
          "Users generate art in artist's style",
          "No payment to original artist",
          "No attribution to original artist"
        ],
        result: "Artist receives $0, loses potential income"
      }
    },
    proposed: {
      name: "Proposed: Blockchain Licensing",
      description: "How it could work with smart contracts",
      features: [
        { name: "Artist consent", value: "Opt-in system", positive: true },
        { name: "Attribution", value: "Automatic tracking", positive: true },
        { name: "Payment", value: "Automatic distribution", positive: true },
        { name: "Usage rights", value: "Defined in smart contract", positive: true },
        { name: "Enforcement", value: "Automated", positive: true },
        { name: "Scalability", value: "High - automated", positive: true }
      ],
      example: {
        scenario: "AI company trains model with smart contracts",
        process: [
          "AI company purchases training licenses",
          "Artists opt-in and set rates",
          "Automatic payment on license purchase",
          "AI generates with attribution tracking",
          "When AI art sells, royalties distributed",
          "Artists credited automatically"
        ],
        result: "Artists receive micropayments per use + royalties"
      }
    }
  };

  const currentModel = models[selectedModel];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8">
      <h3 className="text-2xl font-bold mb-6">Licensing Models Comparison</h3>

      {/* Model Selector */}
      <div className="grid md:grid-cols-3 gap-4 mb-8">
        {(Object.keys(models) as Array<keyof typeof models>).map((key) => (
          <button
            key={key}
            onClick={() => setSelectedModel(key)}
            className={`p-4 rounded-lg border-2 transition-all text-left ${
              selectedModel === key
                ? "border-purple-600 bg-purple-50 dark:bg-purple-900/20"
                : "border-gray-200 dark:border-gray-700 hover:border-gray-300"
            }`}
          >
            <div className="font-bold text-lg mb-1">{models[key].name}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">{models[key].description}</div>
          </button>
        ))}
      </div>

      {/* Model Details */}
      <div className="space-y-6">
        {/* Features Comparison */}
        <div>
          <h4 className="text-xl font-bold mb-4">Key Features</h4>
          <div className="space-y-2">
            {currentModel.features.map((feature, index) => (
              <div
                key={index}
                className={`flex items-center justify-between p-4 rounded-lg ${
                  feature.positive
                    ? "bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800"
                    : "bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800"
                }`}
              >
                <div className="flex items-center">
                  <span className="text-2xl mr-3">
                    {feature.positive ? "✓" : "✗"}
                  </span>
                  <span className="font-semibold">{feature.name}</span>
                </div>
                <span className={`font-medium ${
                  feature.positive ? "text-green-700 dark:text-green-300" : "text-red-700 dark:text-red-300"
                }`}>
                  {feature.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Example Scenario */}
        <div className="p-6 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg">
          <h4 className="text-xl font-bold mb-3">Example Scenario</h4>
          <div className="p-4 bg-white dark:bg-gray-800 rounded-lg mb-4">
            <div className="font-semibold mb-2">{currentModel.example.scenario}</div>
            <div className="space-y-2">
              {currentModel.example.process.map((step, index) => (
                <div key={index} className="flex items-start">
                  <span className="text-purple-600 font-bold mr-2">{index + 1}.</span>
                  <span className="text-gray-700 dark:text-gray-300">{step}</span>
                </div>
              ))}
            </div>
          </div>
          <div className={`p-4 rounded-lg font-semibold ${
            selectedModel === "ai"
              ? "bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-200"
              : "bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200"
          }`}>
            Result: {currentModel.example.result}
          </div>
        </div>

        {/* Comparison Table */}
        {selectedModel === "proposed" && (
          <div className="overflow-x-auto">
            <h4 className="text-xl font-bold mb-4">Side-by-Side Comparison</h4>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b-2 border-gray-300 dark:border-gray-700">
                  <th className="text-left p-3">Feature</th>
                  <th className="text-center p-3">Traditional</th>
                  <th className="text-center p-3">Current AI</th>
                  <th className="text-center p-3">Proposed</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-200 dark:border-gray-800">
                  <td className="p-3 font-medium">Artist Consent</td>
                  <td className="text-center p-3">
                    <span className="text-2xl">✓</span>
                  </td>
                  <td className="text-center p-3">
                    <span className="text-2xl text-red-600">✗</span>
                  </td>
                  <td className="text-center p-3">
                    <span className="text-2xl text-green-600">✓</span>
                  </td>
                </tr>
                <tr className="border-b border-gray-200 dark:border-gray-800">
                  <td className="p-3 font-medium">Attribution</td>
                  <td className="text-center p-3">
                    <span className="text-2xl">✓</span>
                  </td>
                  <td className="text-center p-3">
                    <span className="text-2xl text-red-600">✗</span>
                  </td>
                  <td className="text-center p-3">
                    <span className="text-2xl text-green-600">✓</span>
                  </td>
                </tr>
                <tr className="border-b border-gray-200 dark:border-gray-800">
                  <td className="p-3 font-medium">Compensation</td>
                  <td className="text-center p-3">
                    <span className="text-2xl">✓</span>
                  </td>
                  <td className="text-center p-3">
                    <span className="text-2xl text-red-600">✗</span>
                  </td>
                  <td className="text-center p-3">
                    <span className="text-2xl text-green-600">✓</span>
                  </td>
                </tr>
                <tr className="border-b border-gray-200 dark:border-gray-800">
                  <td className="p-3 font-medium">Scalability</td>
                  <td className="text-center p-3">
                    <span className="text-sm">Low</span>
                  </td>
                  <td className="text-center p-3">
                    <span className="text-sm text-green-600">High</span>
                  </td>
                  <td className="text-center p-3">
                    <span className="text-sm text-green-600">High</span>
                  </td>
                </tr>
                <tr>
                  <td className="p-3 font-medium">Automation</td>
                  <td className="text-center p-3">
                    <span className="text-sm text-red-600">Manual</span>
                  </td>
                  <td className="text-center p-3">
                    <span className="text-sm text-green-600">Automated</span>
                  </td>
                  <td className="text-center p-3">
                    <span className="text-sm text-green-600">Automated</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
