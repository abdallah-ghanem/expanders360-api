// src/health/health.controller.ts
import { Controller, Get } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { InjectConnection } from '@nestjs/mongoose';
import { Connection } from 'mongoose';

@Controller('health')
export class HealthController {
  constructor(
    private dataSource: DataSource,
    @InjectConnection() private readonly mongooseConnection: Connection,
  ) {}

  @Get()
  async check() {
    let mysqlOk = false;
    let mysqlResult: any = null;
    try {
      // SELECT 1 to test query
      mysqlResult = await this.dataSource.query('SELECT 1 AS ok');
      mysqlOk = Array.isArray(mysqlResult) && mysqlResult.length > 0;
    } catch (e) {
      mysqlResult = { error: e.message };
    }

    // mongooseConnection.readyState : 0 disconnected, 1 connected, 2 connecting, 3 disconnecting
    const mongoState = this.mongooseConnection?.readyState ?? 'no-connection-injected';

    return {
      mysql: mysqlOk ? 'connected' : 'not connected',
      mysqlResult,
      mongoState,
    };
  }
}
