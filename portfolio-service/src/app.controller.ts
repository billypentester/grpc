import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  async getPortfolio() {
    const portfolio = await this.appService.loadPortfolio();
    return portfolio;
  }


}
