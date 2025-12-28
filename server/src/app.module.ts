import { Logger, Module } from '@nestjs/common';
import { FilesModule } from '@/files/files.module';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { ScheduleModule } from '@nestjs/schedule';
import { AppService } from './app.service';

@Module({
  imports: [
    FilesModule,
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'public'),
    }),
    ScheduleModule.forRoot()
  ],
  controllers: [],
  providers: [AppService, Logger],
})
export class AppModule {}
