# MongoDB e-poe toodete ülesanne

Autor(id): Lisa oma nimi/nimed.

## Käivitamine

1. Paiguta `compose.yaml`, `seed.js` ja `queries.js` samasse kausta.
2. Käivita MongoDB: `sudo docker compose up -d`
3. Lisa tooted: `sudo docker compose exec mongodb mongosh ecommerce --file /workspace/seed.js`
4. Käivita päringud: `sudo docker compose exec mongodb mongosh ecommerce --file /workspace/queries.js`
5. Peata konteiner: `sudo docker compose down` (andmed jäävad alles Docker volume'is).

Seed-fail käivita tavaliselt üks kord, sest iga uus käivitus lisab tooted uuesti.

## Katsetused

Katsetused tee eraldi `test_products` kollektsioonis.

| Katse | Tulemus ja põhjus |
|---|---|
| Lisa dokument ilma nimeta | Õnnestub; tavaline MongoDB kollektsioon ei nõua kindlaid välju. |
| Lisa hind tekstina | Õnnestub; skeemikontrolli puudumisel võib hind olla eri tüüpi. |
| Lisa tühi dokument `{}` | Õnnestub; MongoDB lisab automaatselt `_id` välja. |
| Lisa kaks dokumenti sama `_id` väärtusega | Teine lisamine ebaõnnestub, sest `_id` peab olema unikaalne. |
| Lisa olemasolevale tootele uus väli | Õnnestub; dokumendi struktuuri saab muuta, näiteks `$set` abil. |
| Lisa negatiivse hinnaga toode | Õnnestub ilma lisakontrollita; ärireeglit tuleb rakendada valideerimisega. |

## Uurimisküsimused

1. **Database, collection ja document:** database hoiab kollektsioone; collection hoiab dokumente; document on ühe kirje JSON-i laadne objekt.
2. **JSON ja BSON:** JSON on tekstipõhine andmevorming. BSON on MongoDB kasutatav binaarne vorming, mis toetab lisaks näiteks kuupäevi ja ObjectId tüüpi.
3. **`_id`:** dokumendi unikaalne tunnus. MongoDB loob selle automaatselt, kui seda ise ei anta.
4. **Kas dokumentidel peavad olema samad väljad?** Ei pea, kuigi ühtlane struktuur teeb andmete kasutamise lihtsamaks.
5. **Relatsiooniline lahendus:** kasutaksin tabeleid nagu Tooted ja kategooriale vastavaid tabeleid või veerge; seoksin need võtmete abil.
6. **Vigaste andmete takistamine:** MongoDB schema validation abil saab nõuda välju ja tüüpe; rakendus saab lisaks kontrollida ärireegleid, näiteks et hind oleks positiivne.

## Päringud

Ülesande 12 nummerdatud päringut on failis `queries.js`. Muudatuste ja kustutamise päringud mõjutavad andmebaasi sisu.
