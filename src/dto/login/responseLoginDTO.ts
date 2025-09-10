import { RequestLoginDTO } from "./requestLoginDTO";

export interface ResponseLoginDTO {
  message: string;
  user: {
    username: string;
    password: string;
  };
}
