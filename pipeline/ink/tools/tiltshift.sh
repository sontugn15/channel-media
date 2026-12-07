#!/bin/bash
# usage: tools/tiltshift.sh in.mp4 out.mp4
# Paper style post: miniature lens. Blurs the top of the frame (fading in above ~30 % height) and a soft band
# just above the caption area; the caption area (bottom 220 px) and the chapter label (top-left) stay sharp.
set -e
ffmpeg -y -loglevel error -i "$1" -filter_complex "[0:v]split[a][b];[b]gblur=sigma=7,format=rgba[bl];\
color=black:s=1920x1080:d=1,format=gray,geq=lum='255*if(lt(X,760)*lt(Y,130),0,clip((H*0.30-Y)/(H*0.22),0,1))'[m];\
[bl][m]alphamerge[blm];[a][blm]overlay=format=auto,eq=contrast=1.05:saturation=0.95,format=yuv420p[v]" \
  -map "[v]" -c:v libx264 -crf 18 -preset veryfast "$2"
