# Scrivener's Tower

## Build
- Add a full-screen `/scriveners-tower` page using the four supplied placeholder asset paths.
- Recreate the closed envelope and seal at the provided 1280×832 percentage positions.
- Animate the envelope enlargement, seal fade, parchment rise, and staggered letter text; reverse it when the letter or close control is selected.
- Include an accessible back-to-map link and keyboard-operable envelope.
- Make the existing “The Scrivener's Tower” map label link to the new page without affecting the other labels.

## Technical details
- Keep the same cover-style responsive canvas used by the map, normalized to the requested 1280×832 frame.
- Use CSS transitions and delayed state changes for the overlapping 0–950ms sequence, including reduced-motion behavior.
- Add route-specific title, description, Open Graph, and Twitter metadata.
- Keep TODO comments listing all four pending asset paths at the top of the new component.

## Verification
- Confirm both routes load, the map label navigates correctly, opening and closing complete visibly, keyboard controls work, and desktop/mobile layouts remain full-bleed.
