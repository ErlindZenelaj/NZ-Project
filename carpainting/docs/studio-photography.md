# Photography handoff

Store local WebP exports in `src/assets/studio/photos/`. Each gallery, service and comparison stem below has 480, 768, 960 and 1440 px wide versions. Use the same crop at every width. Bake in orientation, convert to sRGB, remove camera and location metadata, and obscure visible identifying details before export. Keep the original files outside the public assets directory.

The English and Albanian captions and alt text for each slot live beside its filename in `src/app/studio-photos.ts`. Update both languages to describe the replacement photograph. Keep the intrinsic dimensions in sync if its ratio changes.

| Slot and filename stem | Crop | Focal point and current alt subject |
| --- | --- | --- |
| Homepage hero / workshop-restored | Landscape, 1533 × 1026. Export at 480, 768, 960 and 1533 px wide. | Center the Naseri sign above both workshop bays. Keep the sign in the middle third vertically so it survives the shallow desktop panorama. The mobile crop shows both bays. |
| Gallery / graphite-sedan | 3:2 landscape | Rear quarter of the graphite sedan under booth lights. Keep the roof and rear wheel visible. |
| Gallery / red-hatch | 4:5 portrait | Window reflections running along the red doors. Leave the painted surfaces uninterrupted. |
| Gallery / white-hatch | 9:8 near-square | Front three-quarter view of the white hatchback. Keep both headlamps and the near wheel visible. |
| Gallery / midnight-coupe | 4:5 portrait | Dark blue coupe and window grid reflected across its hood. Keep the diagonal profile. |
| Gallery detail / graphite-detail | 5:4 close-up | Light reflected along the door and front wheel arch. |
| Service / paint | 3:2 landscape | Keep the spray gun and exposed boot lid visible in the homepage job sheet and the wider painting-page image. |
| Service / polish | 3:2 landscape | Rotary pad meeting the red front fender. |
| Service / repair | 3:2 landscape | Exposed rear structure during a collision repair. |
| Comparison / door-before, door-after | 2:1 matched crop | Door seam and side moulding. Describe the dent and missing trim before, smooth reflections and restored trim after. |
| Comparison / lamp-before, lamp-after | 2:1 matched crop | Align the headlamp lens perimeter. Describe the cloudy lens before and visible reflectors after. |

The gallery uses the supplied project photographs. Service photographs and comparison pairs come from the existing site. Keep service illustrations out of the project portfolio. For a new comparison, photograph the same vehicle, panel, camera position and focal length before and after the work. Check the registration at the middle of the comparison slider.

The homepage uses `heroPhoto` and the painting service pages use `servicePhotos.paint`. Each page’s image preload picks up its responsive sources from the same entry.
