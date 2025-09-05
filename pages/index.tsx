import Link from 'next/link';
import Head from 'next/head';


export async function getStaticProps() {
  // دریافت داده از API
  const res = await fetch('https://fakestoreapi.com/products');
  const products = await res.json();

  // دریافت دسته‌بندی‌ها
  const categoriesRes = await fetch('https://fakestoreapi.com/products/categories');
  const categories = await categoriesRes.json();

  return {
    props: {
      products,
      categories,
    },
  };
}

export default function Home({ products, categories }) {
  return (
    <>
      <Head>
        <title>فروشگاه اینترنتی | Next.js SSG</title>
        <meta name="description" content="فروشگاه اینترنتی با استفاده از Next.js و SSG" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* هدر */}
      <header className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-blue-600">فروشگاه اینترنتی</h1>
          </div>
          
          <nav className="hidden md:flex space-x-8">
            <a href="#" className="text-gray-700 hover:text-blue-600">خانه</a>
            <a href="#" className="text-gray-700 hover:text-blue-600">محصولات</a>
            <a href="#" className="text-gray-700 hover:text-blue-600">درباره ما</a>
            <a href="#" className="text-gray-700 hover:text-blue-600">تماس با ما</a>
          </nav>
          
          <div className="flex items-center space-x-4">
            <button className="p-2 rounded-full bg-gray-100 text-gray-700">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </button>
            <button className="p-2 rounded-full bg-gray-100 text-gray-700">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* بنر اصلی */}
      <section className="bg-gradient-to-r from-blue-500 to-purple-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">به فروشگاه ما خوش آمدید</h2>
          <p className="text-xl mb-8">بهترین محصولات با بهترین قیمت‌ها</p>
          <button className="bg-white text-blue-600 px-6 py-3 rounded-full font-bold shadow-lg hover:bg-gray-100 transition duration-300">
            مشاهده محصولات
          </button>
        </div>
      </section>

      {/* دسته‌بندی‌ها */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">دسته‌بندی‌ها</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-lg transition-shadow duration-300">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                  </svg>
                </div>
                <h3 className="font-semibold text-lg">{category}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* محصولات پرطرفدار */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">محصولات پرطرفدار</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.slice(0, 8).map((product) => (
              <div key={product.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <Link href={`/products/${product.id}`} passHref>
                  <div className="cursor-pointer">
                    <div className="h-48 overflow-hidden flex items-center justify-center p-4 bg-white">
                      <img 
                        src={product.image} 
                        alt={product.title}
                        className="h-40 object-contain"
                      />
                    </div>
                    
                    <div className="p-4">
                      <span className="text-xs text-blue-600 bg-blue-50 px-2 py-1 rounded-full mb-2 inline-block">
                        {product.category}
                      </span>
                      
                      <h3 className="font-semibold text-lg mb-2 line-clamp-2">{product.title}</h3>
                      
                      <div className="flex items-center mb-2">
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
                        <span className="text-gray-500 text-sm">({product.rating.count})</span>
                      </div>
                      
                      <div className="flex items-center justify-between mt-4">
                        <span className="text-xl font-bold text-gray-900">${product.price}</span>
                        <button className="bg-blue-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-blue-700 transition-colors duration-200">
                          افزودن به سبد
                        </button>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-8">
            <Link href="/products" passHref>
              <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors duration-200">
                مشاهده همه محصولات
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* ویژگی‌ها */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="font-semibold text-lg mb-2">ضمانت کیفیت</h3>
              <p className="text-gray-600">همه محصولات ما دارای ضمانت کیفیت هستند</p>
            </div>
            
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-semibold text-lg mb-2">تحویل سریع</h3>
              <p className="text-gray-600">تحویل سریع در کمترین زمان ممکن</p>
            </div>
            
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
              </div>
              <h3 className="font-semibold text-lg mb-2">پرداخت امن</h3>
              <p className="text-gray-600">پرداخت امن با انواع کارت‌های بانکی</p>
            </div>
          </div>
        </div>
      </section>

      {/* فوتر */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">فروشگاه اینترنتی</h3>
              <p className="text-gray-400">بهترین محصولات با بهترین قیمت‌ها</p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">لینک‌های مفید</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white">خانه</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">محصولات</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">درباره ما</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">تماس با ما</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">خدمات مشتریان</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white">پشتیبانی</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">راهنمای خرید</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">سوالات متداول</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">شرایط بازگرداندن</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">تماس با ما</h4>
              <address className="text-gray-400 not-italic">
                <p>تهران، خیابان نمونه</p>
                <p>تلفن: ۰۲۱-۱۲۳۴۵۶۷۸</p>
                <p>ایمیل: info@example.com</p>
              </address>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>© {new Date().getFullYear()} فروشگاه اینترنتی. تمام حقوق محفوظ است.</p>
          </div>
        </div>
      </footer>
    </>
  );
}