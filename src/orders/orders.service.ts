import { Injectable, NotFoundException } from '@nestjs/common';

export type OrderStatus = 'placed' | 'shipped';
export type Order = { id: string; item: string; quantity: number; status: OrderStatus };

@Injectable()
export class OrdersService {
  private readonly orders: Order[] = [];

  list(): Order[] { return this.orders; }

  find(id: string): Order {
    const order = this.orders.find(entry => entry.id === id);
    if (!order) throw new NotFoundException('Order not found');
    return order;
  }

  create(item: string, quantity: number): Order {
    const order: Order = { id: String(this.orders.length + 1), item, quantity, status: 'placed' };
    this.orders.push(order);
    return order;
  }

  remove(id: string): Order {
    const order = this.find(id);
    this.orders.splice(this.orders.indexOf(order), 1);
    return order;
  }
}
