export interface IContact {
  email: string;
  phone: string;
  direction: string;
}

export interface IExperience {
  company: string;
  position: string;
  description: string;
  from: string;
  to: string;
}

export interface IEducation {
  schoolName: string;
  degree: string;
  description: string;
  from: string;
  to: string;
}

export interface IPersonalReference {
  fullName: string;
  phone: string;
}

export interface IRequestAPI {
  fullName: string;
  contacts: IContact;
  aboutMe: string;
  experiences: IExperience[];
  education: IEducation[];
  skills: string[];
  personalReferences: IPersonalReference[];
}
