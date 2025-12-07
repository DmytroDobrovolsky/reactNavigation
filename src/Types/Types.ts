export type User = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
};

export type validInpts = {
  firstName: boolean;
  lastName: boolean;
  email: boolean;
  password: boolean;
};

export type InptsObj = {
  email: string,
  password: string
};

export type ValidLogInp = {
  email: boolean,
  password: boolean
};

export type ButtonProps = {
  onClick: () => void;
}

export type InputsProps = {
  user: User;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  validInpt: validInpts;
  dublicate: boolean;
};

export type Props = {
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  logBtnClick: () => void;
  saveBtnClick: () => void;
  logInInpt: InptsObj;
  validLogInp: ValidLogInp;
  savedUserDublic: boolean;
}

export type ValidLogObj = {
  email: boolean,
  password: boolean
};

export type AdminParams = {
  firstName: string;
  lastName: string;
  email: string,
  password: string
}

export type Contact = {
  firstName: string;
  lastName: string;
  phone: string;
  gender?: string;
};

export type Contacts = ({
  firstName: string;
  lastName: string;
  phone: string;
  gender?: string;
}
)[];

export type Options = {
  isMale: boolean,
  isFemale: boolean,
  isNoGender: boolean,
}

export type InptProps = {
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  myPost: string
}

export type UsersPosts = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

export type ContactCardProps = {
  data: Contact;
};

export type UsersMap = {
  [key: string]: User;
}

export type getUserData = UsersPosts[];