import { config } from "./config/index.js";
import express from "express";
import apiRoutes from "./routes/index.js";


const app = express();

app.use(express.json());


app.use("/api", apiRoutes);


app.listen(config.serverConfig.PORT, () => {
  console.log(`Server is running on port ${config.serverConfig.PORT}`);
});
