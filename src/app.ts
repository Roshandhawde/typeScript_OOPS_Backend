import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import router from "./routes/Login/loginRoutes";
import bodyParser from "body-parser";

export class App {
  private app: express.Application;

  constructor() {
    this.app = express();
    this.config();
    this.routes();
    this.handle404();
  }

  private config(): void {
    const corsOptions = {
      origin: (origin: any, callback: (arg0: null, arg1: boolean) => void) => {
        callback(null, true);
      },
      methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
      allowedHeaders: [
        "Access-Control-Allow-Origin",
        "Origin",
        "X-Requested-With",
        "Content-Type",
        "Accept",
        "Authorization",
      ],
      credentials: true,
    };

    // this.app.options("*", cors(corsOptions));
    this.app.use(cors(corsOptions));
    // this.app.use(express.json());
    // this.app.use(express.urlencoded({ extended: true }));
    this.app.use(bodyParser.json());
    this.app.use(bodyParser.urlencoded({ extended: true }));
  }

  private routes(): void {
    this.app.get("/", (req: Request, res: Response) => {
      res.send("Hello from TypeScript + Node.js!");
    });

    this.app.use("/api", router);
  }

  private handle404(): void {
    // This middleware handles all unmatched routes
    this.app.use((req: Request, res: Response, next: NextFunction) => {
      res.status(404).json({
        message: "Route not found. Please check the backend API documentation.",
        documentation_url: "https://your-backend-docs.example.com",
      });
    });
  }

  public listen(port: number): void {
    this.app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  }
}
