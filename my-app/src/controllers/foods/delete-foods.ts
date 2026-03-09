import { Context } from "hono";
import { foods } from "../../model/foods";

export const deleteFoods = (c: Context) => {
  const id = c.req.param("id");
  const updatedFoods = foods.filter((food) => food.id !== id);
  foods.length = 0;
  foods.push(...updatedFoods);
  return c.json({ success: true, foods });
};
