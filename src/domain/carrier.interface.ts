export interface Carrier {
  getRates(req: any): Promise<any[]>;
}

export const CARRIER_TOKEN = 'CARRIER_TOKEN';