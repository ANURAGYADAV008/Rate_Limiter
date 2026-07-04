const express = require("express");
const { client, connectRedis } = require("./redisclient");
const ip = require("ip")
const app = express();

const MAX_ALLOWED_REQUESTS = 5;
const WINDOW_TIME = 30;

app.use(async (req, res, next) => {
    try {
        const clientIp = ip.address();

        const requests = await client.incr(clientIp);

        if (requests === 1) {
            await client.expire(clientIp, WINDOW_TIME);
        }

        console.log(`${clientIp} -> ${requests}`);

        if (requests > MAX_ALLOWED_REQUESTS) {
            const ttl = await client.ttl(clientIp);

            return res.status(429).json({
                success: false,
                message: "Too Many Requests",
                retryAfter: ttl
            });
        }

        next();
    } catch (err) {
        console.error(err);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
});

app.get("/", (req, res) => {
    res.send("Hello Bro 🚀");
});

async function startServer() {
    try {
        await connectRedis();

        app.listen(8000, () => {
            console.log(" Server running on http://localhost:8000");
        });

    } catch (err) {
        console.error("Failed to connect Redis");
        console.error(err);
        process.exit(1);
    }
}

startServer();