import axios from "axios";
import { load } from "cheerio";
export class FlixHQ {
    protected baseUrl = 'https://flixhq.to';
    async search(query: string) {
        query = query.replace(/ /g, '-');
        try {
            const { data } = await axios.get(`${this.baseUrl}/search/${query}`, { headers: { 'User-Agent': 'Mozilla/5.0' } });
            const $ = load(data);
            const results: any[] = [];
            $('.film_list-wrap > .flw-item').each((_, el) => {
                results.push({
                    title: $(el).find('.film-name > a').attr('title'),
                    id: $(el).find('.film-name > a').attr('href')?.split('/')[2]
                });
            });
            return results;
        } catch (e) { return []; }
    }
}
