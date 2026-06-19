import { z } from "zod";

const addToWatchlistSchema = z.object({
  movieId: z.string().uuid(),
  status: z
    .enum(["PLANNED", "WATCHING", "COMPLETED", "DROPPED"], {
      error: () => ({
        message: "Status must be one of: PLANNED, WATCHING, COMPLETED, DROPPED",
      }),
    })
    .optional(),
  rating: z.coerce
    .number()
    .int("rating must bbe an integer")
    .min(0, "taing must be between 1 and 10")
    .max(10, "rating must be between 1 and 10")
    .optional(),
  notes: z.string().max(500).optional(),
});

export { addToWatchlistSchema };
