export type ResumeEntry = {
  title: string
  aside: string
  role?: string
  dates?: string
  bullets?: string[]
}

export type ResumeSection = {
  heading: string
  text?: string
  entries?: ResumeEntry[]
  bullets?: string[]
  note?: string
}

export type Resume = {
  name: string
  contact: string[]
  sections: ResumeSection[]
}

const RESUME: Resume = {
  name: 'Shubham Tiwari',
  contact: [
    '9323315388',
    '[shubht3303@gmail.com](mailto:shubht3303@gmail.com)',
    '[github.com/0xshubhs](https://github.com/0xshubhs)',
    '[0xshubhs.com](https://www.0xshubhs.com)',
    '[x.com/shubhamtwtt](https://x.com/shubhamtwtt)',
  ],
  sections: [
    {
      heading: 'Summary',
      text: 'Blockchain engineer building real-world-asset platforms end to end: Solidity contracts, custom Reth PoA chains, and the Go/TypeScript services and on-chain indexers around them. Lead engineer on three production RWA products at Qoneqt. 338 merged PRs on GitHub, 187 across seven DefiLlama repos. Six paid hackathon wins across FHE, ZK and payments.',
    },
    {
      heading: 'Experience',
      entries: [
        {
          title: 'Qoneqt (Human Quotient Pvt Ltd)',
          aside: 'Remote',
          role: 'Blockchain Engineer',
          dates: 'April 2025 to Present',
          bullets: [
            "Lead engineer on the company's three RWA products: **Maha Fraxn** (fractional RWA exchange), **mahaDELTA** and **Propexty** (tokenized land registries). 2,800+ commits and 94%+ of each repository's commit history across Solidity, Go, TypeScript and React.",
            'Built land tokenization on **ERC-3643**: settlement through a permissioned on-chain registry via an outbox engine, EIP-712 signed Planning Authority approvals, and district-scoped land releases and redemptions.',
            "Each platform runs on its own **custom Reth PoA chain** with explorer, faucet and contract verification. Wrote the mahaDELTA explorer's reorg-safe **Go/PostgreSQL indexer**, which never skips or double counts a block.",
            'Shipped the admin and authority consoles: cross-district release views, KYC review, trade monitoring with exports, fee statistics, and on-chain audit trails keyed by bytes32 listing IDs.',
            'Also on Maha Fraxn: i18n across all 22 Indian scheduled languages, Subgraph plus fallback Node.js indexer (2s to sub-200ms queries), and gasless EIP-712/EIP-2771 flows that removed 60%+ onboarding drop-off.',
          ],
        },
        {
          title: 'Attenomics Labs',
          aside: 'Remote',
          role: 'Solidity Engineer',
          dates: 'Feb 2025 to April 2025',
          bullets: [
            'Wrote end-to-end test suites across the full contract surface (reentrancy, access control, overflows, storage collisions) and audited proxy/UUPS upgrades for storage layout conflicts and initialization bugs.',
            'Built internal tooling to flag front-running, MEV sandwiches, and price manipulation in pending tx flows.',
          ],
        },
      ],
    },
    {
      heading: 'Technologies & Open Source',
      bullets: [
        '**Blockchain & EVM:** Solidity, Foundry, Hardhat, Viem, Wagmi, Ethers.js, ERC-3643, Reth, Avalanche Subnets, EVM internals',
        '**Privacy:** FHE (Zama FHEVM, Fhenix CoFHE, Inco Lightning), ZK (Aleo/Leo), sealed-bid auctions, confidential payments',
        '**Languages & Infra:** Rust, Go, TypeScript, Python, SQL, Node.js, Next.js, PostgreSQL, Redis, Kafka, AWS, Docker, Kubernetes',
        '**Open Source:** 187 merged PRs across seven DefiLlama repos correcting published data against the chain: Hyperliquid perp fees counted twice ($5.1M per 30 days), Mainstreet TVL overstated by $51M, an SDK log cache that dropped data. Also merged in foundry-rs/book, Starknet Quest and witnet/elliptic-curve-solidity.',
      ],
    },
    {
      heading: 'Projects & Hackathon Wins',
      entries: [
        {
          title: 'Sigill, [sigill.store](https://www.sigill.store/)',
          aside: 'Fhenix CoFHE Builder Waves, 850 USDT won',
          bullets: [
            'Private FHE checkout on Base Sepolia: encrypted product IDs and amounts, confidential cUSDC escrow, and AES-wrapped gift-card codes only the buyer can unseal.',
          ],
        },
        {
          title: 'SilentBid, [Github](https://github.com/0xshubhs/aleo-)',
          aside: 'Aleo Privacy Buildathon Winner, 178 USDT',
          bullets: [
            'Sealed-bid ZK auctions on Aleo testnet: commit-reveal BHP256 commitments with uniform max-bid escrow so bids leak nothing; Chainlink CRE variant for Uniswap CCA launches.',
          ],
        },
        {
          title:
            'x402 Sessions, [npm](https://www.npmjs.com/package/elsa-x402-sessions)',
          aside: 'x402 Buildathon, 200 USDC won',
          bullets: [
            'Sign-once settle-many x402 micropayments: TypeScript SDK on npm, hosted facilitator, confidential Solana variant on Inco Lightning.',
          ],
        },
        {
          title:
            'Custom-reth-chain, [Github](https://github.com/0xshubhs/custom-reth-chain)',
          aside: 'Rust, Solidity, Docker',
          bullets: [
            'Full PoA blockchain on Reth, EVM-compatible through Prague: consensus validation, signer-key block production, on-chain governance; 565 Rust and Go tests. Now the base of the chains running in production at Qoneqt.',
          ],
        },
      ],
      note: '**Other wins:** FomoWallet (EthIndia 2024, 350 USDC, Graph Top 10, Excellence in Privacy), AutoFund AI & MarketMind (SoSoValue Buildathon, 100+ USDT each), StealthPass (UNFOLD 2024 Avalanche track winner).',
    },
    {
      heading: 'Education',
      entries: [
        {
          title:
            'Lokmanya Tilak College of Engineering, B.E. Computer Engineering, 8.6 GPA',
          aside: 'Mumbai, May 2025',
        },
      ],
    },
  ],
}

export default RESUME
