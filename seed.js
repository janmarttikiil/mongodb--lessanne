// Üks toode insertOne() abil
 db.products.insertOne({ name: "ThinkPad T14", category: "laptop", price: 1299, available: true, specs: { ramGB: 16, storageGB: 512, processor: "Ryzen 5" }, tags: ["business", "work"], createdAt: new Date() });

// Ülejäänud 19 toodet insertMany() abil
 db.products.insertMany([
 { name: "Dell Inspiron 15", category: "laptop", price: 749, available: true, specs: { ramGB: 8, storageGB: 512, processor: "Intel i5" }, tags: ["study"], createdAt: new Date() },
 { name: "MacBook Air M3", category: "laptop", price: 1499, available: true, specs: { ramGB: 16, storageGB: 256, processor: "Apple M3" }, tags: ["light"], createdAt: new Date() },
 { name: "HP Pavilion 14", category: "laptop", price: 899, available: false, specs: { ramGB: 16, storageGB: 512, processor: "Intel i7" }, tags: ["study"], createdAt: new Date() },
 { name: "ASUS VivoBook", category: "laptop", price: 599, available: true, specs: { ramGB: 8, storageGB: 256, processor: "Intel i5" }, tags: ["budget"], createdAt: new Date() },
 { name: "iPhone 15", category: "phone", price: 899, available: true, specs: { storageGB: 128, screenInches: 6.1 }, tags: ["apple"], createdAt: new Date() },
 { name: "Samsung Galaxy S24", category: "phone", price: 999, available: true, specs: { storageGB: 256, screenInches: 6.2 }, tags: ["android"], createdAt: new Date() },
 { name: "Google Pixel 8a", category: "phone", price: 549, available: true, specs: { storageGB: 128, screenInches: 6.1 }, tags: ["android"], createdAt: new Date() },
 { name: "Nokia G42", category: "phone", price: 229, available: false, specs: { storageGB: 128, screenInches: 6.6 }, tags: ["budget"], createdAt: new Date() },
 { name: "OnePlus Nord 3", category: "phone", price: 449, available: true, specs: { storageGB: 256, screenInches: 6.7 }, tags: ["android"], createdAt: new Date() },
 { name: "T-särk", category: "clothing", price: 15, available: true, specs: { size: "M", color: "sinine" }, tags: ["cotton"], createdAt: new Date() },
 { name: "Teksad", category: "clothing", price: 49, available: true, specs: { size: "L", color: "must" }, tags: ["denim"], createdAt: new Date() },
 { name: "Talvejope", category: "clothing", price: 120, available: true, specs: { size: "M", color: "roheline" }, tags: ["winter"], createdAt: new Date() },
 { name: "Dressipluus", category: "clothing", price: 39, available: false, specs: { size: "S", color: "hall" }, tags: ["cotton"], createdAt: new Date() },
 { name: "Müts", category: "clothing", price: 19, available: true, specs: { size: "one size", color: "punane" }, tags: ["winter"], createdAt: new Date() },
 { name: "Väike prints", category: "book", price: 12, available: true, specs: { author: "Antoine de Saint-Exupéry", pages: 96 }, tags: ["fiction"], createdAt: new Date() },
 { name: "Tõde ja õigus I", category: "book", price: 18, available: true, specs: { author: "A. H. Tammsaare", pages: 448 }, tags: ["classics"], createdAt: new Date() },
 { name: "Dune", category: "book", price: 22, available: true, specs: { author: "Frank Herbert", pages: 688 }, tags: ["science fiction"], createdAt: new Date() },
 { name: "Harry Potter ja tarkade kivi", category: "book", price: 16, available: false, specs: { author: "J. K. Rowling", pages: 336 }, tags: ["fantasy"], createdAt: new Date() },
 { name: "Clean Code", category: "book", price: 35, available: true, specs: { author: "Robert C. Martin", pages: 464 }, tags: ["programming"], createdAt: new Date() }
]);
print("Tooteid kokku: " + db.products.countDocuments());
