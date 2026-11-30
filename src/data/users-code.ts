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
    // phone: "+5356789012",
    // facebook: "https://www.facebook.com/nuevo.usuario",
    watsapp: "https://wa.me/+5356431437",
    key: "b34f40a8-4341-48c3-af64-9b379b1c86df",
  },
  {
    username: "ronal",
    email: "primesitestudio122@gmail.com",
    code: "X9Y8Z7W6",
    phone: "+5354211469",
    facebook: "https://www.facebook.com/profile.php?id=61577768130357",
    watsapp: "https://wa.me/+5354211469",
    key: "0eb0c2b4-4174-4d01-a6be-8c840e3332ce",
  },
  {
    username: "aldinho",
    email: "aldinholopes4@gmail.com",
    code: "A1B2C3D4",
    phone: "+244931903813",
    facebook: "",
    watsapp: "https://wa.me/+244931903813",
    key: "df137079-4063-4415-9b3a-53cca4485edb",
  },
  {
    username: "manuel",
    email: "mars930902@gmail.com",
    code: "M5N4O3P2",
    phone: "+5978976990",
    facebook: "https://www.facebook.com/manuel.antonio.rivera.socarras",
    watsapp: "https://wa.me/+5978976990",
    key: "5636ddab-be44-408e-9db8-24a189e13254",
  },
  {
    username: "orledis",
    email: "usuario.extra@example.com",
    code: "Z4Y3X2W1",
    phone: "+5359876543",
    facebook: "https://www.facebook.com/usuario.extra",
    watsapp: "https://wa.me/+5359876543",
    key: "",
  },
];
