import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const companies = [
    // ---------------- Greenhouse ----------------
    { name: "Stripe", provider: "greenhouse", config: { boardToken: "stripe" } },
    { name: "Vercel", provider: "greenhouse", config: { boardToken: "vercel" } },
    { name: "Notion", provider: "greenhouse", config: { boardToken: "notion" } },
    { name: "Figma", provider: "greenhouse", config: { boardToken: "figma" } },
    { name: "Plaid", provider: "greenhouse", config: { boardToken: "plaid" } },
    { name: "Canva", provider: "greenhouse", config: { boardToken: "canva" } },
    { name: "Datadog", provider: "greenhouse", config: { boardToken: "datadog" } },
    { name: "Coinbase", provider: "greenhouse", config: { boardToken: "coinbase" } },
    { name: "Cloudflare", provider: "greenhouse", config: { boardToken: "cloudflare" } },
    { name: "Rippling", provider: "greenhouse", config: { boardToken: "rippling" } },

    // ---------------- Lever ----------------
    { name: "PostHog", provider: "lever", config: { boardToken: "posthog" } },
    { name: "Sentry", provider: "lever", config: { boardToken: "sentry" } },
    { name: "Render", provider: "lever", config: { boardToken: "render" } },
    { name: "Mux", provider: "lever", config: { boardToken: "mux" } },

    // ---------------- Ashby ----------------
    { name: "Linear", provider: "ashby", config: { organization: "linear" } },
    { name: "Clerk", provider: "ashby", config: { organization: "clerk" } },
    { name: "Vanta", provider: "ashby", config: { organization: "vanta" } },
    { name: "Decagon", provider: "ashby", config: { organization: "decagon" } },

    // ---------------- Workday ----------------
    {
      name: "Snowflake",
      provider: "workday",
      config: {
        tenant: "snowflake",
        career: "careers",
      },
    },
    {
      name: "Okta",
      provider: "workday",
      config: {
        tenant: "okta",
        career: "okta",
      },
    },
    {
      name: "ServiceNow",
      provider: "workday",
      config: {
        tenant: "servicenow",
        career: "careers",
      },
    },

    // ---------------- Custom Providers ----------------
    {
      name: "Google",
      provider: "google",
      config: {
        url: "https://careers.google.com/api/v3/search/",
      },
    },
  ];

  for (const company of companies) {
    await prisma.company.upsert({
      where: {
        name: company.name,
      },
      update: {
        provider: company.provider,
        config: company.config,
        enabled: true,
      },
      create: {
        name: company.name,
        provider: company.provider,
        config: company.config,
        enabled: true,
      },
    });
  }

  console.log(`✅ Seeded ${companies.length} companies`);
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });