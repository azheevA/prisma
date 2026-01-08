import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { PrismaModule } from 'src/prisma/prisma.module';
import { ItemModule } from './item/item.module';

@Module({
  imports: [PrismaModule, UsersModule, ItemModule],
})
export class AppModule {}
