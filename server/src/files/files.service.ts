import { Injectable, InternalServerErrorException } from '@nestjs/common';
import PDFDocument from 'pdfkit';
import { FileSendDto } from './dto/file-send.dto';
import * as fs from 'fs';
import * as path from 'path';
import { HOST } from '@/config/config';
import { FileResponseDto } from './dto/file-response.dto';

@Injectable()
export class FilesService {
  createResume(body: FileSendDto): FileResponseDto | undefined {
    try {
      //Generate DOC
      const doc = new PDFDocument({
        size: 'A4',
        margin: 40,
        font: 'Times-Roman',
      });

      const widthStroke = doc.page.width - 40;
      //Public path
      const publicPath = process.cwd() + '/public';
      const fileName = `cv-${Date.now()}.pdf`;
      const filePath = path.resolve(publicPath, fileName);

      //Generate PDF
      doc.pipe(fs.createWriteStream(filePath));

      //Headers
      doc
        .font('Times-Bold')
        .fontSize(12)
        .text(body.fullName.toUpperCase(), { align: 'center', lineGap: 5 });
      doc
        .font('Times-Roman')
        .fontSize(12)
        .text(
          `${body.contacts.phone} - ${body.contacts.direction} - ${body.contacts.email}`,
          {
            align: 'center',
            lineGap: 5,
          },
        );
      doc.moveDown();
      doc.fontSize(12).text(body.aboutMe, { align: 'justify', lineGap: 5 });

      //Experiences
      doc.moveDown();
      doc.font('Times-Bold').fontSize(12).text('EXPERIENCIA LABORAL', {
        align: 'left',
        lineGap: 3,
      });
      doc
        .moveTo(40, doc.y)
        .lineTo(widthStroke, doc.y)
        .lineWidth(0.5)
        .strokeColor('#cccccc')
        .stroke();
      doc.moveDown(0.5);
      body.experiences.forEach((exp, index) => {
        doc.font('Times-Bold').fontSize(12).text(exp.position, {
          align: 'left',
          lineGap: 5,
          continued: true,
        });

        doc.font('Times-Bold').fontSize(12).text(`${exp.from} - ${exp.to}`, {
          align: 'right',
        });

        doc.font('Times-Italic').fontSize(11).text(exp.company);
        doc.moveDown(0.2);
        doc
          .font('Times-Roman')
          .fontSize(11)
          .text(exp.description, { align: 'justify', width: 515, lineGap: 5 });
        if (index < body.experiences.length - 1) doc.moveDown(1);
      });

      //Education
      doc.moveDown();
      doc
        .font('Times-Bold')
        .fontSize(12)
        .text('EDUCACIÓN', { align: 'left', lineGap: 3 });
      doc
        .moveTo(40, doc.y)
        .lineTo(widthStroke, doc.y)
        .lineWidth(0.5)
        .strokeColor('#cccccc')
        .stroke();
      doc.moveDown(0.5);
      body.education.forEach((edu, index) => {
        doc.font('Times-Bold').fontSize(12).text(edu.schoolName, {
          align: 'left',
          continued: true,
          lineGap: 5,
        });

        doc.font('Times-Bold').fontSize(12).text(`${edu.from} - ${edu.to}`, {
          align: 'right',
        });

        doc.font('Times-Italic').fontSize(11).text(edu.degree);
        doc.moveDown(0.2);
        doc
          .font('Times-Roman')
          .fontSize(11)
          .text(edu.description, { align: 'justify', width: 515, lineGap: 5 });
        if (index < body.education.length - 1) doc.moveDown(1);
      });

      //Skills
      doc.moveDown();
      doc.font('Times-Bold').fontSize(12).text('HABILIDADES', { lineGap: 3 });
      doc
        .moveTo(40, doc.y)
        .lineTo(widthStroke, doc.y)
        .lineWidth(0.5)
        .strokeColor('#cccccc')
        .stroke();
      doc.moveDown(0.5);
      body.skills.forEach((skill, index) => {
        doc
          .font('Times-Roman')
          .fontSize(12)
          .text(`• ${skill}`, { align: 'justify', lineGap: 5 });
        if (index < body.skills.length - 1) doc.moveDown(0.2);
      });

      //Personal References
      doc.moveDown();
      doc
        .font('Times-Bold')
        .fontSize(12)
        .text('REFERENCIAS PERSONALES', { lineGap: 3 });
      doc
        .moveTo(40, doc.y)
        .lineTo(widthStroke, doc.y)
        .lineWidth(0.5)
        .strokeColor('#cccccc')
        .stroke();
      doc.moveDown(0.5);
      body.personalReferences.forEach((ref) => {
        doc
          .font('Times-Roman')
          .fontSize(12)
          .text(`• ${ref.fullName} - ${ref.phone}`, {
            align: 'justify',
            lineGap: 5,
          });
        doc.moveDown(0.2);
      });

      doc.end();

      return {
        path: `${HOST}/${fileName}`,
        message: 'CV en formato ATS creado correctamente.',
      };
    } catch (error) {
      if (error instanceof Error)
        throw new InternalServerErrorException({
          message: error.message,
          stack: error.stack,
        });
    }
  }
}
