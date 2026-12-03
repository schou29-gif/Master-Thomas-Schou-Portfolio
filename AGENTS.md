# Regler for thomasframarketing.dk

## Tracking på alle sider
Hver HTML-side på sitet SKAL have denne linje lige før `</head>`:

```html
<script defer src="/analytics.js"></script>
```

Det gælder også nye job-, kunde- og "mit bud"-sider. Selve tracking-opsætningen ligger kun i `/analytics.js` – ret den der, ikke på de enkelte sider.
