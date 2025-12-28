import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsArray, IsNotEmpty, IsString, MaxLength } from 'class-validator';

class Contact {
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  @ApiProperty({
    type: String
  })
  email: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(20)
  @ApiProperty({
    type: String
  })
  phone: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  @ApiProperty({
    type: String
  })
  direction: string;
}

class Experience {
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  @ApiProperty({
    type: String
  })
  company: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  @ApiProperty({
    type: String
  })
  position: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(250)
  @ApiProperty({
    type: String
  })
  description: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    type: String
  })
  from: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    type: String
  })
  to: string;
}

class Education {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    type: String
  })
  schoolName: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    type: String
  })
  degree: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(250)
  @ApiProperty({
    type: String
  })
  description: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    type: String
  })
  from: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    type: String
  })
  to: string;
}

class PersonalReference {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    type: String
  })
  fullName: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    type: String
  })
  phone: string;
}

export class FileSendDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    type: String
  })
  fullName: string;

  @Type(() => Contact)
  @ApiProperty({
    type: Contact
  })
  contacts: Contact;

  @IsString()
  @IsNotEmpty()
  @MaxLength(500)
  @ApiProperty({
    type: String
  })
  aboutMe: string;

  @IsArray()
  @Type(() => Experience)
  @ApiProperty({
    type: [Experience]
  })
  experiences: Experience[];

  @IsArray()
  @Type(() => Education)
  @ApiProperty({
    type: [Education]
  })
  education: Education[];

  @IsArray()
  @Type(() => String)
  @ApiProperty({
    type: [String]
  })
  skills: string[];

  @IsArray()
  @Type(() => PersonalReference)
  @ApiProperty({
    type: [PersonalReference]
  })
  personalReferences: PersonalReference[];
}
