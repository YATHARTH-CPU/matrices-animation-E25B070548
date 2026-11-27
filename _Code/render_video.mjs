#!/usr/bin/env node
/**
 * Deterministic 1080p 16:9 MP4 Renderer
 *
 * 1. Serves `_Code/` over a local HTTP server on 127.0.0.1.
 * 2. Launches headless Google Chrome pointing to `index.html?render=1`.
 * 3. Streams raw 1920x1080 RGBA canvas frames from the browser directly into FFmpeg
 *    using macOS hardware VideoToolbox / x264 encoding.
 * 4. Mixes in the soft ambient music track (`assets/soft_ambient_4min.wav`) and outputs
 *    `Matrices_E25B070548_Video.mp4` + `_Code/build/video_silent.mp4`.
 */

import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.dirname(__dirname);
const BUILD_DIR = path.join(__dirname, "build");
const FPS = 30;
const DURATION_SEC = 245;
const TOTAL_FRAMES = FPS * DURATION_SEC; // 7350 frames

const CHROME_PATH = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const FFMPEG_PATH = fs.existsSync("/opt/homebrew/bin/ffmpeg") ? "/opt/homebrew/bin/ffmpeg" : "ffmpeg";

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".wav": "audio/wav",
  ".png": "image/png",
  ".json": "application/json",
};

function startRenderPipeline() {
  fs.mkdirSync(BUILD_DIR, { recursive: true });
  const silentMp4 = path.join(BUILD_DIR, "video_silent.mp4");
  const finalMp4 = path.join(ROOT_DIR, "Matrices_E25B070548_Video.mp4");
  const musicWav = path.join(__dirname, "assets", "soft_ambient_4min.wav");

  // Spawn FFmpeg accepting raw RGBA frames on stdin
  const ffmpegProc = spawn(
    FFMPEG_PATH,
    [
      "-y",
      "-f", "rawvideo",
      "-pix_fmt", "rgba",
      "-s", "1920x1080",
      "-r", String(FPS),
      "-i", "pipe:0",
      "-c:v", "libx264",
      "-preset", "medium",
      "-crf", "17",
      "-pix_fmt", "yuv420p",
      "-movflags", "+faststart",
      silentMp4,
    ],
    { stdio: ["pipe", "inherit", "pipe"] }
  );

  let ffmpegErr = "";
  ffmpegProc.stderr.on("data", (d) => {
    ffmpegErr += d.toString();
  });

  let framesReceived = 0;
  let chromeProc = null;
  const startTime = Date.now();

  const server = http.createServer((req, res) => {
    const urlPath = req.url.split("?")[0];

    if (req.method === "POST" && urlPath === "/frame") {
      const chunks = [];
      req.on("data", (chunk) => chunks.push(chunk));
      req.on("end", () => {
        const buf = Buffer.concat(chunks);
        const ok = ffmpegProc.stdin.write(buf);
        framesReceived++;
        if (framesReceived % 300 === 0 || framesReceived === TOTAL_FRAMES) {
          const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
          const pct = ((framesReceived / TOTAL_FRAMES) * 100).toFixed(1);
          console.log(`Rendered frame ${framesReceived}/${TOTAL_FRAMES} (${pct}%) in ${elapsed}s`);
        }
        const reply = () => {
          res.writeHead(200, { "Content-Type": "text/plain" });
          res.end("ok");
        };
        if (ok) reply();
        else ffmpegProc.stdin.once("drain", reply);
      });
      return;
    }

    if (req.method === "POST" && urlPath === "/done") {
      res.writeHead(200, { "Content-Type": "text/plain" });
      res.end("closing");
      ffmpegProc.stdin.end();
      return;
    }

    // Serve static files + /render_runner.html
    if (urlPath === "/render_runner.html") {
      const html = `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="margin:0;background:#0b1120;">
<canvas id="c" width="1920" height="1080"></canvas>
<script type="module">
  import { renderFrame } from "./js/scenes.js";
  const c = document.getElementById("c");
  const ctx = c.getContext("2d", { willReadFrequently: true });
  const fps = ${FPS};
  const total = ${TOTAL_FRAMES};
  async function run() {
    for (let f = 0; f < total; f++) {
      const t = f / fps;
      renderFrame(ctx, t, 1920, 1080);
      const rgba = ctx.getImageData(0, 0, 1920, 1080).data;
      await fetch("/frame", { method: "POST", body: rgba });
    }
    await fetch("/done", { method: "POST" });
  }
  run().catch(err => console.error(err));
</script>
</body>
</html>`;
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(html);
      return;
    }

    const rel = urlPath === "/" ? "index.html" : urlPath.replace(/^\/+/, "");
    const fullPath = path.join(__dirname, rel);
    if (!fullPath.startsWith(__dirname) || !fs.existsSync(fullPath)) {
      res.writeHead(404);
      res.end("Not found");
      return;
    }
    const ext = path.extname(fullPath);
    res.writeHead(200, { "Content-Type": MIME_TYPES[ext] || "application/octet-stream" });
    fs.createReadStream(fullPath).pipe(res);
  });

  ffmpegProc.on("close", (code) => {
    if (chromeProc) chromeProc.kill("SIGTERM");
    server.close();
    if (code !== 0) {
      console.error("FFmpeg failed:", ffmpegErr);
      process.exit(code);
    }

    console.log("Silent 1080p video encoded. Mixing soft ambient background music...");
    const mux = spawn(
      FFMPEG_PATH,
      [
        "-y",
        "-i", silentMp4,
        "-i", musicWav,
        "-filter:a", "volume=0.55",
        "-map", "0:v:0",
        "-map", "1:a:0",
        "-c:v", "copy",
        "-c:a", "aac",
        "-b:a", "192k",
        "-movflags", "+faststart",
        "-t", String(DURATION_SEC),
        finalMp4,
      ],
      { stdio: "inherit" }
    );
    mux.on("close", (mCode) => {
      if (mCode !== 0) process.exit(mCode);
      const stat = fs.statSync(finalMp4);
      console.log(`SUCCESS: ${finalMp4} (${(stat.size / (1024 * 1024)).toFixed(2)} MB)`);
      process.exit(0);
    });
  });

  server.listen(0, "127.0.0.1", () => {
    const port = server.address().port;
    const url = `http://127.0.0.1:${port}/render_runner.html`;
    console.log(`Starting headless Chrome renderer at ${url}...`);
    chromeProc = spawn(
      CHROME_PATH,
      [
        "--headless=new",
        "--disable-gpu",
        "--no-sandbox",
        "--user-data-dir=/tmp/chrome_render_prof",
        "--window-size=1920,1080",
        url,
      ],
      { stdio: "ignore" }
    );
  });
}

startRenderPipeline();
