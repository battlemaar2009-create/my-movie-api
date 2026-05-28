import { FlixHQ } from "./providers/flixhq";

const provider = new FlixHQ();
provider.search("Interstellar").then((data: any) => {
    console.log("النتائج:", JSON.stringify(data, null, 2));
}).catch((err: any) => {
    console.error("خطأ:", err);
});
