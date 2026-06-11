# NFT Collection — ERC-721 + Hardhat

A production-ready ERC-721 NFT collection contract with whitelist minting, per-token metadata, and revenue withdrawal.

## Features

- Whitelist mint (presale) with owner toggle
- Per-token IPFS metadata URI
- Configurable mint price in ETH
- Hard cap on max supply
- Owner withdrawal of mint revenue
- Fully tested (6 tests)
- Verified on Etherscan

## Deployed Contract (Sepolia Testnet)

[0xb8bcB5bfE32d284c8a7e514A54f51edE55eE1eed](https://sepolia.etherscan.io/address/0xb8bcB5bfE32d284c8a7e514A54f51edE55eE1eed#code)

## Stack

- Solidity 0.8.24
- Hardhat 2
- OpenZeppelin Contracts v5
- Ethers.js

## Setup

```bash
npm install
cp .env.example .env
# Fill in your SEPOLIA_RPC_URL, PRIVATE_KEY, ETHERSCAN_API_KEY
```

## Test

```bash
npx hardhat test
```

## Deploy

```bash
npx hardhat run scripts/deploy.js --network sepolia
```
