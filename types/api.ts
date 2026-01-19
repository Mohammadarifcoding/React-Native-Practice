export interface CustomResponse {

  message: string,
  success: boolean,
  payload?: any,

}
export interface ApiError {
  message: string;
  status: number;
  payload?: object;
}

export interface RequestOptions {
  headers?: Record<string, string>;
  params?: Record<string, any>;
  timeout?: number;
  skipAuth?: boolean;
}


export interface Session {
  access_token: string;
  refresh_token: string;
  expires_in: number;
  expires_at: number;
}
