# Dhanyashree Homes

A Next.js App Router site for the Dhanyashree Homes residential portfolio in South Delhi.

## Development

```bash
npm ci
npm run dev
```

Open [the local site](http://localhost:3000). Use `npm run typecheck` to check TypeScript and `npm run build` to export the site to `out/`. The build normalizes the prefetch filenames from Windows exports.

## Content

Update descriptions and residence details in `lib/residences.ts`. Change the sales contact details in `lib/contact.ts` and the palette in `app/globals.css`.

Residences, About, Contact and Book a Visit each have their own route. Every residence has its own overview page with a booking link that preselects the project.

The visit form opens a prefilled WhatsApp message. The visitor reviews and sends it in WhatsApp. The site does not store the enquiry.

Project specifications come from the [original Dhanyashree Homes site](https://dhanyashreehomes.com/). The Magnolia’s image is the rendering from that site. The original logo and the following illustrative images are served locally.

## Artwork

`public/images/hero.webp` and `public/images/interior.webp` were created with the built-in ImageGen tool.

**Exterior brief**

Use case: photorealistic-natural. Create a landscape hero photograph for Dhanyashree Homes, a premium South Delhi residential developer. 3:2 wide architectural editorial photograph of a plausible four-storey South Delhi garden residence, from the ground-level arrival garden looking gently up. Restrained modern Indian architecture, warm ivory honed sandstone, deep recessed glazed balconies, slender antique-brass toned railings, dark walnut screens, full-grown Indian trees, lush muted olive planting. Warm late afternoon light across the pale stone, realistic architectural material texture and subtle haze. Place the illuminated building mostly in the right two thirds, with natural shaded garden and rich dark olive foliage on the left, as live cream headline type will overlay that zone. Keep the building visible near the center for narrower crops. Quietly confident, intimate residential scale, architectural magazine quality, precise verticals. No people, text, logos, watermarks or signage. This is an illustrative concept and not a depiction of a particular real property.

**Interior brief**

Use case: photorealistic-natural. Vertical 4:5 photo for the design philosophy section of a premium South Delhi real estate website. Architectural editorial shot of a warm, understated drawing room seen facing a tall bronze framed window and a quiet courtyard with olive green foliage. Cream plaster, honed beige limestone, deep walnut joinery, a single washed linen seating piece and subtle brass details, with late afternoon sunlight casting long defined shadows. Artful but plausible furnished home, tactile grain and soft lived in fabrics, carefully composed depth, realistic and restrained. No people, text, logos or watermarks. Illustrative concept, no specific real property.

### Residence interior concepts

The four residence interiors use ImageGen. Each appears on its project page as an illustrative concept. Magnolia’s retains the original project rendering.

**Quartz**

Saved as `public/images/quartz-interior.webp`.

Use case: photorealistic-natural. A wide 3:2 architectural editorial photograph for a premium Indian developer's project guide. An illustrative two-bedroom home in South Delhi, showing an efficient open kitchen and living room that relate across a compact, comfortable dining area. Warm ivory plaster, oak and dark walnut cabinetry, muted olive textile, warm brown stone and brushed brass fittings. Street-tree daylight, realistic proportions, no ostentatious styling. Make the visual feel like a real architectural magazine photograph of a considered apartment interior. No people, text, logos or watermarks. Illustrative interior concept only, not a depiction or specified finish of Dhanyashree Quartz or any actual property.

**Aralias**

Saved as `public/images/aralias-interior.webp`.

Use case: photorealistic-natural. A wide 3:2 architectural editorial photograph of an illustrative large-format South Delhi family home, with a generously proportioned and naturally well-lit drawing room opening through tall doors to a leafy private terrace. High single-storey ceiling, warm ivory plaster, honeyed walnut and quiet olive and aged brass accents. Soft late afternoon light, realistic stone, linen and garden textures, inviting rather than theatrical. No people, text, logos or watermarks. Illustrative interior concept only, not a depiction or specified finish of The Aralias of Dhanyashree or any actual property.

**Emporia**

Saved as `public/images/emporia-interior.webp`.

Use case: photorealistic-natural. Wide 3:2 architecture magazine photograph, illustrative contemporary South Delhi family apartment. Frame a bright living and dining area with broad daylight from a side window, a sculptural oval walnut dining table with four everyday chairs, textured warm ivory walls and a practical built-in storage wall. Muted olive accents and dark brown timber, filtered midday light, comfortable three-bedroom-apartment scale, realistic material texture. No people, text, logos or watermarks. Illustrative interior concept only, not a depiction or specified finish of Dhanyashree Emporia or any actual property.

**Midtown**

Saved as `public/images/midtown-interior.webp`.

Use case: photorealistic-natural. A wide 3:2 architectural editorial home photograph for a residence guide. An illustrative compact and well-planned South Delhi apartment, with a small reading and work nook alongside a comfortable sitting room, warm ivory walls, walnut shelves, olive upholstery and a simple aged brass lamp. A soft beam of morning light through an ordinary window, thoughtful storage, plausible apartment scale, inviting clean composition. No people, no text, no logos, no watermarks. Illustrative interior concept only, not a depiction or specified finish of Dhanyashree Midtown or any actual property.

