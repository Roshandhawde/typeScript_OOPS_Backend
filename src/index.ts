// import express, { Request, Response } from "express";
import { App } from "./app";
import dotenv from "dotenv";

dotenv.config();

// const app = express();
const portFromEnv: number = Number(process.env.PORT);

const PORT = !isNaN(portFromEnv) && portFromEnv > 0 ? portFromEnv : 3025;

const appInstance = new App();
appInstance.listen(PORT);

// app.use(express.json());

// app.get("/", (req: Request, res: Response) => {
//   res.send("Hello from Express with TypeScript!");
// });

// app.listen(PORT, () => {
//   console.log("Starting the server");
//   console.log(`Server running on http://localhost:${PORT}`);
// });
