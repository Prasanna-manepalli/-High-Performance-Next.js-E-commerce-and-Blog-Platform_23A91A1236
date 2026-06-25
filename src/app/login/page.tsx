"use client";

import { useRouter } from "next/navigation";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export default function LoginPage() {
  const router = useRouter();

  const handleLogin = () => {
    document.cookie = `session=mock-session-token; path=/; samesite=lax;`;
    router.push("/dashboard");
  };

  return (
    <>
      <Navigation />

      <main className="min-h-screen bg-white">
        <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Login to Your Account</h1>
            <p className="text-xl text-blue-100 mb-8">
              Mock authentication is enabled for the demo. Click below to access your dashboard.
            </p>
            <button
              onClick={handleLogin}
              className="bg-white text-blue-700 px-8 py-3 rounded-full font-semibold hover:bg-blue-50 transition"
            >
              Continue to Dashboard
            </button>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gray-50 rounded-3xl shadow-md p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Mock Session Information</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                This page demonstrates server-side rendering for authenticated pages by setting a temporary session cookie. The dashboard page then reads the session cookie on each request.
              </p>
              <p className="text-gray-700">
                After logging in, you will be redirected to the server-side account dashboard.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
