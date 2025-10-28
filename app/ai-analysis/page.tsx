import AIModelVisualization from "@/components/AIModelVisualization";
import TrainingDataExplorer from "@/components/TrainingDataExplorer";
import StyleReplicationDemo from "@/components/StyleReplicationDemo";

export default function AIAnalysisPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-5xl font-bold mb-6">AI Model Analysis</h1>
      <p className="text-xl text-gray-600 dark:text-gray-400 mb-12">
        Understanding how AI art generation works and why it creates ownership challenges
      </p>

      {/* Section 1: How AI Art Models Work */}
      <section className="mb-20">
        <h2 className="text-3xl font-bold mb-8">How AI Art Models Work</h2>

        <div className="prose dark:prose-invert max-w-none mb-8">
          <p className="text-lg text-gray-700 dark:text-gray-300">
            Modern AI art generators use a technique called <strong>diffusion models</strong>. These models
            learn to reverse a noise-adding process, essentially learning to "denoise" random pixels into
            coherent images based on text descriptions.
          </p>
        </div>

        <AIModelVisualization />

        <div className="grid md:grid-cols-3 gap-6 mt-8">
          <div className="p-6 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <h3 className="text-xl font-bold mb-3">1. Training Phase</h3>
            <p className="text-gray-700 dark:text-gray-300">
              Models are trained on billions of image-text pairs scraped from the internet.
              This includes artwork from artists who never consented to their work being used.
            </p>
          </div>
          <div className="p-6 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
            <h3 className="text-xl font-bold mb-3">2. Pattern Learning</h3>
            <p className="text-gray-700 dark:text-gray-300">
              The AI learns statistical patterns: what "cyberpunk" looks like, how shadows work,
              what defines "Studio Ghibli style"—essentially compressing artistic knowledge.
            </p>
          </div>
          <div className="p-6 bg-pink-50 dark:bg-pink-900/20 rounded-lg">
            <h3 className="text-xl font-bold mb-3">3. Generation Phase</h3>
            <p className="text-gray-700 dark:text-gray-300">
              When you prompt the AI, it generates new images using learned patterns.
              It's not copy-paste, but it's built on artists' creative labor.
            </p>
          </div>
        </div>
      </section>

      {/* Section 2: Training Data Issues */}
      <section className="mb-20">
        <h2 className="text-3xl font-bold mb-8">The Training Data Problem</h2>

        <div className="mb-8 p-6 bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 rounded">
          <h3 className="text-xl font-bold mb-2 text-red-900 dark:text-red-200">Key Issue</h3>
          <p className="text-gray-800 dark:text-gray-200">
            Major AI models were trained on datasets containing millions of copyrighted artworks
            without permission or compensation to the original artists.
          </p>
        </div>

        <TrainingDataExplorer />

        <div className="mt-8 grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">Common Training Datasets</h3>
            <ul className="space-y-4">
              <li className="p-4 border border-gray-200 dark:border-gray-800 rounded">
                <strong>LAION-5B</strong>: 5.85 billion image-text pairs from the web
              </li>
              <li className="p-4 border border-gray-200 dark:border-gray-800 rounded">
                <strong>Conceptual Captions</strong>: 3.3 million images from the internet
              </li>
              <li className="p-4 border border-gray-200 dark:border-gray-800 rounded">
                <strong>ImageNet</strong>: 14 million labeled images
              </li>
              <li className="p-4 border border-gray-200 dark:border-gray-800 rounded">
                <strong>Artist portfolios</strong>: ArtStation, DeviantArt, Pinterest, etc.
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-4">Problems with This Approach</h3>
            <ul className="space-y-4 text-gray-700 dark:text-gray-300">
              <li className="flex items-start">
                <span className="text-red-500 mr-2">✗</span>
                <span>No consent from artists whose work was used</span>
              </li>
              <li className="flex items-start">
                <span className="text-red-500 mr-2">✗</span>
                <span>No compensation or attribution mechanisms</span>
              </li>
              <li className="flex items-start">
                <span className="text-red-500 mr-2">✗</span>
                <span>Unclear if this constitutes "fair use"</span>
              </li>
              <li className="flex items-start">
                <span className="text-red-500 mr-2">✗</span>
                <span>Models can reproduce specific artistic styles</span>
              </li>
              <li className="flex items-start">
                <span className="text-red-500 mr-2">✗</span>
                <span>Economic impact on artists whose styles are replicated</span>
              </li>
              <li className="flex items-start">
                <span className="text-red-500 mr-2">✗</span>
                <span>No way to "opt out" after training is complete</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section 3: Style Replication */}
      <section className="mb-20" id="demo">
        <h2 className="text-3xl font-bold mb-8">Style Replication: The Attribution Challenge</h2>

        <div className="prose dark:prose-invert max-w-none mb-8">
          <p className="text-lg text-gray-700 dark:text-gray-300">
            One of the most controversial aspects of AI art is its ability to replicate
            specific artist styles. Users can prompt AI with "in the style of [Artist Name]"
            and receive artwork that mimics that artist's distinctive techniques—without
            any attribution or compensation.
          </p>
        </div>

        <StyleReplicationDemo />

        <div className="mt-8 p-8 bg-gray-50 dark:bg-gray-900 rounded-xl">
          <h3 className="text-2xl font-bold mb-4">Real-World Examples</h3>
          <div className="space-y-4">
            <div className="p-4 border-l-4 border-purple-500 bg-white dark:bg-gray-800 rounded">
              <strong className="text-purple-600">Greg Rutkowski Case</strong>
              <p className="mt-2 text-gray-700 dark:text-gray-300">
                Polish digital artist whose name appeared in over 93,000 AI art prompts on Stable Diffusion
                in just one month. His distinctive fantasy art style was being replicated without permission.
              </p>
            </div>
            <div className="p-4 border-l-4 border-blue-500 bg-white dark:bg-gray-800 rounded">
              <strong className="text-blue-600">Karla Ortiz & Other Artists</strong>
              <p className="mt-2 text-gray-700 dark:text-gray-300">
                Professional concept artists discovered their work in AI training datasets. Filed
                class-action lawsuits against Stability AI, Midjourney, and DeviantArt in 2023.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Technical Attribution Challenges */}
      <section className="mb-20">
        <h2 className="text-3xl font-bold mb-8">Why Attribution is Technically Challenging</h2>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h3 className="text-xl font-bold">The Problems</h3>
            <div className="p-6 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
              <h4 className="font-bold mb-2">1. Compressed Knowledge</h4>
              <p className="text-gray-600 dark:text-gray-400">
                AI models don't store original images—they learn statistical patterns.
                It's like learning to paint "in the style of" by studying thousands of examples.
              </p>
            </div>
            <div className="p-6 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
              <h4 className="font-bold mb-2">2. Derivative Works</h4>
              <p className="text-gray-600 dark:text-gray-400">
                Generated images are technically "new," but built on learned patterns
                from existing art. Where do we draw the line?
              </p>
            </div>
            <div className="p-6 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
              <h4 className="font-bold mb-2">3. No Built-in Attribution</h4>
              <p className="text-gray-600 dark:text-gray-400">
                Current models have no mechanism to track which training images influenced
                a generated output.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-bold">Possible Technical Solutions</h3>
            <div className="p-6 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
              <h4 className="font-bold mb-2">✓ Watermarking Systems</h4>
              <p className="text-gray-700 dark:text-gray-300">
                Embed invisible watermarks in training data to track influence in generated images.
              </p>
            </div>
            <div className="p-6 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
              <h4 className="font-bold mb-2">✓ Attribution Tracking</h4>
              <p className="text-gray-700 dark:text-gray-300">
                Build models that can identify which training images most influenced an output.
              </p>
            </div>
            <div className="p-6 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
              <h4 className="font-bold mb-2">✓ Opt-out Mechanisms</h4>
              <p className="text-gray-700 dark:text-gray-300">
                Systems like Glaze and Nightshade that let artists protect their work from AI training.
              </p>
            </div>
            <div className="p-6 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
              <h4 className="font-bold mb-2">✓ Blockchain Provenance</h4>
              <p className="text-gray-700 dark:text-gray-300">
                Use blockchain to track artwork origins and AI generation history.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation */}
      <div className="flex justify-between items-center pt-8 border-t border-gray-200 dark:border-gray-800">
        <a href="/" className="text-purple-600 hover:underline">← Back to Home</a>
        <a href="/legal-framework" className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
          Next: Legal Framework →
        </a>
      </div>
    </div>
  );
}
