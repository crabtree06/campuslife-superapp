async function testFindLocal() {
    const apiKey = process.env.FINDLOCAL_API_KEY;

    if (!apiKey) {
        console.error("Check that .env contains FINDLOCAL_API_KEY.");
        return;
    }

   const tomorrow = new Date();
tomorrow.setDate(tomorrow.getDate() + 1);
const date = tomorrow.toLocaleDateString("sv-SE", {
    timeZone: "America/New_York"
});

const url = `https://findlocal.community/api/events?city=charlotte&date_from=${date}&date_to=${date}&limit=1`;

console.log("Looking for events on", date);

    try {
        const response = await fetch(url, {
            headers: {
                Authorization: `Bearer ${apiKey}`
            }
        });

        if (!response.ok) {
            throw new Error(`Find Local returned HTTP ${response.status}.`);
        }

        const result = await response.json();
        const fs = require("node:fs");
        fs.writeFileSync("events.json", JSON.stringify(result.data, null, 2));
        console.log("Saved events.json");
    } catch (error) {
        console.error(error.message);
    }
}

testFindLocal();