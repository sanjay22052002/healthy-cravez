import express from "express";
import dotenv from "dotenv";
import connectDB from "./db/dbconfig";
import foodItemRoutes from "./routes/foodItem.route"
import userRoutes from "./routes/user.route";
import storeRoutes from "./routes/store.route";
import userlogRoute from "./routes/userlog.route";


const app = express();

dotenv.config();
const port = 4000

app.use(express.json()); 

connectDB();


app.use("/api", foodItemRoutes);
app.use("/api", userRoutes);
app.use("/api", storeRoutes);
app.use("/api", userlogRoute);


app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});