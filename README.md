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

The Sunrise Manor specifications, original photos and floor plan were supplied by the site owner.

## Sunrise Manor media

The property photos are retouched source photos, served as WebP files from `public/images/sunrise-manor/`. The preview of the supplied floor plan is rendered directly from the source PDF, which is served at `public/plans/sunrise-manor-floor-plan.pdf`.

### Photo edit prompts

Use case: photorealistic-natural. Edit the supplied portrait photo of the actual Sunrise Manor property for a real estate listing. Keep the original point of view, portrait framing and extent of photographed space. Apply restrained architectural perspective correction so verticals are upright, with realistic depth and without stretching the space. Balance exposure and white balance naturally. Keep the property exactly as supplied: preserve the structure, layout, finishes, textures, windows, doors, rails, fixed hardware and actual condition. Keep the existing colours. Show no people, vehicle, number plates, added objects, invented fixtures, text or watermarks.

Each photo received the corresponding additional prompt.

| Source photo | Edited image | Additional instruction |
| --- | --- | --- |
| `a.jpeg` | `bathroom-dark.webp` | Straighten the two brown door jambs and preserve the dark blue-grey wall with thin horizontal detailing, all existing plumbing points and floor drain. No new bathroom fixtures. |
| `b.jpeg` | `kitchen.webp` | Keep every beige cabinet, handle, open hood niche, window, vent, countertop, backsplash and socket in its given place. Remove the small loose brass item at the rear corner of the countertop. No appliances or decor. |
| `c.jpeg` | `hallway.webp` | Keep the existing kitchen cabinetry, doorways, neutral walls and glossy floor. Correct the slightly leaning verticals and preserve the floor's real reflections. |
| `d.jpeg` | `facade-detail.webp` | Keep this close, upward street photo and the building's exact balcony count, angular slabs, railings, colors, openings, mirrors of the sky, building-mounted piping and green screens at ground level. Remove the temporary blue advertising banner, passing overhead wires, the partial scooters and car parts, people, loose sacks and rubbish. Preserve the actual ground surface and visible neighboring structures. Do not repaint or landscape. |
| `WhatsApp Image 2026-12-07 at 12.59.26.jpeg` | `balcony-door.webp` | Straighten the indoor window frame and timber balcony door. Preserve the existing railing, view of the neighboring buildings and trees, and utility pole in its real location. Keep this an empty unstaged interior and avoid replacing the view. |
| `WhatsApp Image 2026-12-07 at 12.59.28.jpeg` | `interior-room.webp` | Keep the unfurnished room, right-side window, recessed ceiling and lights, skirting, electrical points and floor exactly as provided. Remove the loose hanging keys by the far left image edge, retain the door fittings and existing wiring point. No furniture or fixtures. |
| `WhatsApp Image 2026-12-07 at 12.59.29.jpeg` | `window-room.webp` | Keep the narrow same-angle view through the dark timber doorway, with the right-side window, recessed ceiling details, original floor and visible exterior. Straighten the jambs naturally. Keep the room unfurnished. |
| `WhatsApp Image 2026-12-07 at 12.59.30.jpeg` | `bathroom-light.webp` | Preserve the grey-veined tiled walls, charcoal window, brown jambs, switches or existing plumbing points including the visible floor pipe and round drain. Straighten the photo, without staging or adding bathroom fixtures. |
| `WhatsApp Image 2026-12-07 at 13.23.41.jpeg` | `building.webp` | Keep this full portrait view from the same lane. Preserve the exact number and shapes of balcony levels, reddish-brown and cream facade, black railings, placement of openings, lower green screens, the close neighboring buildings and original width and surface of the lane. Remove the foreground red car, all motorcycles and scooters, green cargo truck, people including small balcony figures, temporary blue banner and loose rubbish. Remove transverse overhead wires across the main facade while preserving fixed building services. Fill only the revealed patches with the same adjacent ground or surfaces. Do not widen, pave, landscape or replace the neighbourhood. |

## Ryhan Square source

Dhanyashree Homes lists Ryhan Square as sold out. The published property details come from the [original project page](https://uvspbuildcon.com/property/ryhan-square) and the [UVSP Buildcon portfolio](https://uvspbuildcon.com/portfolio).

The cover image and Tower C floor plan retain their original WebP files. The 11 gallery photos are encoded as WebP at their original dimensions.

| Website asset | Original source |
| --- | --- |
| `public/images/ryhan-square/exterior.webp` | [UVSP Buildcon asset](https://uvspbuildcon.com/ryhan-square-new.webp) |
| `public/images/ryhan-square/floor-plan.webp` | [UVSP Buildcon asset](https://uvspbuildcon.com/ryhan-floorplan.webp) |
| `public/images/ryhan-square/pool-lit.webp` | [UVSP Buildcon asset](https://uvspbuildcon.com/ryhan-gallery/1.png) |
| `public/images/ryhan-square/bedroom-teal.webp` | [UVSP Buildcon asset](https://uvspbuildcon.com/ryhan-gallery/2.png) |
| `public/images/ryhan-square/bedroom-blue.webp` | [UVSP Buildcon asset](https://uvspbuildcon.com/ryhan-gallery/3.png) |
| `public/images/ryhan-square/kitchen.webp` | [UVSP Buildcon asset](https://uvspbuildcon.com/ryhan-gallery/4.png) |
| `public/images/ryhan-square/playroom-window.webp` | [UVSP Buildcon asset](https://uvspbuildcon.com/ryhan-gallery/5.png) |
| `public/images/ryhan-square/playroom-activity.webp` | [UVSP Buildcon asset](https://uvspbuildcon.com/ryhan-gallery/6.png) |
| `public/images/ryhan-square/pool-overlook.webp` | [UVSP Buildcon asset](https://uvspbuildcon.com/ryhan-gallery/7.png) |
| `public/images/ryhan-square/gym.webp` | [UVSP Buildcon asset](https://uvspbuildcon.com/ryhan-gallery/8.png) |
| `public/images/ryhan-square/bedroom-burgundy.webp` | [UVSP Buildcon asset](https://uvspbuildcon.com/ryhan-gallery/9.png) |
| `public/images/ryhan-square/pool-daylight.webp` | [UVSP Buildcon asset](https://uvspbuildcon.com/ryhan-gallery/10.png) |
| `public/images/ryhan-square/pool-evening.webp` | [UVSP Buildcon asset](https://uvspbuildcon.com/ryhan-gallery/11.png) |
## Dhanyashree Anantam project media

The Shantikunj elevation and layout renderings were supplied with the project. The corner and front views are separate panels from the elevation sheet, and the east view is framed for the website. Tower 1 Units 4, 5 and 6 use the supplied cutaway images. The site shows the construction status and the listed sizes for the 3 BHK and 4 BHK configurations.

## Brand artwork

The About page and footer label their illustrative artwork separately from the property photographs.

### About page interior

Saved as `public/images/interior.webp`.

Use case: photorealistic-natural. Vertical 4:5 photo for the design philosophy section of a premium South Delhi real estate website. Architectural editorial shot of a warm, understated drawing room seen facing a tall bronze framed window and a quiet courtyard with olive green foliage. Cream plaster, honed beige limestone, deep walnut joinery, a single washed linen seating piece and subtle brass details, with late afternoon sunlight casting long defined shadows. Artful but plausible furnished home, tactile grain and soft lived in fabrics, carefully composed depth, realistic and restrained. No people, text, logos or watermarks. Illustrative concept, no specific real property.

### Design materials study

Saved as `public/images/design-materials.webp`.

Use case: photorealistic-natural. Portrait 4:5 architecture magazine still life showing a residential designer’s sample arrangement on a dark walnut table. A large slab of honed ivory limestone, a small aged brass window fitting, olive fabric and warm cream textured plaster samples, with clear nuanced light falling from one side. Human, purposeful arrangement, believable tactile detail, simple composition, restrained warm residential palette. No people, legible writing, logos or watermarks. Illustrative material study, no project specifications.

### Footer artwork

Saved as `public/images/footer-entrance.webp`. The brand panel labels the generated image as an architectural concept.

Use case: photorealistic-natural. Wide 3:2 architectural editorial photograph designed as a dark, low-key footer image for Dhanyashree Homes, a premium South Delhi real estate brand. At blue hour, a warm light spills from a full-height dark walnut residential entrance framed by dark antique-brass trim and quiet honed sandstone. Crop closely around the doorway and a cluster of olive leaves in the right half, with a shadowed chocolate-brown wall receding across the left half for cream website lettering overlaid later. Tactile stone, timber and brass, realistic restrained lighting, photograph of an imagined elegant apartment entrance at dusk. Strong contrast between the dark wall and golden pool of light, refined architecture magazine style. No people, signage, text, logo or watermark. Architectural concept only.
