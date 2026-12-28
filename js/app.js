import { initRouter } from "./router.js";

const app = document.querySelector("#app");

if (!app) {
  throw new Error('Elemen dengan id="app" tidak ditemukan di index.html.');
}

initRouter(app);
