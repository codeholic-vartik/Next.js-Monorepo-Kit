import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

export const keys = () =>
  createEnv({
    server: {
      API_BASE_URL: z.string().optional(),
      API_TIMEOUT: z.string().optional(),
    },
    client: {
      NEXT_PUBLIC_API_BASE_URL: z.string().optional(),
      NEXT_PUBLIC_API_TIMEOUT: z.string().optional(),
    },
    runtimeEnv: {
      API_BASE_URL: process.env.API_BASE_URL,
      API_TIMEOUT: process.env.API_TIMEOUT,
      NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL,
      NEXT_PUBLIC_API_TIMEOUT: process.env.NEXT_PUBLIC_API_TIMEOUT,
    },
  });

