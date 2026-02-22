'use client';

import { useState } from "react";
import { Product } from "../product-data";
import Link from "next/link";
import Image from "next/image";

export default function ShoppingCartList({ initialCartProducts }: { initialCartProducts: Product[] }) { 
    const [cartProducts, setCartProducts] = useState(initialCartProducts);
 
    async function removeFromCart(productId: string) {
  const response = await fetch('http://localhost:3000/api/users/1/cart', {
      method: 'DELETE',
      body: JSON.stringify({
        productId,
      }),
        headers: {
            "Content-Type": "application/json"
        }
  });
       const updatedCartProducts = await response.json();

setCartProducts(updatedCartProducts);
}

  const subtotal = cartProducts.reduce((sum, p) => sum + p.price, 0);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Shopping Cart</h1>

      <div className="space-y-4">
        {cartProducts.map((product) => (
          <div
            key={product.id}
            className="flex items-center bg-white rounded-lg shadow-sm p-3 gap-3 justify-between">
            <Link
              href={`/products/${product.id}`}
              className="flex items-center gap-3">
              <div className="w-24 h-24 bg-gray-100 rounded overflow-hidden relative flex-shrink-0">
                <Image
                  src={'/' + product.imageUrl}
                  alt={product.name}
                  fill
                  className="object-cover object-center"
                />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-800">{product.name}</h2>
                <p className="text-sm text-gray-500">SKU: {product.id}</p>
              </div>
            </Link>

            <div className="ml-3 flex flex-col items-end w-auto">
              <p className="text-lg font-bold text-gray-900">${product.price}</p>
              <div className="flex justify-end">
               <button
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded w-full"
              onClick={(e) => {
                e.preventDefault();
                removeFromCart(product.id);
              }}>Remove from Cart</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex justify-end">
        <div className="w-56 bg-white p-4 rounded-lg shadow flex flex-col items-end">
          <p className="text-sm text-gray-600">Subtotal</p>
          <p className="text-2xl font-bold">${subtotal.toFixed(2)}</p>
          <Link
            href="/checkout"
            className="mt-4 w-full text-center bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </div>
  );
}