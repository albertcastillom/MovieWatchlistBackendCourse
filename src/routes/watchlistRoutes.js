import express from "express";
import { addToWatchlist } from "../controllers/watchlistController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { removeFromWatchlist } from "../controllers/watchlistController.js";
import { updateWatchlistItem } from "../controllers/watchlistController.js";

const router = express.Router();

router.use(authMiddleware);

router.post("/", addToWatchlist);
router.put("/:id", updateWatchlistItem);
//{{ baseUrl}}/watchlist/:id
router.delete("/:id", removeFromWatchlist);

export default router;
