import type { StatusCode } from "./statusCode.types";

export type BaseResponseType = {
  status: StatusCode;
  message: string;
  success?: boolean;
};

export type ErrorResponseType = Record<string, string[]>;

export type SuccessResponseType<T = unknown> = T;
