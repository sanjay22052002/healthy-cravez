import { Request, Response } from "express";
import * as planService from "../services/subscription.service";

export const createPlan = async (req: Request, res: Response) => {
  try {
    const plan = await planService.createPlan(req.body);
    res.status(201).json(plan);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};
export const getPlans = async (_req: Request, res: Response) => {
    try {
      const plans = await planService.getAllPlans();
      res.json(plans);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  };
  
  export const getPlan = async (req: Request, res: Response) => {
    try {
      const plan = await planService.getPlanById(req.params.id);
      if (!plan) return res.status(404).json({ message: "Plan not found" });
      res.json(plan);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  };
  export const updatePlan = async (req: Request, res: Response) => {
    try {
      const updatedPlan = await planService.updatePlan(req.params.id, req.body);
      if (!updatedPlan) return res.status(404).json({ message: "Plan not found" });
      res.json(updatedPlan);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  };
  
  export const deletePlan = async (req: Request, res: Response) => {
    try {
      const deletedPlan = await planService.deletePlan(req.params.id);
      if (!deletedPlan) return res.status(404).json({ message: "Plan not found" });
      res.json({ message: "Plan deleted successfully" });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  };
  
  