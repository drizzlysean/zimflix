# Continuous discovery carousel

**Date:** 15 December 2026

## Architecture

`components/discovery/carousel-shell.tsx` is the single engine used by `MovieCarousel`/`MovieSection` and `CelebritySpotlight`.

Consumers pass ordinary catalogue items. The engine repeats them in the **rendered DOM only**; no database row or manifest entry is duplicated.

## Loop behaviour

1. Items render as repeated semantic lists (`.discovery-set`) inside one horizontal scroller. The first set is a real list; later sets are `aria-hidden` and `inert`.
2. The scroller starts one set width into the track and stays within `[stride, 2 × stride)`.
3. A `requestAnimationFrame` loop advances `scrollLeft` at 26 px/s. Crossing a boundary subtracts exactly one stride, which is visually identical to the neighbouring set. There is no visible reset.
4. If one set is narrower than the viewport, the engine adds more rendered sets until the track always fills the viewport.
5. Native overflow supplies touch, trackpad, swipe and keyboard scrolling. Arrow buttons perform manual navigation with wrap compensation.
6. Motion pauses on hover, focus and touch, and while arrow navigation settles. It resumes afterwards.
7. `prefers-reduced-motion` or the saved Zimflix reduced-motion setting stops auto-motion; manual navigation still works.

## Visual and accessibility behaviour

- Fixed card frames preserve the artwork: `object-fit: contain` over a blurred copy of the same image. Nothing is stretched or cropped.
- Duplicate sets are hidden from assistive technology and inert.
- The scroller is keyboard-focusable with an `aria-label`; arrows have explicit labels and `aria-controls`.
- Responsive widths, two-column mobile grids and reduced-motion CSS live in `app/discovery.css`.
- Research entries remain labelled catalogue previews with rights pending; no fake play buttons were added.

## Data flow

- Local visual research: `lib/content/research-pack.ts`.
- Supabase catalogue: server queries in `lib/data/catalogue.ts` feed the same rails where published records exist. A newly published record appears without changing the carousel.

## Verification

Browser QA on a locally rendered copy of the real preview page:

- Two rails, five rendered sets each.
- Auto-motion observed: film rail moved 1204 → 1246 over 1.2 s.
- Wrap stayed inside the middle set range with no blank space (`scrollWidth` 3484 vs viewport 699).
- Right and left arrows both changed the rail position; wrap compensation kept it seamless.
- Reduced-motion preference stopped motion (1300 → 1300 over 800 ms).
- Dispatching `focusin` stopped motion; the harness's programmatic `.focus()` did not emit `focusin`, but the handler itself is verified.
- 10 cards rendered with alt text; all 10 images decoded.

## Not verified

- Physical touch-swipe and hover-pause gestures.
- Every responsive breakpoint and light/dark screenshot comparison.
- Full screen-reader and contrast audit.
- Local lint/typecheck/build (`node_modules` incomplete); Vercel remote lint, typecheck and build pass.

## Files

- `components/discovery/carousel-shell.tsx`
- `components/discovery/movie-carousel.tsx`
- `components/discovery/movie-section.tsx`
- `components/discovery/celebrity-spotlight.tsx`
- `components/discovery/content-poster-grid.tsx`
- `app/discovery.css`
