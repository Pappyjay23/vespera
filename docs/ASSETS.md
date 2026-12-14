# ASSETS

The raw clips are 1280×720, 24fps, 5 seconds each. Concatenating them
gives a 15-second source. The two output sequences are intentionally
different frame rates and widths to keep mobile light.

## 1. Frame sequences

Run from the repository root with FFmpeg on `PATH`:

```powershell
# Desktop: 20fps, 1440px wide, WebP quality 82
ffmpeg -y -i raw-assets/clip-a.mp4 -i raw-assets/clip-b.mp4 -i raw-assets/clip-c.mp4 `
  -filter_complex "[0:v][1:v][2:v]concat=n=3:v=1:a=0,setsar=1,fps=20,scale=1440:810:flags=lanczos" `
  -c:v libwebp -quality 82 -compression_level 6 -start_number 1 `
  "public/frames/desktop/%04d.webp"

# Mobile: 14fps, 720px wide, WebP quality 78
ffmpeg -y -i raw-assets/clip-a.mp4 -i raw-assets/clip-b.mp4 -i raw-assets/clip-c.mp4 `
  -filter_complex "[0:v][1:v][2:v]concat=n=3:v=1:a=0,setsar=1,fps=14,scale=720:405:flags=lanczos" `
  -c:v libwebp -quality 78 -compression_level 6 -start_number 1 `
  "public/frames/mobile/%04d.webp"
```

Output: 300 desktop frames and 210 mobile frames, numbered `0001.webp`
upward.

## 2. Still WebP companions

```powershell
foreach ($file in (Get-ChildItem 'public/stills/*.jpg','public/discovery/*.jpg')) {
  $out = [System.IO.Path]::ChangeExtension($file.FullName, '.webp')
  ffmpeg -y -i $file.FullName -c:v libwebp -quality 82 -compression_level 6 $out
}
```

The 2688×1512 JPEG originals remain untouched. WebP files sit beside
them and are what the site references.

## 3. Brand icon

The favicon is a hand-authored SVG at `src/app/icon.svg`: a geometric V
monogram in Burnished Brass on Obsidian Void. Next.js serves it at
`/icon.svg`.

## Runtime loading

`src/lib/frames.ts` selects the mobile sequence below 768px. It decodes
the first 25% before enabling `ENTER THE HOUR`, then streams the rest in
the background. The canvas falls back to the nearest loaded frame while
the sequence is incomplete. Reduced-motion visitors load no sequence at
all and see `public/stills/hero-master.webp` instead.
