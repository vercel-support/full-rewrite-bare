import { routes, type VercelConfig } from "@vercel/config/v1";

export const config: VercelConfig = {
  rewrites: [
    routes.rewrite(
      "/(.*)",
      "https://phpstack-725513-4957654.cloudwaysapps.com/$1",
    ),
  ],
};
