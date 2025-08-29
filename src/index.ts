import express from "express";
import dotenv from "dotenv";
import connectDB from "./db/dbconfig";
import foodItemRoutes from "./routes/foodItem.route"
import userRoutes from "./routes/user.route";
import storeRoutes from "./routes/store.route";
import userlogRoute from "./routes/userlog.route";
import planRoutes from "./routes/subscription.route";
import * as planController from "./controllers/subscripton.controller";


const app = express();

dotenv.config();
const port = 4000

app.use(express.json()); 

connectDB();


// Aliases for backward compatibility
app.get("/api/allplans", planController.getPlans);
app.put("/api/put/:id", planController.updatePlan);
app.post("/api/plans", planController.createPlan);
app.delete("/api/plans/:id", planController.deletePlan);


app.use("/api", foodItemRoutes);
app.use("/api", userRoutes);
app.use("/api", storeRoutes);
app.use("/api", userlogRoute);
app.use("/api/subscription", planRoutes)


app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});