# Studio scenes

The car and sculpted paint panel are original illustrations created for this site. Their transparent WebP posters use the same geometry, studio lights and camera as the interactive view. Both models use indexed geometry and material colors without texture downloads.

| Slot under `src/assets/studio/` | Delivery | Crop, focal point and alternative text |
| --- | --- | --- |
| `fastback.glb`, `fastback-640.webp`, `fastback-1280.webp` | 640 × 320 and 1280 × 640 | Center the entire car at a front three-quarter angle with wheels and mirrors inside the frame. The English alternative is “Illustration of a silver fastback in three-quarter studio light.” |
| `panel.glb`, `panel-graphite-{384,768}.webp` | 384 × 192 and 768 × 384 | Center the complete rounded panel, including its character line. The English alternative is “Illustrative body panel in metallic graphite.” |
| `panel-pearl-{384,768}.webp` | Same crop and dimensions | Match the graphite camera and lights. The English alternative is “Illustrative body panel in pearl white.” |
| `panel-copper-{384,768}.webp` | Same crop and dimensions | Match the graphite camera and lights. The English alternative is “Illustrative body panel in satin copper.” |

Export each listed width as a separate file. The component draws the floor shadow and studio wash behind the transparent images. Update the Albanian and English descriptions in `src/app/studio-scene/studio-scene.component.ts` when replacing the subjects.

## Replacing a model

Use original geometry or a model licensed for web distribution and keep its license with the asset. Export glTF 2.0 binary with a single mesh, indexed triangles, baked transforms, float POSITION and NORMAL attributes, and flat metallic-roughness material factors. Combine geometry into material primitives. The local viewer reads these primitives directly. Textures, scene-node transforms, animation and compression extensions would require changes to the loader.

Orient the car Y-up with its nose toward +X and its wheels on Y=0. The current car is approximately 4.5 units long. The panel is approximately 3.6 units wide, faces −Z and is centered vertically near Y=0.74. Name its swatch material `paint`. The renderer applies a special treatment to materials named `glass` or `lamp`. Keep the same framing and initial angle in the replacement posters. Lighting, framing and finish values live in `src/app/studio-scene/scene-renderer.ts`.

A desktop pointer can rotate the car by dragging. Mobile devices load each scene when the visitor chooses **Explore in 3D**. Focus the scene and use arrow keys to rotate, or use its visible rotation buttons. **Static view** restores the poster. Choosing a swatch works in either view.
