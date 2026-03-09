import { Hono } from "hono";
import { getBooks } from "../controllers/foods/get-foods";
import { getFoodById } from "../controllers/foods/get-food-by-id";
import { createFoods } from "../controllers/foods/create-foods";
import { updatedFoods } from "../controllers/foods/update-foods";
import { deleteFoods } from "../controllers/foods/delete-foods";

export const registerFoodRoute = (app: Hono) => {
  app.get("/foods", getBooks);
  app.get("/foods/:id", getFoodById);
  app.post("/foods", createFoods);
  app.put("/foods/:id", updatedFoods);
  app.delete("/foods/:id", deleteFoods);
};
