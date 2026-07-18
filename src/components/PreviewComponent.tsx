import { useState } from 'react';
import {
  Zap, Shield, BarChart2, Users, Building2, Rocket,
  Store, Star, Globe, Heart, Briefcase, Award, Lightbulb, Target,
  Phone, Mail, MapPin, Check, ArrowRight, ChevronRight, Menu, X,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { LandingPageData } from '../initialData';

// ─── Icon Registry ─────────────────────────────────────────────────────────────
const ICON_MAP: Record<string, LucideIcon> = {
  Zap, Shield, BarChart2, Users, Building2, Rocket,
  Store, Star, Globe, Heart, Briefcase, Award, Lightbulb, Target, Check,
};
function DI({ name, size = 18, style, className }: { name: string; size?: number; style?: React.CSSProperties; className?: string }) {
  const Icon = ICON_MAP[name] ?? Zap;
  return <Icon size={size} style={style} className={className} />;
}

// ─── Wireframe image box (matches design exactly) ──────────────────────────────
function WFImg({ label = '[HÌNH MINH HỌA]', altLabel, height = 220 }: {
  label?: string; altLabel?: string; height?: number;
}) {
  return (
    <div style={{ height }}>
      <div
        className="w-full h-full flex flex-col items-center justify-center gap-2"
        style={{
          background: '#f8f9fa',
          backgroundImage: 'repeating-linear-gradient(-45deg,transparent,transparent 6px,rgba(0,0,0,0.04) 6px,rgba(0,0,0,0.04) 7px)',
          border: '1px solid #d1d5db',
        }}
      >
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <rect x="1" y="1" width="30" height="30" rx="2" stroke="#9ca3af" strokeWidth="1" strokeDasharray="4 3"/>
          <path d="M7 24L13 16l3.5 4.5 3.5-4.5 5 8" stroke="#9ca3af" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
          <circle cx="10.5" cy="11.5" r="2.5" stroke="#9ca3af" strokeWidth="1.2"/>
        </svg>
        <span style={{ fontSize: '10px', color: '#9ca3af', fontWeight: 500, letterSpacing: '0.05em' }}>{label}</span>
      </div>
      {altLabel !== undefined && (
        <p style={{ fontSize: '10px', color: '#9ca3af', textAlign: 'center', marginTop: '4px' }}>[{altLabel || 'Alt ảnh'}]</p>
      )}
    </div>
  );
}

// ─── LogoBlock: renders in navbar and footer ──────────────────────────────────
function LogoBlock({ logo, size = 'sm', templateId = 1, themeColor = '#111827' }: { logo: { image: string | null; name: string }; size?: 'sm' | 'md'; templateId?: number; themeColor?: string }) {
  const h = size === 'md' ? 28 : 22;
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      {logo.image ? (
        <img src={logo.image} alt={logo.name} style={{ height: h, maxWidth: 100, objectFit: 'contain' }} />
      ) : templateId === 2 ? (
        <div style={{ height: h + 10, padding: '0 16px', border: `1px solid ${themeColor}`, background: 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontSize: size === 'md' ? 14 : 12, fontWeight: 700, color: themeColor, letterSpacing: '-0.3px', textTransform: 'uppercase' }}>
            {logo.name || 'LOGO'}
          </span>
        </div>
      ) : (
        <div style={{ height: h, padding: '0 6px', border: '1px solid #d1d5db', background: '#f8f9fa', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
            <rect width="14" height="10" fill="#e5e7eb"/>
            <path d="M3 8L5.5 4l2.5 3 2-2.5L12 8" stroke="#9ca3af" strokeWidth="0.9"/>
          </svg>
        </div>
      )}
      {!logo.image && templateId !== 2 && (
        <span style={{ fontSize: size === 'md' ? 14 : 12, fontWeight: 700, color: '#111827', letterSpacing: '-0.3px' }}>
          {logo.name || 'LOGO'}
        </span>
      )}
    </div>
  );
}

// ─── PreviewComponent ──────────────────────────────────────────────────────────
export function PreviewComponent({ formData, isMobile = false, templateId = 1 }: { formData: LandingPageData; isMobile?: boolean; templateId?: number }) {
  const { navbar, hero, features, advantages, targets, whyUs, footer, themeColor } = formData;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const getThemeColors = (hex?: string) => {
    const defaultColor = '#111827';
    const cleanHex = (hex || defaultColor).trim().replace('#', '');
    let r = 17, g = 24, b = 39;
    if (cleanHex.length === 3) {
      r = parseInt(cleanHex[0] + cleanHex[0], 16);
      g = parseInt(cleanHex[1] + cleanHex[1], 16);
      b = parseInt(cleanHex[2] + cleanHex[2], 16);
    } else if (cleanHex.length === 6) {
      r = parseInt(cleanHex.substring(0, 2), 16);
      g = parseInt(cleanHex.substring(2, 4), 16);
      b = parseInt(cleanHex.substring(4, 6), 16);
    }
    return {
      main: `rgb(${r}, ${g}, ${b})`,
      light: `rgba(${r}, ${g}, ${b}, 0.08)`,
      border: `rgba(${r}, ${g}, ${b}, 0.15)`,
      darkBg: `rgb(${Math.round(r * 0.12)}, ${Math.round(g * 0.12)}, ${Math.round(b * 0.12)})`,
      text: `rgb(${r}, ${g}, ${b})`,
      textOnDark: ((r * 299 + g * 587 + b * 114) / 1000) < 60 ? '#ffffff' : `rgb(${r}, ${g}, ${b})`,
    };
  };

  const colors = getThemeColors(themeColor);

  const s = {
    page: { fontFamily: "'Inter', system-ui, sans-serif", background: '#fff', minHeight: '100%', color: '#111827', fontSize: 15 } as React.CSSProperties,
    maxW: { maxWidth: 1140, margin: '0 auto', padding: '0 32px' } as React.CSSProperties,
    borderT: { borderTop: '1px solid #e5e7eb' } as React.CSSProperties,
    sectionPY: { padding: '48px 0' } as React.CSSProperties,
    h2: { fontSize: isMobile ? 22 : 28, fontWeight: 800, color: colors.main, lineHeight: 1.25, margin: '0 0 12px', letterSpacing: '-0.02em' } as React.CSSProperties,
    h3: { fontSize: isMobile ? 14 : 16, fontWeight: 700, color: colors.main, margin: '0 0 6px', lineHeight: 1.4 } as React.CSSProperties,
    body: { fontSize: isMobile ? 12.5 : 14, color: '#4b5563', lineHeight: 1.65 } as React.CSSProperties,
    small: { fontSize: isMobile ? 10.5 : 12, color: '#9ca3af' } as React.CSSProperties,
  };

  return (
    <div style={s.page}>

      {/* ══════════════ NAVBAR ══════════════ */}
      <header style={{ borderBottom: '1px solid #e5e7eb', background: '#fff', position: 'sticky', top: 0, zIndex: 50 }}>
        <div className={isMobile ? "flex items-center justify-between h-[52px] px-4" : "max-w-[1140px] mx-auto px-4 sm:px-6 md:px-8 flex items-center justify-between h-[52px]"}>
          {/* Logo */}
          <LogoBlock logo={footer.logo} templateId={templateId} themeColor={themeColor} />
          {/* Nav */}
          <nav className={isMobile ? "hidden" : "hidden md:flex items-center gap-5"}>
            {(navbar.menuItems || ['Trang chủ', 'Giải pháp', 'Dịch vụ', 'Khách hàng', 'Về chúng tôi', 'Tin tức']).map(n => (
              <span key={n} style={{ fontSize: 11, color: '#6b7280', cursor: 'pointer' }}>{n}</span>
            ))}
          </nav>
          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-2">
            <button style={templateId === 2 ? {
              fontSize: 11,
              fontWeight: 600,
              padding: '6px 14px',
              background: '#fff',
              color: colors.main,
              border: `1px solid ${colors.main}`,
              borderRadius: 0,
              cursor: 'pointer'
            } : {
              fontSize: 11,
              fontWeight: 600,
              padding: '6px 14px',
              background: colors.main,
              color: '#fff',
              border: 'none',
              cursor: 'pointer'
            }}>
              {navbar.ctaText || 'Nhận tư vấn'}
            </button>
            {isMobile && (
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-1.5 text-slate-600 hover:text-slate-900 border border-slate-200 rounded-md hover:bg-slate-50 transition-colors cursor-pointer flex items-center justify-center"
              >
                {mobileMenuOpen ? <X size={14} /> : <Menu size={14} />}
              </button>
            )}
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMobile && mobileMenuOpen && (
          <div className="border-t border-slate-100 bg-white shadow-lg py-3 px-4 flex flex-col gap-3">
            {(navbar.menuItems || ['Trang chủ', 'Giải pháp', 'Dịch vụ', 'Khách hàng', 'Về chúng tôi', 'Tin tức']).map(n => (
              <span 
                key={n} 
                onClick={() => setMobileMenuOpen(false)}
                className="text-xs font-medium text-slate-700 hover:text-indigo-600 transition-colors cursor-pointer py-1.5 border-b border-slate-50 last:border-b-0"
              >
                {n}
              </span>
            ))}
          </div>
        )}

        {/* Breadcrumb */}
        <div className={isMobile ? "flex items-center gap-1 overflow-x-auto whitespace-nowrap scrollbar-none py-1.5 px-4 border-t border-slate-100" : "max-w-[1140px] mx-auto border-t border-slate-100 py-1.5 px-4 sm:px-6 md:px-8 flex items-center gap-1 overflow-x-auto whitespace-nowrap scrollbar-none"}>
          {(navbar.breadcrumbItems || ['Trang chủ', 'Giải pháp', 'Chi tiết giải pháp']).map((b, i) => (
            <span key={i} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              {i > 0 && <ChevronRight size={11} color="#9ca3af" />}
              <span style={{ fontSize: 10, color: i === 2 ? '#6b7280' : '#9ca3af' }}>{b}</span>
            </span>
          ))}
        </div>
      </header>

      {/* ══════════════ HERO ══════════════ */}
      {templateId === 2 ? (
        <section className={isMobile ? "py-6 bg-white border-b border-slate-200" : "py-8 md:py-12 bg-white border-b border-slate-200"}>
          <div className={isMobile ? "grid grid-cols-1 gap-6 px-4" : "max-w-[1140px] mx-auto px-4 sm:px-6 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center"}>
            {/* Left */}
            <div className={isMobile ? "order-2" : "order-2 md:order-1"}>
              <p style={{ fontSize: 10, fontWeight: 600, color: colors.main, letterSpacing: '0.1em', marginBottom: 10 }}>
                {hero.badge || 'GIẢI PHÁP AI & TỰ ĐỘNG HOÁ'}
              </p>
              <h1 className={isMobile ? "text-2xl font-extrabold leading-tight mb-3 tracking-tight" : "text-3xl sm:text-4xl md:text-[38px] font-extrabold leading-tight mb-4 tracking-tight"} style={{ color: colors.main }}>
                {hero.title || 'H1 — TÊN GIẢI PHÁP + GIÁ TRỊ CHÍNH'}
              </h1>
              <p style={{ ...s.body, marginBottom: 20 }}>
                {hero.description || 'Mô tả ngắn gọn về giải pháp, tối đa 2-3 dòng giải thích lợi ích chính.'}
              </p>
              <div className="flex flex-wrap gap-2.5">
                <button style={{ fontSize: 12, fontWeight: 600, padding: '9px 18px', background: colors.main, color: '#fff', border: 'none', cursor: 'pointer', borderRadius: 0 }}>
                  {hero.ctaText1 || 'Nhận tư vấn'}
                </button>
                <button style={{ fontSize: 12, fontWeight: 500, padding: '9px 18px', background: '#fff', color: colors.main, border: `1px solid ${colors.main}`, cursor: 'pointer', borderRadius: 0 }}>
                  {hero.ctaText2 || 'Tìm hiểu giải pháp'}
                </button>
              </div>
            </div>
            {/* Right - image */}
            <div className={isMobile ? "order-1" : "order-1 md:order-2"}>
              {hero.mainImage ? (
                <img src={hero.mainImage} alt={hero.altText} className={isMobile ? "w-full h-56 object-cover border border-slate-200" : "w-full h-[320px] object-cover border border-slate-200"} />
              ) : (
                <div className="border border-slate-200">
                  <WFImg label="ẢNH MINH HỌA CHÍNH" altLabel={hero.altText || 'Alt ảnh'} height={isMobile ? 220 : 320} />
                </div>
              )}
            </div>
          </div>
        </section>
      ) : (
        <section className={isMobile ? "py-6 bg-white border-b border-slate-200" : "py-8 md:py-12 bg-white border-b border-slate-200"}>
          <div className={isMobile ? "grid grid-cols-1 gap-6 px-4" : "max-w-[1140px] mx-auto px-4 sm:px-6 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center"}>
            {/* Left */}
            <div className={isMobile ? "order-2" : "order-2 md:order-1"}>
              <p style={{ fontSize: 10, fontWeight: 600, color: colors.main, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 10 }}>
                {hero.badge || 'GIẢI PHÁP AI & TỰ ĐỘNG HOÁ'}
              </p>
              <h1 className={isMobile ? "text-2xl font-extrabold leading-tight mb-3 tracking-tight" : "text-3xl sm:text-4xl md:text-[38px] font-extrabold leading-tight mb-4 tracking-tight"} style={{ color: colors.main }}>
                {hero.title || 'H1 — [TÊN GIẢI PHÁP + GIÁ TRỊ CHÍNH]'}
              </h1>
              <p style={{ ...s.body, marginBottom: 20 }}>
                {hero.description || 'Mô tả ngắn gọn về giải pháp, tối đa 2-3 dòng giải thích lợi ích chính.'}
              </p>
              <div className="flex flex-wrap gap-2.5 mb-6">
                <button style={{ fontSize: 12, fontWeight: 600, padding: '9px 18px', background: colors.main, color: '#fff', border: 'none', cursor: 'pointer' }}>
                  {hero.ctaText1 || 'Nhận tư vấn'}
                </button>
                <button style={{ fontSize: 12, fontWeight: 500, padding: '9px 18px', background: '#fff', color: colors.main, border: `1px solid ${colors.main}`, cursor: 'pointer' }}>
                  {hero.ctaText2 || 'Tìm hiểu giải pháp'}
                </button>
              </div>
            </div>
            {/* Right - image */}
            <div className={isMobile ? "order-1" : "order-1 md:order-2"}>
              {hero.mainImage ? (
                <img src={hero.mainImage} alt={hero.altText} className={isMobile ? "w-full h-56 object-cover border border-slate-200" : "w-full h-[320px] object-cover border border-slate-200"} />
              ) : (
                <div className="border border-slate-200">
                  <WFImg label="[ẢNH MINH HỌA CHÍNH]" altLabel={hero.altText || 'Alt ảnh'} height={isMobile ? 220 : 320} />
                </div>
              )}
            </div>
          </div>
          {/* Trust badges row */}
          <div className={isMobile ? "grid grid-cols-1 gap-2.5 mt-5 pt-4 border-t border-slate-200 px-4" : "max-w-[1140px] mx-auto px-4 sm:px-6 md:px-8 mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-5 border-t border-slate-200"}>
            {(hero.trustBadges ?? ['Triển khai nhanh, Hiệu quả thực tế', 'An toàn dữ liệu, bảo mật cao', 'Đòng hành và hỗ trợ dài hạn']).map((item) => (
              <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Check size={14} color={colors.main} strokeWidth={2.5} />
                <span style={{ fontSize: 11, color: '#374151', fontWeight: 500 }}>{item}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ══════════════ FEATURES ══════════════ */}
      {templateId === 2 ? (
        <section className={isMobile ? "py-6 bg-slate-50 border-b border-slate-200" : "py-8 md:py-12 bg-slate-50 border-b border-slate-200"}>
          <div className={isMobile ? "px-4" : "max-w-[1140px] mx-auto px-4 sm:px-6 md:px-8"}>
            <h2 style={{ ...s.h2, textAlign: 'center', textTransform: 'uppercase' }}>{features.title || 'TÍNH NĂNG CHÍNH'}</h2>
            <p style={{ ...s.body, textAlign: 'center', marginBottom: isMobile ? 24 : 32 }}>
              {features.description || 'Bốn tính năng cốt lõi giúp doanh nghiệp vận hành thông minh và hiệu quả hơn.'}
            </p>
            <div className={isMobile ? "grid grid-cols-1 gap-4" : "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4"}>
              {features.list.map((f, i) => (
                <div key={i} className="bg-white p-5 border border-slate-200 flex flex-col" style={{ borderRadius: 0 }}>
                  <div className="w-12 h-12 mb-4 flex items-center justify-center" style={{ border: '1px solid ' + colors.border, backgroundColor: colors.light, color: colors.main }}>
                    <DI name={f.icon} size={18} />
                  </div>
                  <h3 style={s.h3}>{f.title || `H3 — Tên tính năng ${i + 1}`}</h3>
                  <p style={s.body}>{f.description || 'Mô tả tính năng ngắn gọn, tối đa 2-3 dòng. Dễ sử dụng và linh hoạt tuỳ chỉnh.'}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : (
        <section className={isMobile ? "py-6 bg-slate-50 border-b border-slate-200" : "py-8 md:py-12 bg-slate-50 border-b border-slate-200"}>
          <div className={isMobile ? "px-4" : "max-w-[1140px] mx-auto px-4 sm:px-6 md:px-8"}>
            <h2 style={{ ...s.h2, textAlign: 'center' }}>{features.title || 'Tính năng chính'}</h2>
            <p style={{ ...s.body, textAlign: 'center', marginBottom: isMobile ? 24 : 32 }}>
              {features.description || 'Bốn tính năng cốt lõi giúp doanh nghiệp vận hành thông minh và hiệu quả hơn.'}
            </p>
            <div className={isMobile ? "grid grid-cols-1 gap-4" : "grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-px bg-slate-200 sm:border sm:border-slate-200 rounded-xl overflow-hidden"}>
              {features.list.map((f, i) => (
                <div key={i} className={isMobile ? "bg-white p-5 border border-slate-100 rounded-xl shadow-sm" : "bg-white p-6 sm:p-7"}>
                  <div style={{
                    width: 36, height: 36, border: '1px solid ' + colors.border,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    marginBottom: 10, color: colors.main, background: colors.light,
                  }} className="flex items-center justify-center">
                    <DI name={f.icon} size={16} />
                  </div>
                  <h3 style={s.h3}>{f.title || `H3 — [Tên tính năng ${i + 1}]`}</h3>
                  <p style={s.body}>{f.description || 'Mô tả tính năng ngắn gọn, tối đa 2-3 dòng. Dễ sử dụng và linh hoạt tuỳ chỉnh.'}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ══════════════ ADVANTAGES ══════════════ */}
      {templateId === 2 ? (
        <section className={isMobile ? "py-6 bg-white border-b border-slate-200" : "py-8 md:py-12 bg-white border-b border-slate-200"}>
          <div className={isMobile ? "grid grid-cols-1 gap-6 px-4" : "max-w-[1140px] mx-auto px-4 sm:px-6 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12"}>
            {/* Left: title + desc + image */}
            <div>
              <h2 style={{ ...s.h2, textTransform: 'uppercase' }}>{advantages.title || 'ƯU ĐIỂM NỔI BẬT'}</h2>
              <p style={{ ...s.body, marginBottom: isMobile ? 16 : 24 }}>
                {advantages.description || 'Tối ưu hiệu quả, giảm chi phí và nâng cao năng lực cạnh tranh.'}
              </p>
              {advantages.mainImage ? (
                <img src={advantages.mainImage} alt="Ưu điểm" className={isMobile ? "w-full h-52 object-cover border border-slate-200" : "w-full h-[260px] object-cover border border-slate-200"} />
              ) : (
                <div className="border border-slate-200">
                  <WFImg label="Hình minh họa ưu điểm" height={isMobile ? 200 : 260} />
                </div>
              )}
            </div>
            {/* Right: checklist in 2x2 grid */}
            <div className={isMobile ? "grid grid-cols-1 gap-6" : "grid grid-cols-1 sm:grid-cols-2 gap-6"}>
              {advantages.list.map((a, i) => (
                <div key={i} className="flex flex-col gap-3">
                  <div className="w-8 h-8 flex items-center justify-center" style={{ border: '1px solid ' + colors.border, backgroundColor: colors.light, color: colors.main }}>
                    <DI name={a.icon || 'Check'} size={14} />
                  </div>
                  <div>
                    <h3 style={s.h3}>{a.title || `H3 — Ưu điểm ${i + 1}`}</h3>
                    <p style={s.body}>{a.description || 'Mô tả ngắn gọn về ưu điểm. Mang lại giá trị rõ ràng cho doanh nghiệp.'}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : (
        <section className={isMobile ? "py-6 bg-white border-b border-slate-200" : "py-8 md:py-12 bg-white border-b border-slate-200"}>
          <div className={isMobile ? "grid grid-cols-1 gap-6 px-4" : "max-w-[1140px] mx-auto px-4 sm:px-6 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12"}>
            {/* Left: title + desc + image */}
            <div>
              <h2 style={s.h2}>{advantages.title || 'Ưu điểm nổi bật'}</h2>
              <p style={{ ...s.body, marginBottom: isMobile ? 16 : 24 }}>
                {advantages.description || 'Tối ưu hiệu quả, giảm chi phí và nâng cao năng lực cạnh tranh.'}
              </p>
              {advantages.mainImage ? (
                <img src={advantages.mainImage} alt="Ưu điểm" className={isMobile ? "w-full h-52 object-cover border border-slate-200" : "w-full h-[260px] object-cover border border-slate-200"} />
              ) : (
                <div className="border border-slate-200">
                  <WFImg label="[HÌNH MINH HỌA ƯU ĐIỂM]" altLabel="Alt ảnh" height={isMobile ? 200 : 260} />
                </div>
              )}
            </div>
            {/* Right: checklist */}
            <div className="flex flex-col gap-4">
              {advantages.list.map((a, i) => (
                <div key={i} className="flex gap-3 pb-4 border-b border-slate-100 last:border-b-0">
                  <div style={{ width: 20, height: 20, border: `1px solid ${colors.main}`, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1, backgroundColor: colors.light }}>
                    <DI name={a.icon || 'Check'} size={10} style={{ color: colors.main }} />
                  </div>
                  <div>
                    <h3 style={s.h3}>{a.title || `H3 — [Ưu điểm ${i + 1}]`}</h3>
                    <p style={s.body}>{a.description || 'Mô tả ngắn gọn về ưu điểm. Mang lại giá trị rõ ràng cho doanh nghiệp.'}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ══════════════ TARGETS ══════════════ */}
      {templateId === 2 ? (
        <section className={isMobile ? "py-6 bg-slate-50 border-b border-slate-200" : "py-8 md:py-12 bg-slate-50 border-b border-slate-200"}>
          <div className={isMobile ? "px-4" : "max-w-[1140px] mx-auto px-4 sm:px-6 md:px-8"}>
            <div className="text-center mb-6 sm:mb-8">
              <p style={{ fontSize: 10, fontWeight: 600, color: '#6b7280', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 6 }}>
                {targets.title || 'ĐỐI TƯỢNG KHÁCH HÀNG'}
              </p>
              <h2 style={{ ...s.h2, margin: 0 }}>
                {targets.description || 'Giải pháp phù hợp với ai?'}
              </h2>
            </div>
            <div className={isMobile ? "grid grid-cols-1 gap-6" : "grid grid-cols-1 md:grid-cols-3 gap-6"}>
              {targets.list.map((t, i) => (
                <div key={i} className="border border-slate-200 p-4 bg-white flex gap-4 items-center" style={{ borderRadius: 0 }}>
                  <div className="w-[72px] h-[72px] flex-shrink-0 flex items-center justify-center" style={{ border: '1px solid ' + colors.border, backgroundColor: colors.light, color: colors.main }}>
                    <DI name={t.icon} size={28} />
                  </div>
                  <div className="flex-1">
                    <h3 style={{ ...s.h3, marginBottom: 4, fontWeight: 700 }}>{t.title || `H3 — Nhóm khách hàng ${i + 1}`}</h3>
                    <p style={{ ...s.body, fontSize: 11, color: '#4b5563', lineHeight: 1.5, margin: 0 }}>{t.description || 'Mô tả ngắn về nhóm khách hàng này.'}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : (
        <section className={isMobile ? "py-6 bg-slate-50 border-b border-slate-200" : "py-8 md:py-12 bg-slate-50 border-b border-slate-200"}>
          <div className={isMobile ? "px-4" : "max-w-[1140px] mx-auto px-4 sm:px-6 md:px-8"}>
            <h2 style={{ ...s.h2, textAlign: 'center' }}>{targets.title || 'Giải pháp phù hợp với ai?'}</h2>
            <p style={{ ...s.body, textAlign: 'center', marginBottom: isMobile ? 24 : 32 }}>
              {targets.description || 'Thiết kế linh hoạt, đáp ứng nhu cầu của nhiều lĩnh vực và mô hình doanh nghiệp.'}
            </p>
            <div className={isMobile ? "grid grid-cols-1 gap-6" : "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"}>
              {targets.list.map((t, i) => (
                <div key={i} className="border border-slate-200 rounded-xl overflow-hidden bg-white shadow-sm flex flex-col">
                  {/* Icon box top */}
                  <div className="h-24 flex items-center justify-center border-b border-slate-200" style={{ backgroundColor: colors.light, color: colors.main }}>
                    <DI name={t.icon} size={32} />
                  </div>
                  {/* Content */}
                  <div className="p-5 flex-grow flex flex-col justify-between">
                    <div>
                      <h3 style={{ ...s.h3, marginBottom: 6 }}>{t.title || `H3 — [Nhóm khách hàng ${i + 1}]`}</h3>
                      <p style={{ ...s.body, marginBottom: 12 }}>{t.description || 'Mô tả ngắn về nhóm khách hàng này. Nêu rõ nhu cầu và giải quyết hiệu quả.'}</p>
                    </div>
                    <span style={{ fontSize: 11, color: colors.main, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 3, cursor: 'pointer' }}>
                      {t.link || 'Tìm hiểu'} <ArrowRight size={11} />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ══════════════ WHY US ══════════════ */}
      {templateId === 2 ? (
        <section className={isMobile ? "py-6 bg-white border-b border-slate-200" : "py-8 md:py-12 bg-white border-b border-slate-200"}>
          <div className={isMobile ? "px-4" : "max-w-[1140px] mx-auto px-4 sm:px-6 md:px-8"}>
            <div className={isMobile ? "border border-slate-200 bg-white flex flex-col overflow-hidden" : "border border-slate-200 bg-white grid grid-cols-1 md:grid-cols-12 overflow-hidden"} style={{ borderRadius: 0 }}>
              {/* Left Column: Title + Description */}
              <div className={isMobile ? "p-6 flex flex-col justify-center bg-white border-b border-slate-200" : "md:col-span-5 p-6 sm:p-8 flex flex-col justify-center bg-white border-b md:border-b-0 md:border-r border-slate-200"}>
                <h2 style={{ ...s.h2, textTransform: 'uppercase', marginBottom: 12 }}>{whyUs.title || 'TẠI SAO CHỌN CHÚNG TÔI?'}</h2>
                <p style={{ ...s.body, margin: 0, color: '#4b5563', lineHeight: 1.6 }}>
                  {whyUs.description || 'Chúng tôi đồng hành cùng doanh nghiệp từ tư vấn đến triển khai và tối ưu liên tục. Đội ngũ giàu kinh nghiệm, công nghệ hiện đại.'}
                </p>
              </div>
              {/* Right Column: Numbered rows with horizontal divide */}
              <div className={isMobile ? "flex flex-col divide-y divide-slate-200" : "md:col-span-7 flex flex-col divide-y divide-slate-200"}>
                {whyUs.list.map((w, i) => (
                  <div key={i} className="flex divide-x divide-slate-200">
                    {/* Left Number */}
                    <div className="w-16 sm:w-20 flex-shrink-0 flex items-center justify-center p-4" style={{ backgroundColor: colors.light }}>
                      <span style={{ fontSize: isMobile ? 24 : 32, fontWeight: 800, color: colors.main, lineHeight: 1 }}>
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </div>
                    {/* Right Content */}
                    <div className="p-5 flex-grow flex flex-col justify-center">
                      <h3 style={{ ...s.h3, marginBottom: 4, fontWeight: 700 }}>{w.title || `H3 — Lý do lựa chọn ${i + 1}`}</h3>
                      <p style={{ ...s.body, fontSize: 11, color: '#4b5563', lineHeight: 1.5, margin: 0 }}>{w.description || 'Mô tả ngắn lý do...'}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className={isMobile ? "py-6 bg-white border-b border-slate-200" : "py-8 md:py-12 bg-white border-b border-slate-200"}>
          <div className={isMobile ? "grid grid-cols-1 gap-6 px-4" : "max-w-[1140px] mx-auto px-4 sm:px-6 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12"}>
            {/* Left: image */}
            <div>
              {whyUs.mainImage ? (
                <img src={whyUs.mainImage} alt="Why us" className={isMobile ? "w-full h-52 object-cover border border-slate-200" : "w-full h-[260px] object-cover border border-slate-200"} />
              ) : (
                <div className="border border-slate-200">
                  <WFImg label="[HÌNH MINH HỌA NĂNG LỰC]" altLabel="Alt ảnh" height={isMobile ? 200 : 260} />
                </div>
              )}
            </div>
            {/* Right: H2 + desc + numbered list */}
            <div>
              <h2 style={s.h2}>{whyUs.title || 'Tại sao chọn chúng tôi?'}</h2>
              <p style={{ ...s.body, marginBottom: isMobile ? 16 : 24 }}>
                {whyUs.description || 'Tóm tắt kinh nghiệm, uy tín và bằng chứng. Cam kết đồng hành cùng doanh nghiệp trên hành trình chuyển đổi số.'}
              </p>
              <div className="flex flex-col">
                {whyUs.list.map((w, i) => (
                  <div key={i} className="flex gap-4 py-4 border-t border-slate-100 first:border-t-0 items-center">
                    <span style={{ fontSize: isMobile ? 24 : 32, fontWeight: 800, color: colors.main, lineHeight: 1, flexShrink: 0, minWidth: isMobile ? 36 : 48 }}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 style={s.h3}>{w.title || `H3 — [Lý do lựa chọn ${i + 1}]`}</h3>
                      <p style={s.body}>{w.description || 'Mô tả ngắn lý do và giá trị mang lại cho khách hàng.'}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ══════════════ CTA BANNER ══════════════ */}
      {templateId === 2 ? (
        <section className={isMobile ? "py-6" : "py-12"} style={{ backgroundColor: colors.light, borderTop: `1px solid ${colors.border}`, borderBottom: `1px solid ${colors.border}` }}>
          <div className={isMobile ? "px-4" : "max-w-[1140px] mx-auto px-4 sm:px-6 md:px-8"}>
            <div className="flex flex-col items-center text-center max-w-2xl mx-auto gap-4">
              <h2 style={{ ...s.h2, textTransform: 'uppercase', marginBottom: 0 }}>
                {footer.ctaTitle ? footer.ctaTitle.toUpperCase() : 'SẴN SÀNG TRẢI NGHIỆM GIẢI PHÁP?'}
              </h2>
              <p style={s.body}>
                {footer.ctaDescription || 'Đăng ký tư vấn miễn phí để khám phá giải pháp phù hợp với doanh nghiệp của bạn.'}
              </p>
              <div className={isMobile ? "flex flex-col gap-2.5 w-full mt-2" : "flex flex-wrap justify-center gap-3 mt-2 w-full sm:w-auto"}>
                <button style={{ fontSize: 12, fontWeight: 600, padding: '10px 20px', background: colors.main, color: '#fff', border: 'none', cursor: 'pointer', borderRadius: 0, width: isMobile ? '100%' : 'auto' }}>
                  {footer.ctaButton1 || 'Đăng ký tư vấn'}
                </button>
                <button style={{ fontSize: 12, fontWeight: 500, padding: '10px 20px', background: '#fff', color: colors.main, border: `1px solid ${colors.main}`, cursor: 'pointer', borderRadius: 0, width: isMobile ? '100%' : 'auto' }}>
                  {footer.ctaButton2 || 'Liên hệ chuyên gia'}
                </button>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className={isMobile ? "py-6 bg-white border-b border-slate-200" : "py-8 md:py-12 bg-white border-b border-slate-200"}>
          <div className={isMobile ? "px-4" : "max-w-[1140px] mx-auto px-4 sm:px-6 md:px-8"}>
            <div className={isMobile ? "border rounded-2xl p-5 flex flex-col gap-5" : "border rounded-2xl p-8 flex flex-row items-center justify-between gap-8"} style={{ backgroundColor: colors.light, borderColor: colors.border }}>
              <div style={{ flex: 1 }}>
                <h2 style={{ ...s.h2, marginBottom: 6 }}>
                  {footer.ctaTitle || 'Sẵn sàng trải nghiệm [Tên giải pháp]?'}
                </h2>
                <p style={s.body}>{footer.ctaDescription || 'Đội ngũ chuyên gia sẵn sàng tư vấn và thiết kế giải pháp phù hợp cho doanh nghiệp của bạn.'}</p>
              </div>
              <div className={isMobile ? "flex flex-col gap-2.5 w-full" : "flex flex-wrap gap-2.5 flex-shrink-0"}>
                <button style={{ fontSize: 12, fontWeight: 600, padding: '10px 20px', background: colors.main, color: '#fff', border: 'none', cursor: 'pointer', borderRadius: '6px', width: isMobile ? '100%' : 'auto' }}>
                  {footer.ctaButton1 || 'Đăng ký tư vấn'}
                </button>
                <button style={{ fontSize: 12, fontWeight: 500, padding: '10px 20px', background: '#fff', color: colors.main, border: `1px solid ${colors.main}`, cursor: 'pointer', borderRadius: '6px', width: isMobile ? '100%' : 'auto' }}>
                  {footer.ctaButton2 || 'Liên hệ chuyên gia'}
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ══════════════ FOOTER ══════════════ */}
      {templateId === 2 ? (
        <footer style={{ borderTop: '1px solid #e5e7eb', background: '#fff' }}>
          <div className={isMobile ? "grid grid-cols-1 gap-8 py-8 px-4" : "max-w-[1140px] mx-auto px-4 sm:px-6 md:px-8 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8"}>
            {/* Col 1: Logo + description */}
            <div>
              <div style={{ marginBottom: 10 }}>
                <LogoBlock logo={footer.logo} size="md" templateId={2} themeColor={themeColor} />
              </div>
              <p style={{ ...s.body, marginBottom: 0 }}>
                {footer.description || 'Chúng tôi cung cấp giải pháp AI & tự động hoá hàng đầu, giúp doanh nghiệp vận hành hiệu quả và bứt phá tăng trưởng.'}
              </p>
            </div>
            {/* Col 2: Giới thiệu */}
            <div>
              <p style={{ fontSize: 11, fontWeight: 700, color: '#111827', marginBottom: 12, textTransform: 'uppercase' }}>Giới thiệu</p>
              {['Về chúng tôi', 'Tầm nhìn – Sứ mệnh', 'Đội ngũ', 'Tin tức'].map(i => (
                <p key={i} style={{ ...s.body, marginBottom: 6, cursor: 'pointer' }}>{i}</p>
              ))}
            </div>
            {/* Col 3: Giải pháp */}
            <div>
              <p style={{ fontSize: 11, fontWeight: 700, color: '#111827', marginBottom: 12, textTransform: 'uppercase' }}>Giải pháp</p>
              {['Tính năng', 'Lợi ích', 'Quy trình triển khai', 'Tích hợp'].map(i => (
                <p key={i} style={{ ...s.body, marginBottom: 6, cursor: 'pointer' }}>{i}</p>
              ))}
            </div>
            {/* Col 4: Hỗ trợ */}
            <div>
              <p style={{ fontSize: 11, fontWeight: 700, color: '#111827', marginBottom: 12, textTransform: 'uppercase' }}>Hỗ trợ</p>
              {['Tài liệu', 'Câu hỏi thường gặp', 'Chính sách bảo mật', 'Điều khoản sử dụng'].map(i => (
                <p key={i} style={{ ...s.body, marginBottom: 6, cursor: 'pointer' }}>{i}</p>
              ))}
            </div>
            {/* Col 5: Liên hệ */}
            <div>
              <p style={{ fontSize: 11, fontWeight: 700, color: '#111827', marginBottom: 12, textTransform: 'uppercase' }}>Liên hệ</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 6 }}>
                  <MapPin size={11} color="#6b7280" style={{ marginTop: 1, flexShrink: 0 }} />
                  <span style={s.body}>{footer.address || '123 Đường ABC, Quận 1, TP. Hồ Chí Minh'}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 6 }}>
                  <Phone size={11} color="#6b7280" style={{ marginTop: 1, flexShrink: 0 }} />
                  <span style={s.body}>{footer.phone || '0901 234 567'}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 6 }}>
                  <Mail size={11} color="#6b7280" style={{ marginTop: 1, flexShrink: 0 }} />
                  <span style={s.body}>{footer.email || 'info@domain.com'}</span>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-slate-100 py-4 text-center">
            <span style={{ ...s.small, display: 'block' }}>{footer.copyright || '© 2024. Tất cả quyền được bảo lưu.'}</span>
          </div>
        </footer>
      ) : (
        <footer style={{ borderTop: '1px solid #e5e7eb', background: '#fff' }}>
          <div className={isMobile ? "grid grid-cols-1 gap-8 py-8 px-4" : "max-w-[1140px] mx-auto px-4 sm:px-6 md:px-8 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8"}>
            {/* Col 1: Logo + description */}
            <div>
              <div style={{ marginBottom: 10 }}>
                <LogoBlock logo={footer.logo} size="md" themeColor={themeColor} />
              </div>
              <p style={{ ...s.body, marginBottom: 0 }}>
                {footer.description || 'Chúng tôi cung cấp giải pháp AI & tự động hoá hàng đầu, giúp doanh nghiệp vận hành hiệu quả và bứt phá tăng trưởng.'}
              </p>
            </div>
            {/* Col 2: Giải pháp */}
            <div>
              <p style={{ fontSize: 11, fontWeight: 700, color: '#111827', marginBottom: 12 }}>Giải pháp</p>
              {['Tính năng tổng quan', 'Nhóm khách hàng', 'Tích hợp & kết nối', 'Bảng giá & gói dịch vụ'].map(i => (
                <p key={i} style={{ ...s.body, marginBottom: 6, cursor: 'pointer' }}>{i}</p>
              ))}
            </div>
            {/* Col 3: Về chúng tôi */}
            <div>
              <p style={{ fontSize: 11, fontWeight: 700, color: '#111827', marginBottom: 12 }}>Về chúng tôi</p>
              {['Giới thiệu', 'Blog', 'Đội ngũ', 'Tác đối tác'].map(i => (
                <p key={i} style={{ ...s.body, marginBottom: 6, cursor: 'pointer' }}>{i}</p>
              ))}
            </div>
            {/* Col 4: Tài nguyên */}
            <div>
              <p style={{ fontSize: 11, fontWeight: 700, color: '#111827', marginBottom: 12 }}>Tài nguyên</p>
              {['Tin tức', 'Blog', 'Tài liệu', 'Tư vấn'].map(i => (
                <p key={i} style={{ ...s.body, marginBottom: 6, cursor: 'pointer' }}>{i}</p>
              ))}
            </div>
            {/* Col 5: Liên hệ */}
            <div>
              <p style={{ fontSize: 11, fontWeight: 700, color: '#111827', marginBottom: 12 }}>Liên hệ</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 6 }}>
                  <Phone size={11} color="#6b7280" style={{ marginTop: 1, flexShrink: 0 }} />
                  <span style={s.body}>{footer.phone || '(+84) 123 456 789'}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 6 }}>
                  <Mail size={11} color="#6b7280" style={{ marginTop: 1, flexShrink: 0 }} />
                  <span style={s.body}>{footer.email || 'info@company.vn'}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 6 }}>
                  <MapPin size={11} color="#6b7280" style={{ marginTop: 1, flexShrink: 0 }} />
                  <span style={s.body}>{footer.address || '123 Đường ABC, Quận 1, TP. Hồ Chí Minh'}</span>
                </div>
              </div>
            </div>
          </div>
          <div className={isMobile ? "flex flex-col gap-3 py-4 px-4 border-t border-slate-100 text-center" : "max-w-[1140px] mx-auto border-t border-slate-100 py-4 px-4 sm:px-6 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400"}>
            <span style={s.small}>{footer.copyright || '© 2024 LOGO. All rights reserved.'}</span>
            <div style={{ display: 'flex', gap: 16, justifyContent: 'center' }}>
              {['Chính sách bảo mật', 'Điều khoản sử dụng'].map(l => (
                <span key={l} style={{ ...s.small, cursor: 'pointer' }}>{l}</span>
              ))}
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}
