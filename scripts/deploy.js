const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying with account:", deployer.address);

  const name = process.env.NFT_NAME || "MyNFT";
  const symbol = process.env.NFT_SYMBOL || "MNFT";
  const maxSupply = process.env.MAX_SUPPLY || 1000;
  const mintPrice = hre.ethers.parseEther(process.env.MINT_PRICE || "0.01");
  const whitelistOnly = process.env.WHITELIST_ONLY === "true";

  const NFTCollection = await hre.ethers.getContractFactory("NFTCollection");
  const nft = await NFTCollection.deploy(
    name, symbol, maxSupply, mintPrice, whitelistOnly, deployer.address
  );
  await nft.waitForDeployment();

  const address = await nft.getAddress();
  console.log(`${name} (${symbol}) deployed to: ${address}`);
  console.log(`Max supply: ${maxSupply} | Mint price: ${hre.ethers.formatEther(mintPrice)} ETH | Whitelist: ${whitelistOnly}`);
  console.log(`\nVerify with:\nnpx hardhat verify --network sepolia ${address} "${name}" "${symbol}" "${maxSupply}" "${mintPrice}" "${whitelistOnly}" "${deployer.address}"`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
