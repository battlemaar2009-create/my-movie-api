const { MOVIES } = require('@consumet/extensions');
const flixhq = new MOVIES.FlixHQ();

async function getMovie() {
    try {
        console.log("جاري البحث...");
        // استخدام البحث بدلاً من الوصول المباشر لتجنب أخطاء الـ ID
        const searchResults = await flixhq.search('28 Years Later');
        
        if (searchResults.results.length > 0) {
            const firstMovie = searchResults.results[0];
            console.log("تم العثور على:", firstMovie.title, "ID:", firstMovie.id);
            
            const movieInfo = await flixhq.fetchMediaInfo(firstMovie.id);
            console.log("روابط المشاهدة:", movieInfo.episodes[0].url);
        } else {
            console.log("لم يتم العثور على نتائج.");
        }
    } catch (err) {
        console.error("خطأ:", err.message);
    }
}
getMovie();
