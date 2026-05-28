const { MOVIES } = require('@consumet/extensions');
const express = require('express');
const app = express();

const flixhq = new MOVIES.FlixHQ();

app.get('/stream/:id', async (req, res) => {
    try {
        const mediaInfo = await flixhq.fetchMediaInfo(req.params.id);
        if (mediaInfo && mediaInfo.episodes && mediaInfo.episodes.length > 0) {
            res.json({ success: true, stream: mediaInfo.episodes[0].url, title: mediaInfo.title });
        } else {
            res.status(404).json({ success: false, error: "لم يتم العثور على روابط" });
        }
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

app.listen(3000, () => console.log('API يعمل على المنفذ 3000'));
