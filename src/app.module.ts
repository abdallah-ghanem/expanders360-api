import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MongooseModule } from '@nestjs/mongoose';
import { ScheduleModule } from '@nestjs/schedule';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DocsModule } from './docs/docs.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { User } from './users/user.entity';
import { Project } from './projects/projects.entity';
import { Vendor } from './vendors/vendor.entity';
import { Match } from './matches/matches.entity';
import { Client } from './clients/clients.entity';
import { ProjectsModule } from './projects/projects.module';
import { HealthController } from './health/health.controller';
import { VendorsModule } from './vendors/vendors.module';
@Module({
  imports: [
    // Load environment variables first
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    // MySQL with TypeORM (using ConfigService)
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'mysql',
        host: config.get<string>('MYSQL_HOST'),
        port: config.get<number>('MYSQL_PORT') ?? 3306,
        username: config.get<string>('MYSQL_USER'),
        password: config.get<string>('MYSQL_PASSWORD'),
        database: config.get<string>('MYSQL_DB'),
        entities: [User, Client, Project, Vendor, Match], // ✅ include Project here
        autoLoadEntities: true,
        synchronize: config.get<string>('MYSQL_SYNCHRONIZE') === 'true',
      }),
    }),

    // MongoDB with Mongoose (using ConfigService)
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        uri: config.get<string>('MONGO_URI'),
      }),
    }),

    // Scheduler
    ScheduleModule.forRoot(),
    AuthModule,
    UsersModule,
    DocsModule,
    ProjectsModule,
    VendorsModule,
  ],
  controllers: [AppController,HealthController],
  providers: [AppService],
})
export class AppModule {}
