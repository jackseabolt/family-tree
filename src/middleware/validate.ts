import { z } from "zod";
import type { Request, Response, NextFunction } from "express";

/**
 * Generic function for validating endpoints
 */
export function validate<T extends z.ZodType>(schema: T) {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse({
      body: req.body,
      params: req.params,
      query: req.query,
    });

    if (!result.success) {
      return res.status(400).json({
        errors: result.error.format(),
      });
    }

    next();
  };
}
