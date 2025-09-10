import { RequestLoginDTO } from "../../dto/login/requestLoginDTO";
import { ResponseLoginDTO } from "../../dto/login/responseLoginDTO";

export abstract class loginService {
  abstract login(data: RequestLoginDTO): ResponseLoginDTO;
  getAllUser(): Array<{ id: number; username: string; password: string }> {
    console.log("getAllUser method called");
    return [
      { id: 1, username: "user1", password: "pass1" },
      { id: 2, username: "user2", password: "pass2" },
    ];
  }
}
