const axios = require('axios');
const cheerio = require('cheerio');

(async () => {
    try {
        console.log("Testing connection to https://einthusan.tv ...");
        const res = await axios.get('https://einthusan.tv/', {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
            },
            timeout: 15000
        });
        const $ = cheerio.load(res.data);
        console.log("Response status:", res.status);
        console.log("HTML Title:", $('title').text().trim());
        console.log("Response URL:", res.request.res.responseUrl);
    } catch (e) {
        console.error("Connection failed:", e.message);
        if (e.response) {
            console.error("Status:", e.response.status);
            console.error("Headers:", e.response.headers);
        }
    }
})();
