"use client";

import { useState } from "react";

export default function SmartContractDemo() {
  const [activeTab, setActiveTab] = useState<"overview" | "register" | "license" | "attribution">("overview");
  const [artwork, setArtwork] = useState({ title: "", price: "", royalty: "" });
  const [registered, setRegistered] = useState(false);
  const [artworkId, setArtworkId] = useState(0);

  const handleRegisterArtwork = () => {
    if (artwork.title && artwork.price && artwork.royalty) {
      setArtworkId(Math.floor(Math.random() * 1000) + 1);
      setRegistered(true);
      setTimeout(() => {
        setActiveTab("license");
      }, 1500);
    }
  };

  const contractCode = `function registerArtwork(
  string memory _title,
  string memory _ipfsHash,
  uint256 _licensePrice,
  uint256 _royaltyPercentage
) public returns (uint256)

function purchaseLicense(
  uint256 _artworkId,
  string memory _usageType
) public payable returns (uint256)

function recordAIAttribution(
  uint256[] memory _artworkIds,
  uint256[] memory _influencePercentages
) public returns (uint256)

function distributeAIRoyalties(
  uint256 _aiGenerationId
) public payable`;

  return (
    <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 p-8 rounded-xl">
      <h3 className="text-2xl font-bold mb-4">Smart Contract Prototype</h3>
      <p className="text-gray-700 dark:text-gray-300 mb-6">
        Interact with a simulated smart contract for art licensing and attribution
      </p>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 border-b border-gray-300 dark:border-gray-700">
        {[
          { id: "overview", label: "Overview", icon: "📋" },
          { id: "register", label: "Register Art", icon: "🎨" },
          { id: "license", label: "Purchase License", icon: "💳" },
          { id: "attribution", label: "AI Attribution", icon: "🤖" }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-2 font-semibold transition-colors ${
              activeTab === tab.id
                ? "border-b-2 border-purple-600 text-purple-600"
                : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200"
            }`}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
        {activeTab === "overview" && (
          <div>
            <h4 className="text-xl font-bold mb-4">How This Smart Contract Works</h4>
            <div className="space-y-6">
              <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                <h5 className="font-bold mb-2">1. Register Artwork</h5>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  Artists register their work on the blockchain with licensing terms and royalty percentages.
                  The artwork's metadata (stored on IPFS) is linked to an immutable record.
                </p>
              </div>

              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <h5 className="font-bold mb-2">2. Purchase Licenses</h5>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  AI companies or individuals can purchase licenses for specific use cases (training, commercial, personal).
                  Payment is automatically transferred to the artist.
                </p>
              </div>

              <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <h5 className="font-bold mb-2">3. Record Attribution</h5>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  When AI generates art, the system records which training artworks influenced the output
                  and to what degree (influence percentage).
                </p>
              </div>

              <div className="p-4 bg-pink-50 dark:bg-pink-900/20 rounded-lg">
                <h5 className="font-bold mb-2">4. Distribute Royalties</h5>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  When AI-generated art is sold, royalties are automatically distributed to the original
                  artists whose work influenced the generation, proportional to their influence.
                </p>
              </div>

              <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-900 rounded">
                <h5 className="font-bold mb-2">Key Contract Functions:</h5>
                <pre className="text-xs overflow-x-auto p-4 bg-gray-800 text-green-400 rounded">
                  {contractCode}
                </pre>
              </div>
            </div>
          </div>
        )}

        {activeTab === "register" && (
          <div>
            <h4 className="text-xl font-bold mb-4">Register Your Artwork</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
              Register artwork on the blockchain to enable licensing and attribution tracking
            </p>

            {!registered ? (
              <div className="space-y-4">
                <div>
                  <label className="block font-semibold mb-2">Artwork Title</label>
                  <input
                    type="text"
                    value={artwork.title}
                    onChange={(e) => setArtwork({ ...artwork, title: e.target.value })}
                    placeholder="e.g., Cyberpunk Cityscape #42"
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-900"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-2">License Price (ETH)</label>
                  <input
                    type="number"
                    value={artwork.price}
                    onChange={(e) => setArtwork({ ...artwork, price: e.target.value })}
                    placeholder="0.05"
                    step="0.01"
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-900"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-2">Royalty Percentage for AI Use (%)</label>
                  <input
                    type="number"
                    value={artwork.royalty}
                    onChange={(e) => setArtwork({ ...artwork, royalty: e.target.value })}
                    placeholder="5"
                    step="1"
                    max="100"
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-900"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    When AI art influenced by your work is sold, you'll receive this percentage
                  </p>
                </div>

                <button
                  onClick={handleRegisterArtwork}
                  disabled={!artwork.title || !artwork.price || !artwork.royalty}
                  className="w-full px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Register Artwork on Blockchain
                </button>
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="text-6xl mb-4">✅</div>
                <h5 className="text-2xl font-bold mb-2">Artwork Registered!</h5>
                <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg inline-block">
                  <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">
                    <strong>Artwork ID:</strong> #{artworkId}
                  </p>
                  <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">
                    <strong>Title:</strong> {artwork.title}
                  </p>
                  <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">
                    <strong>License Price:</strong> {artwork.price} ETH
                  </p>
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    <strong>Royalty:</strong> {artwork.royalty}%
                  </p>
                </div>
                <p className="mt-4 text-gray-600 dark:text-gray-400">
                  Your artwork is now registered on the blockchain!
                </p>
                <button
                  onClick={() => {
                    setRegistered(false);
                    setArtwork({ title: "", price: "", royalty: "" });
                  }}
                  className="mt-4 px-4 py-2 text-purple-600 hover:underline"
                >
                  Register Another Artwork
                </button>
              </div>
            )}
          </div>
        )}

        {activeTab === "license" && (
          <div>
            <h4 className="text-xl font-bold mb-4">Purchase License</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
              Purchase a license to use registered artwork (e.g., for AI training)
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Mock Available Artworks */}
              {[
                { id: 1234, title: "Digital Dreams #1", artist: "0x742d...89e3", price: 0.05 },
                { id: 5678, title: "Neon Nights", artist: "0x8a3c...12f4", price: 0.08 },
                registered && { id: artworkId, title: artwork.title, artist: "You", price: Number(artwork.price) }
              ].filter(Boolean).map((art: any) => (
                <div key={art.id} className="p-4 border-2 border-gray-200 dark:border-gray-700 rounded-lg hover:border-purple-400 transition-colors">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h5 className="font-bold">{art.title}</h5>
                      <p className="text-sm text-gray-600 dark:text-gray-400">by {art.artist}</p>
                      <p className="text-xs text-gray-500">ID: #{art.id}</p>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-lg">{art.price} ETH</div>
                    </div>
                  </div>

                  <div className="space-y-2 mb-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Training License:</span>
                      <span className="font-semibold">{art.price} ETH</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Commercial License:</span>
                      <span className="font-semibold">{(art.price * 2).toFixed(2)} ETH</span>
                    </div>
                  </div>

                  <button
                    onClick={() => alert(`License purchased for "${art.title}"!\n\nIn a real system, this would:\n• Transfer payment to the artist\n• Record the license on the blockchain\n• Grant you usage rights`)}
                    className="w-full px-4 py-2 bg-blue-600 text-white rounded font-semibold hover:bg-blue-700 transition-colors"
                  >
                    Purchase Training License
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "attribution" && (
          <div>
            <h4 className="text-xl font-bold mb-4">AI Attribution Tracker</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
              When AI generates art, record which artworks influenced the output
            </p>

            <div className="p-6 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg mb-6">
              <h5 className="font-bold mb-4">Example Attribution Record</h5>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded">
                  <div>
                    <div className="font-medium">Digital Dreams #1</div>
                    <div className="text-xs text-gray-500">ID: #1234</div>
                  </div>
                  <div className="flex items-center">
                    <div className="w-32 h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden mr-2">
                      <div className="h-full bg-purple-600" style={{ width: "40%" }} />
                    </div>
                    <span className="font-bold">40%</span>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded">
                  <div>
                    <div className="font-medium">Neon Nights</div>
                    <div className="text-xs text-gray-500">ID: #5678</div>
                  </div>
                  <div className="flex items-center">
                    <div className="w-32 h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden mr-2">
                      <div className="h-full bg-purple-600" style={{ width: "35%" }} />
                    </div>
                    <span className="font-bold">35%</span>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded">
                  <div>
                    <div className="font-medium">Cyber Samurai</div>
                    <div className="text-xs text-gray-500">ID: #9101</div>
                  </div>
                  <div className="flex items-center">
                    <div className="w-32 h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden mr-2">
                      <div className="h-full bg-purple-600" style={{ width: "25%" }} />
                    </div>
                    <span className="font-bold">25%</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 bg-white dark:bg-gray-800 rounded">
                <h6 className="font-bold mb-2">When AI Art is Sold:</h6>
                <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">
                  If this AI-generated piece sells for 1 ETH with 10% royalty to source artists:
                </p>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span>Digital Dreams #1 (40% influence):</span>
                    <span className="font-bold text-green-600">0.04 ETH</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Neon Nights (35% influence):</span>
                    <span className="font-bold text-green-600">0.035 ETH</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Cyber Samurai (25% influence):</span>
                    <span className="font-bold text-green-600">0.025 ETH</span>
                  </div>
                </div>
                <p className="text-xs text-gray-500 mt-3">
                  * Royalties distributed automatically by smart contract
                </p>
              </div>
            </div>

            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded">
              <h6 className="font-bold mb-2">Why This Matters:</h6>
              <ul className="text-sm space-y-1 text-gray-700 dark:text-gray-300">
                <li>✓ Artists get credited for their influence on AI generations</li>
                <li>✓ Automatic, transparent compensation system</li>
                <li>✓ Immutable record of attribution on blockchain</li>
                <li>✓ Proportional royalties based on actual influence</li>
              </ul>
            </div>
          </div>
        )}
      </div>

      {/* View Contract */}
      <div className="mt-6">
        <a
          href="/contracts/ArtLicense.sol"
          className="inline-flex items-center px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-700 transition-colors"
          target="_blank"
        >
          <span className="mr-2">📄</span>
          View Full Smart Contract Code
        </a>
      </div>
    </div>
  );
}
