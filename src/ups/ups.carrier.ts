import { Injectable } from '@nestjs/common';
import { Carrier } from '../domain/carrier.interface';
import { UpsClient } from './ups.client';
import { UpsMapper } from './ups.mapper';

@Injectable()
export class UpsCarrier implements Carrier {
  constructor(private client: UpsClient) {}

  async getRates(req: any) {
    const payload = UpsMapper.toRequest(req);
    const res = await this.client.getRates(payload);
    return UpsMapper.toDomain(res);
  }
}