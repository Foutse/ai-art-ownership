import CopyrightDecisionTree from "@/components/CopyrightDecisionTree";
import SmartContractDemo from "@/components/SmartContractDemo";
import LicensingComparison from "@/components/LicensingComparison";

export default function LegalFrameworkPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-5xl font-bold mb-6">Legal Framework & Licensing</h1>
      <p className="text-xl text-gray-600 dark:text-gray-400 mb-12">
        Exploring current copyright law, legal challenges, and technical solutions for fair licensing
      </p>

      {/* Section 1: Current Copyright Law */}
      <section className="mb-20">
        <h2 className="text-3xl font-bold mb-8">Current Copyright Law & AI Art</h2>

        <div className="prose dark:prose-invert max-w-none mb-8">
          <p className="text-lg text-gray-700 dark:text-gray-300">
            Copyright law was designed to protect human creativity, but AI-generated art creates
            unprecedented legal challenges. The law is struggling to keep up with technology.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div className="p-6 bg-blue-50 dark:bg-blue-900/20 rounded-lg border-l-4 border-blue-500">
            <h3 className="text-xl font-bold mb-3">Traditional Copyright Principles</h3>
            <ul className="space-y-2 text-gray-700 dark:text-gray-300">
              <li><strong>Originality:</strong> Work must be original to the author</li>
              <li><strong>Human Authorship:</strong> Copyright requires a human creator</li>
              <li><strong>Fixed Form:</strong> Work must be fixed in a tangible medium</li>
              <li><strong>Automatic Protection:</strong> Copyright exists upon creation</li>
              <li><strong>Fair Use:</strong> Limited use without permission for specific purposes</li>
            </ul>
          </div>

          <div className="p-6 bg-purple-50 dark:bg-purple-900/20 rounded-lg border-l-4 border-purple-500">
            <h3 className="text-xl font-bold mb-3">AI Art Challenges These Principles</h3>
            <ul className="space-y-2 text-gray-700 dark:text-gray-300">
              <li><strong>Who is the author?</strong> The AI, the programmer, or the prompt writer?</li>
              <li><strong>Is it original?</strong> It's derivative of training data</li>
              <li><strong>Is training "fair use"?</strong> Courts are still deciding</li>
              <li><strong>What about style?</strong> Styles aren't copyrightable, but...</li>
              <li><strong>Derivative works?</strong> When does influence become copying?</li>
            </ul>
          </div>
        </div>

        <CopyrightDecisionTree />
      </section>

      {/* Section 2: Key Legal Cases */}
      <section className="mb-20">
        <h2 className="text-3xl font-bold mb-8">Landmark Legal Cases</h2>

        <div className="space-y-6">
          <div className="p-6 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
            <div className="flex justify-between items-start mb-3">
              <h3 className="text-xl font-bold">Andersen et al. v. Stability AI</h3>
              <span className="px-3 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-200 rounded-full text-sm font-semibold">
                Ongoing
              </span>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mb-3">
              <strong>Filed:</strong> January 2023 | <strong>Court:</strong> N.D. California
            </p>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              Artists Sarah Andersen, Kelly McKernan, and Karla Ortiz sued Stability AI, Midjourney,
              and DeviantArt, alleging their copyrighted artwork was used without permission to train
              AI models. This is one of the first major class-action lawsuits against AI art companies.
            </p>
            <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded">
              <strong>Key Arguments:</strong>
              <ul className="mt-2 space-y-1 text-sm text-gray-700 dark:text-gray-300">
                <li>• Training on copyrighted work without consent violates copyright</li>
                <li>• AI models create derivative works</li>
                <li>• This is not "fair use"—it's commercial exploitation</li>
              </ul>
            </div>
          </div>

          <div className="p-6 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
            <div className="flex justify-between items-start mb-3">
              <h3 className="text-xl font-bold">Getty Images v. Stability AI</h3>
              <span className="px-3 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-200 rounded-full text-sm font-semibold">
                Ongoing
              </span>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mb-3">
              <strong>Filed:</strong> February 2023 | <strong>Court:</strong> UK & Delaware
            </p>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              Getty Images sued Stability AI for copyright infringement, alleging the company used
              12 million photos from Getty's collection without license. Stability AI's outputs
              sometimes even included Getty's watermark.
            </p>
            <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded">
              <strong>Key Arguments:</strong>
              <ul className="mt-2 space-y-1 text-sm text-gray-700 dark:text-gray-300">
                <li>• Copied images without license or compensation</li>
                <li>• Undermines licensing market</li>
                <li>• AI generated images with Getty watermarks (evidence of copying)</li>
              </ul>
            </div>
          </div>

          <div className="p-6 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
            <div className="flex justify-between items-start mb-3">
              <h3 className="text-xl font-bold">Thaler v. Perlmutter (DABUS Case)</h3>
              <span className="px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-200 rounded-full text-sm font-semibold">
                Decided
              </span>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mb-3">
              <strong>Decided:</strong> August 2023 | <strong>Court:</strong> D.C. District Court
            </p>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              Stephen Thaler tried to register a copyright for an AI-generated artwork, claiming
              the AI system (DABUS) was the author. The court ruled that copyright requires
              human authorship, affirming the Copyright Office's rejection.
            </p>
            <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded">
              <strong>Ruling Implications:</strong>
              <ul className="mt-2 space-y-1 text-sm text-gray-700 dark:text-gray-300">
                <li>• AI-generated works cannot be copyrighted in the US</li>
                <li>• Only human-authored elements are protectable</li>
                <li>• Significant implications for AI art ownership</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Smart Contract Solution */}
      <section className="mb-20" id="smart-contract">
        <h2 className="text-3xl font-bold mb-8">Technical Solution: Smart Contract for Art Licensing</h2>

        <div className="prose dark:prose-invert max-w-none mb-8">
          <p className="text-lg text-gray-700 dark:text-gray-300">
            Blockchain technology and smart contracts offer a potential solution for automated
            attribution and royalty distribution. Here's a working prototype that demonstrates
            how this could work.
          </p>
        </div>

        <SmartContractDemo />
      </section>

      {/* Section 4: Licensing Models */}
      <section className="mb-20">
        <h2 className="text-3xl font-bold mb-8">Licensing Models: Traditional vs AI-Era</h2>
        <LicensingComparison />
      </section>

      {/* Section 5: Proposed Legal Frameworks */}
      <section className="mb-20">
        <h2 className="text-3xl font-bold mb-8">Proposed Legal Frameworks</h2>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-6 bg-green-50 dark:bg-green-900/20 rounded-lg border-2 border-green-200 dark:border-green-800">
            <h3 className="text-xl font-bold mb-3">Opt-In Model</h3>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              Artists must explicitly consent before their work can be used in AI training.
              Default is protection.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-start">
                <span className="text-green-600 mr-2">✓</span>
                <span>Protects artist rights by default</span>
              </div>
              <div className="flex items-start">
                <span className="text-green-600 mr-2">✓</span>
                <span>Clear consent mechanism</span>
              </div>
              <div className="flex items-start">
                <span className="text-red-600 mr-2">✗</span>
                <span>Smaller training datasets</span>
              </div>
              <div className="flex items-start">
                <span className="text-red-600 mr-2">✗</span>
                <span>May slow AI innovation</span>
              </div>
            </div>
          </div>

          <div className="p-6 bg-blue-50 dark:bg-blue-900/20 rounded-lg border-2 border-blue-200 dark:border-blue-800">
            <h3 className="text-xl font-bold mb-3">Mandatory Licensing</h3>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              AI companies can use artwork but must pay set licensing fees to artists,
              similar to music sampling.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-start">
                <span className="text-green-600 mr-2">✓</span>
                <span>Ensures compensation for artists</span>
              </div>
              <div className="flex items-start">
                <span className="text-green-600 mr-2">✓</span>
                <span>Balances innovation and rights</span>
              </div>
              <div className="flex items-start">
                <span className="text-red-600 mr-2">✗</span>
                <span>Complex to implement and enforce</span>
              </div>
              <div className="flex items-start">
                <span className="text-red-600 mr-2">✗</span>
                <span>Requires new infrastructure</span>
              </div>
            </div>
          </div>

          <div className="p-6 bg-purple-50 dark:bg-purple-900/20 rounded-lg border-2 border-purple-200 dark:border-purple-800">
            <h3 className="text-xl font-bold mb-3">Attribution Requirement</h3>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              AI companies must implement technical systems to track and attribute source
              artwork that influenced generations.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-start">
                <span className="text-green-600 mr-2">✓</span>
                <span>Gives credit to original artists</span>
              </div>
              <div className="flex items-start">
                <span className="text-green-600 mr-2">✓</span>
                <span>Transparent about influences</span>
              </div>
              <div className="flex items-start">
                <span className="text-red-600 mr-2">✗</span>
                <span>Technically challenging</span>
              </div>
              <div className="flex items-start">
                <span className="text-red-600 mr-2">✗</span>
                <span>Credit doesn't equal compensation</span>
              </div>
            </div>
          </div>

          <div className="p-6 bg-orange-50 dark:bg-orange-900/20 rounded-lg border-2 border-orange-200 dark:border-orange-800">
            <h3 className="text-xl font-bold mb-3">Fair Use Exception</h3>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              Establish clear guidelines for when AI training constitutes "fair use" under
              existing copyright law.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-start">
                <span className="text-green-600 mr-2">✓</span>
                <span>Works within existing legal framework</span>
              </div>
              <div className="flex items-start">
                <span className="text-green-600 mr-2">✓</span>
                <span>Faster to implement</span>
              </div>
              <div className="flex items-start">
                <span className="text-red-600 mr-2">✗</span>
                <span>May not adequately protect artists</span>
              </div>
              <div className="flex items-start">
                <span className="text-red-600 mr-2">✗</span>
                <span>Still subject to litigation</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation */}
      <div className="flex justify-between items-center pt-8 border-t border-gray-200 dark:border-gray-800">
        <a href="/ai-analysis" className="text-purple-600 hover:underline">← Back: AI Analysis</a>
        <a href="/solutions" className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
          Next: Proposed Solutions →
        </a>
      </div>
    </div>
  );
}
