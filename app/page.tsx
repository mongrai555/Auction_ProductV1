'use client';
import Link from "next/link";
import { useLanguage } from "../lib/language";

export default function Home() {
  const { t } = useLanguage();
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-purple-700 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative container mx-auto px-4 py-12 sm:py-16 lg:py-20">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 leading-tight">
              {t('home.welcome')}
              <span className="block text-yellow-300">{t('home.platform')}</span>
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl mb-6 sm:mb-8 text-blue-100 leading-relaxed">
              {t('home.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link 
                href="/product/1" 
                className="w-full sm:w-auto bg-white text-blue-600 px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors text-center shadow-lg"
              >
                {t('home.browse')}
              </Link>
              <Link 
                href="/auth/register" 
                className="w-full sm:w-auto bg-transparent border-2 border-white text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors text-center"
              >
                {t('home.join')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8 sm:py-12">
        {/* Features Section */}
        <section className="mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8 sm:mb-12 text-gray-800">
            {t('home.why_choose')}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🛍️</span>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-center text-gray-800">{t('feature.browse.title')}</h3>
              <p className="text-gray-600 mb-4 text-center leading-relaxed">
                {t('feature.browse.desc')}
              </p>
              <div className="text-center">
                <Link 
                  href="/product/1" 
                  className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium transition-colors"
                >
                  {t('common.view')} →
                </Link>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">💰</span>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-center text-gray-800">{t('feature.bid.title')}</h3>
              <p className="text-gray-600 mb-4 text-center leading-relaxed">
                {t('feature.bid.desc')}
              </p>
              <div className="text-center">
                <Link 
                  href="/auth/login" 
                  className="inline-flex items-center text-green-600 hover:text-green-800 font-medium transition-colors"
                >
                  {t('nav.login')} →
                </Link>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100 sm:col-span-2 lg:col-span-1">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📊</span>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-center text-gray-800">{t('feature.track.title')}</h3>
              <p className="text-gray-600 mb-4 text-center leading-relaxed">
                {t('feature.track.desc')}
              </p>
              <div className="text-center">
                <Link 
                  href="/history" 
                  className="inline-flex items-center text-purple-600 hover:text-purple-800 font-medium transition-colors"
                >
                  {t('common.view')} →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Access Section */}
        <section className="bg-gray-50 p-6 sm:p-8 rounded-xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-6 sm:mb-8 text-gray-800">
            {t('quick.access')}
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <Link 
              href="/auth/login" 
              className="group bg-gradient-to-br from-blue-500 to-blue-600 text-white p-4 sm:p-6 rounded-xl text-center hover:from-blue-600 hover:to-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              <div className="text-2xl sm:text-3xl mb-2 group-hover:scale-110 transition-transform">🔐</div>
              <div className="font-semibold text-sm sm:text-base">{t('nav.login')}</div>
            </Link>
            
            <Link 
              href="/auth/register" 
              className="group bg-gradient-to-br from-green-500 to-green-600 text-white p-4 sm:p-6 rounded-xl text-center hover:from-green-600 hover:to-green-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              <div className="text-2xl sm:text-3xl mb-2 group-hover:scale-110 transition-transform">📝</div>
              <div className="font-semibold text-sm sm:text-base">{t('nav.register')}</div>
            </Link>
            
            <Link 
              href="/payment" 
              className="group bg-gradient-to-br from-yellow-500 to-yellow-600 text-white p-4 sm:p-6 rounded-xl text-center hover:from-yellow-600 hover:to-yellow-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              <div className="text-2xl sm:text-3xl mb-2 group-hover:scale-110 transition-transform">💳</div>
              <div className="font-semibold text-sm sm:text-base">Payment</div>
            </Link>
            
            <Link 
              href="/admin" 
              className="group bg-gradient-to-br from-red-500 to-red-600 text-white p-4 sm:p-6 rounded-xl text-center hover:from-red-600 hover:to-red-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              <div className="text-2xl sm:text-3xl mb-2 group-hover:scale-110 transition-transform">⚙️</div>
              <div className="font-semibold text-sm sm:text-base">{t('nav.admin')}</div>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
