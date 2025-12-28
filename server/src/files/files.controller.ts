import { Body, Controller, Post } from '@nestjs/common';
import { FilesService } from './files.service';
import { FileSendDto } from './dto/file-send.dto';
import { ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('Files')
@Controller('files')
export class FilesController {
  constructor(private readonly filesService: FilesService) {}

  @Post('/create-resume')
  @ApiResponse({
    status: 201,
    description: 'CV en formato ATS creado correctamente.',
  })
  @ApiResponse({
    status: 500,
    description: 'Error interno del servidor.',
  })
  createResume(@Body() body: FileSendDto) {
    return this.filesService.createResume(body);
  }
}
