"use client";

import { useState } from "react";

interface CaseStudy {
  title: string;
  category: string;
  date: string;
  status: string;
  summary: string;
  details: string[];
  impact: {
    economic: string;
    reputation: string;
    legal: string;
  };
  outcome: string;
  lessons: string[];
}

export default function CaseStudyCard({ study }: { study: CaseStudy }) {
  const [expanded, setExpanded] = useState(false);

  const statusColors = {
    "Ongoing": "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-200",
    "Decided": "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200",
    "Success": "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200",
    "Resolved": "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200",
  };

  const categoryIcons = {
    "Legal Case": "⚖️",
    "Artist Impact": "🎨",
    "Corporate Controversy": "🏢",
    "Artist Advocacy": "✊",
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-lg transition-shadow">
      {/* Header */}
      <div className="p-6 border-b border-gray-200 dark:border-gray-700">
        <div className="flex justify-between items-start mb-3">
          <div className="flex items-start flex-1">
            <span className="text-3xl mr-3">
              {categoryIcons[study.category as keyof typeof categoryIcons]}
            </span>
            <div className="flex-1">
              <h3 className="text-2xl font-bold mb-2">{study.title}</h3>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-200 rounded-full text-sm font-semibold">
                  {study.category}
                </span>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  statusColors[study.status as keyof typeof statusColors] || statusColors["Ongoing"]
                }`}>
                  {study.status}
                </span>
                <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-full text-sm">
                  {study.date}
                </span>
              </div>
            </div>
          </div>
        </div>

        <p className="text-gray-700 dark:text-gray-300 text-lg">{study.summary}</p>
      </div>

      {/* Expandable Content */}
      {!expanded ? (
        <div className="p-6">
          <button
            onClick={() => setExpanded(true)}
            className="w-full px-4 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-colors"
          >
            Read Full Case Study →
          </button>
        </div>
      ) : (
        <div className="p-6 space-y-6">
          {/* Details */}
          <div>
            <h4 className="text-xl font-bold mb-3">Case Details</h4>
            <ul className="space-y-2">
              {study.details.map((detail, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-purple-600 mr-2 mt-1">•</span>
                  <span className="text-gray-700 dark:text-gray-300">{detail}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Impact Analysis */}
          <div>
            <h4 className="text-xl font-bold mb-3">Impact Analysis</h4>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <h5 className="font-bold mb-2 text-blue-800 dark:text-blue-200">💰 Economic</h5>
                <p className="text-sm text-gray-700 dark:text-gray-300">{study.impact.economic}</p>
              </div>
              <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                <h5 className="font-bold mb-2 text-purple-800 dark:text-purple-200">📢 Reputation</h5>
                <p className="text-sm text-gray-700 dark:text-gray-300">{study.impact.reputation}</p>
              </div>
              <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <h5 className="font-bold mb-2 text-green-800 dark:text-green-200">⚖️ Legal</h5>
                <p className="text-sm text-gray-700 dark:text-gray-300">{study.impact.legal}</p>
              </div>
            </div>
          </div>

          {/* Outcome */}
          <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
            <h4 className="font-bold mb-2">Outcome</h4>
            <p className="text-gray-700 dark:text-gray-300">{study.outcome}</p>
          </div>

          {/* Lessons Learned */}
          <div>
            <h4 className="text-xl font-bold mb-3">Lessons Learned</h4>
            <div className="grid md:grid-cols-2 gap-3">
              {study.lessons.map((lesson, index) => (
                <div key={index} className="p-3 bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-500 rounded">
                  <p className="text-sm text-gray-700 dark:text-gray-300">{lesson}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Collapse Button */}
          <button
            onClick={() => setExpanded(false)}
            className="w-full px-4 py-3 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
          >
            Collapse ↑
          </button>
        </div>
      )}
    </div>
  );
}
