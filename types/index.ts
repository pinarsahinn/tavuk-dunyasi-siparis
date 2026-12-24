// =========================================================
// TİPLER (TypeScript arayüzleri)
// ---------------------------------------------------------
// Projedeki bütün verinin "şekli" burada tanımlı.
// Örnek: bir Product (ürün) mutlaka id, name, price... içerir.
// Yanlış bir alan yazarsak (ör. product.fiyat) TypeScript hata verir.
//
// Kullanım:  import type { Product } from "~/types";
// =========================================================

// ---------- Katalog (Express API'den gelir) ----------

/** Ürün kategorisi (Tavuklar, Köfteler, Çorbalar...) */
export interface Category {
  id: number;
  slug: string;
  name: string;
  description: string;
  image: string;
  /** Kategori şeridindeki küçük tabak resmi */
  icon: string;
  order: number;
}

/** Marka (ürünü üreten marka: Tavuk Dünyası, Pepsi, Lipton...) */
export interface Brand {
  id: number;
  slug: string;
  name: string;
  description: string;
  logo: string;
}

/** Ürünün seçilebilir varyantı (ör. porsiyon, içecek boyu) */
export interface ProductVariant {
  id: string;
  name: string;
  /** Ana fiyata eklenecek tutar (TL) */
  extraPrice: number;
}

/** Ürün kartındaki etiket türü */
export type ProductBadge = "yeni" | "populer";

/** Ürün */
export interface Product {
  id: number;
  slug: string;
  name: string;
  description: string;
  price: number;
  /** İndirimden önceki fiyat; indirim yoksa null */
  oldPrice: number | null;
  categoryId: number;
  brandId: number;
  images: string[];
  variants: ProductVariant[];
  /** Ortalama puan (0-5) */
  rating: number;
  reviewCount: number;
  calories: number;
  isNew: boolean;
  isPopular: boolean;
  /** Kartın sağ üstündeki turuncu etiket; yoksa null */
  badge: ProductBadge | null;
  tags: string[];
}

/** Kampanya */
export interface Campaign {
  id: number;
  slug: string;
  title: string;
  description: string;
  image: string;
  discountPercent: number;
  productIds: number[];
  validUntil: string;
}

/** Ana sayfa slider görseli */
export interface Banner {
  id: number;
  title: string;
  subtitle: string;
  image: string;
  /** Telefonda gösterilen dikey afiş */
  mobileImage?: string;
  link: string;
  color: string;
}

/** Şube (mağaza) */
export interface Store {
  id: number;
  slug: string;
  name: string;
  city: string;
  district: string;
  address: string;
  phone: string;
  hours: string;
}

/** Sıralama seçenekleri */
export type SortOption = "onerilen" | "fiyat-artan" | "fiyat-azalan" | "puan" | "yeni";

/** Ürün listesi isteğinin parametreleri */
export interface ProductQuery {
  category?: string;
  brand?: string;
  q?: string;
  /** Sadece bu id'lerdeki ürünler (favoriler sayfası için) */
  ids?: number[];
  minPrice?: number;
  maxPrice?: number;
  sort?: SortOption;
  page?: number;
  limit?: number;
}

// ---------- API yanıt kalıpları ----------

/** Tek kayıt döndüren API yanıtı */
export interface ApiResponse<T> {
  success: boolean;
  data: T;
}

/** Sayfalı liste döndüren API yanıtı */
export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

/** API hata yanıtı */
export interface ApiError {
  success: false;
  error: { code: string; message: string };
}

// ---------- Kullanıcıya özel (Firebase'de tutulur) ----------

/** Giriş yapmış kullanıcı */
export interface User {
  uid: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  createdAt: string;
}

/** Sepetteki bir satır */
export interface CartItem {
  productId: number;
  slug: string;
  name: string;
  image: string;
  /** Seçilen varyant dahil birim fiyat */
  unitPrice: number;
  variantId: string | null;
  variantName: string | null;
  quantity: number;
}

/** Teslimat adresi */
export interface Address {
  id: string;
  title: string;
  fullName: string;
  phone: string;
  city: string;
  district: string;
  neighborhood: string;
  line: string;
  isDefault: boolean;
}

export type DeliveryType = "adrese-teslim" | "gel-al";
export type PaymentMethod = "kart" | "kapida-nakit" | "kapida-kart";
export type OrderStatus = "alindi" | "hazirlaniyor" | "yolda" | "teslim-edildi" | "iptal";

/** Sipariş */
export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  address: Address;
  deliveryType: DeliveryType;
  paymentMethod: PaymentMethod;
  note: string;
  subtotal: number;
  deliveryFee: number;
  discount: number;
  total: number;
  status: OrderStatus;
  createdAt: string;
}

/** Ürün yorumu */
export interface Review {
  id: string;
  productId: number;
  productSlug: string;
  productName: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

// ---------- Arayüz (ui store) ----------

export type ToastType = "basarili" | "hata" | "bilgi";

/** Ekranın köşesinde çıkan kısa bildirim */
export interface Toast {
  id: number;
  type: ToastType;
  message: string;
}

/** Açılır pencere / çekmece adları */
/** Arama kutusundaki öneri satırı (resim + ad + açıklama) */
export interface SearchSuggestion {
  name: string;
  slug: string;
  price: number;
  image: string;
  description: string;
}

export type ModalName = "giris" | "adres" | "hizli-bakis" | null;
export type DrawerName = "mini-sepet" | "mobil-menu" | "filtre" | null;
