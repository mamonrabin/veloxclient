export type TSubCategory = {
  id: number;
  subCategory: string;
};

export type TCategory = {
  id: number;
  category: string;
  subCategories: TSubCategory[];
};

export type TProducts = {
  id: number;
  title: string;
  description: string;
  availability: string;
  images: string[]| import("next/image").StaticImageData[];
  price?: number | string;
  mrpPrice?: number | string;
  category: string;
  discount: number | string;
  thumbelImage: string | import("next/image").StaticImageData;
  backViewImage: string | import("next/image").StaticImageData;
  sku: string;
  quintity: number;
};

export type TBlog = {
  id:number;
  title:string;
  text:string;
  author:string;
  date:string;
  image:string | import('next/image').StaticImageData;
  authorImg:string | import('next/image').StaticImageData;
  category:string;
}

export type TVideo = {
  id: number;
  title: string;
  price: number | string;
  mrpPrice: number | string;
  thumbelImage: string | import("next/image").StaticImageData;
  video: string;
}