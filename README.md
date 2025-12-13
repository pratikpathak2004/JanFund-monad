<div align="center">

# <span style="color: #00ffff;">🎯</span> <span style="color: #8a2be2;">JanFund</span>

### <span style="color: #00ffff;">⚡</span> Decentralized Democratic Voting Platform for Causes

[![Solidity](https://img.shields.io/badge/Solidity-0.8.20-363636?style=for-the-badge&logo=solidity&logoColor=white)](https://soliditylang.org/)
[![React](https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![Foundry](https://img.shields.io/badge/Foundry-Latest-FF6C37?style=for-the-badge&logo=ethereum&logoColor=white)](https://getfoundry.sh/)
[![Monad](https://img.shields.io/badge/Monad-Testnet-00D4FF?style=for-the-badge&logo=ethereum&logoColor=white)](https://monad.xyz/)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

**<span style="color: #00ffff;">Empowering communities</span> through <span style="color: #8a2be2;">transparent, democratic</span> funding decisions on the blockchain**

---

</div>

<div align="center">

### <span style="color: #00ffff;">🌟</span> <span style="color: #8a2be2;">Decentralized</span> • <span style="color: #00ffff;">Democratic</span> • <span style="color: #8a2be2;">Transparent</span> • <span style="color: #00ffff;">Secure</span> <span style="color: #8a2be2;">🌟</span>

</div>

---

## 📖 Table of Contents

- [✨ Overview](#-overview)
- [🎨 Features](#-features)
- [🏗️ Architecture](#️-architecture)
- [🛠️ Tech Stack](#️-tech-stack)
- [🚀 Quick Start](#-quick-start)
- [📱 Usage Guide](#-usage-guide)
- [🔐 Smart Contract](#-smart-contract)
- [🎯 Project Structure](#-project-structure)
- [🧪 Testing](#-testing)
- [🌐 Network Configuration](#-network-configuration)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)

---

## ✨ Overview

<div align="center">

### <span style="color: #00ffff;">🎯</span> **What is <span style="color: #8a2be2;">JanFund</span>?**

<span style="color: #ffffff;">JanFund</span> is a revolutionary **<span style="color: #00ffff;">blockchain-based democratic voting platform</span>** that empowers communities to collectively decide which causes deserve funding. Built on **<span style="color: #8a2be2;">Monad blockchain</span>**, it combines the transparency of smart contracts with an intuitive, modern UI to create a fair and secure funding mechanism.

</div>

### <span style="color: #00ffff;">🌟</span> **Key Highlights**

- <span style="color: #00ffff;">🗳️</span> **One Vote Per User** - True democracy, regardless of deposit amount
- <span style="color: #8a2be2;">🔄</span> **Multi-Round Voting** - Continuous funding cycles for ongoing impact
- <span style="color: #00ffff;">💰</span> **Transparent Pooling** - All funds are visible and secure on-chain
- <span style="color: #8a2be2;">⚡</span> **Instant Distribution** - Winners receive funds immediately after voting ends
- <span style="color: #00ffff;">🛡️</span> **Secure & Audited** - Built with security best practices
- <span style="color: #8a2be2;">🎨</span> **Beautiful UI** - Glassmorphism design with smooth animations

---

## 🎨 Features

<div align="center">

| Feature | Description | Status |
|:------:|:-----------|:------:|
| 🎯 **Create Causes** | Submit causes with title, description, and category | ✅ |
| 💵 **Deposit Funds** | Contribute to the voting pool (min 0.001 MON) | ✅ |
| 🗳️ **Democratic Voting** | One vote per user per round | ✅ |
| 🏆 **Winner Selection** | Automatic winner selection based on votes | ✅ |
| 💸 **Instant Payout** | Winner receives entire pool instantly | ✅ |
| 🔄 **Multi-Round System** | Continuous voting cycles | ✅ |
| ⏱️ **Timer System** | Automatic voting period management | ✅ |
| 🛑 **Emergency Pause** | Owner can pause/unpause contract | ✅ |
| 📊 **Real-time Stats** | Live pool size, vote counts, and more | ✅ |
| 🌐 **Network Detection** | Automatic Monad network detection | ✅ |

</div>

### 🎭 **UI/UX Features**

- ✨ **Glassmorphism Design** - Modern frosted glass aesthetic
- 🎬 **Smooth Animations** - Powered by Framer Motion
- 🌈 **Dark Theme** - Eye-friendly dark mode with neon accents
- 📱 **Fully Responsive** - Works on all devices
- 🎨 **Custom Typography** - Orbitron & Outfit fonts
- 🎯 **Floating Navigation** - Sticky navbar with hover effects
- 💫 **Animated Cards** - Dynamic card animations on landing page

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      JanFund Ecosystem                      │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
        ┌─────────────────────────────────────┐
        │      Frontend (React + Vite)         │
        │  ┌───────────────────────────────┐  │
        │  │  Landing Page (Marketing)     │  │
        │  │  Dashboard (Main App)        │  │
        │  │  About Page                  │  │
        │  └───────────────────────────────┘  │
        │  ┌───────────────────────────────┐  │
        │  │  Components:                  │  │
        │  │  • Web3Connection            │  │
        │  │  • CreateCause               │  │
        │  │  • CauseList                 │  │
        │  │  • DepositFunds              │  │
        │  │  • VotingStatus              │  │
        │  │  • WinnerDisplay             │  │
        │  └───────────────────────────────┘  │
        └──────────────┬──────────────────────┘
                       │
                       │ (Ethers.js)
                       ▼
        ┌─────────────────────────────────────┐
        │   Smart Contract (Solidity)          │
        │   ┌─────────────────────────────┐   │
        │   │  CauseVote.sol              │   │
        │   │  • Cause Management         │   │
        │   │  • Voting Logic             │   │
        │   │  • Fund Distribution        │   │
        │   │  • Multi-Round System       │   │
        │   └─────────────────────────────┘   │
        └──────────────┬──────────────────────┘
                       │
                       ▼
        ┌─────────────────────────────────────┐
        │      Monad Blockchain                │
        │      (Testnet: Chain ID 10143)      │
        └─────────────────────────────────────┘
```

---

## 🛠️ Tech Stack

<div align="center">

### 🔷 **Smart Contracts**
![Solidity](https://img.shields.io/badge/Solidity-0.8.20-363636?style=flat-square&logo=solidity&logoColor=white)
![Foundry](https://img.shields.io/badge/Foundry-Latest-FF6C37?style=flat-square&logo=ethereum&logoColor=white)

### ⚛️ **Frontend**
![React](https://img.shields.io/badge/React-19.2-61DAFB?style=flat-square&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-7.2-646CFF?style=flat-square&logo=vite&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer%20Motion-12.23-0055FF?style=flat-square&logo=framer&logoColor=white)
![Ethers.js](https://img.shields.io/badge/Ethers.js-6.16-3C3C3D?style=flat-square&logo=ethereum&logoColor=white)

### 🎨 **Styling**
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![Google Fonts](https://img.shields.io/badge/Google%20Fonts-Orbitron%20%7C%20Outfit-4285F4?style=flat-square&logo=google&logoColor=white)

### 🔗 **Blockchain**
![Monad](https://img.shields.io/badge/Monad-Testnet-00D4FF?style=flat-square&logo=ethereum&logoColor=white)
![MetaMask](https://img.shields.io/badge/MetaMask-Compatible-FF6B35?style=flat-square&logo=metamask&logoColor=white)

</div>

---

## 🚀 Quick Start

### 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **Foundry** - [Install Guide](https://getfoundry.sh/)
- **MetaMask** - [Install Extension](https://metamask.io/)
- **Git** - [Download](https://git-scm.com/)

### 🔧 Installation

<details>
<summary><b>📦 Step 1: Clone the Repository</b></summary>

```bash
git clone https://github.com/yourusername/JanFUND.git
cd JanFUND
```

</details>

<details>
<summary><b>⚙️ Step 2: Install Foundry (if not installed)</b></summary>

```bash
npm run install:foundry
# Or manually:
curl -L https://foundry.paradigm.xyz | bash
foundryup
```

</details>

<details>
<summary><b>📥 Step 3: Install Dependencies</b></summary>

```bash
npm run install:all
```

This will install:
- Root dependencies (dotenv)
- Frontend dependencies (React, Vite, Ethers.js, etc.)

</details>

<details>
<summary><b>🔐 Step 4: Configure Environment</b></summary>

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit `.env` and add your configuration:

```env
PRIVATE_KEY=<your_deployer_private_key>
MONAD_RPC_URL=https://testnet-rpc.monad.xyz
```

⚠️ **Security Note**: 
- Never commit your `.env` file to version control!
- Never share your private key publicly
- Use a dedicated deployer wallet, not your main wallet
- Keep your private key secure and backed up safely

</details>

<details>
<summary><b>🏗️ Step 5: Build Smart Contract</b></summary>

```bash
npm run build-contract
```

This will:
- Compile the Solidity contract
- Extract the ABI to `frontend/src/utils/CauseVoteABI.json`

</details>

<details>
<summary><b>🚀 Step 6: Deploy Contract</b></summary>

**For Monad Testnet:**
```bash
npm run deploy
```

**For Local Testing:**
```bash
# Terminal 1: Start Anvil
npm run anvil

# Terminal 2: Deploy to local
npm run deploy:local
```

The contract address will be automatically saved to `frontend/src/contractAddress.json`

</details>

<details>
<summary><b>🎨 Step 7: Start Frontend</b></summary>

```bash
npm run frontend
```

The app will open at `http://localhost:5173` (Vite default port)

</details>

---

## 📱 Usage Guide

### 🎯 **For Users**

1. **Connect Wallet**
   - Click "Connect Wallet" button
   - Approve MetaMask connection
   - Ensure you're on Monad Testnet (Chain ID: 10143)

2. **Deposit Funds**
   - Enter amount (minimum 0.001 MON)
   - Click "Deposit"
   - Confirm transaction in MetaMask

3. **Create a Cause**
   - Fill in title, description, category, and receiver address
   - Click "Create Cause"
   - Wait for transaction confirmation

4. **Vote for Causes**
   - Browse active causes
   - Click "Vote" on your preferred cause
   - Confirm transaction

5. **Withdraw Deposit** (Optional)
   - Click "Withdraw" to get your deposit back
   - Note: You can only withdraw if you haven't voted

### 👨‍💼 **For Contract Owner**

1. **Start Voting Period**
   - Click "Start Voting" to begin a new round
   - Set the voting duration

2. **End Voting Period**
   - Click "End Voting" to conclude the round
   - Winner is automatically selected and paid

3. **Emergency Controls**
   - Use "Pause" to halt all operations
   - Use "Unpause" to resume operations

---

## 🔐 Smart Contract

### 📝 **Key Functions**

```solidity
// Create a new cause
function createCause(
    string memory _title,
    string memory _description,
    string memory _category,
    address _receiver
) public returns (uint256)

// Deposit funds to participate
function depositFunds() public payable

// Vote for a cause (one vote per user per round)
function voteForCause(uint256 _causeId) public

// End voting and distribute funds
function endVoting() public onlyOwner

// Withdraw your deposit (if not voted)
function withdrawDeposit() public
```

### 🔒 **Security Features**

- ✅ Minimum deposit requirement (0.001 MON)
- ✅ Input validation (string length limits)
- ✅ One vote per user per round
- ✅ Emergency pause functionality
- ✅ Direct ETH transfer prevention
- ✅ Owner-only functions protected

### 📊 **Contract Constants**

| Constant | Value | Purpose |
|:--------:|:-----:|:--------|
| `MIN_DEPOSIT` | 0.001 ether | Prevents spam |
| `MAX_TITLE_LENGTH` | 100 | Title validation |
| `MAX_DESCRIPTION_LENGTH` | 500 | Description validation |
| `MAX_CATEGORY_LENGTH` | 50 | Category validation |

---

## 🎯 Project Structure

```
JanFUND/
│
├── 📁 contracts/
│   └── CauseVote.sol              # Main smart contract
│
├── 📁 scripts/
│   ├── DeployCauseVote.s.sol      # Foundry deployment script
│   ├── deploy.sh                   # Deployment script
│   ├── deploy-local.sh             # Local deployment
│   └── extractABI.js               # ABI extraction utility
│
├── 📁 test/
│   ├── CauseVote.t.sol             # Main test suite
│   ├── CauseVoteMultiRound.t.sol   # Multi-round tests
│   └── CauseVoteRound2.t.sol       # Round 2 tests
│
├── 📁 frontend/
│   ├── 📁 src/
│   │   ├── 📁 components/
│   │   │   ├── Web3Connection.jsx   # Wallet connection
│   │   │   ├── CreateCause.jsx      # Create cause form
│   │   │   ├── CauseList.jsx        # Display causes
│   │   │   ├── DepositFunds.jsx     # Deposit interface
│   │   │   ├── VotingStatus.jsx     # Voting controls
│   │   │   ├── WinnerDisplay.jsx    # Winner showcase
│   │   │   ├── Stats.jsx            # Statistics
│   │   │   └── NetworkCheck.jsx     # Network validation
│   │   │
│   │   ├── 📁 pages/
│   │   │   ├── Landing.jsx          # Landing page
│   │   │   ├── Dashboard.jsx        # Main app
│   │   │   └── About.jsx            # About page
│   │   │
│   │   ├── 📁 utils/
│   │   │   ├── CauseVoteABI.json    # Contract ABI
│   │   │   └── contract.js          # Contract utilities
│   │   │
│   │   ├── App.jsx                  # Main app component
│   │   └── main.jsx                 # Entry point
│   │
│   ├── package.json
│   └── vite.config.js
│
├── foundry.toml                     # Foundry configuration
├── package.json                     # Root package.json
└── README.md                        # This file
```

---

## 🧪 Testing

### 🏃 **Run Tests**

```bash
# Run all tests
npm run test

# Watch mode (auto-rerun on changes)
npm run test:watch

# Verbose output
npm run test:verbose
```

### ✅ **Test Coverage**

- ✅ Cause creation
- ✅ Fund deposits
- ✅ Voting mechanism
- ✅ Multi-round voting
- ✅ Winner selection
- ✅ Fund distribution
- ✅ Deposit withdrawal
- ✅ Emergency pause
- ✅ Input validation

---

## 🌐 Network Configuration

### 🔗 **Monad Testnet**

| Parameter | Value |
|:---------:|:-----:|
| **Chain ID** | `10143` |
| **RPC URL** | `https://testnet-rpc.monad.xyz` |
| **Currency** | MON (testnet) |
| **Explorer** | Coming soon |

### 🔧 **MetaMask Setup**

1. Open MetaMask
2. Click network dropdown → "Add Network"
3. Enter:
   - **Network Name**: Monad Testnet
   - **RPC URL**: `https://testnet-rpc.monad.xyz`
   - **Chain ID**: `10143`
   - **Currency Symbol**: MON

---

## 🤝 Contributing

We welcome contributions! Here's how you can help:

1. 🍴 **Fork** the repository
2. 🌿 **Create** a feature branch (`git checkout -b feature/AmazingFeature`)
3. 💾 **Commit** your changes (`git commit -m 'Add some AmazingFeature'`)
4. 📤 **Push** to the branch (`git push origin feature/AmazingFeature`)
5. 🔀 **Open** a Pull Request

### 📝 **Contributing Guidelines**

- Follow existing code style
- Write tests for new features
- Update documentation
- Ensure all tests pass

---

## 👥 Team

<div align="center">

### 🚀 **Meet the JanFund Team**

| Name | GitHub | Role |
|:----:|:------:|:----:|
| **Shreyas** | [@VagabondBushido](https://github.com/VagabondBushido) | Core Developer |
| **Harshwardhan** | [@Gruuttttt](https://github.com/Gruuttttt) | Core Developer |
| **Pratik** | [@pratikpathak2004](https://github.com/pratikpathak2004) | Core Developer |
| **Siddheshwar** | [@Siddheshwar-cloud](https://github.com/Siddheshwar-cloud) | Core Developer |

</div>

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

<div align="center">

### 🌟 **Built with <span style="color: #ff006e;">❤️</span> for the <span style="color: #00ffff;">Monad</span> Ecosystem**

```
╔═══════════════════════════════════════════════════════════════╗
║                                                               ║
║              Thank you for using JanFund! 🎉                 ║
║                                                               ║
║     Empowering communities through transparent democracy     ║
║                                                               ║
╚═══════════════════════════════════════════════════════════════╝
```

**Connect with us:**

[![X (Twitter)](https://img.shields.io/badge/X%20(Twitter)-@VagabondBushido-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/VagabondBushido)

**⭐ Star this repo if you find it helpful! ⭐**

</div>

---

<div align="center">

**Made with** ❤️ **by the JanFund Team**

**Shreyas** • **Harshwardhan** • **Pratik** • **Siddheshwar**

*Last updated: 2024*

</div>
