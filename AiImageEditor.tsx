import React, { useState, useRef } from 'react';
import { Upload, Wand2, Download, AlertCircle, Image as ImageIcon } from 'lucide-react';
import { editImageWithGemini } from '../services/geminiService';

export const AiImageEditor: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setGeneratedImage(null); // Reset generated image on new upload
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = async () => {
    if (!selectedImage || !prompt.trim()) return;

    setLoading(true);
    setError(null);
    try {
      const result = await editImageWithGemini(selectedImage, prompt);
      setGeneratedImage(result);
    } catch (err: any) {
      setError(err.message || "خطایی در ارتباط با هوش مصنوعی رخ داد.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Control Panel */}
      <div className="space-y-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-gray-800">
            <Wand2 className="w-5 h-5 text-purple-600" />
            ویرایشگر هوشمند تصاویر
          </h2>
          <p className="text-gray-600 mb-6 text-sm leading-relaxed">
            تصویر فاکتور یا هر سند دیگری را بارگذاری کنید و با نوشتن دستور متنی، تغییرات مورد نظر خود را اعمال کنید. 
            <br/>
            <span className="text-purple-600 text-xs">(Powered by Gemini 2.5 Flash Image)</span>
          </p>

          {/* Upload Section */}
          <div 
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${
              selectedImage ? 'border-purple-200 bg-purple-50' : 'border-gray-300 hover:border-purple-400'
            }`}
          >
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
              className="hidden" 
              accept="image/*"
            />
            {selectedImage ? (
              <div className="flex flex-col items-center">
                <img src={selectedImage} alt="Preview" className="h-32 object-contain mb-2 rounded shadow-sm" />
                <span className="text-sm text-purple-700 font-medium">برای تغییر تصویر کلیک کنید</span>
              </div>
            ) : (
              <div className="flex flex-col items-center text-gray-500">
                <Upload className="w-8 h-8 mb-2" />
                <span>بارگذاری تصویر</span>
              </div>
            )}
          </div>
        </div>

        {/* Prompt Section */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            دستور ویرایش (به فارسی یا انگلیسی):
          </label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="مثلا: Add a red 'PAID' stamp to the center..."
            className="w-full h-32 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none resize-none"
            dir="ltr" 
          />
          <div className="mt-4">
            <button
              onClick={handleGenerate}
              disabled={loading || !selectedImage || !prompt}
              className={`w-full py-3 rounded-lg font-bold text-white shadow-md transition-all flex justify-center items-center gap-2 ${
                loading || !selectedImage || !prompt
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-purple-600 hover:bg-purple-700 hover:shadow-lg'
              }`}
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>در حال پردازش...</span>
                </>
              ) : (
                <>
                  <Wand2 className="w-5 h-5" />
                  <span>اعمال تغییرات هوشمند</span>
                </>
              )}
            </button>
          </div>
          
          {error && (
            <div className="mt-4 p-3 bg-red-50 text-red-700 rounded-lg flex items-center gap-2 text-sm">
              <AlertCircle className="w-4 h-4" />
              {error}
            </div>
          )}
        </div>
      </div>

      {/* Result Section */}
      <div className="bg-gray-100 rounded-xl border border-gray-200 p-1 flex items-center justify-center min-h-[500px] relative overflow-hidden">
        {!generatedImage && !loading && (
          <div className="text-center text-gray-400">
            <ImageIcon className="w-16 h-16 mx-auto mb-4 opacity-50" />
            <p>تصویر نهایی اینجا نمایش داده می‌شود</p>
          </div>
        )}
        
        {loading && (
          <div className="text-center text-purple-600 animate-pulse">
            <Wand2 className="w-16 h-16 mx-auto mb-4" />
            <p className="font-medium">هوش مصنوعی در حال نقاشی است...</p>
          </div>
        )}

        {generatedImage && (
          <div className="relative w-full h-full flex flex-col">
            <img 
              src={generatedImage} 
              alt="Generated" 
              className="max-w-full max-h-[600px] object-contain mx-auto rounded-lg shadow-lg"
            />
            <a
              href={generatedImage}
              download="edited-invoice-gemini.png"
              className="absolute bottom-4 right-4 bg-white text-gray-800 p-2 rounded-full shadow-lg hover:bg-gray-50 transition-colors"
              title="دانلود تصویر"
            >
              <Download className="w-6 h-6" />
            </a>
          </div>
        )}
      </div>
    </div>
  );
};