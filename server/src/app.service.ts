import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import * as fs from 'fs';

@Injectable()
export class AppService {
  constructor(private readonly logger: Logger) {}

  @Cron(CronExpression.EVERY_2_HOURS)
  handleDeleteFile() {
    const path = process.cwd() + '/public';

    fs.readdir(path, (err, files) => {
      if (err) return this.logger.error(err);
      files.forEach((file) => {
        fs.rmSync(path + '/' + file);
        this.logger.log(`File ${file} deleted.`);
      });
    });
  }
}
