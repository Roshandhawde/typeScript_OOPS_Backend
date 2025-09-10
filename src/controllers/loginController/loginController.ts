import { Request, Response } from "express";
import { RequestLoginDTO } from "../../dto/login/requestLoginDTO";
import { ResponseLoginDTO } from "../../dto/login/responseLoginDTO";
import { loginService } from "../../service/serviceInterfaces/Login";
import { LoginServiceImpl } from "../../service/serviceImpl/LoginServiceImpl";

export class LoginController {
  loginservice: loginService = new LoginServiceImpl();
  private users: Array<{ id: number; username: string; password: string }> = [
    {
      id: 1,
      username: "user1",
      password: "pass1",
    },
    { id: 2, username: "user2", password: "pass2" },
  ];
  constructor() {}

  public login(
    req: Request<RequestLoginDTO>,
    res: Response<ResponseLoginDTO>
  ): void {
    // Implement login logic here
    const request: RequestLoginDTO = {
      username: req.body.username,
      password: req.body.password,
    };
    const response: ResponseLoginDTO = this.loginservice.login(request);
    res.json(response);
  }

  public getAllUser(req: any, res: any): void {
    const USERS = [
      { id: 1, username: "user1", password: "pass1" },
      { id: 2, username: "user2", password: "pass2" },
    ];
    res.status(200).json({ user: this.users });
  }
}
