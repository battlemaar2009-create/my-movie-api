"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FlixHQ = void 0;
const axios_1 = __importDefault(require("axios"));
const cheerio_1 = require("cheerio");
class FlixHQ {
    constructor() {
        this.name = 'FlixHQ';
        this.baseUrl = 'https://flixhq.to';
    }
    search(query) {
        return __awaiter(this, void 0, void 0, function* () {
            query = query.replaceAll(' ', '-');
            try {
                const { data } = yield axios_1.default.get(`${this.baseUrl}/search/${query}`, {
                    headers: { 'User-Agent': 'Mozilla/5.0' }
                });
                const $ = (0, cheerio_1.load)(data);
                const results = [];
                $('.film_list-wrap > .flw-item').each((_, el) => {
                    var _a;
                    results.push({
                        title: $(el).find('.film-name > a').attr('title'),
                        id: (_a = $(el).find('.film-name > a').attr('href')) === null || _a === void 0 ? void 0 : _a.split('/')[2],
                    });
                });
                return results;
            }
            catch (err) {
                console.error("خطأ:", err);
                return [];
            }
        });
    }
}
exports.FlixHQ = FlixHQ;
