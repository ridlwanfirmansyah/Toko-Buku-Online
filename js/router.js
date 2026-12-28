import { renderHome } from "./pages/home.js";
import { renderKatalog } from "./pages/katalog.js";
import { renderDetail } from "./pages/detail.js";
import { renderKeranjang } from "./pages/keranjang.js";
import { renderWishlist } from "./pages/wishlist.js";
import { renderCheckout } from "./pages/checkout.js";
import { renderNotFound } from "./pages/not-found.js";

function getRoute() {
  const path = (window.location.hash || "#/").slice(1);
  const detailMatch = path.match(/^\/buku\/([^/]+)$/);

  if (detailMatch) {
    return { type: "detail", id: decodeURIComponent(detailMatch[1]) };
  }

  const routes = {
    "/": renderHome,
    "/katalog": renderKatalog,
    "/keranjang": renderKeranjang,
    "/wishlist": renderWishlist,
    "/checkout": renderCheckout
  };

  return routes[path]
    ? { type: "page", render: routes[path] }
    : { type: "page", render: renderNotFound };
}

function renderRoute(app) {
  const route = getRoute();
  app.innerHTML = route.type === "detail"
    ? renderDetail(route.id)
    : route.render();

  window.scrollTo(0, 0);
}

export function initRouter(app) {
  window.addEventListener("hashchange", () => renderRoute(app));
  renderRoute(app);
}
