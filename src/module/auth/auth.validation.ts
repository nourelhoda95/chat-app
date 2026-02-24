import { z } from "zod";
import { GENDER  } from "../../utiliti";
import { RegisterDTO } from "./auth.dto";


export const registerSchema = z.object<RegisterDTO>({
  fullName: z.string().min(3).max(20) as unknown as string,
  email: z.email()as unknown as string,
  password: z.string().min(6).max(20)as unknown as string,
  phoneNumber: z.string().min(10).max(15)as unknown as string,
  gender: z.enum(GENDER)as unknown as GENDER,

});
