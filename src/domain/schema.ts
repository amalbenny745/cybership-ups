import { z } from 'zod';

export const RateRequestSchema = z.object({
  origin: z.object({ countryCode: z.string(), postalCode: z.string(), city: z.string(), addressLine1: z.string() }),
  destination: z.object({ countryCode: z.string(), postalCode: z.string(), city: z.string(), addressLine1: z.string() }),
  packages: z.array(z.object({ weight: z.number().positive() }))
});