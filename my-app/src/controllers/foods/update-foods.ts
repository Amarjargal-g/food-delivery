import { Context } from "hono";
import { foods } from "../../model/foods";

export const updatedFoods = async (c: Context) => {
  const id = c.req.param("id");
  const { title } = await c.req.json();

  for (let i = 0; i < foods.length; i++) {
    if (foods[i].id === id) {
      foods[i] = {
        ...foods[i],
        title,
      };
      break;
    }
  }

  return c.json({ foods });
};
