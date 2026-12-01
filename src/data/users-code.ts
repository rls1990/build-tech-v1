interface UserCodeType {
  username: string;
  email: string;
  code: string;
  phone?: string;
  facebook?: string;
  watsapp?: string;
  key?: string;
}

export const users: UserCodeType[] = [
  {
    username: "roilan",
    email: "roilandev90@gmail.com",
    code: "Q7R8S9T0",
    phone: "+5356789012",
    facebook: "https://www.facebook.com/nuevo.usuario",
    watsapp: "https://wa.me/+5356431437",
    key: "b34f40a8-4341-48c3-af64-9b379b1c86df",
  },
];
