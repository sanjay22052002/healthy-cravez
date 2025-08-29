import { Router } from "express";
import * as planController from "../controllers/subscripton.controller";

const router = Router();

router.post("/plans", planController.createPlan);  
router.get("/allplans", planController.getPlans);     
router.get("/:id", planController.getPlan);    
router.put("/put/:id", planController.updatePlan);   
router.delete("/:id", planController.deletePlan); 
export default router