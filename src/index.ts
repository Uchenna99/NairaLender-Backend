import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import userRouter from "./routes/user.routes";
import loanRouter from "./routes/loan.routes";
import authRouter from "./routes/auth.routes";
import { errorHandler } from "./utils/errorHandler.utils";
import portfolioRouter from "./routes/portfolio.routes";

dotenv.config();

const portEnv = process.env.PORT;
if(!portEnv){
    console.error("Error: PORT is not defined in .env file");
    process.exit(1);
}


const PORT:number = parseInt(portEnv, 10);
if(isNaN(PORT)){
    console.error("Error: PORT is not a number in .env file");
    process.exit(1);
}


const app = express();

const corsOptions = {
    origin: [
        "http://localhost:5173",            // dev frontend
        "https://nairalender.vercel.app",   // production frontend
        "https://my-portfolio-uchenna-agbu.vercel.app",
        "https://www.uchennaagbu.space",
        "https://www.uchennaagbu.online"
    ],
    credentials: true,
}


app.use(cors(corsOptions));

app.use(express.json());

app.get("/", (req: express.Request, res: express.Response) => {
  res.send("Welcome to the backend server");
});

app.use('/api/v1/user', userRouter);

app.use('/api/v1/loan', loanRouter);

app.use('/api/v1/auth', authRouter);

app.use('/api/v1/email', portfolioRouter);


app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});


export default app;