import React, { useState, useEffect } from 'react';
import { Printer } from 'lucide-react';
import { InvoiceItem, INITIAL_INVOICE_ROWS } from '../types';

// Utility to convert Persian/Arabic digits to English for calculation
// Also removes commas for accurate math
const parseNumber = (str: string | number) => {
  if (typeof str === 'number') return str;
  if (!str) return 0;
  
  const englishStr = str.toString()
    .replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d).toString())
    .replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d).toString())
    .replace(/,/g, ''); // Remove commas/separators
    
  return parseFloat(englishStr) || 0;
};

// Utility to format numbers with commas in Persian style
const formatNumber = (num: number) => {
  return num.toLocaleString('fa-IR');
};

export const InvoiceBuilder: React.FC = () => {
  // Initialize 10 empty rows
  const [items, setItems] = useState<InvoiceItem[]>(
    Array.from({ length: INITIAL_INVOICE_ROWS }).map((_, i) => ({
      id: i + 1,
      description: '',
      quantity: '',
      unitPrice: '',
      totalPrice: 0
    }))
  );
  const [date, setDate] = useState('');
  const [grandTotal, setGrandTotal] = useState(0);

  // Client Info State
  const [clientName, setClientName] = useState('');
  const [clientAddress, setClientAddress] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  
  // Signature Info State
  const [contractorName, setContractorName] = useState('');
  const [clientSignName, setClientSignName] = useState('');

  // Calculate totals whenever items change
  useEffect(() => {
    const sum = items.reduce((acc, curr) => {
      const q = parseNumber(curr.quantity);
      const p = parseNumber(curr.unitPrice);
      return acc + (q * p);
    }, 0);
    
    setGrandTotal(sum);
  }, [items]);

  const handleItemChange = (index: number, field: keyof InvoiceItem, value: string) => {
    const newItems = [...items];
    newItems[index] = { ...newItems[index], [field]: value };
    setItems(newItems);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-white shadow-xl rounded-none sm:rounded-lg overflow-hidden border border-gray-200 min-h-[29.7cm] print:shadow-none print:border-none print:w-full print:m-0 relative">
      
      {/* Watermark Loader Image - Increased opacity for better visibility */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none overflow-hidden opacity-[0.3] print:opacity-[0.3]">
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-[120%] h-[120%] text-gray-900 max-w-none transform -rotate-12 translate-y-12">
           {/* Stylized Heavy Machine / Loader Icon */}
           <path d="M2.5 17.5C2.5 18.88 3.62 20 5 20S7.5 18.88 7.5 17.5 6.38 15 5 15 2.5 16.12 2.5 17.5zM16 20c1.38 0 2.5-1.12 2.5-2.5S17.38 15 16 15 13.5 16.12 13.5 17.5 14.62 20 16 20zM22 6h-4l-2-4h-6l-2 4H3v3h2v8h.1c.5-1.7 2-3 3.9-3s3.4 1.3 3.9 3h3.2c.5-1.7 2-3 3.9-3s3.4 1.3 3.9 3H22V6zM8 10h5v4H8V10zm11 4h-4v-4h4v4z" />
        </svg>
      </div>

      {/* Toolbar - Hidden in Print */}
      <div className="bg-gray-50 p-4 border-b border-gray-200 flex justify-between items-center print:hidden relative z-20">
        <h2 className="text-lg font-bold text-gray-700">فرم فاکتور</h2>
        <button 
          onClick={handlePrint}
          className="flex items-center gap-2 bg-brand-600 text-white px-4 py-2 rounded-lg hover:bg-brand-700 transition-colors"
        >
          <Printer className="w-4 h-4" />
          <span>چاپ / ذخیره PDF</span>
        </button>
      </div>

      {/* Invoice Content */}
      <div className="p-8 md:p-12 print:p-0 print:m-4 relative z-10" id="invoice-content">
        
        {/* Header */}
        <div className="border-b-4 border-double border-gray-800 pb-6 mb-6 bg-white/80 backdrop-blur-sm">
          <div className="text-center space-y-4">
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">پیمانکاری شهاب جمال زاده</h1>
            <p className="text-lg font-bold text-gray-700">
              خاکبرداری و اجاره ماشین آلات راهسازی، محوطه سازی و آسفالت
            </p>
          </div>
          
          <div className="mt-8 flex justify-end">
            <div className="flex items-center gap-2">
              <span className="font-bold text-gray-800 text-lg">تاریخ:</span>
              <input 
                type="text" 
                value={date}
                onChange={(e) => setDate(e.target.value)}
                placeholder="۱۴۰۳/--/--"
                className="border-b border-gray-400 focus:border-black outline-none w-36 text-center bg-transparent print:border-none print:placeholder-transparent placeholder-gray-400 text-lg"
                dir="ltr" 
              />
            </div>
          </div>
        </div>

        {/* Client Information Section */}
        <div className="border border-gray-400 rounded-lg p-4 mb-6 bg-white/80 backdrop-blur-sm">
          <h3 className="font-bold text-gray-900 mb-4 border-b border-gray-300 pb-2 inline-block">مشخصات خریدار / کارفرما</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-center gap-2">
              <span className="font-bold text-gray-700 text-sm whitespace-nowrap min-w-[50px]">نام:</span>
              <input 
                type="text" 
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                className="border-b border-gray-300 focus:border-black outline-none w-full bg-transparent print:border-none text-right"
              />
            </div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-gray-700 text-sm whitespace-nowrap min-w-[50px]">تلفن:</span>
              <input 
                type="text" 
                value={clientPhone}
                onChange={(e) => setClientPhone(e.target.value)}
                className="border-b border-gray-300 focus:border-black outline-none w-full bg-transparent print:border-none text-left font-mono"
                dir="ltr"
              />
            </div>
            <div className="col-span-1 md:col-span-2 flex items-center gap-2">
              <span className="font-bold text-gray-700 text-sm whitespace-nowrap min-w-[50px]">نشانی:</span>
              <input 
                type="text" 
                value={clientAddress}
                onChange={(e) => setClientAddress(e.target.value)}
                className="border-b border-gray-300 focus:border-black outline-none w-full bg-transparent print:border-none text-right"
              />
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto bg-white/90 backdrop-blur-sm">
          <table className="w-full border-collapse border border-gray-300">
            <thead>
              <tr className="bg-gray-100 text-gray-900 text-center print:bg-gray-200">
                <th className="border border-gray-300 p-2 w-16">ردیف</th>
                <th className="border border-gray-300 p-2">شرح خدمات</th>
                <th className="border border-gray-300 p-2 w-24">مقدار</th>
                <th className="border border-gray-300 p-2 w-32">قیمت واحد (تومان)</th>
                <th className="border border-gray-300 p-2 w-40">قیمت کل (تومان)</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, index) => {
                const q = parseNumber(item.quantity);
                const p = parseNumber(item.unitPrice);
                const rowTotal = q * p;
                
                return (
                  <tr key={item.id} className="text-center h-12">
                    <td className="border border-gray-300 p-1 font-bold text-gray-600">
                      {(index + 1).toLocaleString('fa-IR')}
                    </td>
                    <td className="border border-gray-300 p-0">
                      <input 
                        type="text" 
                        value={item.description}
                        onChange={(e) => handleItemChange(index, 'description', e.target.value)}
                        className="w-full h-full p-2 outline-none bg-transparent text-right"
                      />
                    </td>
                    <td className="border border-gray-300 p-0">
                      <input 
                        type="text" 
                        value={item.quantity}
                        onChange={(e) => handleItemChange(index, 'quantity', e.target.value)}
                        className="w-full h-full p-2 outline-none bg-transparent text-center"
                        dir="ltr"
                        placeholder="0"
                      />
                    </td>
                    <td className="border border-gray-300 p-0">
                      <input 
                        type="text" 
                        value={item.unitPrice}
                        onChange={(e) => handleItemChange(index, 'unitPrice', e.target.value)}
                        className="w-full h-full p-2 outline-none bg-transparent text-center"
                        dir="ltr"
                        placeholder="0"
                      />
                    </td>
                    <td className="border border-gray-300 p-2 font-bold bg-gray-50 text-center print:bg-white" dir="ltr">
                      {rowTotal > 0 ? formatNumber(rowTotal) : '-'}
                    </td>
                  </tr>
                );
              })}
              
              {/* Grand Total Row */}
              <tr className="font-bold text-lg bg-gray-100 print:bg-gray-200">
                <td colSpan={4} className="border border-gray-300 p-3 text-right pr-4">
                  جمع کل فاکتور:
                </td>
                <td className="border border-gray-300 p-3 text-center" dir="ltr">
                  {grandTotal > 0 ? formatNumber(grandTotal) : '۰'}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Footer / Signatures */}
        <div className="mt-12 flex justify-between items-start px-8 bg-white/80 backdrop-blur-sm">
          <div className="text-center w-64 border-t-2 border-gray-400 pt-4">
            <p className="font-bold text-gray-800 mb-4">مهر و امضاء پیمانکار</p>
            <textarea 
              value={contractorName}
              onChange={(e) => setContractorName(e.target.value)}
              placeholder="نام و امضاء..."
              className="w-full h-20 text-center bg-transparent border-none focus:ring-0 resize-none placeholder-gray-300"
            />
          </div>
          <div className="text-center w-64 border-t-2 border-gray-400 pt-4">
            <p className="font-bold text-gray-800 mb-4">مهر و امضاء کارفرما</p>
            <textarea 
              value={clientSignName}
              onChange={(e) => setClientSignName(e.target.value)}
              placeholder="نام و امضاء..."
              className="w-full h-20 text-center bg-transparent border-none focus:ring-0 resize-none placeholder-gray-300"
            />
          </div>
        </div>

        {/* Bottom Contact */}
        <div className="mt-16 text-center border-t border-gray-300 pt-4 bg-white/80 backdrop-blur-sm">
           <div className="inline-flex items-center gap-2 bg-gray-900 text-white px-6 py-2 rounded-full print:bg-transparent print:text-black print:border print:border-black">
             <span>شماره تماس:</span>
             <span dir="ltr" className="font-mono text-lg">09351413886</span>
           </div>
        </div>

      </div>
    </div>
  );
};
