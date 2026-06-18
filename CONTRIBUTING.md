# Open Source Contribution Workflow

We appreciate your work to grow the multi-chain adapter network! This repository is optimized for **Drips Wave** sprint cycles.

## Reward Tiers & Point Values

Points translate into proportional rewards out of the Wave pool upon successful merging:

- **Trivial (100 Points):** Type refinements, code comment additions, typo corrections, dependency bumps.
- **Medium (150 Points):** Extending unit tests on existing adapters, adding input validation layers.
- **High (200 Points):** Implementing an entire live smart contract protocol interaction adapter within `src/adapters/` executing the standard `IProtocolAdapter` contract interface.

## Submission Rules

1. **Assignment Checks:** Ensure you are formally assigned an issue inside GitHub before opening a Pull Request.
2. **KYC Requirement:** Rewards will only distribute to verified identities on the Drips network platform.
3. **Concurrency:** Maximum of 4 active tickets assigned to an individual contributor per active wave.

## Adding a New Protocol Adapter

### Step 1: Create Adapter File

Create a new file in `src/adapters/` following the naming convention: `{protocolName}Adapter.ts`

### Step 2: Implement IProtocolAdapter

Your adapter must strictly implement the `IProtocolAdapter` interface:

```typescript
import { IProtocolAdapter, Token, Quote, TransactionDetails } from '../types';

export class UniswapV3Adapter implements IProtocolAdapter {
  public readonly id = 'uniswap-v3';
  public readonly supportedChainIds = [1, 10, 137, 42161]; // Add supported chains

  public async getQuote(
    fromToken: Token,
    toToken: Token,
    amount: string
  ): Promise<Quote> {
    // Implement quote fetching logic
    // Connect to live smart contract or API endpoint
  }

  public async buildSwapTransaction(
    quote: Quote,
    userAddress: string
  ): Promise<TransactionDetails> {
    // Construct and return executable transaction
  }
}
```

### Step 3: Export Adapter

Update `src/index.ts` to export your new adapter:

```typescript
export * from './adapters/uniswapV3Adapter';
```

### Step 4: Test Integration

Ensure your adapter:

- Correctly implements both required methods
- Returns properly formatted `Quote` and `TransactionDetails` objects
- Handles errors gracefully
- Supports declared chain IDs

### Step 5: Submit Pull Request

- Include adapter implementation
- Add JSDoc comments for clarity
- Reference the assigned GitHub issue number
- Provide testing evidence or usage examples

## Code Standards

- Use strict TypeScript (`strict: true` in tsconfig.json)
- Add JSDoc comments for public methods
- Follow existing code style and naming conventions
- Ensure compilation succeeds: `npm run build`
- Target ES2022 and CommonJS module format

## Questions?

Refer to the main README.md for architecture details or reach out via GitHub issues.
