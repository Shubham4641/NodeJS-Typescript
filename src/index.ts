// src/index.ts

import express, { NextFunction, Request, Response } from "express";

import { cacheMiddleware } from "./middleware.js";
import redisClient from "./redisConnect.js"; // triggers connection

const app = express();
const PORT = 8080;

// Attach Redis client to the Express app
app.set("redis", redisClient);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

// Your routes
app.get("/users", cacheMiddleware("users"), async (req: Request, res: Response) => {
  const data = { id: 1, name: "Shubham", from: "cached-response" };

  // This will now work!
  await req.app.get("redis")!.set(
    `users:${req.originalUrl}`,
    JSON.stringify(data),
    { EX: 60 } // 60 seconds
  );

  res.json(data);
});

app.get("/users12", cacheMiddleware("users12"), async (req: Request, res: Response) => {
  const data = { message: "This is users12", name: "Shubham" };

  await req.app.get("redis")!.set(
    `users12:${req.originalUrl}`,
    JSON.stringify(data),
    { EX: 60 }
  );

  res.json(data);
});

app.post("/users", (req: Request, res: Response) => {
  res.json({ message: "User created" });
});

app.delete("/users/:id", (req: Request, res: Response) => {
  res.json({ message: `User ${req.params.id} deleted` });
});