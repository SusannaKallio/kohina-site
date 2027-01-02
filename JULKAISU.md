# Julkaisun tarkistuslista (kohina.eu)

Tilanne 2.1.2027: kohina.eu on Susannan omalla Cloudflare-tilillä (Pro, Active, nimipalvelimet michael ja tessa). Osoite näyttää vielä vanhaa WordPress-sivustoa (WP Engine). Susanna on antanut luvan julkaista, mutta viimeistelee ensin testisivustoa.

**Ei kosketa:** MX- ja TXT-rivit sekä Microsoftin ja sähköpostin CNAME-rivit. Vain alla mainitut kolme riviä muuttuvat.

**Paluu vanhaan:** poista Workerin custom domain ja lisää nämä rivit takaisin (DNS only):

| Tyyppi | Nimi | Arvo |
|---|---|---|
| A | kohina.eu | 141.193.213.10 |
| A | kohina.eu | 141.193.213.11 |
| CNAME | www | wp.wpenginepowered.com |

## Ennen vaihtoa
1. Susannan viilaukset ovat testisivustolla, ja hän on sanonut, että vaihto voidaan tehdä. Asiakaslainausten englanninnosten hyväksyntä on tarkistettu.
2. **Indeksointi (Susanna):** Workers & Pages → kohina-site → Settings → Build → Build variables and secrets: `PUBLIC_LIVE` = `true`. Asetus tulee voimaan vasta seuraavassa koonnissa, joten Claude käynnistää sen viemällä muutoksen main-haaraan. Testiosoite pysyy silti poissa hausta, koska `public/_headers` antaa sille `noindex`-otsakkeen.
3. **Tarkistus (Claude):** testiosoitteen HTML:ssä ei ole enää `noindex`-merkintää eikä esikatselupalkkia.
4. **Tekoälybotit (Susanna):** kohina.eu → Security → Settings → suodatus Bot traffic → AI Crawler and Agent access policies: Search, Agent ja Training = Allow.
5. **Varmenne (Susanna):** kohina.eu → SSL/TLS → Edge Certificates: varmenteen tila on Active.

## Vaihto (Susanna, Claude seuraa)
Sivusto voi olla hetken poissa vaiheiden 6 ja 7 välissä, joten tee ne peräkkäin.

6. DNS → Records: poista kaksi A-riviä nimellä kohina.eu ja CNAME-rivi nimellä www.
7. Workers & Pages → kohina-site → Settings → Domains & Routes → Add → Custom Domain: `kohina.eu`.
8. DNS → Records → Add record: tyyppi A, nimi `www`, osoite `192.0.2.0`, **Proxied** (oranssi pilvi). Osoite on Cloudflaren ohjeen paikanpitäjä.
9. Rules → Redirect Rules → uusi sääntö: Wildcard pattern `http*://www.*`, kohde `https://${2}`, 301, Preserve query string päällä.
10. SSL/TLS → Edge Certificates: Always Use HTTPS päälle.

## Vaihdon jälkeen
11. **Tarkistus (Claude):** etusivulla ei ole `noindex`-merkintää eikä -otsaketta. `/robots.txt` (ei Cloudflaren lisäämiä estoja), `/llms.txt` ja `/sitemap-index.xml` avautuvat. Vanhan sivukartan 146 osoitetta päätyvät toimivalle sivulle. www ja http ohjautuvat osoitteeseen https://kohina.eu. Sähköpostiosoitteet näkyvät HTML:ssä luettavina (Cloudflaren Email Address Obfuscation voi piilottaa ne). MX-rivi on ennallaan.
12. **Google Search Console ja Bing Webmaster Tools:** domain vahvistettu, `https://kohina.eu/sitemap-index.xml` lähetetty.
13. **Google-yritysprofiili ja LinkedIn:** osoite, puhelin ja verkkosivun linkki samat kuin sivustolla.
14. WP Engine suljetaan vasta, kun uusi sivusto on toiminut häiriöttä pari viikkoa.

Vanhan sivuston tekstit, HTML-sivut ja kuvat ovat projektin tiedostoissa kansiossa `kohina-vanha-sivusto-arkisto/`.
