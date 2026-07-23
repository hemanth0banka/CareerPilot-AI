export interface CompanyConfig {
  name: string;
  provider: string;
  config: Record<string, any>;
}

export const companies: CompanyConfig[] = [
  // Greenhouse
  {
    name: "Stripe",
    provider: "greenhouse",
    config: {
      boardToken: "stripe",
    },
  },
  {
    name: "Cloudflare",
    provider: "greenhouse",
    config: {
      boardToken: "cloudflare",
    },
  },
  {
    name: "Datadog",
    provider: "greenhouse",
    config: {
      boardToken: "datadoghq",
    },
  },
  {
    name: "Canva",
    provider: "greenhouse",
    config: {
      boardToken: "canva",
    },
  },
  {
    name: "Rippling",
    provider: "greenhouse",
    config: {
      boardToken: "rippling",
    },
  },

  // Lever
  {
    name: "PostHog",
    provider: "lever",
    config: {
      boardToken: "posthog",
    },
  },
  {
    name: "Render",
    provider: "lever",
    config: {
      boardToken: "render",
    },
  },
  {
    name: "Sentry",
    provider: "lever",
    config: {
      boardToken: "sentry",
    },
  },

  // Ashby
  {
    name: "Linear",
    provider: "ashby",
    config: {
      organization: "linear",
    },
  },
  {
    name: "Clerk",
    provider: "ashby",
    config: {
      organization: "clerk",
    },
  },

  // Workday
  {
    name: "Snowflake",
    provider: "workday",
    config: {
      tenant: "snowflake",
      career: "careers",
    },
  },

  // Google
  {
    name: "Google",
    provider: "google",
    config: {
      url: "https://careers.google.com/api/v3/search/",
    },
  },

  // Amazon
  {
    name: "Amazon",
    provider: "amazon",
    config: {
      url: "https://www.amazon.jobs/en/search.json",
    },
  },

  // Microsoft
  {
    name: "Microsoft",
    provider: "microsoft",
    config: {
      url: "https://gcsservices.careers.microsoft.com/search/api/v1/search",
    },
  },
];