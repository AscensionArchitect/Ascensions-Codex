# Architect Codex — December 30, 2026 launch update

Source: production Git commit 63a6ee8051c54817a166e7df9f51e19c8dc02ea9 (AscensionArchitect/Ascensions-Codex).
- New invite https://discord.gg/NMbRcZ2Peu across homepage, community page and alternate /codex experience. No old Discord server settings changed.
- Free download cards for Awareness, The Big Questions, The Shift and Mapping the Focus Levels, with real artwork and accurate descriptions grounded in supplied manuscripts.
- Free book details show $0 with optional support. No actual pricing changed. The Doorways remains prominently featured with available formats and Amazon link.
- Existing routes, newsletter endpoint and external links preserved except intended community links; false hardcoded community count removed.
- Patched Next.js 15.5.31; book artwork served as individual static assets instead of embedded in the JS bundle; mobile hero and keyboard focus improvements.
- The three older EPUBs still contain prior Discord invite; originals not edited.
- GitHub source write access was not available in this session. This package is the updated source; reconcile with main before future Git-triggered production releases. Vercel direct deployment used existing project.

## Follow-up visual refinement
- "If Things Feel Different" now has a full illustrated download card, using the existing Beacons guide artwork. Removed the duplicate homepage link while preserving the guide detail page.
- YouTube features the existing channel profile image and a play badge. Both cards are mobile-responsive, clickable links with accessible labels.
- Production build and rendered homepage checks passed; both asset files decode and exact links are verified.

## Community and library refinement
- Homepage explicitly introduces meditation teaching, consciousness exploration and connection. Community page explains the free Discord space, guided meditation, open discussion, personal stories, voice rooms and beginner-friendly participation.
- Checked all 17 Gumroad URLs (HTTP 200, matching product titles, $0 listing metadata). All 14 guide detail pages now label downloads as free, including the 13 Moon Calendar; guide rows use existing cover art and clear labels.
- Converted navigation and resource rows to keyboard-accessible links/buttons. Tested rendered homepage, Books, Library, Community, About and Privacy; all 14 guide pages and four book pages; four search queries including no-results. Production build passed. Newsletter submission not tested or changed; the Books page still has four core titles, so the full Amazon backlist is a separate catalog expansion.

## Editorial redesign (ivory / midnight blue)
- Replaced the black-and-gold site palette with warm ivory, midnight blue, charcoal text and slate blue accents. Existing Cormorant Garamond, EB Garamond and JetBrains Mono typography retained.
- Original lightweight SVG threshold illustration, editorial hero, accessible filled Discord CTA and free-book CTA. Responsive layout and reduced-motion support.
- Restructured free library heading, higher-contrast book cards, dark-blue bestseller feature, and harmonized colors throughout the main site. No products or destinations removed; alternate standalone /codex experience preserved.
- Production build and server-rendered component checks passed. All 14 guides, four book details, four search cases, existing links and major text/CTA contrasts (>4.5:1) checked. The hosted preview remains private until founder approval.

## Simplified editorial hero
- Removed the threshold illustration and figure banner at the founder's request. Kept the ivory/midnight-blue palette and typography. Desktop now uses a compact editorial split with the headline and call to action; mobile uses a single stacked layout. Community and all book/guide links and artwork remain unchanged.
- Production build and rendered homepage checks passed.
