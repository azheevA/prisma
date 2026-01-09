import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { PrismaModule } from 'src/prisma/prisma.module';
import { ItemModule } from './item/item.module';
import { AuthModule } from './auth/auth.module';
import { AccountModule } from './account/account.module';

@Module({
  imports: [PrismaModule, UsersModule, ItemModule, AuthModule, AccountModule],
})
export class AppModule {}
