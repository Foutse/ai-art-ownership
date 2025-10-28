import CaseStudyCard from "@/components/CaseStudyCard";

export default function CaseStudiesPage() {
  const caseStudies = [
    {
      title: "Greg Rutkowski: The Most Prompted Artist",
      category: "Artist Impact",
      date: "2022-2023",
      status: "Ongoing",
      summary: "Polish fantasy artist whose distinctive style was replicated 93,000+ times in one month, demonstrating the scale of AI style appropriation.",
      details: [
        "Rutkowski is a professional fantasy artist known for his work on games like Magic: The Gathering and Dungeons & Dragons",
        "In September 2022, he became the most-used artist name in Stable Diffusion prompts",
        "Over 93,000 AI-generated images used \"in the style of Greg Rutkowski\" in just one month",
        "The AI could reproduce his distinctive atmospheric lighting and composition style",
        "His actual artwork became difficult to find online, buried under AI replications",
        "He expressed concern about being unable to monetize his distinctive style anymore"
      ],
      impact: {
        economic: "Potential loss of commission work as clients can generate 'Rutkowski-style' art for free",
        reputation: "Confusion between his work and AI replications",
        legal: "No legal recourse under current copyright law",
      },
      outcome: "No resolution. Rutkowski continues speaking out about AI art issues and advocating for artist protection.",
      lessons: [
        "Individual artists can be disproportionately targeted by AI",
        "Distinctive styles are vulnerable to replication",
        "Current law provides no protection for style appropriation",
        "Economic harm is real even without direct copying"
      ]
    },
    {
      title: "Andersen et al. v. Stability AI: Class Action Lawsuit",
      category: "Legal Case",
      date: "January 2023 - Present",
      status: "Ongoing",
      summary: "Landmark class-action lawsuit by three artists against AI companies for copyright infringement in training data.",
      details: [
        "Filed by Sarah Andersen (webcomic artist), Kelly McKernan (fantasy artist), and Karla Ortiz (concept artist)",
        "Defendants: Stability AI, Midjourney, and DeviantArt",
        "Allegations: Used copyrighted artwork without permission or compensation for AI training",
        "Claims the AI models create derivative works and violate copyright",
        "Challenges the 'fair use' defense for AI training",
        "Seeks damages and injunctive relief"
      ],
      impact: {
        economic: "Could establish precedent for mandatory licensing fees",
        reputation: "Brought mainstream attention to artist concerns",
        legal: "First major test of fair use doctrine for AI training",
      },
      outcome: "Case ongoing. Some claims dismissed, others moving forward. Expected to set major precedent.",
      lessons: [
        "Legal system moving slowly on AI issues",
        "Fair use defense is being tested",
        "Artists are organizing collective action",
        "Outcome will shape future AI industry practices"
      ]
    },
    {
      title: "Getty Images v. Stability AI: Corporate IP Battle",
      category: "Legal Case",
      date: "February 2023 - Present",
      status: "Ongoing",
      summary: "Major stock photo company sues Stability AI for using 12+ million copyrighted images without licensing.",
      details: [
        "Getty Images sued Stability AI in UK and US courts",
        "Alleges Stability scraped and used 12+ million Getty images without license",
        "Stability AI's outputs sometimes included Getty's watermark (smoking gun evidence)",
        "Getty has existing AI partnerships (with NVIDIA, Bria.ai) showing licensed approach is possible",
        "Seeks billions in damages for copyright infringement",
        "Argues AI training undermines their licensing business model"
      ],
      impact: {
        economic: "Could require AI companies to license training data",
        reputation: "Demonstrates copyright holders are willing to litigate",
        legal: "Corporate case may move faster than individual artist suits",
      },
      outcome: "Ongoing. Stability AI filed motion to dismiss; court rejected most arguments. Discovery phase proceeding.",
      lessons: [
        "Watermarks in AI outputs prove training data source",
        "Large copyright holders have resources to fight",
        "Licensing models exist and are viable",
        "AI companies may have knowingly used copyrighted material"
      ]
    },
    {
      title: "Thaler v. Perlmutter: Can AI Be an Author?",
      category: "Legal Case",
      date: "August 2023 - Decided",
      status: "Decided",
      summary: "Court rules AI cannot be a copyright author, establishing that only human-created works are protected.",
      details: [
        "Stephen Thaler created artwork using his AI system 'DABUS'",
        "Listed DABUS as the author when filing for copyright",
        "Copyright Office rejected the application",
        "Thaler sued, arguing AI can be an author",
        "District Court ruled against Thaler in August 2023",
        "Affirmed that US copyright law requires human authorship"
      ],
      impact: {
        economic: "AI-generated art cannot be copyrighted in the US",
        reputation: "Clarified legal status of AI creations",
        legal: "Important precedent for AI authorship",
      },
      outcome: "Decision: AI cannot be a copyright author. Only human-authored elements of AI-assisted work are protectable.",
      lessons: [
        "Purely AI-generated works have no copyright protection in US",
        "Human creative input is required for copyright",
        "This may actually help original artists",
        "AI companies cannot claim copyright on pure AI outputs"
      ]
    },
    {
      title: "Concept Art House Protest: Human Artists Strike Back",
      category: "Artist Advocacy",
      date: "December 2022",
      status: "Success",
      summary: "Concept artists successfully protested a studio's plan to use AI art, leading to policy changes.",
      details: [
        "Concept Art House posted AI-generated art to social media",
        "Professional artists in the community immediately protested",
        "Artists pointed out it undermined their profession",
        "Social media backlash was swift and widespread",
        "Concept Art House apologized and committed to human artists only",
        "Set precedent that professional studios should respect artist concerns"
      ],
      impact: {
        economic: "Protected jobs for human concept artists",
        reputation: "Showed power of artist collective action",
        legal: "No legal action, but established community standards",
      },
      outcome: "Studio reversed policy and committed to human-created art only. Set industry standard.",
      lessons: [
        "Collective action works",
        "Professional communities can self-regulate",
        "Public opinion matters to commercial entities",
        "Studios are sensitive to artist concerns"
      ]
    },
    {
      title: "Wizard of the Coast (D&D): AI Art Scandal",
      category: "Corporate Controversy",
      date: "January 2023",
      status: "Resolved",
      summary: "Major gaming company caught using AI art in marketing, faces backlash, changes policy.",
      details: [
        "Wizards of the Coast (D&D publisher) used AI art in marketing materials",
        "Community immediately spotted telltale AI artifacts",
        "Artists who work for WOTC expressed betrayal",
        "Huge backlash from D&D community",
        "WOTC apologized and revised their AI usage policy",
        "Committed to using human artists for official content"
      ],
      impact: {
        economic: "Reaffirmed value of human artists",
        reputation: "Showed consumers care about AI vs human art",
        legal: "Policy change, not legal consequence",
      },
      outcome: "WOTC apologized, updated policies to prohibit AI art in official products.",
      lessons: [
        "Consumers can detect and care about AI art",
        "Established brands risk reputation using AI art",
        "Community standards are forming against AI replacement",
        "Transparency matters - disclosure is key"
      ]
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-5xl font-bold mb-6">Case Studies</h1>
      <p className="text-xl text-gray-600 dark:text-gray-400 mb-12">
        Real-world examples of AI art conflicts, legal battles, and emerging standards
      </p>

      {/* Filter by Category */}
      <div className="flex flex-wrap gap-3 mb-12">
        <span className="text-gray-600 dark:text-gray-400 font-semibold">Filter:</span>
        <button className="px-4 py-2 bg-purple-600 text-white rounded-full text-sm font-semibold">
          All
        </button>
        <button className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm hover:bg-gray-300 dark:hover:bg-gray-600">
          Legal Cases
        </button>
        <button className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm hover:bg-gray-300 dark:hover:bg-gray-600">
          Artist Impact
        </button>
        <button className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm hover:bg-gray-300 dark:hover:bg-gray-600">
          Corporate
        </button>
      </div>

      {/* Case Studies */}
      <div className="space-y-8 mb-20">
        {caseStudies.map((study, index) => (
          <CaseStudyCard key={index} study={study} />
        ))}
      </div>

      {/* Summary Section */}
      <section className="mb-20 p-8 bg-gradient-to-r from-purple-100 to-blue-100 dark:from-purple-900/30 dark:to-blue-900/30 rounded-xl">
        <h2 className="text-3xl font-bold mb-6">Key Takeaways from Case Studies</h2>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-6 bg-white dark:bg-gray-800 rounded-lg">
            <div className="text-3xl mb-3">⚖️</div>
            <h3 className="font-bold mb-2">Legal Landscape</h3>
            <ul className="text-sm space-y-1 text-gray-700 dark:text-gray-300">
              <li>• Multiple lawsuits ongoing</li>
              <li>• No clear precedent yet</li>
              <li>• Fair use doctrine being tested</li>
              <li>• AI cannot be copyright author</li>
            </ul>
          </div>

          <div className="p-6 bg-white dark:bg-gray-800 rounded-lg">
            <div className="text-3xl mb-3">👥</div>
            <h3 className="font-bold mb-2">Artist Response</h3>
            <ul className="text-sm space-y-1 text-gray-700 dark:text-gray-300">
              <li>• Collective action is effective</li>
              <li>• Public supports human artists</li>
              <li>• Technical tools emerging (Glaze)</li>
              <li>• Advocacy organizations forming</li>
            </ul>
          </div>

          <div className="p-6 bg-white dark:bg-gray-800 rounded-lg">
            <div className="text-3xl mb-3">🏢</div>
            <h3 className="font-bold mb-2">Industry Impact</h3>
            <ul className="text-sm space-y-1 text-gray-700 dark:text-gray-300">
              <li>• Companies facing backlash</li>
              <li>• Policies being updated</li>
              <li>• Licensing models emerging</li>
              <li>• Standards being established</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="mb-20">
        <h2 className="text-3xl font-bold mb-8">Timeline of Major Events</h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-purple-300 dark:bg-purple-700"></div>

          <div className="space-y-8">
            {[
              { date: "Aug 2022", event: "Stable Diffusion released publicly", impact: "First widely accessible AI art generator" },
              { date: "Sep 2022", event: "Greg Rutkowski becomes most prompted artist", impact: "Highlights style replication issue" },
              { date: "Dec 2022", event: "Artist protests begin", impact: "Community backlash against AI art" },
              { date: "Jan 2023", event: "Andersen v. Stability AI filed", impact: "First major class-action lawsuit" },
              { date: "Feb 2023", event: "Getty Images sues Stability AI", impact: "Corporate IP holder joins fight" },
              { date: "Aug 2023", event: "Thaler v. Perlmutter decided", impact: "AI cannot be copyright author" },
              { date: "Sep 2023", event: "Glaze tool released", impact: "Artists can protect their style" },
              { date: "2024-Present", event: "Legal cases progress", impact: "Waiting for precedent-setting decisions" },
            ].map((item, index) => (
              <div key={index} className="relative pl-20">
                <div className="absolute left-0 w-16 h-16 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold text-sm z-10">
                  {item.date}
                </div>
                <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                  <div className="font-bold mb-1">{item.event}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">{item.impact}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What's Next */}
      <section className="mb-20 p-8 bg-gray-50 dark:bg-gray-900 rounded-xl">
        <h2 className="text-3xl font-bold mb-6">What's Next?</h2>
        <p className="text-gray-700 dark:text-gray-300 mb-6">
          The AI art ownership debate is far from resolved. Here's what to watch:
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-bold text-xl mb-3">📅 Near Term (2024-2025)</h3>
            <ul className="space-y-2 text-gray-700 dark:text-gray-300">
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Court decisions in Andersen and Getty cases</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Potential new legislation in EU and US</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>More companies establishing AI policies</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Adoption of protection tools (Glaze, etc.)</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-xl mb-3">🔮 Long Term (2025+)</h3>
            <ul className="space-y-2 text-gray-700 dark:text-gray-300">
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Industry-wide licensing standards</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Integration of attribution in AI models</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Blockchain-based compensation systems</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>New business models for artists</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Navigation */}
      <div className="flex justify-between items-center pt-8 border-t border-gray-200 dark:border-gray-800">
        <a href="/solutions" className="text-purple-600 hover:underline">← Back: Solutions</a>
        <a href="/" className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
          Back to Home
        </a>
      </div>
    </div>
  );
}
