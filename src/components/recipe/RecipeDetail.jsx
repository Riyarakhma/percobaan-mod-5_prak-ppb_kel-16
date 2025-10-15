// src/components/recipe/RecipeDetail.jsx
import { useState } from 'react';
import { useRecipe } from '../../hooks/useRecipes';
import { useReviews, useCreateReview } from '../../hooks/useReviews';
import { useIsFavorited } from '../../hooks/useFavorites';
import { getUserIdentifier } from '../../hooks/useFavorites';
import { formatDate, getDifficultyColor, getStarRating } from '../../utils/helpers';
import { ArrowLeft, Heart, Clock, Users, ChefHat, Star, Send, Edit, Trash2 } from 'lucide-react';
import recipeService from '../../services/recipeService';
import ConfirmModal from '../modals/ConfirmModal';
import userService from '../../services/userService';

export default function RecipeDetail({ recipeId, onBack, onEdit, category = 'makanan' }) {
  const { recipe, loading: recipeLoading, error: recipeError } = useRecipe(recipeId);
  const { reviews, loading: reviewsLoading, refetch: refetchReviews } = useReviews(recipeId);
  const { createReview, loading: createLoading } = useCreateReview();
  const { isFavorited, loading: favLoading, toggleFavorite } = useIsFavorited(recipeId);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const categoryColors = {
    makanan: {
      primary: 'blue',
      gradient: 'from-blue-50 via-white to-indigo-50',
      text: 'text-blue-700',
      bg: 'bg-blue-100',
      btnBg: 'bg-blue-600',
      btnHover: 'hover:bg-blue-700',
    },
    minuman: {
      primary: 'green',
      gradient: 'from-green-50 via-white to-cyan-50',
      text: 'text-green-700',
      bg: 'bg-green-100',
      btnBg: 'bg-green-600',
      btnHover: 'hover:bg-green-700',
    }
  };

  const colors = categoryColors[category] || categoryColors.makanan;

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    const userProfile = userService.getUserProfile();
    const reviewData = {
      user_identifier: userProfile.username || getUserIdentifier(),
      rating,
      comment: comment.trim(),
    };
    const success = await createReview(recipeId, reviewData);
    if (success) {
      setComment('');
      setRating(5);
      setShowReviewForm(false);
      refetchReviews();
    }
  };

  const handleToggleFavorite = async () => {
    await toggleFavorite();
  };

  const handleDeleteRecipe = async () => {
    try {
      setDeleting(true);
      const result = await recipeService.deleteRecipe(recipeId);
      if (result.success) {
        alert('✓ Resep berhasil dihapus!');
        setShowDeleteModal(false);
        if (onBack) {
          onBack();
        }
      } else {
        throw new Error(result.message || 'Gagal menghapus resep');
      }
    } catch (err) {
      console.error('Delete recipe error:', err);
      alert(err.message || 'Terjadi kesalahan saat menghapus resep');
    } finally {
      setDeleting(false);
    }
  };

  if (recipeLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className={`animate-spin rounded-full h-12 w-12 border-b-2 border-${colors.primary}-600 mx-auto`}></div>
          <p className="mt-4 text-slate-600">Memuat resep...</p>
        </div>
      </div>
    );
  }

  if (recipeError) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center max-w-md">
          <div className="bg-red-50 border border-red-200 rounded-2xl p-6">
            <p className="text-red-600 font-semibold mb-2">Terjadi Kesalahan</p>
            <p className="text-red-500 mb-4">{recipeError}</p>
            <button onClick={onBack} className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
              Kembali
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center">
          <p className="text-slate-600">Resep tidak ditemukan</p>
          <button onClick={onBack} className={`mt-4 px-4 py-2 ${colors.btnBg} text-white rounded-lg ${colors.btnHover} transition-colors`}>
            Kembali
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-gradient-to-br ${colors.gradient} pb-20 md:pb-8`}>
      <ConfirmModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleDeleteRecipe}
        title="Hapus Resep"
        message={`Apakah Anda yakin ingin menghapus resep "${recipe?.name}"? Tindakan ini tidak dapat dibatalkan.`}
        confirmText="Ya, Hapus"
        cancelText="Batal"
        variant="danger"
        isLoading={deleting}
      />

      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <button onClick={onBack} className="flex items-center gap-2 text-slate-700 hover:text-slate-900 transition-colors">
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Kembali</span>
          </button>
          {onEdit && (
            <div className="flex gap-2">
              <button onClick={() => onEdit(recipeId)} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                <Edit className="w-4 h-4" />
                <span className="hidden md:inline">Edit</span>
              </button>
              <button onClick={() => setShowDeleteModal(true)} className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
                <Trash2 className="w-4 h-4" />
                <span className="hidden md:inline">Hapus</span>
              </button>
            </div>
          )}
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-4 py-8">
        <div className="bg-white/60 backdrop-blur-sm rounded-3xl overflow-hidden shadow-xl border border-white/40 mb-8">
          <div className="relative h-64 md:h-96 overflow-hidden">
            <img src={recipe.image_url} alt={recipe.name} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute top-4 right-4 z-10">
              <button
                onClick={handleToggleFavorite}
                disabled={favLoading}
                className={`p-3 rounded-full transition-colors ${isFavorited ? 'bg-red-500 text-white' : 'bg-white/90 text-gray-400'}`}
              >
                <Heart className={isFavorited ? 'fill-current' : ''} />
              </button>
            </div>
            <div className="absolute bottom-4 left-4">
              <span className={`${colors.text} ${colors.bg} px-4 py-2 rounded-full text-sm font-semibold`}>
                {category === 'makanan' ? 'Makanan' : 'Minuman'}
              </span>
            </div>
          </div>

          <div className="p-6 md:p-8">
            <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">{recipe.name}</h1>
            {recipe.description && <p className="text-slate-600 text-lg mb-6 leading-relaxed">{recipe.description}</p>}

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white/70 backdrop-blur p-4 rounded-xl border border-white/60 text-center">
                <Clock className="w-6 h-6 mx-auto mb-2 text-blue-600" />
                <p className="text-xs text-slate-500 mb-1">Persiapan</p>
                <p className="font-semibold text-slate-700">{recipe.prep_time} menit</p>
              </div>
              <div className="bg-white/70 backdrop-blur p-4 rounded-xl border border-white/60 text-center">
                <Clock className="w-6 h-6 mx-auto mb-2 text-blue-600" />
                <p className="text-xs text-slate-500 mb-1">Memasak</p>
                <p className="font-semibold text-slate-700">{recipe.cook_time} menit</p>
              </div>
              <div className="bg-white/70 backdrop-blur p-4 rounded-xl border border-white/60 text-center">
                <Users className="w-6 h-6 mx-auto mb-2 text-blue-600" />
                <p className="text-xs text-slate-500 mb-1">Porsi</p>
                <p className="font-semibold text-slate-700">{recipe.servings} orang</p>
              </div>
              <div className="bg-white/70 backdrop-blur p-4 rounded-xl border border-white/60 text-center">
                <ChefHat className="w-6 h-6 mx-auto mb-2 text-blue-600" />
                <p className="text-xs text-slate-500 mb-1">Kesulitan</p>
                <p className={`font-semibold capitalize ${getDifficultyColor(recipe.difficulty)}`}>{recipe.difficulty}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Ingredients & Steps - Copy dari dokumen asli kamu */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Ingredients */}
          <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-6 md:p-8 shadow-xl border border-white/40">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">🥘 Bahan-bahan</h2>
            <ul className="space-y-3">
              {recipe.ingredients?.map((ingredient) => (
                <li key={ingredient.id} className="flex items-start gap-3 bg-white/50 p-3 rounded-xl border border-white/60">
                  <span className="text-blue-600 mt-1">•</span>
                  <div>
                    <p className="font-medium text-slate-700">{ingredient.name}</p>
                    <p className="text-sm text-slate-500">{ingredient.quantity}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Steps */}
          <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-6 md:p-8 shadow-xl border border-white/40">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">📝 Langkah-langkah</h2>
            <ol className="space-y-4">
              {recipe.steps?.map((step) => (
                <li key={step.id} className="flex gap-4 bg-white/50 p-4 rounded-xl border border-white/60">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">
                    {step.step_number}
                  </div>
                  <p className="text-slate-700 leading-relaxed pt-1">{step.instruction}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </main>
    </div>
  );
}