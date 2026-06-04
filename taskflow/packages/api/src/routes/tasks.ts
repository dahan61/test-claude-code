import { Router } from "express";
import { taskService } from "../services/taskService";
import { validate } from "../middleware/validate";
import { CreateTaskSchema, UpdateTaskSchema } from "@taskflow/types";

const router = Router();

router.get("/project/:projectId", async (req, res, next) => {
  try {
    const projectId = parseInt(req.params.projectId, 10);
    if (isNaN(projectId)) {
      return res.status(400).json({ error: "Invalid project ID" });
    }
    const tasks = await taskService.findByProject(projectId);
    res.json(tasks);
  } catch (err) {
    next(err);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      return res.status(400).json({ error: "Invalid task ID" });
    }
    const task = await taskService.findById(id);
    if (!task) {
      return res.status(404).json({ error: "Task not found" });
    }
    res.json(task);
  } catch (err) {
    next(err);
  }
});

router.post("/", validate(CreateTaskSchema), async (req, res, next) => {
  try {
    const task = await taskService.create(req.body);
    res.status(201).json(task);
  } catch (err) {
    next(err);
  }
});

router.put("/:id", validate(UpdateTaskSchema), async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      return res.status(400).json({ error: "Invalid task ID" });
    }
    const task = await taskService.update(id, req.body);
    res.json(task);
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      return res.status(400).json({ error: "Invalid task ID" });
    }
    await taskService.delete(id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

export default router;
