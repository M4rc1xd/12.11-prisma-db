import { Module } from '@nestjs/common';
import { PoisService } from './pois.service.js';
import { PoisController } from './pois.controller.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Module({
  controllers: [PoisController],
  providers: [PoisService, PrismaService],
})
export class PoisModule {}
