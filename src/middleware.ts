// src/middleware.ts

import { NextFunction, Request, Response } from "express";

import redisClient from "./redisConnect.js";

export const cacheMiddleware = (keyPrefix: string) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    const key = `${keyPrefix}:${req.originalUrl}`;

    try {
      const cached = await redisClient.get(key);

      if (cached !== null) {
        console.log("Cache HIT");
        return res.json(JSON.parse(cached));
      }

      console.log("Cache MISS");

      // Override res.json to cache the response
      const originalJson = res.json.bind(res);
      res.json = (body: any) => {
        // Cache only on 200 responses
        if (res.statusCode === 200) {
          redisClient.set(key, JSON.stringify(body), { EX: 60 });
        }
        return originalJson(body);
      };

      next();
    } catch (err) {
      console.error("Redis error in middleware:", err);
      next();
    }
  };
};