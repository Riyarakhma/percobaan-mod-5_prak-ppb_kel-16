import { apiClient } from '../config/api';

class RecipeService {
  async getRecipes(params = {}) {
    try {
      const response = await apiClient.get('/api/v1/recipes', { params });
      return response;
    } catch (error) {
      throw error;
    }
  }

  async getRecipeById(id) {
    try {
      const response = await apiClient.get(`/api/v1/recipes/${id}`);
      return response;
    } catch (error) {
      throw error;
    }
  }

  async createRecipe(recipeData) {
    try {
      const response = await apiClient.post('/api/v1/recipes', recipeData);
      return response;
    } catch (error) {
      throw error;
    }
  }

  async updateRecipe(id, recipeData) {
    try {
      const response = await apiClient.put(`/api/v1/recipes/${id}`, recipeData);
      return response;
    } catch (error) {
      throw error;
    }
  }

  async patchRecipe(id, partialData) {
    try {
      const response = await apiClient.patch(`/api/v1/recipes/${id}`, partialData);
      return response;
    } catch (error) {
      throw error;
    }
  }

  async deleteRecipe(id) {
    try {
      const response = await apiClient.delete(`/api/v1/recipes/${id}`);
      return response;
    } catch (error) {
      throw error;
    }
  }
}

export default new RecipeService();