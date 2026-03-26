import { Body, Controller, Post } from '@nestjs/common';
import { RateService } from './rate.service';

@Controller('rates')
export class RateController {
  constructor(private readonly service: RateService) {}

  @Post()
  getRates(@Body() body: any) {
    return this.service.getRates(body);
  }
}