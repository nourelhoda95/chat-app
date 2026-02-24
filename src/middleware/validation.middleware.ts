import { NextFunction, Request, Response } from "express";
import { BadRequestException } from "../utiliti";
import {ZodType } from "zod";

export const isValid = (schema: ZodType)=>{
  return (req:Request, res:Response, next: NextFunction)=>{
    let data = {...req.body, ...req.params, ...req.query}
    const result = schema.safeParse(data);
    console.log(result);
    if(result.success == false){
      let errorMessages = result.error.issues.map((issue)=> ({
        message:issue.message,
        path:String(issue.path[0]),
      }));
      console.log(errorMessages);
      
      throw new BadRequestException ('validation error',
         errorMessages);
    }
    return next();
  } ;
};
