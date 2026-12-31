#!/usr/bin/env bash
# Builds the scroll-scrubbed hero films from the master keyframe.
# Usage: bash scripts/build-hero-video.sh
set -euo pipefail

SRC="scripts/assets/hero-key-1.jpg"
OUT="public/video"
mkdir -p "$OUT"

# Camera move: close on the cup -> pull back to reveal the full explosion ->
# slow push in. 225 frames at 30 fps = 7.5 seconds.
Z="if(lt(on,50),1.50-0.34*(on/50)*(2-on/50),if(lt(on,180),1.16-0.10*(on-50)/130,1.06+0.06*((on-180)/45)*(2-(on-180)/45)))"

# Desktop 16:9 master, 1920x1080.
ffmpeg -y -loglevel error -loop 1 -framerate 30 -i "$SRC" \
  -filter_complex "\
[0:v]scale=3840:2160:force_original_aspect_ratio=increase,crop=3840:2160,\
zoompan=z='${Z}':x='iw/2-(iw/zoom/2)+26*sin(on/64)':y='ih/2-(ih/zoom/2)+12*cos(on/78)':d=225:s=1920x1080:fps=30,\
split[base][blur];[blur]gblur=sigma=24[glow];\
[base][glow]blend=all_mode=screen:all_opacity=0.13,\
eq=contrast=1.06:saturation=1.08:brightness=0.012,\
vignette=PI/4.8,\
noise=alls=4:allf=t+u,\
format=yuv420p[v]" \
  -map "[v]" -frames:v 225 -r 30 -an \
  -c:v libx264 -preset slow -crf 22 -profile:v high -level 4.0 \
  -g 15 -keyint_min 15 -sc_threshold 0 \
  -movflags +faststart "$OUT/hero-desktop.mp4"

# Mobile 9:16 master, 720x1280. Crops a centred portrait window from the master.
ffmpeg -y -loglevel error -loop 1 -framerate 30 -i "$SRC" \
  -filter_complex "\
[0:v]scale=3840:2160:force_original_aspect_ratio=increase,crop=3840:2160,\
crop=1216:2160,\
zoompan=z='${Z}':x='iw/2-(iw/zoom/2)+10*sin(on/64)':y='ih/2-(ih/zoom/2)+8*cos(on/78)':d=225:s=720x1280:fps=30,\
split[base][blur];[blur]gblur=sigma=18[glow];\
[base][glow]blend=all_mode=screen:all_opacity=0.13,\
eq=contrast=1.06:saturation=1.08:brightness=0.012,\
vignette=PI/4.8,\
noise=alls=4:allf=t+u,\
format=yuv420p[v]" \
  -map "[v]" -frames:v 225 -r 30 -an \
  -c:v libx264 -preset slow -crf 25 -profile:v main -level 4.0 \
  -g 15 -keyint_min 15 -sc_threshold 0 \
  -movflags +faststart "$OUT/hero-mobile.mp4"

ls -lh "$OUT/hero-desktop.mp4" "$OUT/hero-mobile.mp4"
