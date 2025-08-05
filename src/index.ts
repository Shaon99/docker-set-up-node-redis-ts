import express from 'express';
import dotenv from 'dotenv';
import { createClient } from 'redis';
import { Pool } from 'pg';

dotenv.config();
const app = express();
const port = process.env.PORT || 3000;

// PostgreSQL setup
const pool = new Pool({
  connectionString: process.env.POSTGRES_URL,
});

// Redis setup
const redisClient = createClient({
  url: process.env.REDIS_URL,
});
redisClient.connect().catch(console.error);

app.get('/', async (req, res) => {
  await redisClient.set('message', 'Hello from Redis!');
  const msg = await redisClient.get('message');

  const dbRes = await pool.query('SELECT NOW()');

  res.send(`Message from Redis: ${msg}<br/>PostgreSQL Time: ${dbRes.rows[0].now}`);
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
