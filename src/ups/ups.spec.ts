import nock from 'nock';
import { UpsAuth } from './ups.auth';
import { UpsClient } from './ups.client';
import { UpsCarrier } from './ups.carrier';
import * as dotenv from 'dotenv';
dotenv.config();

test('UPS integration flow', async () => {
  nock('https://onlinetools.ups.com')
    .post('/security/v1/oauth/token')
    .reply(200, { access_token: 'token', expires_in: 3600 });

  nock('https://api.ups.com')
    .post('/rating/v1/rates')
    .reply(200, {
      RateResponse: {
        RatedShipment: [
          { Service: { Code: '03' }, TotalCharges: { MonetaryValue: '15', CurrencyCode: 'USD' } }
        ]
      }
    });

  const carrier = new UpsCarrier(new UpsClient(new UpsAuth()));

  const res = await carrier.getRates({
    origin: { countryCode: 'US', postalCode: '1', city: 'A', addressLine1: 'A' },
    destination: { countryCode: 'US', postalCode: '2', city: 'B', addressLine1: 'B' },
    packages: [{ weight: 1 }]
  });

  expect(res[0].totalAmount).toBe(15);
});
