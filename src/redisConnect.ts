// src/redisConnect.ts

import { createClient } from "redis";

const redisClient = createClient({
  url: "redis://localhost:6379",
});

redisClient.on("error", (err) => {
  console.error("Redis Client Error:", err);
});

// Connect once at startup
await redisClient.connect();
console.log("Connected to Redis");

export default redisClient;