# Anthony Ingle Photography

My personal photography website: landscapes, people, and a little about me.

## Stack

- [Astro](https://astro.build), fully static, with view transitions
- TypeScript and [Tailwind CSS](https://tailwindcss.com)
- Photos stored and resized by [ImageKit](https://imagekit.io)
- [PhotoSwipe](https://photoswipe.com) lightbox
- Deployed on [Vercel](https://vercel.com)

## Running it

```sh
cp .env.example .env   # then add your ImageKit private key
bun install
bun dev
```

`bun run check`, `bun run lint` and `bun run format:check` verify the code.

## Photos

Galleries are read from ImageKit when the site is built, so redeploy after uploading.

| Folder                      | Where it shows                |
| --------------------------- | ----------------------------- |
| `portfolio/places/hero`     | Carousel at the top of Places |
| `portfolio/places`          | Places gallery                |
| `portfolio/portraits`       | People: Portraits             |
| `portfolio/couples`         | People: Couples               |
| `portfolio/graduation`      | People: Graduation            |
| `portfolio/family`          | People: Families              |
| `me` (file named `anthony`) | About photo                   |

To give a photo alt text, set an `alt` custom metadata field on it in ImageKit.
