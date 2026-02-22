import Link from "next/link";

export default function NavBar() {
    return (
        <nav className="bg-white shadow-md">
            <div className="container mx-auto px-4 py-3 flex items-center justify-between">
                <ul className="flex space-x-4">
                    <li>
                        <Link href="/products" className="text-gray-700 hover:text-black font-semibold">
                            Products
                        </Link>
                    </li>
                    <li>
                        <Link href="/cart" className="text-gray-700 hover:text-black font-semibold">
                            Cart
                        </Link>
                    </li>
                    <li>
                        <Link href="/checkout" className="text-gray-700 hover:text-black font-semibold">
                            Check Out
                        </Link>
                    </li>
                </ul>
            </div>
        </nav>
    );
}