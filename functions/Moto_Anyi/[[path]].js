// Shows the Moto_Anyi catalog at alexanderbacca.com/Moto_Anyi/
// The page itself lives in the Moto_Anyi repo (GitHub Pages).
// This file only fetches it from there, so there is one copy to update.
export async function onRequest({ request }) {
  const url = new URL(request.url);
  if (url.pathname === "/Moto_Anyi") {
    return Response.redirect(url.origin + "/Moto_Anyi/" + url.search, 301);
  }
  return fetch("https://alexanderbacca.github.io" + url.pathname + url.search);
}
