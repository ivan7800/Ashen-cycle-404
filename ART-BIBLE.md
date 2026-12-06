# Dirección artística actual · RC8

El modo inicial recupera los recursos rasterizados Eternal/Masterpiece existentes. Se conservan sin modificación los 203 PNG registrados en ASSET-PROVENANCE.json; no se generan sustitutos geométricos para ellos. Los modos táctico y clásico continúan disponibles, con selección reversible.

Paleta: carbón, hierro oxidado, bronce, piedra, musgo, luz de rescoldo y sombras frías. HUD y marcos usan la misma jerarquía. El héroe y las criaturas reciben contorno/contraste moderado para distinguirse del terreno sin reemplazar sus siluetas. El zoom es local al mapa.

Los cuatro enemigos recuperados utilizan sus SVG y atlas de RC7. Se preserva su procedencia y hash en ASSET-DELTA.json. No se afirma que estos añadidos sean nuevos retratos rasterizados ni que se haya redibujado el catálogo completo. Los iconos de equipo siguen siendo los originales.

Se inspeccionan capturas de escritorio, campamento, tablero avanzado y combates. Las pruebas técnicas verifican geometría y recursos; la valoración artística definitiva corresponde al titular. No se asigna automáticamente una nota de 9,5.

## Registro histórico previo a RC8

# ASHEN CYCLE 404 — Art Bible / recovery gate

## Status
The owner reported a visual regression after Grimdark Art I–III. Restore the preferred RC1 visual baseline `53dd862c7522eb9c9afd44f847c3f06b4f4adf17` while retaining all gameplay and accessibility additions. This is a recovery, not a claim of premium artwork. The pre-recovery code and experimental art are preserved on `backup/pre-masterpiece-recovery`.

## Evidence
- RC1 screenshots: https://github.com/ivan7800/Ashen-cycle-404/actions/runs/47568654142
- Regressed screenshots: https://github.com/ivan7800/Ashen-cycle-404/actions/runs/47575052213
- Compared actual captured camp, encounter and guardian scenes at matching viewport/seed fixtures. The raster backgrounds were compositionally flatter and inconsistent with the existing sprite scale; new guardians and icons looked visually disconnected. Owner feedback is the acceptance authority.

## Target art direction (not implemented)
- Original grimdark medieval fantasy, charcoal, weathered stone, bone, tarnished metal, muted warm fire. Cool shadows; readable silhouettes.
- Regional accents: I ash/copper; II moss/ivory; III salt/ochre; IV violet/silver.
- Existing board: 12×9, top-down; battle: side view. Preserve click targets, orientation and readability.
- Target raster art: deliberate pixel clusters, consistent perspective and light from upper left, distinct silhouette/materials; no fake pixelation of vector paths.
- Candidate working sizes: board tiles 64×64, battle sprites 96–128 px, guardians 128–192 px, portraits 96×96, cards 96×128, panoramas at least 640 px wide. Final dimensions depend on an integrated sample, integer scaling and mobile legibility.
- Animated assets must have distinct poses, consistent foot anchor, no clipped limbs, no jitter, and reduced-motion behavior.
- Do not use copied third-party game assets. Record author/provenance, process, dimensions, frame count, anchor, integration target and license.

## Acceptance gate
1. Keep current default art until a complete vertical slice exists: protagonist, enemy, guardian, region/board, card, camp.
2. Produce original raster assets using a real art workflow, not programmatic geometric placeholders.
3. Integrate in an isolated branch; capture actual Chromium desktop (1280×800, 1920×1080, 2560×1440) and mobile. Compare same scenarios with RC1.
4. Reject mismatched proportions, noisy texture, repetitive motifs, illegibility or lower perceived quality.
5. Owner approves visual direction before rolling it across the catalog. Passing tests is not artistic approval.
6. Retain the original art fallback and all gameplay improvements. No GOLD without physical playthrough, audio and input acceptance.
