PUT YOUR PHOTOS IN THIS FOLDER  ♥

Name them 01, 02, 03 … in the order you want them to appear.
JPG, PNG, WEBP, AVIF and GIF all work. Landscape or portrait is fine.
For the best-looking (and fastest) site, keep each photo under ~2 MB.

What each number becomes on the site
------------------------------------
01  →  the big arched portrait in the opening hero
02  →  the small polaroid overlapping it ("my favorite person, always")
03  →  the taped polaroid in the love-letter section
04–12 → the frames in the horizontal "Our year, on film" reel
13+ →  extra frames are added to the end of the reel!

Example
-------
01-karl-and-lj.jpg
02-us-being-silly.jpg
03-favorite-day.png
04-january.webp
05-… up to 12

That's it. On the next `npm run dev` or Vercel deploy, the site
automatically picks them up and replaces the pretty placeholders.

To change the reel captions, edit `reel.frames` in src/data/story.ts.
