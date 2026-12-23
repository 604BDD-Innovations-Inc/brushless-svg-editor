// Copied from Brushless src/types/api.ts (subset).
export enum EnApiResponseStatus {
  Success = "success",
  Error = "error",
  Warning = "warning",
}

export interface IApiResponse<T> {
  status: EnApiResponseStatus;
  data?: T;
  message?: string;
}
