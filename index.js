import dotenv from 'dotenv';
import express, { json } from "express";
import { connect } from "mongoose";
import cors from "cors";

import {
  ticketRoutes,
} from "./routes/index.js";


dotenv.config();

const app = express();

app.use(json());
app.use(cors());


/* ROUTES */
app.use('/api/ticket', ticketRoutes);


/* MONGOOSE SETUP */
const PORT = process.env.PORT || 8088;


connect(process.env.MONGO_URL, {
  dbName: "invitation",
})
  .then(() => {
    app.listen(PORT, () => console.log(`Server starts at: http://127.0.0.1:${PORT}`));
  })
  .catch((err) => console.log(`${err} did not connect`));

