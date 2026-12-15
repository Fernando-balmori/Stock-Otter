# Stock Otter — live market data upgrade

## Added
- Twelve Data quote requests for the selected stock and saved stocks.
- Quote refresh every 30 seconds.
- Up to 260 daily historical candles for selected/saved stocks.
- Candlestick charts use provider OHLC values when available.
- The existing statistical forecast now uses connected historical closes when loaded.
- Fake per-second live ticks have been removed. The Live Feed displays actual quote updates and historical prices.
- A status strip identifies whether the API is connected.

## Run locally
1. Install Node.js 18 or newer.
2. Create a Twelve Data account and obtain an API key.
3. Copy `.env.example` to `.env` and set `TWELVE_DATA_API_KEY=your_key_here`.
4. Run `npm start` in this folder.
5. Open http://localhost:3000.

Never commit `.env` or put your API key in browser code. `.gitignore` excludes it.

## Deploy
Deploy this Node.js server to a host supporting Node 18+. Set `TWELVE_DATA_API_KEY` as a private environment variable in the host settings. The frontend and `/api/*` endpoints must share the same origin.

## Important data limitations
- Whether prices are real-time or delayed depends on your Twelve Data plan and exchange permissions. A 30-second polling interval does not guarantee exchange-real-time data.
- Symbol coverage varies by exchange. Unsupported symbols will show an API error; their demo history may remain visible.
- Only selected and saved symbols load real history to limit API use.
- Forecasts are statistical estimates based on historical prices and volatility. They are uncertain and are not guarantees.
- Existing analyst consensus snapshots and news from the original project have not been independently refreshed.
