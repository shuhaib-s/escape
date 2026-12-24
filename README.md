# Escape Landscapes

A Next.js App Router site for a landscaping and plant care studio serving Dubai and Abu Dhabi. Requires Node.js 20.9 or later.

## Run locally

```sh
npm ci
npm run dev
```

Open `http://localhost:3000`. To verify a production build, run `npm run build`.

## Before launch

- Copy `.env.example` to `.env.local`. Set `NEXT_PUBLIC_WHATSAPP_NUMBER` to the verified WhatsApp number in international format (e.g. `971` followed by the subscriber number, without spaces), and `NEXT_PUBLIC_PHONE_NUMBER` to the verified dialable number with country code. Rebuild after changing either value.
- Set `NEXT_PUBLIC_FREE_CONSULTATION=true` only if the business offers one. Without contact numbers the site does not send leads, and the quotation form offers a copyable brief instead. It never uploads or stores contact details; with WhatsApp enabled, visitors review the message and send it themselves in WhatsApp.
- Edit `src/app/content.ts` for services, plans, concepts, styles and verified statistics. Statistics stay hidden until added. Replace the reference images, concept labels and illustrative comparisons with verified client work and matched before/after assets as those become available. Add locations only when independently confirmed for each project.

## Photo references

The local WebP photographs are Unsplash reference imagery, not the studio's completed work. Comparison scenes are original vector illustrations, not photographs.

| Asset | Photograph |
| --- | --- |
| Hero | [kadek wahyudi](https://unsplash.com/photos/oVnKC7wiQjA) |
| Villa | [Alef Morais](https://unsplash.com/photos/BnRBFRv2WZA) |
| Garden | [Aalo Lens](https://unsplash.com/photos/9QaqMoiNGxg) |
| Care | [Bryan White](https://unsplash.com/photos/J9gRNa2T_ao) |
| Terrace | [Lissete Laverde](https://unsplash.com/photos/bBKlac1IxwE) |
| Commercial | [Declan Sun](https://unsplash.com/photos/ln1YU-sbZuQ) |
| Lighting | [Cesar Cid](https://unsplash.com/photos/Sz70Y1kzvO0) |
| Indoor | [Huy Phan](https://unsplash.com/photos/dM317CbttyY) |
| Tropical | [Vidit Goswami](https://unsplash.com/photos/KoQjBd0uNJs) |
| Arabian | [AmirHadi Manavi Moghadam](https://unsplash.com/photos/M3eJjJKUeL8) |
| Mediterranean | [Aysegul Aytören](https://unsplash.com/photos/TYqiKdHlE_E) |
| Japanese | [Vik Molina](https://unsplash.com/photos/qqinRxps6JA) |
| Desert | [Mauro Mathys](https://unsplash.com/photos/36PETqlH7jA) |
