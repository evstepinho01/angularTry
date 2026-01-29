export interface Account {
  id: string;
  name: string;
  lastName: string;
  phoneNumber: string;
  email: string;
  password: string;
  isadmin?: boolean;
}