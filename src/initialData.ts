export interface NavbarData {
  menuItems: [string, string, string, string, string, string];
  ctaText: string;
  breadcrumbItems: [string, string, string];
}

export interface HeroData {
  badge: string;
  title: string;
  description: string;
  mainImage: string | null;
  altText: string;
  trustBadges: [string, string, string];
  ctaText1: string;
  ctaText2: string;
}

export interface FeatureItem {
  icon: string;
  title: string;
  description: string;
}

export interface FeaturesData {
  title: string;
  description: string;
  list: FeatureItem[];
}

export interface AdvantageItem {
  icon: string;
  title: string;
  description: string;
}

export interface AdvantagesData {
  title: string;
  description: string;
  mainImage: string | null;
  list: AdvantageItem[];
}

export interface TargetItem {
  icon: string;
  title: string;
  description: string;
  link: string;
}

export interface TargetsData {
  title: string;
  description: string;
  list: TargetItem[];
}

export interface WhyUsItem {
  title: string;
  description: string;
}

export interface WhyUsData {
  title: string;
  description: string;
  mainImage: string | null;
  list: WhyUsItem[];
}

export interface FooterData {
  logo: { image: string | null; name: string };
  description: string;
  ctaTitle: string;
  ctaDescription: string;
  ctaButton1: string;
  ctaButton2: string;
  phone: string;
  email: string;
  address: string;
  copyright: string;
}

export interface LandingPageData {
  navbar: NavbarData;
  hero: HeroData;
  features: FeaturesData;
  advantages: AdvantagesData;
  targets: TargetsData;
  whyUs: WhyUsData;
  footer: FooterData;
  themeColor?: string;
}

export const initialFormData: LandingPageData = {
  themeColor: '#111827',
  navbar: {
    menuItems: ['Trang chủ', 'Giải pháp', 'Dịch vụ', 'Khách hàng', 'Về chúng tôi', 'Tin tức'],
    ctaText: 'Nhận tư vấn',
    breadcrumbItems: ['Trang chủ', 'Giải pháp', 'Chi tiết giải pháp'],
  },
  hero: {
    badge: 'GIẢI PHÁP AI & TỰ ĐỘNG HOÁ',
    title: 'Giải pháp Quản lý Thông minh cho Doanh nghiệp Hiện đại',
    description:
      'Nền tảng tích hợp toàn diện giúp tối ưu hoá quy trình vận hành, nâng cao hiệu suất và thúc đẩy tăng trưởng bền vững cho doanh nghiệp của bạn.',
    mainImage: null,
    altText: 'Hình minh họa sản phẩm',
    trustBadges: ['Triển khai nhanh, Hiệu quả thực tế', 'An toàn dữ liệu, bảo mật cao', 'Đồng hành và hỗ trợ dài hạn'],
    ctaText1: 'Nhận tư vấn',
    ctaText2: 'Tìm hiểu giải pháp',
  },
  features: {
    title: 'Tính năng chính',
    description: 'Bốn tính năng cốt lõi giúp doanh nghiệp vận hành thông minh và hiệu quả hơn.',
    list: [
      { icon: 'Zap', title: 'Tốc độ Vượt trội', description: 'Xử lý hàng nghìn tác vụ mỗi giây với hạ tầng được tối ưu hoá hiệu năng.' },
      { icon: 'Shield', title: 'Bảo mật Tuyệt đối', description: 'Mã hoá đầu cuối và tuân thủ các tiêu chuẩn bảo mật quốc tế hàng đầu.' },
      { icon: 'BarChart2', title: 'Phân tích Chuyên sâu', description: 'Dashboard thời gian thực cung cấp insight toàn diện về hoạt động kinh doanh.' },
      { icon: 'Users', title: 'Cộng tác Nhóm', description: 'Làm việc nhóm liền mạch với không gian chia sẻ và phân quyền linh hoạt.' },
    ],
  },
  advantages: {
    title: 'Ưu điểm nổi bật',
    description: 'Chúng tôi không chỉ cung cấp phần mềm — chúng tôi cung cấp một hệ sinh thái hoàn chỉnh giúp doanh nghiệp bạn chuyển đổi số thành công.',
    mainImage: null,
    list: [
      { icon: 'Clock', title: 'Triển khai Nhanh chóng', description: 'Lên sóng trong vòng 48 giờ, không cần kỹ thuật phức tạp.' },
      { icon: 'Headphones', title: 'Hỗ trợ 24/7', description: 'Đội ngũ chuyên gia luôn sẵn sàng đồng hành cùng bạn.' },
      { icon: 'DollarSign', title: 'Chi phí Tối ưu', description: 'Giảm 40% chi phí vận hành so với các giải pháp truyền thống.' },
      { icon: 'TrendingUp', title: 'Mở rộng Linh hoạt', description: 'Quy mô theo nhu cầu, không giới hạn người dùng hay dữ liệu.' },
    ],
  },
  targets: {
    title: 'Giải pháp phù hợp với ai?',
    description: 'Thiết kế linh hoạt, đáp ứng nhu cầu của nhiều lĩnh vực và mô hình doanh nghiệp.',
    list: [
      { icon: 'Building2', title: 'Doanh nghiệp Vừa & Lớn', description: 'Giải pháp toàn diện cho các tổ chức cần quản lý đa phòng ban, đa chi nhánh.', link: 'Tìm hiểu thêm →' },
      { icon: 'Rocket', title: 'Startup & Scale-up', description: 'Công cụ linh hoạt, chi phí hợp lý để các công ty giai đoạn đầu xây dựng nền tảng vững chắc.', link: 'Tìm hiểu thêm →' },
      { icon: 'Store', title: 'Hộ kinh doanh & SME', description: 'Đơn giản, dễ dùng, phù hợp ngân sách cho các đơn vị kinh doanh quy mô nhỏ.', link: 'Tìm hiểu thêm →' },
    ],
  },
  whyUs: {
    title: 'Tại sao chọn chúng tôi?',
    description: 'Với hơn 10 năm kinh nghiệm, chúng tôi đã đồng hành cùng hơn 5.000 doanh nghiệp trên cả nước để tạo nên sự thay đổi thực sự.',
    mainImage: null,
    list: [
      { title: 'Đội ngũ Chuyên gia Hàng đầu', description: 'Hơn 200 kỹ sư và chuyên gia tư vấn giàu kinh nghiệm trong các ngành công nghiệp.' },
      { title: 'Công nghệ Tiên phong', description: 'Ứng dụng AI, Machine Learning và Cloud Computing vào từng sản phẩm.' },
      { title: 'Cam kết Dài hạn', description: 'Chúng tôi coi thành công của khách hàng là thành công của mình. SLA 99.9% uptime.' },
    ],
  },
  footer: {
    logo: { image: null, name: 'LOGO' },
    description: 'Chúng tôi cung cấp giải pháp AI & tự động hoá hàng đầu, giúp doanh nghiệp vận hành hiệu quả và bứt phá tăng trưởng.',
    ctaTitle: 'Sẵn sàng bắt đầu hành trình chuyển đổi số?',
    ctaDescription: 'Đội ngũ chuyên gia sẵn sàng tư vấn và thiết kế giải pháp phù hợp cho doanh nghiệp của bạn.',
    ctaButton1: 'Đăng ký tư vấn',
    ctaButton2: 'Liên hệ chuyên gia',
    phone: '1800 6789',
    email: 'contact@company.vn',
    address: 'Tầng 18, Tòa nhà ABC, 123 Nguyễn Huệ, Q.1, TP.HCM',
    copyright: '© 2024 LOGO. All rights reserved.',
  },
};
