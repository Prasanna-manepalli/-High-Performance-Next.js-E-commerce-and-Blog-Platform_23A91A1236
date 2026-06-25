import { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { getUserDashboard } from "@/lib/dataFetching";
import { formatCurrency } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Dashboard | E-commerce & Blog Platform",
  description: "Access your account dashboard and recent activity.",
};

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const session = cookieStore.get("session");

  if (!session) {
    redirect("/login");
  }

  const dashboard = await getUserDashboard();

  return (
    <>
      <Navigation />

      <main className="min-h-screen bg-white">
        <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Welcome back, {dashboard.user.name}</h1>
            <p className="text-xl text-blue-100">
              Your personalized dashboard with order history, wishlist, and account insights.
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-8 lg:grid-cols-[2fr_1fr]">
            <div className="space-y-8">
              <div className="bg-white rounded-3xl shadow-md p-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Account Overview</h2>
                <p className="text-gray-600 mb-2">Name: {dashboard.user.name}</p>
                <p className="text-gray-600 mb-2">Email: {dashboard.user.email}</p>
                <p className="text-gray-600">Member since: {dashboard.accountInfo.joinDate}</p>
              </div>

              <div className="bg-white rounded-3xl shadow-md p-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Recent Orders</h2>
                <div className="space-y-4">
                  {dashboard.recentOrders.map((order) => (
                    <div key={order.id} className="border border-gray-200 rounded-3xl p-6">
                      <div className="flex flex-wrap justify-between gap-4 mb-4">
                        <div>
                          <p className="text-sm text-gray-500">Order</p>
                          <p className="font-semibold text-gray-800">{order.id}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Status</p>
                          <p className="font-semibold text-gray-800 capitalize">{order.status}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Total</p>
                          <p className="font-semibold text-blue-600">{formatCurrency(order.total)}</p>
                        </div>
                      </div>
                      <div className="text-sm text-gray-600">
                        {order.items.map((item: { productId: number; quantity: number; product?: { title: string } }) => (
                          <p key={`${order.id}-${item.productId}`}>
                            {item.quantity} × {item.product?.title || "Product"}
                          </p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="bg-white rounded-3xl shadow-md p-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Account Insights</h2>
                <div className="space-y-4 text-gray-600">
                  <div className="flex justify-between border-b border-gray-200 pb-4">
                    <p>Total Orders</p>
                    <p className="font-semibold text-gray-900">{dashboard.accountInfo.totalOrders}</p>
                  </div>
                  <div className="flex justify-between border-b border-gray-200 pb-4">
                    <p>Total Spent</p>
                    <p className="font-semibold text-blue-600">{formatCurrency(dashboard.accountInfo.totalSpent)}</p>
                  </div>
                  <div className="flex justify-between pt-4">
                    <p>Wishlist Items</p>
                    <p className="font-semibold text-gray-900">{dashboard.wishlist.length}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-3xl shadow-md p-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Wishlist</h2>
                <div className="space-y-4">
                  {dashboard.wishlist.map((product) => (
                    <div key={product.id} className="border border-gray-200 rounded-3xl p-4">
                      <p className="font-semibold text-gray-800">{product.title}</p>
                      <p className="text-gray-600 text-sm">{formatCurrency(product.price)}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
