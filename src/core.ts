import { IProtocolAdapter, Token, Quote } from './types';

export class OmnichainSDK {
  private adapters: Map<string, IProtocolAdapter> = new Map();

  /**
   * Registers a protocol adapter dynamically into the execution engine.
   */
  public registerAdapter(adapter: IProtocolAdapter): void {
    if (this.adapters.has(adapter.id)) {
      throw new Error(
        `Adapter with ID '${adapter.id}' is already registered.`
      );
    }
    this.adapters.set(adapter.id, adapter);
  }

  public getAdapter(id: string): IProtocolAdapter {
    const adapter = this.adapters.get(id);
    if (!adapter) {
      throw new Error(`Protocol adapter '${id}' not found.`);
    }
    return adapter;
  }

  public getAllAdapters(): IProtocolAdapter[] {
    return Array.from(this.adapters.values());
  }

  /**
   * Aggregates and returns the top performing quote across all registered adapters supporting the chain layout.
   */
  public async getBestQuote(
    fromToken: Token,
    toToken: Token,
    amount: string
  ): Promise<{ adapterId: string; quote: Quote }> {
    if (fromToken.chainId !== toToken.chainId) {
      throw new Error('Cross-chain routing not supported in this core version.');
    }

    const eligibleAdapters = this.getAllAdapters().filter((adapter) =>
      adapter.supportedChainIds.includes(fromToken.chainId)
    );

    if (eligibleAdapters.length === 0) {
      throw new Error(
        `No adapters found supporting chain ID ${fromToken.chainId}`
      );
    }

    const quotesPromises = eligibleAdapters.map(async (adapter) => {
      try {
        const quote = await adapter.getQuote(fromToken, toToken, amount);
        return { adapterId: adapter.id, quote };
      } catch (error) {
        // Suppress failure of individual adapters to ensure system resilience
        return null;
      }
    });

    const results = (await Promise.all(quotesPromises)).filter(
      (r): r is { adapterId: string; quote: Quote } => r !== null
    );

    if (results.length === 0) {
      throw new Error('Failed to fetch quotes from any registered adapter.');
    }

    // Sort descending by maximum output
    return results.sort(
      (a, b) =>
        (BigInt(b.quote.expectedOutput) > BigInt(a.quote.expectedOutput)
          ? 1
          : -1)
    )[0];
  }
}
