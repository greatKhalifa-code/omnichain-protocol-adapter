export interface Token {
  symbol: string;
  address: string;
  decimals: number;
  chainId: number;
}

export interface Quote {
  provider: string;
  expectedOutput: string;
  estimatedGas: string;
  priceImpact: number;
  routeData: string;
}

export interface TransactionDetails {
  to: string;
  data: string;
  value: string;
}

/**
 * STRICT INTERFACE FOR EXTERNAL CONTRIBUTORS
 * Every protocol addition in a Drips Wave sprint must fulfill this interface contract.
 */
export interface IProtocolAdapter {
  readonly id: string;
  readonly supportedChainIds: number[];

  getQuote(
    fromToken: Token,
    toToken: Token,
    amount: string
  ): Promise<Quote>;

  buildSwapTransaction(
    quote: Quote,
    userAddress: string
  ): Promise<TransactionDetails>;
}
