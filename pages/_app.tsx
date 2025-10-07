import "@/styles/globals.css";
import type { AppProps } from "next/app";
import Link from "next/link";

export default function App({ Component, pageProps }: AppProps) {
  return(
    <>
    <header>
      <nav className="flex justify-center gap-5 my-10 items-center">
         <Link className="p-3 bg-gray-100 rounded-2xl" href={'/users'}>users</Link>
        <Link className="p-3 bg-gray-100 rounded-2xl" href={'/products'}>products</Link>
        <Link className="p-3 bg-gray-100 rounded-2xl" href={'/'}>Home</Link>
      </nav>
    </header>
    <Component {...pageProps} />
    </> );
}
