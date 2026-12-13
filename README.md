# Storefront Demo

A lightweight storefront with a luxury visual style. Charcoal panels, engraved gold rosettes, and restrained motion carry through browsing, checkout, and the receipt. The full demo also includes buyer sign-in, order history, support, policy pages, and a sample admin dashboard.

[Open the live demo](https://therelaxingae.github.io/storefront-demo/)

**About 95 KiB on the first storefront load**, measured in Chromium before compression and including the two self-hosted fonts. The template uses plain HTML, CSS, and JavaScript, with no framework or build step.

![Storefront showing the gold rosette and the selected Pro Pack](docs/previews/desktop.png)

## Phone and tablet previews

<table>
  <tr>
    <th scope="col">Phone</th>
    <th scope="col">iPad Pro 13-inch (M5)</th>
  </tr>
  <tr>
    <td><img src="docs/previews/phone.png" width="244" alt="Phone storefront with stacked pack cards and a fixed checkout bar"></td>
    <td><img src="docs/previews/ipad-pro-13-m5.png" width="500" alt="iPad Pro portrait storefront with the pack list and details side by side"></td>
  </tr>
  <tr>
    <td>The checkout button stays in reach while the packs and details stack.</td>
    <td>The two-column layout keeps the pack comparison beside the rosette.</td>
  </tr>
</table>

Browser captures from a 390 × 844 phone viewport and an emulated 1032 × 1376 iPad Pro portrait viewport. The tablet image is cropped below the footer. [iPad Pro 13-inch (M5) display specs](https://support.apple.com/en-us/125407)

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

## License

The storefront code is released under the [MIT License](LICENSE). The bundled fonts and QR code generator keep their own licenses, listed above.
