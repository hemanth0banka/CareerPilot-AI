import { Company } from "@prisma/client";

import { JobProvider } from "./provider.interface";

import { GreenhouseProvider } from "./greenhouse.provider";
import { LeverProvider } from "./lever.provider";
import { AshbyProvider } from "./ashby.provider";
import { WorkdayProvider } from "./workday.provider";
import { GoogleProvider } from "./google.provider";
import { AmazonProvider } from "./amazon.provider";
import { MicrosoftProvider } from "./microsoft.provider";

export class ProviderFactory {
  static getProvider(company: Company): JobProvider {
    switch (company.provider.toLowerCase()) {
      case "greenhouse":
        return new GreenhouseProvider();

      case "lever":
        return new LeverProvider();

      case "ashby":
        return new AshbyProvider();

      case "workday":
        return new WorkdayProvider();

      case "google":
        return new GoogleProvider();

      case "amazon":
        return new AmazonProvider();

      case "microsoft":
        return new MicrosoftProvider();

      default:
        throw new Error(`Unsupported provider: ${company.provider}`);
    }
  }
}