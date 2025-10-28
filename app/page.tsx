import Link from "next/link";

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <section className="text-center py-20">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
          AI-Generated Art vs<br />Real Artist Ownership
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-8 max-w-3xl mx-auto">
          An interactive technical study exploring the contrast between AI-generated art
          and traditional artist ownership rights in the digital age
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/ai-analysis"
            className="px-8 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-colors"
          >
            Start Exploring
          </Link>
          <a
            href="#overview"
            className="px-8 py-3 border-2 border-purple-600 text-purple-600 dark:text-purple-400 rounded-lg font-semibold hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-colors"
          >
            Learn More
          </a>
        </div>
      </section>

      {/* Stats Section */}
      <section className="grid md:grid-cols-3 gap-8 py-16 border-y border-gray-200 dark:border-gray-800">
        <div className="text-center">
          <div className="text-4xl font-bold text-purple-600 mb-2">$109B</div>
          <div className="text-gray-600 dark:text-gray-400">Global Art Market (2023)</div>
        </div>
        <div className="text-center">
          <div className="text-4xl font-bold text-blue-600 mb-2">15B+</div>
          <div className="text-gray-600 dark:text-gray-400">AI-Generated Images</div>
        </div>
        <div className="text-center">
          <div className="text-4xl font-bold text-pink-600 mb-2">83%</div>
          <div className="text-gray-600 dark:text-gray-400">Artists Concerned About AI</div>
        </div>
      </section>

      {/* Overview Section */}
      <section id="overview" className="py-20">
        <h2 className="text-4xl font-bold mb-12 text-center">The Core Issues</h2>
        <div className="grid md:grid-cols-2 gap-12">
          <div className="p-8 border border-gray-200 dark:border-gray-800 rounded-xl hover:shadow-lg transition-shadow">
            <div className="text-3xl mb-4">🤖</div>
            <h3 className="text-2xl font-bold mb-4">AI Art Generation</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Modern AI models like Stable Diffusion, DALL-E, and Midjourney can generate
              stunning artwork in seconds. But these models are trained on billions of
              images scraped from the internet—often without artist consent.
            </p>
            <ul className="space-y-2 text-gray-600 dark:text-gray-400">
              <li>• Training data includes copyrighted works</li>
              <li>• Can replicate specific artist styles</li>
              <li>• No attribution or compensation system</li>
              <li>• Democratizes art creation vs. devalues human art</li>
            </ul>
          </div>

          <div className="p-8 border border-gray-200 dark:border-gray-800 rounded-xl hover:shadow-lg transition-shadow">
            <div className="text-3xl mb-4">🎨</div>
            <h3 className="text-2xl font-bold mb-4">Artist Rights & Ownership</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Traditional artists spend years developing their unique style and technique.
              Copyright law was designed to protect creative work, but it struggles to
              address AI-generated art that mimics human creativity.
            </p>
            <ul className="space-y-2 text-gray-600 dark:text-gray-400">
              <li>• Copyright law predates AI technology</li>
              <li>• Unclear legal precedents</li>
              <li>• No technical attribution systems</li>
              <li>• Economic impact on professional artists</li>
            </ul>
          </div>
        </div>
      </section>

      {/* What You'll Explore Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900/50 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">What You'll Explore</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link href="/ai-analysis" className="p-6 bg-white dark:bg-gray-800 rounded-xl hover:shadow-lg transition-all hover:-translate-y-1">
              <div className="text-3xl mb-3">🧠</div>
              <h3 className="text-xl font-bold mb-2">AI Model Analysis</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                How AI art models work, training data issues, and technical attribution challenges
              </p>
            </Link>

            <Link href="/legal-framework" className="p-6 bg-white dark:bg-gray-800 rounded-xl hover:shadow-lg transition-all hover:-translate-y-1">
              <div className="text-3xl mb-3">⚖️</div>
              <h3 className="text-xl font-bold mb-2">Legal Framework</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Current copyright law, smart contracts, and automated licensing solutions
              </p>
            </Link>

            <Link href="/solutions" className="p-6 bg-white dark:bg-gray-800 rounded-xl hover:shadow-lg transition-all hover:-translate-y-1">
              <div className="text-3xl mb-3">💡</div>
              <h3 className="text-xl font-bold mb-2">Proposed Solutions</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Technical solutions for artist protection and fair compensation models
              </p>
            </Link>

            <Link href="/case-studies" className="p-6 bg-white dark:bg-gray-800 rounded-xl hover:shadow-lg transition-all hover:-translate-y-1">
              <div className="text-3xl mb-3">📊</div>
              <h3 className="text-xl font-bold mb-2">Case Studies</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Real-world examples, legal cases, and artist advocacy movements
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* Interactive Demo Teaser */}
      <section className="py-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Interactive Prototypes</h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            This presentation includes working prototypes demonstrating key technical concepts
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="p-8 border-2 border-purple-200 dark:border-purple-800 rounded-xl">
            <h3 className="text-2xl font-bold mb-4">🎨 AI Art Generator Demo</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Experience firsthand how AI generates art and understand the attribution
              challenges involved
            </p>
            <Link href="/ai-analysis#demo" className="text-purple-600 hover:underline font-semibold">
              Try the Demo →
            </Link>
          </div>
          <div className="p-8 border-2 border-blue-200 dark:border-blue-800 rounded-xl">
            <h3 className="text-2xl font-bold mb-4">⚡ Smart Contract Prototype</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Explore a blockchain-based solution for automated attribution and
              royalty distribution
            </p>
            <Link href="/legal-framework#smart-contract" className="text-blue-600 hover:underline font-semibold">
              View Contract →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
