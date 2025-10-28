export default function SolutionsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-5xl font-bold mb-6">Proposed Solutions</h1>
      <p className="text-xl text-gray-600 dark:text-gray-400 mb-12">
        Technical and policy solutions for protecting artist rights in the AI age
      </p>

      {/* Section 1: Technical Solutions */}
      <section className="mb-20">
        <h2 className="text-3xl font-bold mb-8">Technical Solutions</h2>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="p-6 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow">
            <div className="text-4xl mb-4">🔐</div>
            <h3 className="text-2xl font-bold mb-3">Digital Watermarking</h3>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              Embed invisible watermarks in artwork that persist through AI training, allowing
              detection of when copyrighted work influenced AI outputs.
            </p>
            <div className="space-y-2 text-sm">
              <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded">
                <strong>How it works:</strong> Artists embed cryptographic signatures in their work
                that remain detectable even after compression and transformations.
              </div>
              <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded">
                <strong>Examples:</strong> C2PA (Coalition for Content Provenance and Authenticity),
                Glaze, Nightshade
              </div>
              <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded">
                <strong>Status:</strong> Active research and deployment by Adobe, Stability AI
              </div>
            </div>
          </div>

          <div className="p-6 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow">
            <div className="text-4xl mb-4">🔗</div>
            <h3 className="text-2xl font-bold mb-3">Blockchain Provenance</h3>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              Use blockchain to create immutable records of artwork ownership, usage rights, and
              attribution history.
            </p>
            <div className="space-y-2 text-sm">
              <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded">
                <strong>How it works:</strong> Register artwork on blockchain with metadata, licensing
                terms, and smart contracts for automatic attribution/payment.
              </div>
              <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded">
                <strong>Examples:</strong> Ethereum NFTs, IPFS for storage, custom smart contracts
              </div>
              <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded">
                <strong>Status:</strong> Technology exists, needs industry adoption
              </div>
            </div>
          </div>

          <div className="p-6 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow">
            <div className="text-4xl mb-4">🛡️</div>
            <h3 className="text-2xl font-bold mb-3">Style Protection Tools</h3>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              Software that slightly alters artwork in ways invisible to humans but disrupts
              AI training, protecting artist styles from being learned.
            </p>
            <div className="space-y-2 text-sm">
              <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded">
                <strong>How it works:</strong> Add imperceptible perturbations to images that
                confuse neural networks during training.
              </div>
              <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded">
                <strong>Examples:</strong> Glaze (style protection), Nightshade (poisoning protection)
              </div>
              <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded">
                <strong>Status:</strong> Available now - University of Chicago SAND Lab
              </div>
            </div>
          </div>

          <div className="p-6 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-2xl font-bold mb-3">Attribution Tracking Systems</h3>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              Build AI models with built-in attribution capabilities that can identify which
              training images most influenced each generation.
            </p>
            <div className="space-y-2 text-sm">
              <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded">
                <strong>How it works:</strong> Modified AI architectures that track influence
                during generation and can report source images.
              </div>
              <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded">
                <strong>Examples:</strong> Influence functions, attention analysis, gradient-based methods
              </div>
              <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded">
                <strong>Status:</strong> Research phase - technically challenging
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Policy Solutions */}
      <section className="mb-20">
        <h2 className="text-3xl font-bold mb-8">Policy & Legal Solutions</h2>

        <div className="space-y-6">
          <div className="p-6 bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-xl">
            <div className="flex items-start">
              <div className="text-3xl mr-4">⚖️</div>
              <div className="flex-1">
                <h3 className="text-xl font-bold mb-2">Mandatory Opt-In for Training Data</h3>
                <p className="text-gray-700 dark:text-gray-300 mb-3">
                  Require AI companies to obtain explicit consent before using copyrighted
                  artwork in training datasets. Default should be protection, not exploitation.
                </p>
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div className="p-3 bg-white dark:bg-gray-800 rounded">
                    <strong className="text-green-600">Benefits:</strong>
                    <ul className="mt-1 space-y-1">
                      <li>• Respects artist rights by default</li>
                      <li>• Clear legal framework</li>
                      <li>• Artists control their work</li>
                    </ul>
                  </div>
                  <div className="p-3 bg-white dark:bg-gray-800 rounded">
                    <strong className="text-red-600">Challenges:</strong>
                    <ul className="mt-1 space-y-1">
                      <li>• Slower AI development</li>
                      <li>• Smaller training datasets</li>
                      <li>• Implementation complexity</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 bg-gradient-to-r from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-xl">
            <div className="flex items-start">
              <div className="text-3xl mr-4">💰</div>
              <div className="flex-1">
                <h3 className="text-xl font-bold mb-2">Compulsory Licensing System</h3>
                <p className="text-gray-700 dark:text-gray-300 mb-3">
                  Similar to music sampling, establish a system where AI companies can use
                  artwork but must pay standardized licensing fees to artists.
                </p>
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div className="p-3 bg-white dark:bg-gray-800 rounded">
                    <strong className="text-green-600">Benefits:</strong>
                    <ul className="mt-1 space-y-1">
                      <li>• Guarantees artist compensation</li>
                      <li>• Balances innovation and rights</li>
                      <li>• Proven model (music industry)</li>
                    </ul>
                  </div>
                  <div className="p-3 bg-white dark:bg-gray-800 rounded">
                    <strong className="text-red-600">Challenges:</strong>
                    <ul className="mt-1 space-y-1">
                      <li>• Requires new legislation</li>
                      <li>• Complex administration</li>
                      <li>• International coordination needed</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-xl">
            <div className="flex items-start">
              <div className="text-3xl mr-4">📜</div>
              <div className="flex-1">
                <h3 className="text-xl font-bold mb-2">Updated Copyright Law for AI Era</h3>
                <p className="text-gray-700 dark:text-gray-300 mb-3">
                  Modernize copyright law to explicitly address AI training, style replication,
                  and derivative AI-generated works.
                </p>
                <div className="p-3 bg-white dark:bg-gray-800 rounded text-sm">
                  <strong>Proposed provisions:</strong>
                  <ul className="mt-2 space-y-1">
                    <li>• Define AI training as a use requiring licensing</li>
                    <li>• Extend copyright to protect artistic style when systematically replicated</li>
                    <li>• Establish clear fair use guidelines for AI</li>
                    <li>• Create attribution requirements for AI-generated content</li>
                    <li>• Set penalties for unauthorized training data use</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 bg-gradient-to-r from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 rounded-xl">
            <div className="flex items-start">
              <div className="text-3xl mr-4">🏛️</div>
              <div className="flex-1">
                <h3 className="text-xl font-bold mb-2">Industry Standards & Best Practices</h3>
                <p className="text-gray-700 dark:text-gray-300 mb-3">
                  Develop voluntary industry standards for ethical AI art generation before
                  regulation becomes necessary.
                </p>
                <div className="p-3 bg-white dark:bg-gray-800 rounded text-sm">
                  <strong>Recommended standards:</strong>
                  <ul className="mt-2 space-y-1">
                    <li>• Transparency about training data sources</li>
                    <li>• Compensation mechanisms for source artists</li>
                    <li>• Attribution labeling on AI-generated content</li>
                    <li>• Respect for artist opt-out requests</li>
                    <li>• Regular audits of training datasets</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Hybrid Approaches */}
      <section className="mb-20">
        <h2 className="text-3xl font-bold mb-8">Hybrid Approaches: Combining Technical & Policy Solutions</h2>

        <div className="p-8 bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 rounded-xl">
          <h3 className="text-2xl font-bold mb-6">Comprehensive Artist Protection System</h3>

          <div className="space-y-6">
            <div className="flex items-start">
              <div className="flex-shrink-0 w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold mr-4">
                1
              </div>
              <div className="flex-1">
                <h4 className="font-bold mb-1">Registration & Verification</h4>
                <p className="text-gray-700 dark:text-gray-300 text-sm">
                  Artists register work on blockchain with embedded watermarks. Verified artists
                  get certified status.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="flex-shrink-0 w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold mr-4">
                2
              </div>
              <div className="flex-1">
                <h4 className="font-bold mb-1">Licensing Marketplace</h4>
                <p className="text-gray-700 dark:text-gray-300 text-sm">
                  Central marketplace where AI companies can purchase training licenses at
                  artist-set rates, with smart contract automation.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="flex-shrink-0 w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold mr-4">
                3
              </div>
              <div className="flex-1">
                <h4 className="font-bold mb-1">Attribution Tracking</h4>
                <p className="text-gray-700 dark:text-gray-300 text-sm">
                  AI models built with attribution capabilities track which artworks influenced
                  each generation and record on blockchain.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="flex-shrink-0 w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold mr-4">
                4
              </div>
              <div className="flex-1">
                <h4 className="font-bold mb-1">Automated Royalties</h4>
                <p className="text-gray-700 dark:text-gray-300 text-sm">
                  When AI-generated art is sold, smart contracts automatically distribute
                  royalties to source artists based on attribution data.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="flex-shrink-0 w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold mr-4">
                5
              </div>
              <div className="flex-1">
                <h4 className="font-bold mb-1">Enforcement & Compliance</h4>
                <p className="text-gray-700 dark:text-gray-300 text-sm">
                  Legal framework with penalties for unauthorized use, plus technical tools
                  (watermark detection) to prove infringement.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-white dark:bg-gray-800 rounded-lg">
            <strong>This approach combines:</strong>
            <div className="grid md:grid-cols-3 gap-4 mt-3 text-sm">
              <div className="text-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded">
                <div className="font-bold">Technology</div>
                <div className="text-xs">Blockchain, watermarks, AI attribution</div>
              </div>
              <div className="text-center p-3 bg-purple-50 dark:bg-purple-900/20 rounded">
                <div className="font-bold">Policy</div>
                <div className="text-xs">Licensing laws, copyright updates</div>
              </div>
              <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded">
                <div className="font-bold">Economics</div>
                <div className="text-xs">Fair compensation, market mechanisms</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Real-World Initiatives */}
      <section className="mb-20">
        <h2 className="text-3xl font-bold mb-8">Existing Initiatives</h2>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-6 border-2 border-blue-300 dark:border-blue-700 rounded-lg">
            <h3 className="text-xl font-bold mb-2">Have I Been Trained?</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">by Spawning AI</p>
            <p className="text-gray-700 dark:text-gray-300 mb-3">
              Search engine that lets artists check if their work is in popular AI training datasets.
              Artists can opt out of future training.
            </p>
            <a href="https://haveibeentrained.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline text-sm">
              haveibeentrained.com →
            </a>
          </div>

          <div className="p-6 border-2 border-purple-300 dark:border-purple-700 rounded-lg">
            <h3 className="text-xl font-bold mb-2">Glaze & Nightshade</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">by University of Chicago</p>
            <p className="text-gray-700 dark:text-gray-300 mb-3">
              Free tools that add invisible perturbations to artwork, protecting artist styles
              from AI training or poisoning training data.
            </p>
            <a href="https://glaze.cs.uchicago.edu" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline text-sm">
              glaze.cs.uchicago.edu →
            </a>
          </div>

          <div className="p-6 border-2 border-green-300 dark:border-green-700 rounded-lg">
            <h3 className="text-xl font-bold mb-2">C2PA Standard</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">Coalition for Content Provenance</p>
            <p className="text-gray-700 dark:text-gray-300 mb-3">
              Technical standard for content authentication and provenance, supported by
              Adobe, Microsoft, and others.
            </p>
            <a href="https://c2pa.org" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline text-sm">
              c2pa.org →
            </a>
          </div>

          <div className="p-6 border-2 border-orange-300 dark:border-orange-700 rounded-lg">
            <h3 className="text-xl font-bold mb-2">Artist Rights Alliance</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">Advocacy Organization</p>
            <p className="text-gray-700 dark:text-gray-300 mb-3">
              Organization advocating for artist rights in the AI era, working on policy
              and legal frameworks.
            </p>
            <a href="https://www.artistrightsalliance.org" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline text-sm">
              artistrightsalliance.org →
            </a>
          </div>
        </div>
      </section>

      {/* Navigation */}
      <div className="flex justify-between items-center pt-8 border-t border-gray-200 dark:border-gray-800">
        <a href="/legal-framework" className="text-purple-600 hover:underline">← Back: Legal Framework</a>
        <a href="/case-studies" className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
          Next: Case Studies →
        </a>
      </div>
    </div>
  );
}
