import { Context } from "hono";
import { foods } from "../../model/foods";

export const getBooks = (c: Context) => {
  return c.json({
    foods: foods,
  });
};
