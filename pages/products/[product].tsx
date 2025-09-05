import React from 'react';
import Head from 'next/head';
import { GetStaticPaths, GetStaticProps } from 'next';
import { useRouter } from 'next/router';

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

interface ProductProps {
  product: Product;
}

// Type-safe paths generation
export const getStaticPaths: GetStaticPaths = async () => {
  const res = await fetch('https://fakestoreapi.com/products');
  const products: Product[] = await res.json();
  
  const paths = products.slice(0, 3).map((product) => ({
    params: { product: product.id.toString() },
  }));
  
  return {
    paths,
    fallback: true,
  };
};

// Type-safe props generation
export const getStaticProps: GetStaticProps<ProductProps> = async (context) => {
  const productId = context.params?.product as string;
  const res = await fetch(`https://fakestoreapi.com/products/${productId}`);
  const product: Product = await res.json();
  console.log(res)
  if(res == null){
    return{
      notFound :true
    }

  }
  return {
    props: { product },
  };
};

const ProductPage: React.FC<ProductProps> = ({ product }) => {
  const rouer=useRouter()
  if(rouer.isFallback){
    return <div>loding ...</div>
  }
  return (
    <>
      <Head>
        <title>{product.title} | فروشگاه اینترنتی</title>
        <meta name="description" content={product.description.slice(0, 160)} />
      </Head>
      
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="grid md:grid-cols-2 gap-8 p-6">
              {/* Product image section */}
              <div className="flex flex-col items-center">
                <div className="w-full h-80 bg-white flex items-center justify-center p-6 rounded-xl border border-gray-200">
                  <img 
                    src={product.image} 
                    alt={product.title} 
                    className="max-h-72 object-contain"
                  />
                </div>
                <div className="mt-4 flex space-x-3">
                  <div className="w-16 h-16 bg-gray-100 border border-gray-300 rounded-lg flex items-center justify-center p-2 cursor-pointer">
                    <img src={product.image} alt={product.title} className="object-contain h-full" />
                  </div>
                  <div className="w-16 h-16 bg-gray-100 border border-gray-300 rounded-lg flex items-center justify-center p-2 cursor-pointer">
                    <img src={product.image} alt={product.title} className="object-contain h-full" />
                  </div>
                </div>
              </div>
              
              {/* Product information section */}
              <div className="flex flex-col justify-between">
                <div>
                  <span className="text-sm text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                    {product.category}
                  </span>
                  <h1 className="text-2xl font-bold text-gray-900 mt-3 mb-2">{product.title}</h1>
                  
                  <div className="flex items-center mb-4">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <svg 
                          key={i} 
                          className={`w-5 h-5 ${i < Math.floor(product.rating.rate) ? 'fill-current' : 'stroke-current'}`} 
                          viewBox="0 0 24 24"
                        >
                          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                        </svg>
                      ))}
                    </div>
                    <span className="text-gray-600 ml-2">
                      {product.rating.rate} ({product.rating.count} نظر)
                    </span>
                  </div>
                  
                  <div className="my-6">
                    <span className="text-3xl font-bold text-gray-900">
                      ${product.price}
                    </span>
                  </div>
                  
                  <p className="text-gray-700 leading-relaxed mb-6">
                    {product.description}
                  </p>
                </div>
                
                <div className="flex space-x-4">
                  <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg font-medium transition duration-200 flex items-center justify-center">
                    <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path>
                    </svg>
                    افزودن به سبد خرید
                  </button>
                  <button className="w-12 h-12 flex items-center justify-center rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 transition duration-200">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
            
            {/* Additional information section */}
            <div className="border-t border-gray-200 mt-8 pt-8 px-6 pb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4">مشخصات محصول</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex">
                  <span className="text-gray-600 w-32">دسته بندی</span>
                  <span className="text-gray-900">{product.category}</span>
                </div>
                <div className="flex">
                  <span className="text-gray-600 w-32">امتیاز</span>
                  <span className="text-gray-900">{product.rating.rate} از 5</span>
                </div>
                <div className="flex">
                  <span className="text-gray-600 w-32">تعداد نظرات</span>
                  <span className="text-gray-900">{product.rating.count}</span>
                </div>
                <div className="flex">
                  <span className="text-gray-600 w-32">قیمت</span>
                  <span className="text-gray-900">${product.price}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductPage;