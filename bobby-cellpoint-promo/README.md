# Bobby Cell Point - Telugu Promotional Video

A promotional video for **Bobby Cell Point** at Vetlapalem Main Road, Samalkot Mandal.

## Business Details
- **Name**: Bobby Cell Point
- **Address**: Vetlapalem Main Road, Samalkot Mandal
- **Instagram**: https://www.instagram.com/bobby_cell_point_vtp
- **Services**: All mobile repairs, second-hand phone selling, phone exchange, accessories
- **Offer**: Follow YouTube, Instagram & Facebook + share to 3 people = discount + best gifts

## Project Structure
```
bobby-cellpoint-promo/
├── script.json          # The script with captions
├── index.html           # Preview page
├── fonts/               # Inter-Black font
├── src/
│   ├── main.js          # Boot + draw loop
│   ├── shots.js         # Shot list (the only file that changes per video)
│   └── core/
│       ├── lib.js       # Canvas, palette, math primitives
│       ├── timing.js    # Timing from data/lines.json + data/words.json
│       ├── captions.js  # Caption chunking + drawing
│       └── kit.js       # Component zoo (shop, phone, character, etc.)
├── tools/
│   ├── capture.mjs      # Frame capture (check, cues, sheet, frames, video, preview)
│   ├── mix.py           # Sound mix (voice + music + effects)
│   └── estimate.py      # Estimated timing for captions-only mode
└── data/                # Generated: lines.json, words.json, cues.json, mix.wav
```

## How to Run (Requirements)

**Required on your machine:**
- Node.js 22+
- ffmpeg
- Google Chrome (or set CHROME env var)
- Python 3.10+ with numpy, scipy

**First-time setup:**
```bash
# Install Python dependencies
pip install numpy scipy

# On Windows, ensure these are in PATH:
# node, ffmpeg, chrome.exe
```

## Build Steps

### 1. Generate Estimated Timing (Captions-Only Mode)
```bash
python tools/estimate.py .
```

### 2. Check the Video
```bash
node tools/capture.mjs check
# Should print "CHECK OK"
```

### 3. Generate Sound Cues
```bash
node tools/capture.mjs cues
```

### 4. Create Audio Mix
```bash
python tools/mix.py .
```

### 5. Generate Contact Sheet (QA)
```bash
node tools/capture.mjs sheet review/all.jpg 0.5 10
# Opens review/all.jpg - check every frame!
```

### 6. Render Video
```bash
node tools/capture.mjs video renders/bobby-cellpoint.mp4
```

### 7. For Sharing (if > 35 MB)
```bash
ffmpeg -i renders/bobby-cellpoint.mp4 -c:v libx264 -crf 21 -preset slow -c:a aac -b:a 160k -movflags +faststart renders/bobby-cellpoint-share.mp4
```

## Video Specs
- **Style**: Inside Out (flat 2D explainer)
- **Aspect**: 9:16 (1080x1920)
- **Duration**: ~20 seconds (optimized for Instagram Reels)
- **FPS**: 30
- **Audio**: Procedural music bed + sound effects (no voice - captions only)

## Shots Overview (11 shots)
1. **Hook** - Shop assistant greets with phone, "VETLAPALEM" title
2. **Main Road** - "MAIN ROAD" sign appears
3. **Fix All** - Phone with crack, "FIXED!" text
4. **Services** - Screen cracks, battery, software icons
5. **Exchange** - Old phone ↔ New phone swap
6. **Second-hand** - Stack of phones, "GREAT PRICES!"
7. **Accessories** - Chargers, cases, stickers
8. **Social Media** - Instagram, YouTube, Facebook icons
9. **Share Offer** - Gift box, "DISCOUNT!" + "BEST GIFTS!"
10. **Visit Us** - "BOBBY CELL POINT / VETLAPALEM MAIN ROAD / SAMALKOT MANDAL" sign
11. **Punchline** - Assistant waves, "WE SOLVE THEM!"

## For Telugu Voiceover Later
When you record the Telugu voiceover:
1. Run `scripts/py scripts/voice.py .` (requires Kokoro setup)
2. Run `scripts/py scripts/words.py .` 
3. Re-run `tools/mix.py .` and `tools/capture.mjs video ...`

## Quick Preview
```bash
node tools/capture.mjs preview
# Open http://127.0.0.1:8765/ in browser
# Add ?t=5.2 to hold a specific frame
```