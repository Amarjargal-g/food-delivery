import { Context } from "hono";
import { foods } from "../../model/foods";

export const createFoods = async (c: Context) => {
  const { title } = await c.req.json();
  const newFood = {
    id: "2",
    title: title ?? "Lunch",
  };

  foods.push(newFood);
  c.status(200);
  return c.json({ foods });
};
