// Match the browser tab icon to the current storefront theme.
function setBrandIcon(accent, ink) {
  const letter = SHOP.name.trim().charAt(0).toUpperCase().replace(/[<&>"']/g, "");
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">' +
    '<rect width="64" height="64" rx="18" fill="' + accent + '"/>' +
    '<text x="32" y="33" text-anchor="middle" dominant-baseline="central" font-family="Geist, Inter, Segoe UI, Arial, sans-serif" font-size="36" font-weight="600" fill="' + ink + '">' + letter + '</text></svg>';
  let link = document.querySelector('link[rel="icon"]');
  if (!link) {
    link = document.createElement("link");
    link.rel = "icon";
    link.type = "image/svg+xml";
    document.head.appendChild(link);
  }
  link.href = "data:image/svg+xml," + encodeURIComponent(svg);
}

if (typeof Demo !== "undefined") {
  const accent = Demo.accent();
  if (/^#[0-9a-f]{6}$/i.test(accent)) setBrandIcon(accent, "#17130a");
}
