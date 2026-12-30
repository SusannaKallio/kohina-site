# Julkaisun tarkistuslista (kohina.eu)

Tehdään tässä järjestyksessä, kun Susanna on antanut luvan. Vanhaa WordPress-sivustoa ei suljeta ennen kuin kohta 6 on kunnossa.

1. **Indeksointi päälle:** Cloudflaren tuotantoversion build-muuttuja `PUBLIC_LIVE=true`. Ilman sitä jokaisella sivulla on `noindex`, ja kohina.eu häviäisi Googlesta.
2. **Domain:** `kohina.eu` osoittaa Workeriin ja `www.kohina.eu` ohjautuu 301:llä osoitteeseen `kohina.eu`. Sähköpostin MX-, SPF-, DKIM- ja DMARC-tietueisiin ei kosketa.
3. **Tekoälybotit sallittu Cloudflaressa:** kohina.eu-domainin bottiasetuksissa Search, Agent ja Training sallittu, eikä Cloudflaren hallinnoima robots.txt ole päällä. Asetus voi estää tekoälyhaun, vaikka sivusto itse sallii sen.
4. **Google Search Console ja Bing Webmaster Tools:** domain vahvistettu, `https://kohina.eu/sitemap-index.xml` lähetetty.
5. **Google-yritysprofiili ja LinkedIn:** osoite, puhelin ja verkkosivun linkki samat kuin sivustolla.
6. **Tarkistus julkaisun jälkeen:** etusivulla ei ole `noindex`-merkintää, `/robots.txt`, `/llms.txt` ja `/sitemap-index.xml` avautuvat, ja kaikki vanhan sivukartan 146 osoitetta päätyvät toimivalle sivulle.

Vanhan sivuston tekstit, HTML-sivut ja kuvat ovat projektin tiedostoissa kansiossa `kohina-vanha-sivusto-arkisto/`.
