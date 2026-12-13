# Storefront Demo

A standalone demo of the full storefront design. It includes product packs, card and USDT checkout previews, receipts, buyer sign-in and order history, support, policy pages, and a sample admin dashboard.

[Open the live demo](https://therelaxingae.github.io/storefront-demo/)

![Storefront showing the gold rosette and the selected Pro Pack](docs/preview.png)

## Design DNA

- **A rosette for each pack.** Switching packs folds the current rosette into a ring and opens the next pattern. The pack names and descriptions update immediately, and reduced-motion mode skips the morph.
- **A comparison that holds still.** The list keeps the same feature rows in the same order as you switch packs, so it’s easy to spot what each pack adds.
- **One accent across the store.** Gold is the default. The accent ties together the rosette, selected pack, price action, and brand mark. Visitors can try another color in **Theme**, and template owners can set the default in [shop.js](docs/shop.js).
- **The same visual language from browsing to receipt.** Dark panels, generous spacing, and Geist typography carry through checkout, buyer accounts, and support. Geist Mono distinguishes prices, codes, and references.

## Try it locally

Open [docs/index.html](docs/index.html) in your browser or serve the `docs/` folder with any static web host. The demo runs with no build step. It uses sample payment details and keeps demo changes in browser storage.

- Open **Theme** to try an accent preset or pick a custom color. The choice is saved in the current browser. **Reset to template color** restores the configured default.
- Edit [shop.js](docs/shop.js) to change the store name, default accent (six-digit hex), prices, and sample packs for everyone.
- Open **My orders** and choose **Get demo code** to try the buyer account. The code appears on the page.
- Open **Demo admin** from the footer to edit sample orders, keys, discounts, packs, support topics, and settings. Those edits apply to the demo in your browser.
- Try **DEMO10** in checkout. The card and wallet screens simulate payment, and all USDT addresses are placeholders.
- Open [share-image.html](docs/share-image.html) to preview the share card or append `?icon` to preview the icon. The included [share.png](docs/share.png) is ready to post.
- See [geist-OFL.txt](docs/geist-OFL.txt) for the Geist and Geist Mono font license.
- See [qrcode-LICENSE.txt](docs/qrcode-LICENSE.txt) for the QR code generator license.
