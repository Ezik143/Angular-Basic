export interface Product {
  id: number;
  categoryId: number;
  categoryName: string;
  sellerId: number;
  sellerName: string;
  name: string;
  description: string;
  price: number;
  stockQuantity: number;
  imageUrl: string;
  createdAt: string;
  originalPrice?: number;
}
