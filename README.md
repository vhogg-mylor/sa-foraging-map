[README-HANDOFF.md](https://github.com/user-attachments/files/36903224/README-HANDOFF.md)
# SA Foraging Map — free website prototype

## What this is
A responsive, browser-based prototype for recording useful and edible plant observations in South Australia. It includes:
- Interactive map centred on South Australia (Leaflet + OpenStreetMap)
- Add/edit/delete plant records and map pins
- Categories for edible plants, fibre/weaving, natural dye, traditional/historical medicinal use, material/craft and other useful plants
- Location, season, plant parts, uses, confidence, abundance, land access, safety notes, processing notes and source attribution
- Search, filters, browser geolocation, JSON export/import
- Optional photo attachment stored with the record in browser storage

## Run it
1. Unzip this folder.
2. Open `index.html` in a modern browser while connected to the internet.
3. For a more realistic test, serve the folder using any simple static web server (for example `python -m http.server` from this folder) and open the local address shown.

No paid API key, subscription, database or licence is required for this prototype. Leaflet is open source; OpenStreetMap data/tiles are subject to their attribution and usage policies. The map needs an internet connection.

## Important current limitation
This is a local prototype, not yet a multi-user community website. Records are stored in the browser's local storage on the device where they were entered. They are not automatically shared with other users or synchronised between devices. Use Export data regularly to back up observations.

## Handoff brief for a website provider
Please quote for turning this prototype into a production-ready, mobile-first Progressive Web App (PWA) with:
1. A persistent shared database and secure API.
2. User accounts, roles and moderation/approval workflow.
3. Public/private observations and user-controlled location precision.
4. Image storage with size limits and metadata stripping.
5. Map clustering, regional search, filters and accessible list/map views.
6. CSV/JSON export, backup and data deletion tools.
7. Admin tools for correcting taxonomy, merging duplicates and flagging unsafe claims.
8. A clear privacy policy, terms, community guidelines and reporting process.

Suggested no/low-cost stack to discuss with provider:
- Front end: keep the HTML/JS prototype or rebuild using a free open-source framework.
- Map: Leaflet + OpenStreetMap; choose a tile provider or self-host tiles for production and comply with its terms. Do not assume public OSM tile servers provide unlimited free production hosting.
- Hosting: static hosting options may have free tiers; check current limits and commercial-use terms before launch.
- Database/authentication: Supabase or Firebase may offer free tiers, but limits and terms can change. A provider should compare current costs, data residency, backups and privacy needs. A truly public multi-user app may incur costs as it grows.

## South Australian safety, legal and cultural requirements
- Do not present community observations as confirmed plant identification or food-safety advice.
- Never encourage eating a plant based only on a pin or user-submitted photo. Require independent expert verification and authoritative references for any edible-use guidance.
- Include toxicity, lookalike and preparation warnings where relevant, and allow moderators to mark records as unverified or unsafe.
- Make land access and collection permissions explicit. Public land does not automatically mean harvesting is allowed. Users must check the rules for the particular land manager and location.
- Protect threatened species, rare populations, culturally sensitive places and precise locations where disclosure could cause harm. Consider obscuring coordinates by default.
- Respect Aboriginal and Torres Strait Islander cultural and intellectual property. Do not publish Indigenous plant knowledge, language, stories or practices without free, prior and informed consent and agreed attribution, access and benefit-sharing. Community governance should be designed with relevant Traditional Owners and knowledge holders, not added as an afterthought.
- Get South Australian legal, privacy, conservation and food-safety advice before public launch.

## Data format
The JSON export contains a top-level `records` array. Each record includes an ID, common/botanical name, category, coordinates, plant parts, uses, season, region, identification confidence, abundance, access status, safety and descriptive notes, source, optional photo data and last-updated timestamp.

## Suggested next stage
Before paying for development, test this prototype with a small group and agree on:
- whether pins are public, private or moderated;
- whether exact coordinates are ever shown;
- who can verify/edit plant records;
- how Indigenous knowledge and sensitive species information are governed;
- which hosting/database provider can meet the budget and privacy requirements.
