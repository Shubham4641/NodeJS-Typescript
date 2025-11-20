import redisClient from "./redisConnect.js";
export const cacheMiddleware = (keyPrefix) => {
    debugger;
    return async (req, res, next) => {
        const key = `${keyPrefix}:${req.originalUrl}`;
        try {
            const data = await redisClient.get(key);
            if (data) {
                console.log("📦 Cache Hit");
                return res.json(JSON.parse(data));
            }
            console.log("🔍 Cache Miss");
            next();
        }
        catch (err) {
            console.error("Redis Cache Error:", err);
            next(); // continue even if Redis fails
        }
    };
};
