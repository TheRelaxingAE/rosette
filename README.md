# Rosette

**A storefront template for selling digital products.** Plain HTML, CSS, and JavaScript. No framework, no build step, about 95 KiB on first load.

[**Open the live demo →**](https://therelaxingae.github.io/rosette/)

![Rosette storefront with the gold rosette and the Pro Pack selected](docs/previews/desktop.png)

## What's inside

A complete store flow, from browsing to the receipt, plus the pages around it:

| Page | What it does |
| --- | --- |
| **Store** | Pack picker with a side-by-side comparison of what each pack includes |
| **Checkout** | Card and USDT payment screens, discount codes, guest or signed-in checkout |
| **Receipt** | Order confirmation with license key reveal and a private order link for guests |
| **My orders** | Email sign-in with a one-time code and the buyer's order history |
| **Support** | Common questions with step-by-step answers and a contact option |
| **Policies** | Terms, privacy, and refund pages written in plain language |
| **Admin** | Dashboard for orders, refunds, license keys, discount codes, packs, and settings |

## Why it stands out

- **One signature visual.** Each pack has its own engraved rosette. Switching packs folds the current one into a ring and opens the next.
- **Easy comparison.** Feature rows stay in the same place as you switch packs, so you can see at a glance what each pack adds.
- **One accent color everywhere.** The rosette, selected pack, buttons, and logo all share the accent. Change it once in `shop.js`, or let visitors pick their own in **Theme**.
- **Consistent from start to finish.** Dark panels, Geist typography, and Geist Mono for prices and codes carry through every page.
- **Built with care.** Works on phones and tablets, supports keyboard navigation, respects reduced-motion settings, and handles error states like declined cards, lost connections, and sold-out packs.

## Quick start

1. Download or clone this repository.
2. Open `docs/index.html` in your browser.

That's it. To put it online, serve the `docs/` folder from any static host, such as GitHub Pages, Netlify, or Cloudflare Pages.

## Make it yours

Everything you're likely to change first is in one file, [`docs/shop.js`](docs/shop.js):

```js
const SHOP = {
  name: "Your Store",        // shown in the header, tab title, and logo
  headline: "Pick yours.",
  accent: "#f5c84b",         // any six-digit hex color
  products: [
    { id: "starter", name: "Starter Pack", price: 10, includes: ["12 vector icons", "…"] },
    // …
  ]
};
```

You can also edit packs, discount codes, and support topics from the **Demo admin** page, linked in the footer. Those changes are saved in your browser only.

## Try the demo

Everything is simulated, so nothing is charged and nothing is sent.

- **Checkout:** pick a pack and use the code **DEMO10** for 10% off. The footer of the checkout page lets you preview other states, like a declined card or a lost connection.
- **USDT:** the wallet addresses are placeholders. Do not send funds to them.
- **My orders:** choose **Get demo code**. The sign-in code appears on the page.
- **Admin:** open **Demo admin** from the footer to manage orders, keys, and discounts.

## Phone and tablet

<table>
  <tr>
    <th scope="col">Phone</th>
    <th scope="col">iPad Pro 13-inch</th>
  </tr>
  <tr>
    <td><img src="docs/previews/phone.png" width="244" alt="Phone storefront with stacked pack cards and a fixed checkout bar"></td>
    <td><img src="docs/previews/ipad-pro-13-m5.png" width="500" alt="iPad Pro portrait storefront with the pack list and details side by side"></td>
  </tr>
  <tr>
    <td>The checkout button stays within reach as the content stacks.</td>
    <td>The pack list and details sit side by side.</td>
  </tr>
</table>

## Project structure

```
docs/
├── index.html      Store
├── pay.html        Card checkout and receipt
├── usdt.html       USDT checkout
├── account.html    Sign-in and order history
├── support.html    Help topics
├── legal.html      Terms, privacy, and refunds
├── admin.html      Admin dashboard
├── shop.js         Store settings: name, accent color, packs
├── demo.js         Simulated backend that stores data in the browser
└── brand.js        Tab icon that matches the accent color
```

## Going live

This repository is the front end only. Every request goes to `demo.js`, which answers from browser storage. To take real payments, replace `Demo.request` with calls to your own backend, which would handle the payment provider, order storage, license keys, and emails.

## Related

Want your own emblem? [Rosette Studio](https://github.com/TheRelaxingAE/rosette-studio) lets you design engraved patterns like the ones in this store and export them as SVG or PNG. [Try it live](https://therelaxingae.github.io/rosette-studio/).

## License

The code is released under the [MIT License](LICENSE). Bundled assets keep their own licenses: [Geist fonts](docs/geist-OFL.txt) (SIL Open Font License) and the [QR code generator](docs/qrcode-LICENSE.txt).
