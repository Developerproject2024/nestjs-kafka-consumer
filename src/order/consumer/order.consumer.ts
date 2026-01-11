import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { KAFKA_TOPICS } from '../../kafka/kafka.constants';
import { OrderCreatedDto } from '../../common/dto/order-created.dto';

@Controller()
export class OrderConsumer {

  @MessagePattern(KAFKA_TOPICS.ORDER_CREATED)
  handle(@Payload() message: OrderCreatedDto) {
    console.log('📥 Order received from Kafka1');
    console.log(message);
  }
}