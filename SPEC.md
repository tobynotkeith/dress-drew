# Dress Drew - Personal Shopping Assistant

## Project Overview
**Name:** Dress Drew
**Type:** AI-powered personal shopping assistant
**Core Capability:** Take photos of someone, ask sizing/brand questions, then find deals on clothes that match their style and fit.

## Target Users
- Men shopping for themselves
- Women shopping for partners/spouses
- Parents shopping for kids
- Anyone wanting personalized clothing recommendations

## MVP Scope (v0)

### Inputs
1. **Photos** - Upload 2-5 photos of the person (full body, outfit examples, style preferences)
2. **Profile Questions** (conversational):
   - What sizes do they wear? (Top: S/M/L/XL, Bottom: 28-40, Shoes: 7-13)
   - Any brand preferences? (liked/disliked)
   - Budget range?
   - Color preferences?
   - Style vibe? (casual, business, athletic, fashion-forward)

### Interaction Flow
1. User uploads photos → AI analyzes style, body type, aesthetic
2. AI asks clarifying questions (size, brands, budget)
3. User stores profile
4. Later: "find me weekend pants" → AI searches deals, returns recommendations

### Outputs
- 3-5 product recommendations with:
  - Product image
  - Price (original + sale)
  - Brand
  - Why it matches (size fit, style match, occasion)
  - Link to buy

### Technical Architecture
- **Frontend:** Simple web UI (React or vanilla HTML/JS)
- **Image Analysis:** Claude (via image tool) to analyze uploaded photos
- **Shopping Search:** Web search + e-commerce aggregation
- **Storage:** Profile stored locally (JSON) or Supabase

## Future (v1+)
- "Wardrobe audit" - analyze existing clothes
- Price drop alerts
- Fit prediction (size recommendation based on measurements)
- Multi-person profiles

## Constraints
- All projects in ~/Projects/
- GitHub: tobynotkeith/dress-drew
- Use Supabase if needed
- User handles taste/UX; AI handles search/recommendations

## Name Origin
"Dress Drew" — like "dress for success" but for the everyman. Friendly, approachable.
