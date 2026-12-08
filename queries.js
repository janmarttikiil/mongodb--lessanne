// 1. Kõik tooted
db.products.find();
// 2. Sülearvutid
db.products.find({ category: "laptop" });
// 3. Hind üle 100 euro
db.products.find({ price: { $gt: 100 } });
// 4. Hind 50 kuni 500 eurot (kaasa arvatud)
db.products.find({ price: { $gte: 50, $lte: 500 } });
// 5. Laos saadaval tooted
db.products.find({ available: true });
// 6. Hinna järgi kasvavalt
db.products.find().sort({ price: 1 });
// 7. Viis kõige kallimat
db.products.find().sort({ price: -1 }).limit(5);
// 8. Sülearvutid, RAM vähemalt 16 GB
db.products.find({ category: "laptop", "specs.ramGB": { $gte: 16 } });
// 9. Ainult nimed ja hinnad
db.products.find({}, { _id: 0, name: 1, price: 1 });
// 10. Muuda ühe toote hinda
db.products.updateOne({ name: "ThinkPad T14" }, { $set: { price: 1249 } });
// 11. Muuda kõik riided mittesaadavaks
db.products.updateMany({ category: "clothing" }, { $set: { available: false } });
// 12. Kustuta üks toode
db.products.deleteOne({ name: "Müts" });
