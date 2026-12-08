// Katsetused eraldi test_products kollektsioonis.
// Käivita: sudo docker compose exec mongodb mongosh ecommerce --file /workspace/test.js

// Puhasta ainult katsekollektsioon, et katseid saaks korrata.
db.test_products.drop();
db.createCollection("test_products");

// 1. Lisa toode ilma nimeta.
db.test_products.insertOne({ price: 25 });

// 2. Lisa hind tekstina.
db.test_products.insertOne({ name: "Tekstihinnaga toode", price: "kakskümmend" });

// 3. Lisa tühi dokument.
db.test_products.insertOne({});

// 4. Lisa kaks sama _id väärtusega dokumenti. Teine lisamine annab vea.
db.test_products.insertOne({ _id: "1", name: "Esimene" });
db.test_products.insertOne({ _id: "1", name: "Teine" });

// 5. Lisa olemasolevale tootele uus väli.
db.test_products.updateOne({ name: "Tekstihinnaga toode" }, { $set: { color: "sinine" } });

// 6. Lisa negatiivse hinnaga toode.
db.test_products.insertOne({ name: "Negatiivse hinnaga toode", price: -5 });
