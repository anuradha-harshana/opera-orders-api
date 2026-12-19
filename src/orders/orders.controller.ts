import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { OrdersService, type Order } from './orders.service';

@Controller('orders')
export class OrdersController {
  constructor(private readonly orders: OrdersService) {}

  @Get()
  list(): Order[] { return this.orders.list(); }

  @Get(':id')
  one(@Param('id') id: string): Order { return this.orders.find(id); }

  @Post()
  create(@Body() body: { item: string; quantity: number }): Order { return this.orders.create(body.item, body.quantity); }

  @Delete(':id')
  remove(@Param('id') id: string): Order { return this.orders.remove(id); }
}
