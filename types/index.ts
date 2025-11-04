export interface Item {

category: Category;
description: string;
id: number;
images: string[];
price: number;
slug: string;
title: string;
}
export interface Category {
  id: number;
  name: string;
  image: string;
  slug: string;
}

export interface Electronics{
    id: number;
    title: string;
    price: number;
    image: string;
    description: string;
    category: string;
}
export interface User {
    name?: string;
    email: string;
    password: string;
    avatar?: string;
}



export interface Product {
item: Item;

}
export interface Error{
  message: string[];
}

export interface AllProducts{
asin: string;
product_title: string;
product_price: string;
product_original_price: string | null;
currency: string;
product_star_rating: string | null;
product_num_ratings: number;
product_url: string;
product_photo: string;
product_photos?:string[] ;
about_product?:string[]
product_num_offers: number;
product_minimum_offer_price: string;
is_best_seller: boolean;
is_amazon_choice: boolean;
is_prime: boolean;
climate_pledge_friendly: boolean;
sales_volume: string | null;
delivery: string;
has_variations: boolean;
product_badge?: string;
unit_price?: string;
unit_count?: number;
product_availability?: string;
product_byline?: string;
}

export  interface Profile {
  
avatar:string,
email: string
id?:number 
name: string
}