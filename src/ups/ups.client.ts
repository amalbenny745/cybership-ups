import { Injectable } from '@nestjs/common';
import { HttpClient } from '../common/http.client';
import { UpsAuth } from './ups.auth';

@Injectable()
export class UpsClient {
  private http = new HttpClient();

  constructor(private auth: UpsAuth) {}

  async getRates(payload: any) {
    const token = await this.auth.getToken();
    return this.http.request(`${process.env.UPS_BASE_URL}/rating/v1/rates`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });
  }
}