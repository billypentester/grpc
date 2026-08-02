import { Injectable, OnModuleInit } from '@nestjs/common';
import {
  Client,
  Transport,
} from '@nestjs/microservices';
import type { ClientGrpc } from '@nestjs/microservices';

import { join } from 'path';

interface IAppService {
  getPrices(data: {
    symbols: string[];
  }): any;
}

@Injectable()
export class AppService implements OnModuleInit {
  
  @Client({
    transport: Transport.GRPC,

    options: {
      package: 'market',

      protoPath: join(
        __dirname,
        '../../proto/market.proto',
      ),

      url: 'localhost:50051',
    },
  })

  client!: ClientGrpc;
  private IAppService!: IAppService;

  onModuleInit() {
    this.IAppService =
      this.client.getService<IAppService>(
        'MarketService',
      );
  }

  async loadPortfolio() {
    return this.IAppService.getPrices({
      symbols: [
        'PSO',
        'SYS',
        'FFC',
      ],
    });
  }
}
