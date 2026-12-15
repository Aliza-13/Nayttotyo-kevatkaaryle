
# Thai Spring Rolls – Backend

## 1. Projektin kuvaus

Tämä on Thai Spring Rolls -verkkosivuston backend-osa.

Backend hakee ja lähettää tietoja frontendille. Näitä tietoja ovat esimerkiksi ruoat, hinnat ja myyntipaikat.

## 2. Käytetyt ohjelmat ja teknologiat

- Node.js
- Express.js
- JavaScript
- REST API
- JSON
- CORS
- dotenv
- Jest
- Supertest

## 3. Backendin kansiot ja tiedostot

```text
Backend/
├── src/
│   ├── data/
│   │   ├── food.js
│   │   ├── locations.js
│   │   ├── prices.js
│   │   └── sales.js
│   ├── middleware/
│   │   └── errorHandler.js
│   ├── routes/
│   │   ├── foodRoutes.js
│   │   ├── locationRoutes.js
│   │   ├── priceRoutes.js
│   │   └── salesRoutes.js
│   ├── app.js
│   └── server.js
├── tests/
│   ├── api.test.js
│   └── health.test.js
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## 4. API-osoitteet

Backendissä on seuraavat osoitteet, joista frontend saa tietoja:

| Osoite | Mitä se tekee? |
|---|---|
| `/` | Näyttää, että backend toimii |
| `/api/health` | Tarkistaa, että palvelin toimii |
| `/api/food` | Hakee tiedot ruoista |
| `/api/prices` | Hakee hinnat ja maksutavat |
| `/api/locations` | Hakee myyntipaikat |
| `/api/sales/next` | Hakee tiedot seuraavasta myynnistä |

## 5. Virheiden käsittely

Backend osaa käsitellä erilaisia virheitä:

- **400** – pyyntö sisältää virheellistä JSON-dataa.
- **404** – osoitetta ei löydy.
- **413** – pyynnön sisältö on liian suuri.
- **500** – palvelimessa tapahtuu virhe.

Virheistä lähetetään vastaus JSON-muodossa.

## 6. Ympäristömuuttujat

Backend käyttää `.env`-tiedostoa asetusten tallentamiseen.

Tiedostossa käytetään seuraavia asetuksia:

```env
FRONTEND_URL=http://localhost:5173
JSON_LIMIT=100kb
```

- `FRONTEND_URL` määrittää frontendin sallitun osoitteen CORS-asetuksissa.
- `JSON_LIMIT` määrittää JSON-pyynnön suurimman sallitun koon.

`.env`-tiedostoa ei tallenneta GitHubiin.

## 7. Riippuvuuksien asentaminen

Projektin tarvitsemat paketit asennetaan komennolla:

```bash
npm install
```

## 8. Backendin käynnistäminen

Kehityspalvelin käynnistetään komennolla:

```bash
npm run dev
```

Palvelin voidaan käynnistää myös komennolla:

```bash
npm start
```

Backend toimii oletuksena osoitteessa:

```text
http://localhost:3001
```

## 9. Tietojen tallentaminen

Tällä hetkellä tiedot ovat JavaScript-tiedostoissa `src/data/`-kansiossa.

Backend lähettää nämä tiedot frontendille JSON-muodossa.

## 10. Testaus

Backendin automaattiset testit on tehty Jest- ja Supertest-työkaluilla.

Testit tarkistavat:
- Health Check -rajapinnan toiminnan.
- API-reittien toiminnan.
- Backendin etusivun vastauksen.
- Virhetilanteet 400, 404 ja 413.

Testit suoritetaan komennolla:

```bash
npm test
```
