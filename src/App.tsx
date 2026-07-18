import { useState, useCallback, useEffect } from 'react';
import { Eye, Edit3, Monitor, Smartphone, SlidersHorizontal, LayoutGrid, Lock, Sparkles, X, Check } from 'lucide-react';
import { FormComponent } from './components/FormComponent';
import { PreviewComponent } from './components/PreviewComponent';
import type { LandingPageData } from './initialData';
import { initialFormData } from './initialData';
import './index.css';

type ActiveView = 'both' | 'form' | 'preview';

interface TemplateItem {
  id: number;
  name: string;
  image: string;
  description: string;
  badge?: string;
  comingSoon?: boolean;
}

export default function App() {
  const [formData, setFormData] = useState<LandingPageData>(initialFormData);
  const [activeView, setActiveView] = useState<ActiveView>('both');
  const [previewScale, setPreviewScale] = useState<'desktop' | 'mobile'>('desktop');
  const [isFullscreenPreview, setIsFullscreenPreview] = useState(false);
  
  // Template Selector state
  const [selectedTemplate, setSelectedTemplate] = useState<number>(1);
  const [showTemplateSelector, setShowTemplateSelector] = useState(true);
  const [toast, setToast] = useState<string | null>(null);

  // Auto-dismiss toast
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  const handleFormChange = useCallback((data: LandingPageData) => {
    setFormData(data);
  }, []);

  const templates: TemplateItem[] = [
    {
      id: 1,
      name: 'Mẫu 1 - Landing Page Doanh Nghiệp & Công Nghệ',
      image: '/temp1.png',
      description: 'Giao diện chuyên nghiệp cho các công ty công nghệ, giải pháp SaaS, quản lý và dịch vụ doanh nghiệp.',
      badge: 'Khuyên dùng',
    },
    {
      id: 2,
      name: 'Mẫu 2 - Landing Page Bất Động Sản',
      image: '/temp2.png',
      description: 'Thiết kế sang trọng, hình ảnh lớn tập trung vào dự án, vị trí, tiện ích và bảng đăng ký tư vấn.',
    },
    {
      id: 3,
      name: 'Mẫu 3 - Landing Page Giáo Dục & Khóa Học',
      image: '/temp3.png',
      description: 'Phù hợp cho các trung tâm tiếng Anh, khóa đào tạo kỹ năng, webinar giới thiệu chương trình học.',
      comingSoon: true,
    },
    {
      id: 4,
      name: 'Mẫu 4 - Landing Page Spa & Làm Đẹp',
      image: '/temp4.png',
      description: 'Layout mềm mại, hiển thị quy trình dịch vụ, feedback khách hàng và ưu đãi đặt lịch trước.',
      comingSoon: true,
    },
  ];

  if (isFullscreenPreview) {
    return (
      <div style={{ height: '100vh', width: '100vw', display: 'flex', flexDirection: 'column', background: 'white', overflow: 'hidden' }}>
        {/* Fullscreen website preview container */}
        <div style={{ flex: 1, overflowY: 'auto' }} className="preview-scroll">
          <PreviewComponent formData={formData} templateId={selectedTemplate} />
        </div>

        {/* Action bar at the bottom */}
        <div className="bg-slate-900/95 backdrop-blur text-white py-4 px-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 z-50 shadow-2xl flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <p className="text-xs sm:text-sm text-slate-300 font-medium">Bạn đang xem trước giao diện thực tế hoàn chỉnh. Hãy nhấn xác nhận nếu đã ưng ý.</p>
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            <button
              onClick={() => setIsFullscreenPreview(false)}
              className="px-4 py-2 text-xs sm:text-sm font-semibold text-slate-300 hover:text-white border border-slate-700 hover:border-slate-500 rounded-lg transition-all cursor-pointer w-full sm:w-auto text-center"
            >
              Quay lại chỉnh sửa
            </button>
            <button
              onClick={() => {
                setToast('Đã xác nhận và lưu trữ mẫu giao diện thành công!');
                setIsFullscreenPreview(false);
              }}
              className="px-5 py-2 text-xs sm:text-sm font-semibold bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 rounded-lg shadow-sm transition-all cursor-pointer w-full sm:w-auto text-center"
            >
              Xác nhận
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ height: '100vh', width: '100vw', display: 'flex', flexDirection: 'column', background: '#f1f5f9', overflow: 'hidden' }}>
      
      {/* ══ TOAST NOTIFICATION ══ */}
      {toast && (
        <div 
          className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] bg-slate-900 text-white text-xs font-semibold py-3 px-5 rounded-2xl shadow-xl flex items-center gap-2 animate-bounce"
          style={{ animationDuration: '0.8s' }}
        >
          <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
          {toast}
        </div>
      )}

      {/* ══ TEMPLATE SELECTOR OVERLAY ══ */}
      {showTemplateSelector && (
        <div className="fixed inset-0 z-[80] bg-slate-950/60 backdrop-blur-md overflow-y-auto p-4 sm:p-6">
          <div className="min-h-full w-full flex items-center justify-center">
            <div className="max-w-6xl w-full bg-white rounded-3xl shadow-2xl p-6 sm:p-8 flex flex-col gap-6 relative transform transition-all duration-300 scale-100 my-4">
              {/* Close button */}
              <button 
                onClick={() => setShowTemplateSelector(false)}
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>

            <div className="text-center space-y-1.5">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">
                Chọn Mẫu Giao Diện Thiết Kế
              </h2>
              <p className="text-sm text-slate-500 max-w-lg mx-auto">
                Vui lòng chọn 1 trong 4 giao diện thiết kế bên dưới. Di chuột vào hình mẫu để xem chi tiết toàn trang.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-2">
              {templates.map((temp) => (
                <div 
                  key={temp.id}
                  onClick={() => {
                    if (temp.comingSoon) {
                      setToast(`Mẫu giao diện "${temp.name}" sắp ra mắt. Vui lòng chọn Mẫu 1 hoặc Mẫu 2.`);
                    } else {
                      setSelectedTemplate(temp.id);
                      setShowTemplateSelector(false);
                    }
                  }}
                  className={`group template-card-hover relative flex flex-col bg-slate-50 border rounded-2xl overflow-hidden cursor-pointer ${
                    temp.comingSoon 
                      ? 'border-slate-200 hover:border-slate-300' 
                      : 'border-indigo-500 shadow-md ring-2 ring-indigo-500/10'
                  }`}
                >
                  {/* Image container with hover-scroll */}
                  <div className="template-img-container">
                    <img 
                      src={temp.image} 
                      alt={temp.name} 
                      className="template-img-scroll"
                    />
                    
                    {/* Badge */}
                    {temp.badge && (
                      <span className="absolute top-3 left-3 z-10 bg-indigo-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm flex items-center gap-1">
                        <Sparkles size={8} /> {temp.badge}
                      </span>
                    )}
                    {temp.comingSoon && (
                      <span className="absolute top-3 left-3 z-10 bg-slate-800 text-slate-200 text-[10px] font-semibold px-2 py-0.5 rounded-full">
                        Sắp ra mắt
                      </span>
                    )}

                    {/* Coming Soon lock overlay */}
                    {temp.comingSoon && (
                      <div className="absolute inset-0 z-10 bg-slate-950/40 backdrop-blur-[1px] flex flex-col items-center justify-center gap-1.5 opacity-80 group-hover:opacity-90 transition-opacity">
                        <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
                          <Lock size={14} />
                        </div>
                        <span className="text-[10px] text-white font-bold tracking-wider uppercase">Sắp ra mắt</span>
                      </div>
                    )}
                  </div>

                  {/* Card Content */}
                  <div className="p-4 flex flex-col justify-between flex-grow">
                    <div>
                      <h3 className="font-bold text-slate-800 text-sm mb-1 group-hover:text-indigo-600 transition-colors">
                        {temp.name}
                      </h3>
                    </div>

                    {/* Button inside card */}
                    {temp.comingSoon ? (
                      <button 
                        className="mt-4 w-full bg-slate-200 text-slate-500 font-semibold py-2 px-4 rounded-xl text-xs cursor-not-allowed flex items-center justify-center gap-1"
                        disabled
                      >
                        <Lock size={12} /> Khóa
                      </button>
                    ) : (
                      <button 
                        className="mt-4 w-full bg-indigo-600 text-white font-semibold py-2 px-4 rounded-xl text-xs hover:bg-indigo-700 transition-colors shadow-sm shadow-indigo-100 flex items-center justify-center gap-1"
                      >
                        Chọn mẫu này
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )}

      {/* ══ TOOLBAR ══ */}
      <header style={{ flexShrink: 0, height: '52px', background: 'white', borderBottom: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 16px', boxShadow: '0 1px 3px rgba(0,0,0,0.06)', zIndex: 40 }}>
        {/* Brand */}
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center shadow-sm" style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}>
            <SlidersHorizontal size={14} className="text-white" />
          </div>
          <div>
            <div className="text-sm font-bold text-slate-800 leading-none tracking-tight">Landing Page Builder</div>
            <div className="text-slate-400 leading-none mt-0.5" style={{ fontSize: '10px' }}>Live Preview Mode</div>
          </div>
        </div>

        {/* View Switcher & Template selector */}
        <div className="flex items-center gap-2">
          {/* Change template button */}
          <button
            onClick={() => setShowTemplateSelector(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:text-slate-800 hover:bg-slate-100 transition-all duration-150 cursor-pointer border border-slate-200"
          >
            <LayoutGrid size={13} className="text-slate-500" />
            <span>Mẫu giao diện</span>
          </button>

          <div className="flex items-center gap-1 rounded-lg p-1" style={{ background: '#f1f5f9' }}>
            {([
              { key: 'form' as const, icon: Edit3, label: 'Form' },
              { key: 'both' as const, icon: SlidersHorizontal, label: 'Split' },
              { key: 'preview' as const, icon: Eye, label: 'Preview' },
            ]).map(({ key, icon: Icon, label }) => (
              <button
                key={key}
                onClick={() => setActiveView(key)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all duration-150 cursor-pointer ${
                  activeView === key
                    ? 'bg-white text-slate-800 shadow-sm'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                <Icon size={13} />
                <span className="hidden sm:inline">{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Preview scale + live indicator */}
        <div className="flex items-center gap-2">
          {/* Complete button */}
          <button
            onClick={() => setIsFullscreenPreview(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 rounded-lg text-xs font-semibold shadow-sm transition-all duration-150 cursor-pointer"
          >
            <Check size={13} strokeWidth={2.5} />
            <span>Hoàn thành</span>
          </button>

          <div style={{ width: '1px', height: '24px', background: '#cbd5e1' }} />

          <div className="flex items-center gap-1 rounded-lg p-1" style={{ background: '#f1f5f9' }}>
            <button
              onClick={() => setPreviewScale('desktop')}
              className={`p-1.5 rounded-md transition-all duration-150 cursor-pointer ${previewScale === 'desktop' ? 'bg-white text-slate-700 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
              title="Desktop preview"
            >
              <Monitor size={13} />
            </button>
            <button
              onClick={() => setPreviewScale('mobile')}
              className={`p-1.5 rounded-md transition-all duration-150 cursor-pointer ${previewScale === 'mobile' ? 'bg-white text-slate-700 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
              title="Mobile preview"
            >
              <Smartphone size={13} />
            </button>
          </div>
          <div style={{ width: '1px', height: '24px', background: '#cbd5e1' }} />
          <div className="flex items-center gap-1.5 pr-1">
            <div className="w-2 h-2 rounded-full bg-emerald-400" style={{ animation: 'pulse 2s infinite' }} />
            <span className="font-semibold text-slate-500" style={{ fontSize: '10px' }}>Live</span>
          </div>
        </div>
      </header>

      {/* ══ MAIN AREA ══ */}
      <main style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>

        {/* ── FORM PANEL ── */}
        {(activeView === 'both' || activeView === 'form') && (
          <div style={{
            width: activeView === 'both' ? '38%' : '100%',
            flexShrink: 0,
            display: 'flex',
            flexDirection: 'column',
            background: '#f1f5f9',
            borderRight: '1px solid #e2e8f0',
            transition: 'width 0.3s ease',
          }}>
            {/* Panel header */}
            <div style={{ flexShrink: 0, padding: '8px 16px', background: 'white', borderBottom: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div className="flex items-center gap-2">
                <Edit3 size={13} className="text-slate-400" />
                <span className="text-xs font-semibold text-slate-600">Chỉnh sửa nội dung</span>
              </div>
              <span className="text-slate-400" style={{ fontSize: '10px' }}>Cuộn để xem thêm ↓</span>
            </div>
            {/* Scrollable form */}
            <div className="form-scroll" style={{ flex: 1, overflowY: 'auto', padding: '12px' }}>
              <FormComponent formData={formData} onChange={handleFormChange} />
            </div>
          </div>
        )}

        {/* ── PREVIEW PANEL ── */}
        {(activeView === 'both' || activeView === 'preview') && (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: '#e2e8f0', overflow: 'hidden' }}>
            {/* Preview header */}
            <div style={{ flexShrink: 0, padding: '8px 16px', background: '#e2e8f0', borderBottom: '1px solid #cbd5e1', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div className="flex items-center gap-2">
                <Eye size={13} className="text-slate-500" />
                <span className="text-xs font-semibold text-slate-500">Preview thời gian thực</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              </div>
            </div>

            {/* Preview viewport */}
            <div className="preview-scroll" style={{ flex: 1, overflowY: 'auto', padding: '16px', display: 'flex', justifyContent: 'center' }}>
              {previewScale === 'desktop' ? (
                /* Desktop browser frame */
                <div style={{ width: '100%', maxWidth: '1140px', display: 'flex', flexDirection: 'column', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.2)', border: '1px solid #cbd5e1' }}>
                  {/* Browser chrome */}
                  <div style={{ flexShrink: 0, background: '#7a7a7a', borderBottom: '1px solid #e2e8f0', padding: '10px 16px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                      <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                    </div>
                    <div style={{ flex: 1, background: 'white', borderRadius: '6px', border: '1px solid #e2e8f0', padding: '4px 12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
                      <span className="text-slate-400 truncate" style={{ fontSize: '10px' }}>https://your-landing-page.vn</span>
                    </div>
                  </div>
                  {/* Page */}
                  <div style={{ background: 'white', minHeight: '600px', overflowY: 'auto' }} className="preview-scroll">
                    <PreviewComponent formData={formData} templateId={selectedTemplate} />
                  </div>
                </div>
              ) : (
                /* Mobile phone frame */
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', transform: 'scale(0.85)', transformOrigin: 'top center' }}>
                  <div style={{ position: 'relative', background: '#1e293b', borderRadius: '40px', padding: '8px', boxShadow: '0 30px 80px rgba(0,0,0,0.35)', width: '375px' }}>
                    <div style={{ position: 'absolute', top: '8px', left: '50%', transform: 'translateX(-50%)', width: '80px', height: '20px', background: '#0f172a', borderRadius: '10px', zIndex: 10 }} />
                    <div style={{ borderRadius: '32px', overflow: 'hidden', background: 'white', height: '760px' }}>
                      <div style={{ height: '100%', overflowY: 'auto' }} className="preview-scroll">
                        <PreviewComponent formData={formData} isMobile={true} templateId={selectedTemplate} />
                      </div>
                    </div>
                    <div style={{ marginTop: '8px', display: 'flex', justifyContent: 'center' }}>
                      <div style={{ width: '96px', height: '4px', borderRadius: '2px', background: '#334155' }} />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
