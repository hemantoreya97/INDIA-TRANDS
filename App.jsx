import React from "react"; import { Card, CardContent } from "@/components/ui/card"; import { Button } from "@/components/ui/button"; import { ShoppingCart, User, Package, ShieldCheck } from "lucide-react";

export default function ITPremiumHomepage() { const products = [ { name: "Premium Hoodie", price: "₹1,499" }, { name: "Wireless Earbuds", price: "₹2,299" }, { name: "Smart Watch", price: "₹3,999" }, { name: "Fashion Sneakers", price: "₹2,799" }, ];

return ( <div className="min-h-screen bg-black text-white p-6"> <header className="flex items-center justify-between mb-8 border-b border-zinc-800 pb-4"> <div> <h1 className="text-3xl font-bold">IT Premium</h1> <p className="text-sm text-zinc-400">Luxury Gold + Black Store</p> </div> <div className="flex gap-3"> <Button className="rounded-2xl">Login</Button> <Button variant="outline" className="rounded-2xl">Signup</Button> </div> </header>

<section className="mb-10">
    <Card className="rounded-2xl bg-zinc-900 border-zinc-800">
      <CardContent className="p-8">
        <h2 className="text-2xl font-semibold mb-2">Welcome to IT Premium</h2>
        <p className="text-zinc-300 mb-4">
          Clothes / Fashion + Electronics with QR Payment and Admin Control.
        </p>
        <Button className="rounded-2xl">Shop Now</Button>
      </CardContent>
    </Card>
  </section>

  <section className="mb-10">
    <h3 className="text-xl font-semibold mb-4">Featured Products</h3>
    <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-4">
      {products.map((product, index) => (
        <Card key={index} className="rounded-2xl bg-zinc-900 border-zinc-800">
          <CardContent className="p-5">
            <div className="h-32 rounded-xl bg-zinc-800 mb-4" />
            <h4 className="font-medium">{product.name}</h4>
            <p className="text-zinc-400">{product.price}</p>
            <Button className="w-full mt-4 rounded-2xl">
              <ShoppingCart className="w-4 h-4 mr-2" /> Add to Cart
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  </section>

  <section className="grid md:grid-cols-3 gap-4 mb-10">
    <Card className="rounded-2xl bg-zinc-900 border-zinc-800">
      <CardContent className="p-5">
        <User className="mb-2" />
        <h4 className="font-semibold">User Login / Signup</h4>
      </CardContent>
    </Card>

    <Card className="rounded-2xl bg-zinc-900 border-zinc-800">
      <CardContent className="p-5">
        <Package className="mb-2" />
        <h4 className="font-semibold">Order Management</h4>
      </CardContent>
    </Card>

    <Card className="rounded-2xl bg-zinc-900 border-zinc-800">
      <CardContent className="p-5">
        <ShieldCheck className="mb-2" />
        <h4 className="font-semibold">Admin Panel Control</h4>
      </CardContent>
    </Card>
  </section>

  <footer className="text-center text-sm text-zinc-500 border-t border-zinc-800 pt-4">
    UPI Payment: 6299611314@fam
  </footer>
</div>

); }
