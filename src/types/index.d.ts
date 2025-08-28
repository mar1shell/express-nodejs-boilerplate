type Payload = string | Buffer<ArrayBufferLike> | object;

type RateLimiterArgs = {
  message?: string | null;
  windowS?: number;
  limit?: number;
};

export { Payload, RateLimiterArgs };
