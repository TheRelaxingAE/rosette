// Edit the storefront copy, accent, and sample packs here.
const SHOP = {
  name: "Your Store",
  headline: "Pick yours.",
  tagline: "Choose a pack and see exactly what you get.",
  accent: "#f5c84b",
  currency: "usd",
  minutes: 60,
  supportEmail: "support@demo.invalid",
  supportNote: "Sample support. This demo doesn’t send messages.",
  help: [
    { id: "pay", q: "How do I try checkout?", a: "Pick a pack, then try the card or USDT preview.", steps: ["Use the provided sample account or continue as a guest.", "Choose the demo payment action to see the receipt."] },
    { id: "delivery", q: "Where do I see my order?", a: "The demo shows a confirmation after checkout. Go to My orders to see your sample purchases.", steps: [] },
    { id: "declined", q: "What if a card is declined?", a: "Use the declined-card preview on the checkout page to see how the store handles that case.", steps: [] },
    { id: "missing", q: "How do I find a license key?", a: "Open a sample order for the Pro or Ultimate Pack and choose Show key. The key is for display only.", steps: [] },
    { id: "refund", q: "Can I try a refund?", a: "In Demo admin, open a paid sample order and try the refund action. It only updates this browser.", steps: [] },
    { id: "safe", q: "Does this demo take payment?", a: "All payments, orders, email codes, and keys are simulated. Use the sample details already provided.", steps: [] }
  ],
  products: [
    {
      id: "starter",
      name: "Starter Pack",
      price: 10,
      blurb: "The essentials for a quick start.",
      description: "A small collection of reusable graphics for your next project.",
      includes: ["12 vector icons", "4 layout templates", "Quick-start guide"]
    },
    {
      id: "pro",
      name: "Pro Pack",
      price: 25,
      key: true,
      tag: "Most popular",
      blurb: "More room to make it yours.",
      description: "Build out a full look with extra patterns and editable source files.",
      includes: ["12 vector icons", "4 layout templates", "Quick-start guide", "8 repeatable patterns", "Editable source files"]
    },
    {
      id: "ultimate",
      name: "Ultimate Pack",
      price: 60,
      key: true,
      blurb: "The full design collection.",
      description: "Bring every asset together and preview your work with presentation mockups.",
      includes: ["12 vector icons", "4 layout templates", "Quick-start guide", "8 repeatable patterns", "Editable source files", "6 presentation mockups"]
    }
  ]
};
