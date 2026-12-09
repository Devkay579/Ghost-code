import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { PrismaService } from './prisma/prisma.service';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly prisma: PrismaService,
  ) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  // Keep-alive target for .github/workflows/keep-alive.yml. One tiny query
  // stops the free Supabase project pausing after a week without activity.
  @Get('health')
  async health() {
    await this.prisma.user.count();
    return { ok: true, at: new Date().toISOString() };
  }
}
