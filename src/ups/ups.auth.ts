import { Injectable } from '@nestjs/common';
import { HttpClient } from '../common/http.client';

interface UpsAuthResponse {
  access_token: string;
  expires_in: number;
}

@Injectable()
export class UpsAuth {
  private token?: string;
  private expiresAt = 0;
  private http = new HttpClient();

  async getToken() {
    if (this.token && Date.now() < this.expiresAt - 30000) return this.token;
    console.log('AUTH URL:', process.env.UPS_AUTH_URL);

    const res = await this.http.request<UpsAuthResponse>(process.env.UPS_AUTH_URL!, {
      method: 'POST',
      headers: {
        Authorization: `Basic ${Buffer.from(`${process.env.UPS_CLIENT_ID}:${process.env.UPS_CLIENT_SECRET}`).toString('base64')}`,
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: 'grant_type=client_credentials'
    });

    this.token = res.access_token;
    this.expiresAt = Date.now() + res.expires_in * 1000;
    return this.token;
  }
}