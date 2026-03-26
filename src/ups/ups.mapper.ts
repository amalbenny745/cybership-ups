export class UpsMapper {
  static toRequest(req: any) {
    return {
      RateRequest: {
        Shipment: {
          Shipper: { Address: { PostalCode: req.origin.postalCode, CountryCode: req.origin.countryCode } },
          ShipTo: { Address: { PostalCode: req.destination.postalCode, CountryCode: req.destination.countryCode } },
          Package: req.packages.map((p: any) => ({ PackageWeight: { Weight: p.weight.toString() } }))
        }
      }
    };
  }

  static toDomain(res: any) {
    return (res?.RateResponse?.RatedShipment || []).map((r: any) => ({
      carrier: 'UPS',
      service: r.Service.Code,
      totalAmount: Number(r.TotalCharges.MonetaryValue),
      currency: r.TotalCharges.CurrencyCode
    }));
  }
}