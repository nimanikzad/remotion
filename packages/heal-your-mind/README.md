# @remotion/heal-your-mind

Vertical 9:16 motion-graphics scenes for the `@IHealYourMind` series.

```bash
cd packages/heal-your-mind
bun run dev                                   # Remotion Studio
bunx remotion render Scene1DeletingTheApp out/scene1.mp4
```

## Shared stage

Every scene reuses the same stage so the ten scenes cut together as one system.

| | |
| --- | --- |
| Canvas | 1080×1920, 30fps, 150 frames (5.00s), seamless loop |
| Background | `linear-gradient(180deg, #F7F5FC 0%, #EAF7F3 100%)` |
| Handle | `@IHealYourMind`, top 128, centred, 36px/500, `#4A4066`, never animated |
| Action centre | (540, 918) — where the key event of every scene happens |
| Subtitle safe zone | y ≥ 1440 stays empty in every scene |

## Palette

Element fills only ever use these ramps:

| Ramp | Stops | Used for |
| --- | --- | --- |
| A | `#9EE6CF → #8FC9F2` | bin lid, bin rim, camera pupil |
| B | `#8FC9F2 → #C9B8F5` | bin body |
| C | `#C9B8F5 → #F7C6DC` | the app icon |
| gold | `#F7E3B0 → #F2CE8A` | positive beats — unused in scene 1 |
| grey-blue | `#C7CFDE → #AEB9CE` | anxious beats — the doubt cloud |

`#F7F5FC` is the only flat fill, and only as a cut-out inside a gradient shape
(the camera lens and flash). `#4A4066` is the only ink, shared by the handle
and the question mark.

Ramps run at 180deg on the bin so the parts weld into one object: the rim's
bottom stop equals the body's top stop. The icon is the only 160deg ramp,
because it is the only foreign object in the frame.

## Motion rules

- Animate with inline `interpolate()` on `opacity`, `scale`, `translate` and
  `rotate` so the Studio can keyframe them
  ([interactivity best practices](../docs/docs/studio/interactivity-best-practices.mdx)).
- `Easing.bezier(0.42, 0, 0.58, 1)` for every visible move. It has the lowest
  peak-to-average velocity ratio (1.72×) of the usual ease-in-out curves, which
  is what keeps the motion calm; `Easing.inOut(Easing.cubic)` peaks at 2.89×
  and reads rushed.
- `Easing.linear` on hold segments.
- One idea per scene. No bounce, no overshoot, no shadows, no 3D.

## Keeping the loop seamless

1. Every animated property ends frame 150 on its frame 0 value, and both ends
   sit inside a hold segment so velocity matches across the cut too.
2. A property that has to snap back does so while its element is at opacity 0,
   never on screen. In scene 1 the icon resets over frames 88–100 (invisible
   from 84) and the cloud over 146–150 (invisible from 146).
3. Occlusion is done with static opaque geometry, never a mask: the icon sinks
   behind the bin rim and body, which never move and never change opacity.
