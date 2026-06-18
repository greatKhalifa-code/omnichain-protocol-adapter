# Omnichain Protocol Adapter SDK

An open-source, pluggable TypeScript SDK constructed for routing asset swaps natively across decentralized environments.

## System Architecture

This SDK uses an abstract interface configuration. The core pipeline manages registration, verification, and fallback protection logic. Specific blockchain protocols are decoupled as isolated adapter modules inside `src/adapters/`.

## Open Source Governance & Drips Wave Sprints

Development, protocol expansions, and edge-case testing are funded directly using **Drips Wave** contribution cycles.

- Sprints execute on strict, recurring 1-week timelines.
- Claim target tasks within open issue logs containing complexity points before building.
- Contributors must pass platform KYC via the Drips UI prior to system task assignment.

## Quick Start

### Installation

```bash
npm install
npm run build
```

### Usage

```typescript
import { OmnichainSDK, MockProtocolAdapter } from 'omnichain-protocol-sdk';

const sdk = new OmnichainSDK();
const mockAdapter = new MockProtocolAdapter();

sdk.registerAdapter(mockAdapter);

const quote = await sdk.getBestQuote(
  { symbol: 'ETH', address: '0x...', decimals: 18, chainId: 1 },
  { symbol: 'USDC', address: '0x...', decimals: 6, chainId: 1 },
  '1000000000000000000' // 1 ETH in wei
);

console.log(quote);
```

## Project Structure

```
omnichain-sdk/
├── package.json           # Project metadata and dependencies
├── tsconfig.json          # TypeScript compiler configuration
├── README.md              # This file
├── CONTRIBUTING.md        # Contribution guidelines
└── src/
    ├── index.ts           # Main export entry point
    ├── types.ts           # Core TypeScript interfaces
    ├── core.ts            # OmnichainSDK class implementation
    └── adapters/
        └── mockAdapter.ts # Reference adapter implementation
```

## Core Components

### OmnichainSDK

The central orchestrator managing adapter registration and quote aggregation.

**Key Methods:**

- `registerAdapter(adapter: IProtocolAdapter)` — Dynamically register a protocol adapter
- `getAdapter(id: string)` — Retrieve a specific adapter by ID
- `getAllAdapters()` — Get all registered adapters
- `getBestQuote(fromToken, toToken, amount)` — Aggregate quotes and return the best option

### IProtocolAdapter Interface

Every protocol addition must implement this strict contract:

```typescript
interface IProtocolAdapter {
  readonly id: string;
  readonly supportedChainIds: number[];
  getQuote(fromToken: Token, toToken: Token, amount: string): Promise<Quote>;
  buildSwapTransaction(quote: Quote, userAddress: string): Promise<TransactionDetails>;
}
```

### Types

- **Token** — Represents an ERC-20 token with symbol, address, decimals, and chain ID
- **Quote** — Contains swap pricing, gas estimates, and route data
- **TransactionDetails** — Encodes executable transaction parameters
- **IProtocolAdapter** — Interface contract for all protocol adapters

## Building & Testing

```bash
# Build TypeScript to JavaScript
npm run build

# Run tests (placeholder)
npm run test
```

Output artifacts are generated in the `dist/` directory with full type declarations.

## License

MIT
