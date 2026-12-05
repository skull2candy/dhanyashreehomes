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

### Site and gallery imagery

Every residence has a gallery with thumbnail selection, keyboard navigation, touch swipes and a full-size viewer. The additional ImageGen photos are labelled as concepts in the web app.

**Magnolias Rooftop**

Saved as `public/images/magnolias-rooftop.webp`.

Use case: photorealistic-natural. Landscape architectural editorial photograph of an illustrative landscaped rooftop for a South Delhi residential brochure. A generous shared terrace framed by pale limestone planters, layered native planting, warm brown timber seats, small brass lanterns and a low parapet. Subtle evening sun, restrained cream and olive palette, realistic planting and materials, relaxed inhabited scale with no people. Compose a clear arrangement that reads immediately in a website gallery. No visible text, logos or watermarks. Architectural concept for a rooftop amenity, not a depiction of the real Magnolia’s rooftop.

**Quartz Kitchen**

Saved as `public/images/quartz-kitchen.webp`.

Use case: photorealistic-natural. Wide 3:2 editorial image for a South Delhi real estate gallery. Modest contemporary apartment kitchen seen from a dining room, with practical modular cabinetry, warm walnut, creamy plaster, honed stone countertops and one warm brass fitting. Early sun across stone, believable worktop proportions and storage, authentic architecture magazine photography. Restrained brown, ivory and muted olive accessories. No people, text, logos or watermarks. Illustrative kitchen concept, not a specification or depiction of Dhanyashree Quartz.

**Aralias Terrace**

Saved as `public/images/aralias-terrace.webp`.

Use case: photorealistic-natural. Wide 3:2 architectural magazine photograph of a private terrace concept for a large South Delhi residence. View outward from the shaded threshold to a planted terrace with textured stone, a simple cream seating group, olive shrubs, a walnut screen and warm brown planters. Soft late afternoon light with natural depth and realistic plant textures, a quiet residential scale. No people, text, logos or watermarks. Illustrative terrace concept only, not a depiction or specification of The Aralias of Dhanyashree.

**Emporia Bedroom**

Saved as `public/images/emporia-bedroom.webp`.

Use case: photorealistic-natural. Landscape editorial photograph of an airy, realistic South Delhi apartment bedroom concept with a useful fitted walnut wardrobe, warm ivory linens, a restrained muted olive chair and soft daylight through a broad window. Compose a lucid architectural view of the room between the wardrobe, bed and window. Natural material grain, subtle brass and cream tones, a believable contemporary family home. No people, text, logos or watermarks. Illustrative bedroom concept only, not a depiction or specification of Dhanyashree Emporia.

**Midtown Lounge**

Saved as `public/images/midtown-lounge.webp`.

Use case: photorealistic-natural. Landscape editorial photograph of an illustrative small apartment building community lounge in South Delhi. An honest, intimate shared room with cream linen seating, muted olive armchairs, a dark timber communal table, clean ivory plaster, and planted greenery outside one broad window. Natural afternoon light and realistic materials, calm magazine photography. No people, text, logos or watermarks. Illustrative shared-space concept, not a depiction or specification of Dhanyashree Midtown.

**Residences Courtyard**

Saved as `public/images/residences-courtyard.webp`.

Use case: photorealistic-natural. Panoramic landscape architectural photograph for the portfolio page of a South Delhi residential developer. Ground-level view through a leafy garden walkway beside contemporary four-storey warm limestone residences with deep balconies, bronze-toned trim and muted olive planting. Keep architecture and shade balanced across the width, prominent human-scale walkway at centre, warm diffused afternoon sun, plausible residential scale and realistic material texture. Architectural concept, no specific property. No people, words, logos or watermarks.

**Design Materials**

Saved as `public/images/design-materials.webp`.

Use case: photorealistic-natural. Portrait 4:5 architecture magazine still life showing a residential designer’s sample arrangement on a dark walnut table. A large slab of honed ivory limestone, a small aged brass window fitting, olive fabric and warm cream textured plaster samples, with clear nuanced light falling from one side. Human, purposeful arrangement, believable tactile detail, simple composition, restrained warm residential palette. No people, legible writing, logos or watermarks. Illustrative material study, no project specifications.

**Contact Arrival**

Saved as `public/images/contact-arrival.webp`.

Use case: photorealistic-natural. Wide architectural editorial photograph for a South Delhi developer’s contact page. An inviting covered residential entrance with a dark walnut entry door, pale honed sandstone walls, a bronze planter and muted olive foliage in warm indirect sunlight. Capture a quiet eye-level approach with a naturally lit threshold, compelling geometry, beautiful believable materials, and room to crop to a shallow wide web panel. No people, text, signage, logos or watermarks. Architectural concept only, no actual address or office.

**Visit Living**

Saved as `public/images/visit-living.webp`.

Use case: photorealistic-natural. Wide architectural editorial image for a residential visit booking page in South Delhi. View through wide walnut doors into a warmly lit, contemporary demonstration drawing room with understated cream linen, muted olive textiles, warm brown joinery, subtle brass detail and a distant window with daylight. An inviting sense of arrival, friendly human-scale layout, crisp realistic materials and cinematic depth. Compose for a shallow wide crop. No people, text, logos or watermarks. Illustrative concept only, no actual show property.

### Footer artwork

Saved as `public/images/footer-entrance.webp`. The brand panel labels the generated image as an architectural concept.

Use case: photorealistic-natural. Wide 3:2 architectural editorial photograph designed as a dark, low-key footer image for Dhanyashree Homes, a premium South Delhi real estate brand. At blue hour, a warm light spills from a full-height dark walnut residential entrance framed by dark antique-brass trim and quiet honed sandstone. Crop closely around the doorway and a cluster of olive leaves in the right half, with a shadowed chocolate-brown wall receding across the left half for cream website lettering overlaid later. Tactile stone, timber and brass, realistic restrained lighting, photograph of an imagined elegant apartment entrance at dusk. Strong contrast between the dark wall and golden pool of light, refined architecture magazine style. No people, signage, text, logo or watermark. Architectural concept only.
