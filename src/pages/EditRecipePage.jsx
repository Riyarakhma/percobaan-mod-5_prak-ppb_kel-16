import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import recipeService from '../services/recipeService';
import uploadService from '../services/uploadService';

export default function EditRecipePage() {
  const { id } = useParams(); // Ambil ID resep dari URL
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    ingredients: '',
    steps: '',
    image: '',
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  // Ambil data resep berdasarkan ID
  useEffect(() => {
    const fetchRecipe = async () => {
      setLoading(true);
      const response = await recipeService.getRecipeById(id);
      if (response.success) {
        setFormData(response.data);
      } else {
        setMessage('Gagal memuat resep');
      }
      setLoading(false);
    };
    fetchRecipe();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setLoading(true);
    const response = await uploadService.uploadFile(file);
    if (response.success) {
      setFormData({ ...formData, image: response.data.url });
      setMessage('Gambar berhasil diunggah!');
    } else {
      setMessage('Gagal upload gambar');
    }
    setLoading(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const response = await recipeService.updateRecipe(id, formData);
    if (response.success) {
      setMessage('Resep berhasil diperbarui!');
    } else {
      setMessage('Gagal memperbarui resep');
    }
    setLoading(false);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Edit Resep ✏️</h2>
      {loading && <p>Loading...</p>}
      <form onSubmit={handleSubmit}>
        <input
          name="title"
          placeholder="Judul Resep"
          value={formData.title}
          onChange={handleChange}
          required
        />
        <textarea
          name="description"
          placeholder="Deskripsi"
          value={formData.description}
          onChange={handleChange}
          required
        />
        <textarea
          name="ingredients"
          placeholder="Bahan-bahan"
          value={formData.ingredients}
          onChange={handleChange}
          required
        />
        <textarea
          name="steps"
          placeholder="Langkah-langkah"
          value={formData.steps}
          onChange={handleChange}
          required
        />
        <input type="file" onChange={handleFileChange} />
        {message && <p>{message}</p>}
        <button type="submit" disabled={loading}>
          Simpan Perubahan
        </button>
      </form>
      {formData.image && (
        <div style={{ marginTop: '10px' }}>
          <img
            src={formData.image}
            alt="Preview"
            style={{ width: '200px', borderRadius: '8px' }}
          />
        </div>
      )}
    </div>
  );
}
