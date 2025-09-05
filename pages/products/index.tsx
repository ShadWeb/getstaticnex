import Link from 'next/link';
import React from 'react';
import { GetStaticProps } from 'next';
import Head from 'next/head';

// Define TypeScript interfaces for our data
interface Rating {
  rate: number;
  count: number;
}

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: Rating;
}

interface ProductsProps {
  products: Product[];
}

// Type-safe props generation
export const getStaticProps: GetStaticProps<ProductsProps> = async () => {
  const res = await fetch('https://fakestoreapi.com/products');
  const products: Product[] = await res.json();

  return {
    props: { products },
  };
};

const ProductsPage: React.FC<ProductsProps> = ({ products }) => {
  return (
    <>
      <Head>
        <title>محصولات | فروشگاه اینترنتی</title>
        <meta name="description" content="لیست محصولات فروشگاه اینترنتی" />
      </Head>
      
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold text-center text-gray-900 mb-8">محصولات ما</h1>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <Link href={`/products/${product.id}`} key={product.id} passHref prefetch={false}>
                <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer h-full flex flex-col">
                  <div className="h-48 overflow-hidden flex items-center justify-center p-4 bg-white">
                    <img 
                      src={product.image} 
                      alt={product.title}
                      className="h-40 object-contain"
                    />
                  </div>
                  
                  <div className="p-4 flex-grow flex flex-col">
                    <span className="text-xs text-blue-600 bg-blue-50 px-2 py-1 rounded-full mb-2 self-start">
                      {product.category}
                    </span>
                    
                    <h2 className="font-semibold text-lg text-gray-900 mb-2 line-clamp-2">
                      {product.title}
                    </h2>
                    
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2 flex-grow">
                      {product.description}
                    </p>
                    
                    <div className="flex items-center justify-between mt-auto">
                      <div className="flex items-center">
                        <div className="flex text-yellow-400 mr-1">
                          {[...Array(5)].map((_, i) => (
                            <svg 
                              key={i} 
                              className={`w-4 h-4 ${i < Math.floor(product.rating.rate) ? 'fill-current' : 'stroke-current'}`} 
                              viewBox="0 0 24 24"
                            >
                              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                            </svg>
                          ))}
                        </div>
                        <span className="text-gray-500 text-sm">
                          ({product.rating.count})
                        </span>
                      </div>
                      
                      <span className="text-xl font-bold text-gray-900">
                        ${product.price}
                      </span>
                    </div>
                  </div>
                  
                  <button className="m-4 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-colors duration-200">
                    مشاهده جزئیات
                  </button>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductsPage;