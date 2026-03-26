import { Inject, Injectable } from '@nestjs/common';
import { CARRIER_TOKEN, Carrier } from '../domain/carrier.interface';
import { RateRequestSchema } from '../domain/schema';

@Injectable()
export class RateService {
  constructor(@Inject(CARRIER_TOKEN) private carriers: Carrier[]) {}

  async getRates(req: any) {
    RateRequestSchema.parse(req);

    const results = await Promise.all(this.carriers.map(c => c.getRates(req)));
    return results.flat();
  }
}