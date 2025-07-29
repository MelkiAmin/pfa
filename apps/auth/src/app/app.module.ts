import { Module } from '@nestjs/common';

import { PrismaModule } from './prisma/prisma.module';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriverConfig, ApolloDriver } from '@nestjs/apollo';
//import { UsersService } from './users/models/users.service';
import { UsersModule } from './users/users.module';
//import { UsersService } from './users/users.service';
//import { UsersResolver } from './users/users.resolver';
//import { UsersResolver } from './users/models/users.resolver';
//import { UsersService } from './users/models/users.service';

@Module({
  imports: [
    PrismaModule,
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: true,
    }),
    UsersModule,
  ],
  providers: [],
})
export class AppModule {}
