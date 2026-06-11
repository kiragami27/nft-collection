const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("NFTCollection", function () {
  let nft, owner, addr1, addr2;
  const NAME = "MyNFT";
  const SYMBOL = "MNFT";
  const MAX_SUPPLY = 100;
  const MINT_PRICE = ethers.parseEther("0.01");
  const TOKEN_URI = "ipfs://QmTest123";

  beforeEach(async function () {
    [owner, addr1, addr2] = await ethers.getSigners();
    const NFTCollection = await ethers.getContractFactory("NFTCollection");
    nft = await NFTCollection.deploy(NAME, SYMBOL, MAX_SUPPLY, MINT_PRICE, false, owner.address);
  });

  it("sets correct name, symbol and max supply", async function () {
    expect(await nft.name()).to.equal(NAME);
    expect(await nft.symbol()).to.equal(SYMBOL);
    expect(await nft.maxSupply()).to.equal(MAX_SUPPLY);
    expect(await nft.mintPrice()).to.equal(MINT_PRICE);
  });

  it("mints an NFT with correct tokenURI", async function () {
    await nft.connect(addr1).mint(addr1.address, TOKEN_URI, { value: MINT_PRICE });
    expect(await nft.ownerOf(1)).to.equal(addr1.address);
    expect(await nft.tokenURI(1)).to.equal(TOKEN_URI);
    expect(await nft.totalMinted()).to.equal(1);
  });

  it("rejects mint with insufficient payment", async function () {
    await expect(
      nft.connect(addr1).mint(addr1.address, TOKEN_URI, { value: ethers.parseEther("0.001") })
    ).to.be.revertedWith("Insufficient payment");
  });

  it("enforces whitelist when enabled", async function () {
    const NFTCollection = await ethers.getContractFactory("NFTCollection");
    const wlNft = await NFTCollection.deploy(NAME, SYMBOL, MAX_SUPPLY, MINT_PRICE, true, owner.address);

    await expect(
      wlNft.connect(addr1).mint(addr1.address, TOKEN_URI, { value: MINT_PRICE })
    ).to.be.revertedWith("Not whitelisted");

    await wlNft.addToWhitelist([addr1.address]);
    await wlNft.connect(addr1).mint(addr1.address, TOKEN_URI, { value: MINT_PRICE });
    expect(await wlNft.ownerOf(1)).to.equal(addr1.address);
  });

  it("allows owner to withdraw funds", async function () {
    await nft.connect(addr1).mint(addr1.address, TOKEN_URI, { value: MINT_PRICE });
    const before = await ethers.provider.getBalance(owner.address);
    await nft.withdraw();
    const after = await ethers.provider.getBalance(owner.address);
    expect(after).to.be.gt(before);
  });

  it("enforces max supply", async function () {
    const NFTCollection = await ethers.getContractFactory("NFTCollection");
    const smallNft = await NFTCollection.deploy(NAME, SYMBOL, 1, MINT_PRICE, false, owner.address);
    await smallNft.connect(addr1).mint(addr1.address, TOKEN_URI, { value: MINT_PRICE });
    await expect(
      smallNft.connect(addr2).mint(addr2.address, TOKEN_URI, { value: MINT_PRICE })
    ).to.be.revertedWith("Max supply reached");
  });
});
