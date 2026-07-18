import React, { useState, useCallback } from 'react';
import {
  ChevronDown, ChevronUp, ImagePlus, Trash2,
  Zap, Shield, BarChart2, Users, Building2, Rocket,
  Store, Star, Globe, Heart, Briefcase, Award, Lightbulb, Target,
} from 'lucide-react';
import type { LandingPageData } from '../initialData';

// ─── Icon registry ─────────────────────────────────────────────────────────────
const ICON_OPTIONS = [
  { name: 'Zap', C: Zap }, { name: 'Shield', C: Shield },
  { name: 'BarChart2', C: BarChart2 }, { name: 'Users', C: Users },
  { name: 'Building2', C: Building2 }, { name: 'Rocket', C: Rocket },
  { name: 'Store', C: Store }, { name: 'Star', C: Star },
  { name: 'Globe', C: Globe }, { name: 'Heart', C: Heart },
  { name: 'Briefcase', C: Briefcase }, { name: 'Award', C: Award },
  { name: 'Lightbulb', C: Lightbulb }, { name: 'Target', C: Target },
];

// ─── Accordion ─────────────────────────────────────────────────────────────────
function Accordion({ title, defaultOpen = false, children }: {
  title: string; defaultOpen?: boolean; children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border border-slate-200 rounded-xl overflow-hidden bg-white shadow-sm">
      <button onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-4 py-3 bg-white hover:bg-slate-50 transition-colors cursor-pointer text-left">
        <span className="text-sm font-semibold text-slate-700">{title}</span>
        {open ? <ChevronUp size={15} className="text-slate-400" /> : <ChevronDown size={15} className="text-slate-400" />}
      </button>
      {open && <div className="border-t border-slate-100 px-4 py-4 space-y-3 bg-slate-50">{children}</div>}
    </div>
  );
}

// ─── Field wrapper ─────────────────────────────────────────────────────────────
function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1">
      <label className="text-xs font-semibold text-slate-400 uppercase tracking-wide">{label}</label>
      {children}
    </div>
  );
}

const iCls = 'w-full text-sm px-3 py-2 rounded-lg border border-slate-200 bg-white text-slate-700 placeholder-slate-300 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition-all';
const tCls = iCls + ' resize-none';

// ─── Image upload ──────────────────────────────────────────────────────────────
function ImgUpload({ label, value, onChange, contain = false }: {
  label: string;
  value: string | null;
  onChange: (u: string | null) => void;
  contain?: boolean;
}) {
  return (
    <Field label={label}>
      {value ? (
        <div className="relative rounded-lg overflow-hidden border border-slate-200 bg-slate-100 flex items-center justify-center h-24 p-2">
          <img
            src={value}
            className={`max-w-full max-h-full ${contain ? 'object-contain' : 'object-cover w-full h-full'}`}
          />
          <button onClick={() => onChange(null)}
            className="absolute top-1.5 right-1.5 p-1 rounded bg-white/90 text-red-500 border border-red-100 shadow-sm hover:bg-white cursor-pointer">
            <Trash2 size={12} />
          </button>
        </div>
      ) : (
        <label className="flex flex-col items-center justify-center gap-1 h-20 rounded-lg border-2 border-dashed border-slate-300 cursor-pointer hover:border-indigo-400 hover:bg-indigo-50/30 transition-all group">
          <ImagePlus size={18} className="text-slate-300 group-hover:text-indigo-400" />
          <span className="text-xs text-slate-400 group-hover:text-indigo-500">Chọn ảnh</span>
          <input type="file" accept="image/*" className="hidden"
            onChange={e => { const f = e.target.files?.[0]; if (f) onChange(URL.createObjectURL(f)); }} />
        </label>
      )}
    </Field>
  );
}

// ─── Icon picker ───────────────────────────────────────────────────────────────
function IconPicker({ value, onChange }: { value: string; onChange: (n: string) => void }) {
  return (
    <Field label="Icon">
      <div className="flex flex-wrap gap-1.5">
        {ICON_OPTIONS.map(({ name, C }) => (
          <button key={name} title={name} onClick={() => onChange(name)}
            className={`p-1.5 rounded-lg border transition-all cursor-pointer ${value === name ? 'border-indigo-400 bg-indigo-50 text-indigo-600' : 'border-slate-200 bg-white text-slate-400 hover:border-slate-300'}`}>
            <C size={13} />
          </button>
        ))}
      </div>
    </Field>
  );
}

// ─── Sub-item header ───────────────────────────────────────────────────────────
function ItemHeader({ label, index }: { label: string; index: number }) {
  return (
    <div className="flex items-center gap-2 pt-1">
      <div className="w-4 h-4 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0">
        <span className="font-bold text-indigo-600" style={{ fontSize: '9px' }}>{index + 1}</span>
      </div>
      <span className="text-xs font-semibold text-slate-500">{label}</span>
      <div className="flex-1 h-px bg-slate-200" />
    </div>
  );
}

// ─── FormComponent ─────────────────────────────────────────────────────────────
export function FormComponent({ formData, onChange }: {
  formData: LandingPageData;
  onChange: (d: LandingPageData) => void;
}) {
  const set = useCallback((k: keyof LandingPageData, v: unknown) =>
    onChange({ ...formData, [k]: v }), [formData, onChange]);

  const N = (k: string, v: unknown) => set('navbar', { ...formData.navbar, [k]: v });
  const H = (k: string, v: unknown) => set('hero', { ...formData.hero, [k]: v });
  const F = (k: string, v: unknown) => set('features', { ...formData.features, [k]: v });
  const FI = (i: number, k: string, v: string) => set('features', { ...formData.features, list: formData.features.list.map((f, j) => j === i ? { ...f, [k]: v } : f) });
  const A = (k: string, v: unknown) => set('advantages', { ...formData.advantages, [k]: v });
  const AI = (i: number, k: string, v: string) => set('advantages', { ...formData.advantages, list: formData.advantages.list.map((a, j) => j === i ? { ...a, [k]: v } : a) });
  const T = (k: string, v: unknown) => set('targets', { ...formData.targets, [k]: v });
  const TI = (i: number, k: string, v: string) => set('targets', { ...formData.targets, list: formData.targets.list.map((t, j) => j === i ? { ...t, [k]: v } : t) });
  const W = (k: string, v: unknown) => set('whyUs', { ...formData.whyUs, [k]: v });
  const WI = (i: number, k: string, v: string) => set('whyUs', { ...formData.whyUs, list: formData.whyUs.list.map((w, j) => j === i ? { ...w, [k]: v } : w) });
  const Fo = (k: string, v: string) => set('footer', { ...formData.footer, [k]: v });
  const FoLogo = (k: string, v: string | null) =>
    set('footer', { ...formData.footer, logo: { ...formData.footer.logo, [k]: v } });

  return (
    <div className="space-y-3">
      {/* MÀU SẮC CHỦ ĐẠO */}
      <div className="border border-slate-200 rounded-xl p-4 bg-white shadow-sm space-y-2">
        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Màu sắc chủ đạo (Theme Color)</label>
        <div className="flex flex-wrap items-center gap-3">
          <input
            type="color"
            value={formData.themeColor || '#111827'}
            onChange={e => onChange({ ...formData, themeColor: e.target.value })}
            className="w-10 h-10 border border-slate-200 rounded cursor-pointer"
          />
          <input
            type="text"
            value={formData.themeColor || '#111827'}
            onChange={e => onChange({ ...formData, themeColor: e.target.value })}
            placeholder="#111827"
            className="flex-grow min-w-[100px] text-sm px-3 py-2 rounded-lg border border-slate-200 bg-white text-slate-700 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition-all"
          />
          <div className="flex gap-1.5">
            {['#111827', '#6366f1', '#8b5cf6', '#3b82f6', '#10b981', '#ef4444', '#f59e0b'].map(c => (
              <button
                key={c}
                type="button"
                onClick={() => onChange({ ...formData, themeColor: c })}
                style={{ backgroundColor: c }}
                className="w-5 h-5 rounded-full border border-slate-300 cursor-pointer hover:scale-110 transition-all"
                title={c}
              />
            ))}
          </div>
        </div>
      </div>

      {/* LOGO — hiển thị cả navbar & footer */}
      <Accordion title="Logo thương hiệu" defaultOpen>
        <p className="text-xs text-slate-400 -mt-1 mb-2">
          Thay đổi ở đây → Navbar + Footer tự cập nhật theo
        </p>
        <Field label="Tên thương hiệu">
          <input
            className={iCls}
            value={formData.footer.logo.name}
            onChange={e => FoLogo('name', e.target.value)}
            placeholder="Tên công ty / thương hiệu"
          />
        </Field>
        <ImgUpload
          label="Ảnh Logo (PNG / SVG)"
          value={formData.footer.logo.image}
          onChange={u => FoLogo('image', u)}
          contain={true}
        />
      </Accordion>

      {/* NAVBAR & MENU */}
      <Accordion title="Thanh điều hướng (Navbar)">
        <Field label="Nút CTA Navbar">
          <input
            className={iCls}
            value={formData.navbar.ctaText}
            onChange={e => N('ctaText', e.target.value)}
            placeholder="Ví dụ: Nhận tư vấn"
          />
        </Field>
        <div className="space-y-1">
          <label className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Menu links (6 mục)</label>
          {([0, 1, 2, 3, 4, 5] as const).map(i => (
            <input
              key={i}
              className={iCls}
              value={formData.navbar.menuItems[i]}
              onChange={e => {
                const next = [...formData.navbar.menuItems] as [string, string, string, string, string, string];
                next[i] = e.target.value;
                N('menuItems', next);
              }}
              placeholder={`Menu ${i + 1}...`}
            />
          ))}
        </div>
        <div className="space-y-1 mt-2">
          <label className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Breadcrumb (3 cấp)</label>
          {([0, 1, 2] as const).map(i => (
            <input
              key={i}
              className={iCls}
              value={formData.navbar.breadcrumbItems[i]}
              onChange={e => {
                const next = [...formData.navbar.breadcrumbItems] as [string, string, string];
                next[i] = e.target.value;
                N('breadcrumbItems', next);
              }}
              placeholder={`Breadcrumb ${i + 1}...`}
            />
          ))}
        </div>
      </Accordion>

      {/* HERO */}
      <Accordion title="Hero Section">
        <Field label="Thẻ Badge">
          <input className={iCls} value={formData.hero.badge} onChange={e => H('badge', e.target.value)} placeholder="GIẢI PHÁP AI & TỰ ĐỘNG HOÁ" />
        </Field>
        <Field label="Tiêu đề chính (H1)">
          <textarea className={tCls} rows={2} value={formData.hero.title} onChange={e => H('title', e.target.value)} placeholder="Nhập tiêu đề..." />
        </Field>
        <Field label="Mô tả">
          <textarea className={tCls} rows={3} value={formData.hero.description} onChange={e => H('description', e.target.value)} placeholder="Mô tả ngắn..." />
        </Field>
        <div className="grid grid-cols-2 gap-2">
          <Field label="Nút bấm 1">
            <input className={iCls} value={formData.hero.ctaText1} onChange={e => H('ctaText1', e.target.value)} />
          </Field>
          <Field label="Nút bấm 2">
            <input className={iCls} value={formData.hero.ctaText2} onChange={e => H('ctaText2', e.target.value)} />
          </Field>
        </div>
        <ImgUpload label="Hình minh họa chính" value={formData.hero.mainImage} onChange={u => H('mainImage', u)} />
        <Field label="Alt text (SEO)">
          <input className={iCls} value={formData.hero.altText} onChange={e => H('altText', e.target.value)} placeholder="Mô tả ảnh cho SEO..." />
        </Field>
        <div className="space-y-1">
          <label className="text-xs font-semibold text-slate-400 uppercase tracking-wide">3 Trust Badges ✓</label>
          {([0, 1, 2] as const).map(i => (
            <input
              key={i}
              className={iCls}
              value={formData.hero.trustBadges[i]}
              onChange={e => {
                const next = [...formData.hero.trustBadges] as [string, string, string];
                next[i] = e.target.value;
                H('trustBadges', next);
              }}
              placeholder={`Badge ${i + 1}...`}
            />
          ))}
        </div>
      </Accordion>

      {/* FEATURES */}
      <Accordion title="Tính năng">
        <Field label="Tiêu đề Section">
          <input className={iCls} value={formData.features.title} onChange={e => F('title', e.target.value)} placeholder="Tính năng chính" />
        </Field>
        <Field label="Mô tả Section">
          <textarea className={tCls} rows={2} value={formData.features.description} onChange={e => F('description', e.target.value)} placeholder="Mô tả tính năng..." />
        </Field>
        {formData.features.list.map((f, i) => (
          <div key={i} className="space-y-2 pb-2 border-t border-slate-200 pt-2 mt-2">
            <ItemHeader label={`Tính năng ${i + 1}`} index={i} />
            <IconPicker value={f.icon} onChange={v => FI(i, 'icon', v)} />
            <Field label="Tiêu đề"><input className={iCls} value={f.title} onChange={e => FI(i, 'title', e.target.value)} placeholder={`Tính năng ${i + 1}`} /></Field>
            <Field label="Mô tả"><textarea className={tCls} rows={2} value={f.description} onChange={e => FI(i, 'description', e.target.value)} placeholder="Mô tả ngắn..." /></Field>
          </div>
        ))}
      </Accordion>

      {/* ADVANTAGES */}
      <Accordion title="Ưu điểm">
        <Field label="Tiêu đề Section">
          <input className={iCls} value={formData.advantages.title} onChange={e => A('title', e.target.value)} placeholder="Ưu điểm nổi bật" />
        </Field>
        <Field label="Mô tả tổng quan">
          <textarea className={tCls} rows={2} value={formData.advantages.description} onChange={e => A('description', e.target.value)} placeholder="Mô tả ưu điểm..." />
        </Field>
        <ImgUpload label="Hình minh họa" value={formData.advantages.mainImage} onChange={u => A('mainImage', u)} />
        {formData.advantages.list.map((a, i) => (
          <div key={i} className="space-y-2 pb-2 border-t border-slate-200 pt-2 mt-2">
            <ItemHeader label={`Ưu điểm ${i + 1}`} index={i} />
            <IconPicker value={a.icon || 'Check'} onChange={v => AI(i, 'icon', v)} />
            <Field label="Tiêu đề"><input className={iCls} value={a.title} onChange={e => AI(i, 'title', e.target.value)} placeholder={`Ưu điểm ${i + 1}`} /></Field>
            <Field label="Mô tả"><textarea className={tCls} rows={2} value={a.description} onChange={e => AI(i, 'description', e.target.value)} placeholder="Mô tả ngắn..." /></Field>
          </div>
        ))}
      </Accordion>

      {/* TARGETS */}
      <Accordion title="Đối tượng phù hợp">
        <Field label="Tiêu đề Section">
          <input className={iCls} value={formData.targets.title} onChange={e => T('title', e.target.value)} placeholder="Giải pháp phù hợp với ai?" />
        </Field>
        <Field label="Mô tả Section">
          <textarea className={tCls} rows={2} value={formData.targets.description} onChange={e => T('description', e.target.value)} placeholder="Thiết kế linh hoạt..." />
        </Field>
        {formData.targets.list.map((t, i) => (
          <div key={i} className="space-y-2 pb-2 border-t border-slate-200 pt-2 mt-2">
            <ItemHeader label={`Đối tượng ${i + 1}`} index={i} />
            <IconPicker value={t.icon} onChange={v => TI(i, 'icon', v)} />
            <Field label="Tiêu đề"><input className={iCls} value={t.title} onChange={e => TI(i, 'title', e.target.value)} placeholder={`Đối tượng ${i + 1}`} /></Field>
            <Field label="Mô tả"><textarea className={tCls} rows={2} value={t.description} onChange={e => TI(i, 'description', e.target.value)} placeholder="Mô tả ngắn..." /></Field>
            <Field label="Link CTA"><input className={iCls} value={t.link} onChange={e => TI(i, 'link', e.target.value)} placeholder="Tìm hiểu thêm →" /></Field>
          </div>
        ))}
      </Accordion>

      {/* WHY US */}
      <Accordion title="Tại sao chọn chúng tôi">
        <Field label="Tiêu đề Section">
          <input className={iCls} value={formData.whyUs.title} onChange={e => W('title', e.target.value)} placeholder="Tại sao chọn chúng tôi?" />
        </Field>
        <Field label="Mô tả tổng quan">
          <textarea className={tCls} rows={2} value={formData.whyUs.description} onChange={e => W('description', e.target.value)} placeholder="Lý do chọn chúng tôi..." />
        </Field>
        <ImgUpload label="Hình minh họa" value={formData.whyUs.mainImage} onChange={u => W('mainImage', u)} />
        {formData.whyUs.list.map((w, i) => (
          <div key={i} className="space-y-2 pb-2 border-t border-slate-200 pt-2 mt-2">
            <ItemHeader label={`Lý do ${i + 1}`} index={i} />
            <Field label="Tiêu đề"><input className={iCls} value={w.title} onChange={e => WI(i, 'title', e.target.value)} placeholder={`Lý do ${i + 1}`} /></Field>
            <Field label="Mô tả"><textarea className={tCls} rows={2} value={w.description} onChange={e => WI(i, 'description', e.target.value)} placeholder="Mô tả ngắn..." /></Field>
          </div>
        ))}
      </Accordion>

      {/* FOOTER */}
      <Accordion title="Logo & Footer & CTA">
        {/* Logo */}
        <div className="space-y-1.5 pb-3 border-b border-slate-200">
          <label className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Logo thương hiệu</label>
          <Field label="Tên thương hiệu">
            <input
              className={iCls}
              value={formData.footer.logo.name}
              onChange={e => FoLogo('name', e.target.value)}
              placeholder="Tên thương hiệu"
            />
          </Field>
          <ImgUpload
            label="Ảnh Logo"
            value={formData.footer.logo.image}
            onChange={u => FoLogo('image', u)}
            contain={true}
          />
        </div>
        {/* CTA & Contact */}
        <Field label="Tiêu đề Banner CTA"><input className={iCls} value={formData.footer.ctaTitle} onChange={e => Fo('ctaTitle', e.target.value)} placeholder="Sẵn sàng bắt đầu?" /></Field>
        <Field label="Mô tả Banner CTA"><textarea className={tCls} rows={2} value={formData.footer.ctaDescription} onChange={e => Fo('ctaDescription', e.target.value)} placeholder="Đội ngũ chuyên gia..." /></Field>
        <div className="grid grid-cols-2 gap-2">
          <Field label="Nút Banner 1"><input className={iCls} value={formData.footer.ctaButton1} onChange={e => Fo('ctaButton1', e.target.value)} /></Field>
          <Field label="Nút Banner 2"><input className={iCls} value={formData.footer.ctaButton2} onChange={e => Fo('ctaButton2', e.target.value)} /></Field>
        </div>
        <Field label="Mô tả Footer"><textarea className={tCls} rows={2} value={formData.footer.description} onChange={e => Fo('description', e.target.value)} placeholder="Mô tả dưới logo..." /></Field>
        <Field label="Copyright"><input className={iCls} value={formData.footer.copyright} onChange={e => Fo('copyright', e.target.value)} placeholder="Copyright..." /></Field>
        <Field label="Điện thoại"><input className={iCls} value={formData.footer.phone} onChange={e => Fo('phone', e.target.value)} placeholder="1800 xxxx" /></Field>
        <Field label="Email"><input className={iCls} value={formData.footer.email} onChange={e => Fo('email', e.target.value)} placeholder="contact@company.vn" /></Field>
        <Field label="Địa chỉ"><textarea className={tCls} rows={2} value={formData.footer.address} onChange={e => Fo('address', e.target.value)} placeholder="Địa chỉ văn phòng..." /></Field>
      </Accordion>

      <div className="h-4" />
    </div>
  );
}
