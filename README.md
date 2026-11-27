# M3_AnimationVideo_Matrices_E25B070548

**Linear Algebra and Calculus (M3) — Internal Assessment (Project Option 1: Animation Video)**

- **Student Name:** Yatharth Jaiswal
- **Student ID:** E25B070548
- **Topic Area:** Matrices & Matrix Operations
- **Video Duration:** 4:00 (240 seconds) | **Resolution:** 1920×1080 (16:9), 30 fps MP4

---

## Learning Objective

> *By the end of this video, the viewer will be able to represent structured data and linear transformations using matrices, perform addition, scalar multiplication, and matrix multiplication step by step, and interpret matrix multiplication geometrically as composing transformations.*

---

## Repository Structure

```text
.
├── Matrices_E25B070548_Video.mp4       # Final 1080p 16:9 4-minute MP4 animation video
├── Matrices_E25B070548_Storyboard.pdf  # 6-Scene Storyboard PDF
├── Narration_Script.md                 # Timestamped 4-minute narration script
├── README.md                           # Project overview, math verification & disclosures
└── _Code/                              # Complete runnable animation & audio source code
    ├── index.html                      # Interactive 1080p HTML5 Canvas preview & scrubber
    ├── storyboard.html                 # Source document for the Storyboard PDF
    ├── js/
    │   ├── easing.js                   # Cubic-bezier & interpolation helpers
    │   ├── math_render.js              # Matrix, vector, grid & equation rendering primitives
    │   └── scenes.js                   # Timed 6-scene animation timeline (0:00 – 4:00)
    ├── render_video.mjs                # Headless Chrome CDP + FFmpeg 1080p MP4 renderer
    ├── generate_music.py               # Procedural soft ambient background music synthesizer
    ├── sync_voiceover.py               # Script to sync recorded voice-over with audio ducking
    └── assets/
        └── soft_ambient_4min.wav       # Original synthesized ambient background track
```

---

## Mathematical Verification (Independent Check)

All examples in the video were independently verified by hand:

1. **Matrix Anatomy ($2 \times 3$):**
   $$A = \begin{bmatrix} 2 & -1 & 4 \\ 0 & 5 & 3 \end{bmatrix}, \quad a_{12} = -1 \text{ (row 1, col 2)}, \quad a_{23} = 3 \text{ (row 2, col 3)}$$
2. **Matrix Addition ($2 \times 2$):**
   $$\begin{bmatrix} 1 & 3 \\ 2 & 0 \end{bmatrix} + \begin{bmatrix} 4 & -1 \\ 1 & 5 \end{bmatrix} = \begin{bmatrix} 5 & 2 \\ 3 & 5 \end{bmatrix}$$
3. **Scalar Multiplication:**
   $$2 \begin{bmatrix} 1 & 3 \\ 2 & 0 \end{bmatrix} = \begin{bmatrix} 2 & 6 \\ 4 & 0 \end{bmatrix}$$
4. **Matrix Multiplication & Non-Commutativity:**
   Let $A = \begin{bmatrix} 2 & 1 \\ 0 & 3 \end{bmatrix}$ and $B = \begin{bmatrix} 1 & -1 \\ 2 & 4 \end{bmatrix}$.
   $$AB = \begin{bmatrix} 2(1)+1(2) & 2(-1)+1(4) \\ 0(1)+3(2) & 0(-1)+3(4) \end{bmatrix} = \begin{bmatrix} 4 & 2 \\ 6 & 12 \end{bmatrix}$$
   $$BA = \begin{bmatrix} 1(2)+(-1)(0) & 1(1)+(-1)(3) \\ 2(2)+4(0) & 2(1)+4(3) \end{bmatrix} = \begin{bmatrix} 2 & -2 \\ 4 & 14 \end{bmatrix} \neq AB$$
5. **Geometric Composition Verification:**
   - $B\hat{\imath} = \begin{bmatrix} 1 \\ 2 \end{bmatrix}$, $B\hat{\jmath} = \begin{bmatrix} -1 \\ 4 \end{bmatrix}$, $\det(B) = 1(4) - (-1)(2) = 6$.
   - $A(B\hat{\imath}) = \begin{bmatrix} 2 & 1 \\ 0 & 3 \end{bmatrix}\begin{bmatrix} 1 \\ 2 \end{bmatrix} = \begin{bmatrix} 4 \\ 6 \end{bmatrix}$ (Column 1 of $AB$).
   - $A(B\hat{\jmath}) = \begin{bmatrix} 2 & 1 \\ 0 & 3 \end{bmatrix}\begin{bmatrix} -1 \\ 4 \end{bmatrix} = \begin{bmatrix} 2 \\ 12 \end{bmatrix}$ (Column 2 of $AB$).
   - $\det(A) = 6$, $\det(B) = 6 \implies \det(AB) = 4(12) - 2(6) = 36 = \det(A)\det(B)$.

---

## How to Run / Re-Render / Sync Voice-Over

- **Preview interactively in browser:** Open `_Code/index.html` in Google Chrome.
- **Re-generate background music:** `python3 _Code/generate_music.py`
- **Re-render silent/music video:** `node _Code/render_video.mjs`
- **Sync your recorded voice-over with soft music ducking:**
  ```bash
  python3 _Code/sync_voiceover.py path/to/voice_recording.m4a
  ```

---

## Credits & AI Disclosure

- **References:**
  - Gilbert Strang, *Introduction to Linear Algebra* (5th Edition)
  - 3Blue1Brown, *Essence of Linear Algebra* (Chapter 3 & 4: Linear Transformations & Matrix Multiplication)
- **Music Credit:** Original procedural ambient track (`_Code/assets/soft_ambient_4min.wav`), synthesized in Python using additive harmonic sine/triangle voices with warm low-pass filtering and soft envelope shaping.
- **AI Disclosure:** Antigravity (Gemini) was used to assist in structuring the 6-scene storyboard, drafting the narration script, and writing the custom HTML5 Canvas animation and Python audio synthesis scripts. All mathematical derivations, calculations, visual design choices, and voice narration are owned and verified by **Yatharth Jaiswal (E25B070548)**.
