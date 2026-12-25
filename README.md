# For Federika ✦ Ahmed
### Pisces × Aries · Christmas 2026

A completely rebuilt digital gift.

---

## What’s new in this version

- **Zodiac section** — Pisces (Ahmed) × Aries (Federika)
- **Soft custom cursor glow** + snowfall
- **7-star constellation** with progress bar → unlocks the gift
- **Real gift-box experience**:
  - Locked until all stars are found
  - Click the box → lid opens
  - Paper letter slides out
  - Two cute bears hold the letter
- **Improved 3D ring** with better materials, sparkles, and lighting
- **Confetti** when the gift unlocks
- More honest, personal writing throughout
- Hungarian letter signed **Ahmed**
- Ready for 50–100+ photos and videos

---

## How to open
1. Extract the ZIP
2. Open `index.html` in Chrome or Edge
3. Internet needed for fonts + Three.js ring

---

## Add photos & videos
1. Put images in `assets/photos/`
2. Put videos in `assets/videos/`
3. Edit `media.js`:

```js
window.FEDERIKA_MEDIA = [
  { type: "photo", src: "assets/photos/photo-001.jpg", title: "That day" },
  { type: "video", src: "assets/videos/dance-001.mp4", title: "You dancing", poster: "assets/photos/cover.jpg" },
];
```

---

## The letter
Already written in Hungarian and signed **Ahmed**.  
You can edit the text inside `index.html` in the `.paper-body` section if you want to add more personal details.

---

## Flow for her
1. Land on the hero (Pisces × Aries)
2. Read the story + counter
3. See the zodiac cards
4. Scroll memories + timeline
5. Find the 7 stars
6. Gift unlocks → she opens the box
7. Bears hold the paper letter
8. Ring at the end

Made with care for Federika.  
From Ahmed.

---

## Background song — A Thousand Years

I cannot include the copyrighted song file. You add it:

1. Get a legal copy of **Christina Perri – A Thousand Years** (MP3).
2. Rename it exactly: `a-thousand-years.mp3`
3. Put it here: `assets/audio/a-thousand-years.mp3`

Then open the page and click the **vinyl disc** in the top-right corner.  
The disc spins, romantic notes float up the screen, and the song plays softly in the background.

If the file is missing, the button will say “ADD MP3” or “NO FILE”.
