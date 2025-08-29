// utils/response.ts
import { Response } from 'express';


export const successResponse = (res: any, message: string, data: any = null, status = 200) => {
    return res.status(status).json({
      success: true,
      message,
      data,
    });
  };
  
  export const errorResponse = (res: any, message: string, error: any = null, status = 500) => {
    return res.status(status).json({
      success: false,
      message,
      error,
    });
  };
  
export const sendSuccess = (
  res: Response,
  message: string,
  data: any = null,
  status: number = 200
) => {
  return res.status(status).json({
    success: true,
    message,
    data,
  });
};

export const sendError = (
  res: Response,
  message: string,
  status: number = 500,
  error: any = null
) => {
  return res.status(status).json({
    success: false,
    message,
    error,
  });
};
