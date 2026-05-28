const axios = require('axios');

async function scrapeMetadata() {
    const url = 'https://flixhqz.com/movie/28-years-later-the-bone-temple-1630860775/';
    
    try {
        const { data } = await axios.get(url, {
            headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36' }
        });
        
        // البحث عن المعرف داخل نصوص الصفحة (بدون Cheerio)
        const idMatch = data.match(/data-id="(\d+)"/);
        const filmIdMatch = data.match(/"film_id":"(\d+)"/);
        
        if (idMatch) {
            console.log("تم العثور على ID بالطريقة الأولى:", idMatch[1]);
        } else if (filmIdMatch) {
            console.log("تم العثور على ID بالطريقة الثانية:", filmIdMatch[1]);
        } else {
            console.log("لم نجد ID. إليك أول 500 حرف من كود الصفحة للبحث يدوياً:");
            console.log(data.substring(0, 500));
        }
        
    } catch (e) {
        console.error("خطأ:", e.message);
    }
}
scrapeMetadata();
