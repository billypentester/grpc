import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { AppService } from './app.service';

@Controller()
export class AppController {
  
  constructor(private readonly appService: AppService) {}

  @GrpcMethod('MarketService', 'GetPrices')
  getPrices(data: { symbols: string[] }) {
    
    console.log(data);

    return {
      prices: data.symbols.map(symbol => ({
        symbol,

        price: Math.random() * 1000,

        timestamp: Date.now(),
      })),
    };
    
  }

}
