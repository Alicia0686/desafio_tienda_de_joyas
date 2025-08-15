import express from "express";
import "dotenv/config";
import cors from "cors";
import "./db/config.js";
import filtrosRouter from "./routes/inventarioJoyasRouter.js";
import { joyaslog } from "./middleware/joyas.middleware.js";

const app = express();
app.use(cors());
app.use(joyaslog);
app.use("/joyas", filtrosRouter);

const PORT = process.env.PORT || 3000;

app.listen(PORT, console.log(`Server on http://localhost:${PORT}`));
