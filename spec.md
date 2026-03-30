# Snoopy NASA Space Dog

## Current State
New project, no existing application files.

## Requested Changes (Diff)

### Add
- Full meme coin landing page for SNOOPY token
- Hero section with uploaded Snoopy astronaut image
- Scrolling marquee ticker with text: "snoopy NASA space dog" and "TrashCan"
- Tokenomics section with live DexScreener API data (holders, liquidity, volume, market cap)
  - Solana CA: 7LiXn3k8ZS2QYsHVJGdUudgrwiczo6iMtxUbt8e2j8kyww
- Contract address display: 0x091Bb71a2123575cf85dD9ad6fbDe81E7A426096
- How to Buy section (step-by-step guide)
- Uniswap swap widget embed (iframe to app.uniswap.org)
- DEX Screener live chart full display embed
- Community/social proof section with tweet embeds (viral 26M view story)
- Story section
- Lore & Narrative section
- Roadmap section
- FAQ & Community talks section
- Mobile-responsive design with mobile navigation bar
- Footer with X and Telegram links

### Modify
- Nothing (new project)

### Remove
- Nothing (new project)

## Implementation Plan
1. Select http-outcalls component for DexScreener API backend calls
2. Generate Motoko backend with DexScreener proxy endpoint
3. Build React frontend with all sections:
   - Sticky nav with mobile hamburger menu
   - Hero with starfield background and Snoopy image
   - Marquee ticker
   - Tokenomics with live data
   - DEX Screener embedded chart
   - Uniswap swap embed
   - Story section
   - Lore section
   - Roadmap
   - Community/social proof with tweet embeds
   - FAQ accordion
   - Footer
4. All frontend DexScreener calls via fetch to public API
5. Mobile-first responsive layout
