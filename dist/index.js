"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const flixhq_1 = require("./providers/flixhq");
const provider = new flixhq_1.FlixHQ();
provider.search("Interstellar").then((data) => {
    console.log("النتائج:", JSON.stringify(data, null, 2));
}).catch((err) => {
    console.error("خطأ:", err);
});
