// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

/**
 * @title ArtLicense
 * @dev Smart contract for managing art licensing with attribution and royalty distribution
 * This is a prototype demonstrating how blockchain could solve AI art attribution issues
 */
contract ArtLicense {
    struct Artwork {
        address artist;
        string title;
        string ipfsHash; // IPFS hash of the artwork
        uint256 licensePrice;
        uint256 royaltyPercentage; // Percentage in basis points (100 = 1%)
        bool isAvailable;
        uint256 totalLicenses;
        uint256 totalRoyalties;
    }

    struct License {
        uint256 artworkId;
        address licensee;
        uint256 timestamp;
        string usageType; // "training", "commercial", "personal"
        bool active;
    }

    struct Attribution {
        uint256 artworkId;
        uint256 aiGenerationId;
        uint256 influencePercentage; // How much this artwork influenced the generation
    }

    // State variables
    mapping(uint256 => Artwork) public artworks;
    mapping(uint256 => License) public licenses;
    mapping(uint256 => Attribution[]) public aiGenerationAttributions;

    uint256 public artworkCount;
    uint256 public licenseCount;
    uint256 public aiGenerationCount;

    // Events
    event ArtworkRegistered(uint256 indexed artworkId, address indexed artist, string title);
    event LicensePurchased(uint256 indexed licenseId, uint256 indexed artworkId, address indexed licensee, string usageType);
    event RoyaltyPaid(uint256 indexed artworkId, address indexed artist, uint256 amount);
    event AIGenerationAttributed(uint256 indexed aiGenerationId, uint256[] artworkIds, uint256[] influencePercentages);

    /**
     * @dev Register new artwork on the blockchain
     */
    function registerArtwork(
        string memory _title,
        string memory _ipfsHash,
        uint256 _licensePrice,
        uint256 _royaltyPercentage
    ) public returns (uint256) {
        require(_royaltyPercentage <= 10000, "Royalty percentage cannot exceed 100%");

        artworkCount++;

        artworks[artworkCount] = Artwork({
            artist: msg.sender,
            title: _title,
            ipfsHash: _ipfsHash,
            licensePrice: _licensePrice,
            royaltyPercentage: _royaltyPercentage,
            isAvailable: true,
            totalLicenses: 0,
            totalRoyalties: 0
        });

        emit ArtworkRegistered(artworkCount, msg.sender, _title);
        return artworkCount;
    }

    /**
     * @dev Purchase license to use artwork
     */
    function purchaseLicense(uint256 _artworkId, string memory _usageType) public payable returns (uint256) {
        Artwork storage artwork = artworks[_artworkId];
        require(artwork.isAvailable, "Artwork not available");
        require(msg.value >= artwork.licensePrice, "Insufficient payment");

        // Transfer payment to artist
        payable(artwork.artist).transfer(msg.value);

        licenseCount++;
        licenses[licenseCount] = License({
            artworkId: _artworkId,
            licensee: msg.sender,
            timestamp: block.timestamp,
            usageType: _usageType,
            active: true
        });

        artwork.totalLicenses++;

        emit LicensePurchased(licenseCount, _artworkId, msg.sender, _usageType);
        return licenseCount;
    }

    /**
     * @dev Record attribution for AI-generated art
     * This function tracks which artworks influenced an AI generation
     */
    function recordAIAttribution(
        uint256[] memory _artworkIds,
        uint256[] memory _influencePercentages
    ) public returns (uint256) {
        require(_artworkIds.length == _influencePercentages.length, "Arrays must be same length");
        require(_artworkIds.length > 0, "Must attribute at least one artwork");

        uint256 totalInfluence = 0;
        for (uint256 i = 0; i < _influencePercentages.length; i++) {
            totalInfluence += _influencePercentages[i];
        }
        require(totalInfluence == 10000, "Influence percentages must sum to 100%");

        aiGenerationCount++;

        for (uint256 i = 0; i < _artworkIds.length; i++) {
            aiGenerationAttributions[aiGenerationCount].push(Attribution({
                artworkId: _artworkIds[i],
                aiGenerationId: aiGenerationCount,
                influencePercentage: _influencePercentages[i]
            }));
        }

        emit AIGenerationAttributed(aiGenerationCount, _artworkIds, _influencePercentages);
        return aiGenerationCount;
    }

    /**
     * @dev Distribute royalties for AI-generated art
     * When AI art is sold, royalties are automatically distributed to source artists
     */
    function distributeAIRoyalties(uint256 _aiGenerationId) public payable {
        require(aiGenerationAttributions[_aiGenerationId].length > 0, "No attributions found");

        Attribution[] memory attributions = aiGenerationAttributions[_aiGenerationId];

        for (uint256 i = 0; i < attributions.length; i++) {
            Attribution memory attr = attributions[i];
            Artwork storage artwork = artworks[attr.artworkId];

            // Calculate royalty based on influence percentage
            uint256 royaltyAmount = (msg.value * attr.influencePercentage * artwork.royaltyPercentage) / (10000 * 10000);

            if (royaltyAmount > 0) {
                payable(artwork.artist).transfer(royaltyAmount);
                artwork.totalRoyalties += royaltyAmount;
                emit RoyaltyPaid(attr.artworkId, artwork.artist, royaltyAmount);
            }
        }
    }

    /**
     * @dev Get artwork details
     */
    function getArtwork(uint256 _artworkId) public view returns (
        address artist,
        string memory title,
        string memory ipfsHash,
        uint256 licensePrice,
        uint256 royaltyPercentage,
        bool isAvailable,
        uint256 totalLicenses,
        uint256 totalRoyalties
    ) {
        Artwork memory artwork = artworks[_artworkId];
        return (
            artwork.artist,
            artwork.title,
            artwork.ipfsHash,
            artwork.licensePrice,
            artwork.royaltyPercentage,
            artwork.isAvailable,
            artwork.totalLicenses,
            artwork.totalRoyalties
        );
    }

    /**
     * @dev Get attribution details for AI generation
     */
    function getAIAttributions(uint256 _aiGenerationId) public view returns (Attribution[] memory) {
        return aiGenerationAttributions[_aiGenerationId];
    }

    /**
     * @dev Check if address has license for artwork
     */
    function hasLicense(address _licensee, uint256 _artworkId, string memory _usageType) public view returns (bool) {
        for (uint256 i = 1; i <= licenseCount; i++) {
            License memory license = licenses[i];
            if (
                license.licensee == _licensee &&
                license.artworkId == _artworkId &&
                license.active &&
                keccak256(bytes(license.usageType)) == keccak256(bytes(_usageType))
            ) {
                return true;
            }
        }
        return false;
    }
}
