import { Module } from '@nestjs/common';
import { UpsCarrier } from './ups.carrier';
import { UpsClient } from './ups.client';
import { UpsAuth } from './ups.auth';

@Module({ providers: [UpsCarrier, UpsClient, UpsAuth], exports: [UpsCarrier] })
export class UpsModule {}