# Flowers

The Netlify homepage in `public/` plays a silent video rendered by the original
Pygame animation in `main.py`. Netlify serves the page and media directly; it
does not run Python on deploy.

## Update the animation

1. Install the renderer dependencies: `python -m pip install numpy pygame-ce 'imageio[ffmpeg]'`.
2. Run `python main.py --scale 0.6666666667 --export social`. The renderer saves
   `main.mp4` in the `video/` folder one level above this repository.
3. With FFmpeg installed, encode a smaller, web-ready copy and update the poster:

   ```sh
   ffmpeg -i ../video/main.mp4 -an -c:v libx264 -crf 23 -maxrate 3500k -bufsize 7000k -pix_fmt yuv420p -movflags +faststart -y public/flowers.mp4
   ffmpeg -ss 6 -i public/flowers.mp4 -frames:v 1 -y public/flowers.webp
   ```

Run `python main.py` to open the original interactive desktop animation.
