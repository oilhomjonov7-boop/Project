import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const ProductDetail = () => {
  const { id } = useParams(); // URL dagi :id ni olib beradi
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getSingleProduct = async () => {
      try {
        // json-serverdan faqat bitta mahsulotni ID bo'yicha tortamiz
        const response = await axios.get(`http://localhost:3000/products/${id}`);
        setProduct(response.data);
      } catch (error) {
        console.error("Xatolik yuz berdi:", error);
      } finally {
        setLoading(false);
      }
    };
    getSingleProduct();
  }, [id]);

  if (loading) {
    return <div className="text-center py-20 text-xl font-semibold">Yuklanmoqda...</div>;
  }

  if (!product) {
    return <div className="text-center py-20 text-xl text-red-500">Mahsulot topilmadi!</div>;
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 min-h-screen bg-white">
      {/* Orqaga qaytish tugmasi */}
      <button 
        onClick={() => navigate(-1)} 
        className="mb-6 flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900"
      >
        ← Orqaga qaytish
      </button>

      {/* Uzum Market uslubidagi Batafsil sahifa dizayni */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Chap tomon: Rasm */}
        <div className="w-full bg-gray-50 rounded-2xl overflow-hidden p-4 border border-gray-100 flex items-center justify-center">
          <img 
            src={product.image} 
            alt={product.title} 
            className="max-h-100 object-contain rounded-xl"
          />
        </div>

        {/* O'ng tomon: Ma'lumotlar */}
        <div className="flex flex-col justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-950 mb-4 leading-snug">
              {product.title}
            </h1>
            
            <div className="bg-gray-50 p-4 rounded-xl mb-6">
              <span className="text-xs text-gray-500 block mb-1">Mahsulot narxi:</span>
              <span className="text-3xl font-extrabold text-gray-950">{product.price}</span>
            </div>

            <div className="mb-6">
              <h3 className="text-sm font-semibold text-gray-900 mb-2">Mahsulot haqida qisqacha:</h3>
              <p className="text-sm text-gray-600 leading-relaxed bg-stone-50 p-3 rounded-lg border border-dashed">
                {product.info}
              </p>
            </div>

            {/* O'lchamlari va rangi bormi yo'qligini tekshirish */}
            {product.size && (
              <div className="mb-4">
                <span className="text-sm font-semibold text-gray-900 block mb-2">O'lchamlari:</span>
                <div className="flex gap-2">
                  {Array.isArray(product.size) ? product.size.map((s, idx) => (
                    <span key={idx} className="border border-gray-200 px-3 py-1 rounded-md text-xs bg-white">{s}</span>
                  )) : <span className="border border-gray-200 px-3 py-1 rounded-md text-xs bg-white">{product.size}</span>}
                </div>
              </div>
            )}

            {product.coolor && (
              <div className="mb-6">
                <span className="text-sm font-semibold text-gray-900 block mb-1">Rangi:</span>
                <span className="text-sm text-gray-700 bg-gray-100 px-3 py-1 rounded-md inline-block">{product.coolor}</span>
              </div>
            )}
          </div>

          {/* Sotib olish / Savatga qo'shish qismi */}
          <div className="flex gap-4 mt-6 border-t border-gray-100 pt-6">
            <button className="flex-1 bg-violet-600 text-white font-semibold py-3 rounded-xl hover:bg-violet-700 transition-colors shadow-sm active:scale-[0.98]">
              Savatga qo'shish
            </button>
            <button className="flex-1 bg-violet-50 text-violet-700 border border-violet-200 font-semibold py-3 rounded-xl hover:bg-violet-100 transition-colors active:scale-[0.98]">
              Bir bosishda xarid qilish
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;