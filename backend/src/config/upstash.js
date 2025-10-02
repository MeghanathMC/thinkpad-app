import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const redis = Redis.fromEnv();

// Fixed window limiter: 10 requests every 20 seconds
const ratelimit = new Ratelimit({
  redis,
//   for testing purpose , i used as [max 5 requests for 20 sec]
  limiter: Ratelimit.slidingWindow(100, "60 s"),
  analytics: true, // optional: lets you debug rate limits
});

export default ratelimit;

