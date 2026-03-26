
import { InferenceClient } from '@huggingface/inference';

const getRecipeByIdController = async (req, res) => {
    const { id } = req.params;
    try {
    }
    catch (error) {
        res.status(500).json({ message: 'Error fetching recipe', error });
    }   
};


const hf = new InferenceClient(process.env.HF_ACCESS_TOKEN);

const getRecipeController = async (req, res) => {
    const { ingredients } = req.body;
    const ingredientsString = ingredients.join(", ");
    
    const SYSTEM_PROMPT = `
        You are a professional chef.
        Given a list of ingredients  by user, suggest recipes that can be made using those ingredients. 

        Rules:
        - The recipes should be in JSON format, with the following structure:
        {
            "recipeName": "",
            "timeRequiredToCook": "",
            "difficulty": "",
            "ingredientsUsed": [],
            "steps": []
        }
        - Return Valid JSON only, no explanations or additional text.
        - The recipes should not require any special equipment or techniques. 
        - Minimum 1 recipe always
        - Maximum 4 recipes
        - Use mainly only listed ingredients
        - water, salt, pepper, oil are allowed as additional ingredients if needed
        - In case of no possible recipe, search for recipe which can be made with some of the listed ingredients and minimum additional ingredients
    `;

    try {
  
        const response = await hf.chatCompletion({
            model: "mistralai/Mistral-7B-Instruct-v0.2:featherless-ai",
            messages: [
                { role: "system", content: SYSTEM_PROMPT },
                { role: "user", content: `I have ${ingredientsString}. Please give me recipes you'd recommend I make!` },
            ],
            max_tokens: 1024,
        });
        console.log('Raw response from Hugging Face:', response.choices[0].message.content);
        const clean = response.choices[0].message.content.replaceAll("'\n\'", '');
        return res.status(200).json({
            message: 'Recipes fetched successfully',
            recipes: JSON.parse(clean)
        });
    } catch (error) {
         res.status(500).json({
            message: 'Error fetching recipes',
            error: error.message
        });
    }
}


export { getRecipeController, getRecipeByIdController };