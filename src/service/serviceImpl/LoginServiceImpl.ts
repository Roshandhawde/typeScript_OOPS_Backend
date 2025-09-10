import { loginService } from "../serviceInterfaces/Login";
import { RequestLoginDTO } from "../../dto/login/requestLoginDTO";
import { ResponseLoginDTO } from "../../dto/login/responseLoginDTO";

export class LoginServiceImpl extends loginService {
  constructor() {
    super();
  }

  login(data: RequestLoginDTO): ResponseLoginDTO {
    // Simulate a login process
    const { username, password } = data;

    // Check user credentials (this is just a simulation)
    if (username === "user1" && password === "pass1") {
      return {
        message: "Login successful",
        user: {
          username: "user1",
          password: "pass1",
        },
      };
    } else {
      return {
        message: "Login failed",
        user: {
          username: username,
          password: password,
        },
      };
    }
  }

  // getAllUser(): Array<{ id: number; username: string; password: string }> {
  //   // Simulate fetching all users
  //   return [
  //     { id: 1, username: "user1", password: "pass1" },
  //     { id: 2, username: "user2", password: "pass2" },
  //   ];
  // }
}
