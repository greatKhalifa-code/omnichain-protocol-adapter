import { IProtocolAdapter, Token, Quote, TransactionDetails } from '../types';

/**
 * REFERENCE BLUEPRINT IMPLEMENTATION
 * Wave contributors will mirror this framework structure to add production integrations.
 */
export class MockProtocolAdapter implements IProtocolAdapter {
  public readonly id = 'mock-dex';
  public readonly supportedChainIds = [1, 137]; // Ethereum Mainnet, Polygon

  public async getQuote(
    fromToken: Token,
    toToken: Token,
    amount: string
  ): Promise<Quote> {
    // Basic calculation rule for integration validation
    const simulatedOutput = (BigInt(amount) * 99n) / 100n;

    return {
      provider: this.id,
      expectedOutput: simulatedOutput.toString(),
      estimatedGas: '45000',
      priceImpact: 0.01,
      routeData: '0xmockroutedata777999',
    };
  }

  public async buildSwapTransaction(
    quote: Quote,
    userAddress: string
  ): Promise<TransactionDetails> {
    return {
      to: '0xMockContractAddressExecutionHere',
      data: quote.routeData,
      value: '0',
    };
  }
}
