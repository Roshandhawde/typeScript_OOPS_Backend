import { Router } from "express";
import { LoginController } from "../../controllers/loginController/loginController";

const router = Router();

let loginController = new LoginController();

router.post("/login", loginController.login.bind(loginController));
router.get("/getalluser", loginController.getAllUser.bind(loginController));

export default router;
