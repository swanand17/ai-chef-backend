import express from 'express';
const router = express.Router();
import { getRecipeController, getRecipeByIdController } from '../controllers/recipeController.js';

router.get('/getRecipes', getRecipeController);

router.get('/getRecipe/:id', getRecipeByIdController);

export default router;





