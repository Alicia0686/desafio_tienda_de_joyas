import { Router } from "express";
import {
  joyasFiltros,
  joyasLimit,
} from "../src/controllers/inventarioJoyasControllers.js";

const router = Router();

router.get("/joyas", joyasLimit);
router.get("/filtros", joyasFiltros);

export default router;
