// Fælles tracking for alle sider på thomasframarketing.dk
// Cloudflare Web Analytics: cookiefri, kræver ikke cookie-banner.
// Indsæt dit token fra Cloudflare (Web Analytics > Add site > JS snippet) herunder.
(function () {
  var CLOUDFLARE_TOKEN = "15630f7fb3af411baeb4c95a30ba644a";

  if (!CLOUDFLARE_TOKEN) return;
  if (location.hostname === "localhost" || location.hostname === "127.0.0.1") return;
  // Hold egne besøg ude: åbn siden én gang med ?ignorer-mig
  try {
    if (new URLSearchParams(location.search).has("ignorer-mig")) localStorage.setItem("ignorer", "1");
    if (localStorage.getItem("ignorer")) return;
  } catch (e) {}

  var s = document.createElement("script");
  s.defer = true;
  s.src = "https://static.cloudflareinsights.com/beacon.min.js";
  s.setAttribute("data-cf-beacon", JSON.stringify({ token: CLOUDFLARE_TOKEN }));
  document.head.appendChild(s);
})();
