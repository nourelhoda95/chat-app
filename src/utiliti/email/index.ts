import nodemailer from "nodemailer";
import { devconfig } from "../../config/env/dev.config";
import { MailOptions } from "nodemailer/lib/json-transport";

export const sendMail = async (mailOptions : MailOptions) => {
const transporter=  nodemailer.createTransport({
    service:"gmail",
    auth:{
      user: devconfig.EMAIL,
      pass: devconfig.PASSWORD,
    },
    
  });
  mailOptions.from = `Social App <${devconfig.EMAIL}>`;
  await  transporter.sendMail(mailOptions);
};

    