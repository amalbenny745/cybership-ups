import { Module } from '@nestjs/common';
import { RateService } from './rate.service';
import { RateController } from './rate.controller';
import { UpsModule } from 'src/ups/ups.module';
import { CARRIER_TOKEN } from 'src/domain/carrier.interface';
import { UpsCarrier } from 'src/ups/ups.carrier';

@Module({
    imports: [UpsModule],
    controllers: [RateController],
    providers: [
        RateService,
        {
            provide: CARRIER_TOKEN,
            useFactory: (ups: UpsCarrier) => [ups],
            inject: [UpsCarrier],
        }
    ],
    exports: [CARRIER_TOKEN]
})
export class RateModule { }