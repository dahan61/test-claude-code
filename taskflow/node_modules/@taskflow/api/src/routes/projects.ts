import { Router } from "express";
import { projectService } from "../services/projectService";
import { validate } from "../middleware/validate";
import { CreateProjectSchema } from "@taskflow/types";

const router = Router();

router.get("/", async (_req, res, next) => {
  try {
    const projects = await projectService.findAll();
    res.json(projects);
  } catch (err) {
    next(err);
  }
});

router.get("/dashboard", async (_req, res, next) => {
  try {
    const dashboard = await projectService.getDashboard();
    res.json(dashboard);
  } catch (err) {
    next(err);
  }
});

router.get("/:id/stats", async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      return res.status(400).json({ error: "Invalid project ID" });
    }
    const stats = await projectService.getStats(id);
    if (!stats) {
      return res.status(404).json({ error: "Project not found" });
    }
    res.json(stats);
  } catch (err) {
    next(err);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      return res.status(400).json({ error: "Invalid project ID" });
    }
    const project = await projectService.findById(id);
    if (!project) {
      return res.status(404).json({ error: "Project not found" });
    }
    res.json(project);
  } catch (err) {
    next(err);
  }
});

router.post("/", validate(CreateProjectSchema), async (req, res, next) => {
  try {
    const project = await projectService.create(req.body);
    res.status(201).json(project);
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      return res.status(400).json({ error: "Invalid project ID" });
    }
    await projectService.delete(id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

export default router;
