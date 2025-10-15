import { apiClient } from '../config/api';

class ReviewService {
  async getReviews(recipeId) {
    try {
      const response = await apiClient.get(`/api/v1/recipes/${recipeId}/reviews`);
      return response;
    } catch (error) {
      throw error;
    }
  }

  async createReview(recipeId, reviewData) {
    try {
      const response = await apiClient.post(`/api/v1/recipes/${recipeId}/reviews`, reviewData);
      return response;
    } catch (error) {
      throw error;
    }
  }

  async updateReview(reviewId, reviewData) {
    try {
      const response = await apiClient.put(`/api/v1/reviews/${reviewId}`, reviewData);
      return response;
    } catch (error) {
      throw error;
    }
  }

  async deleteReview(reviewId) {
    try {
      const response = await apiClient.delete(`/api/v1/reviews/${reviewId}`);
      return response;
    } catch (error) {
      throw error;
    }
  }
}

export default new ReviewService();