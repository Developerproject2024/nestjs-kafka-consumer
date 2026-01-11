import { Module } from '@nestjs/common';
import { OrderConsumer } from './consumer/order.consumer';

@Module({
  controllers: [OrderConsumer],
})
export class OrderModule {}