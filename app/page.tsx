'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { UserX, ChevronRight, AlertCircle, CheckCircle, Globe } from 'lucide-react';

export default function AccountDeletionGuide() {
  const [isArabic, setIsArabic] = useState(false);

  const steps = [
    {
      number: 1,
      title: "Navigate to Profile",
      titleAr: "انتقل إلى الملف الشخصي",
      description: "From the home screen, tap the Profile icon in the bottom navigation bar",
      descriptionAr: "من الشاشة الرئيسية، انقر على أيقونة الملف الشخصي في شريط التنقل السفلي",
      image: "/Screenshot_1.png"
    },
    {
      number: 2,
      title: "Access Workshop Profile",
      titleAr: "الوصول إلى ملف الورشة",
      description: "Go to Workshop Profile section and scroll down to find the Delete Account button",
      descriptionAr: "انتقل إلى قسم ملف الورشة وقم بالتمرير لأسفل للعثور على زر حذف الحساب",
      image: "/Screenshot_2.png"
    },
    {
      number: 3,
      title: "Confirm Deletion",
      titleAr: "تأكيد الحذف",
      description: "Click on Delete Account button and confirm by selecting 'Yes' in the confirmation dialog",
      descriptionAr: "انقر على زر حذف الحساب وقم بالتأكيد عن طريق اختيار 'نعم' في مربع التأكيد",
      image: "/Screenshot_3.png"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-950" dir={isArabic ? 'rtl' : 'ltr'}>
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-96 h-96 bg-blue-400/20 rounded-full blur-3xl top-20 left-1/4 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-blue-500/20 rounded-full blur-3xl bottom-20 right-1/4 animate-pulse delay-1000"></div>
      </div>

      <div className="relative max-w-6xl mx-auto px-4 py-12">
        {/* Language Toggle Button */}
        <div className="flex justify-end mb-6">
          <button
            onClick={() => setIsArabic(!isArabic)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl font-semibold text-white shadow-lg hover:scale-105 transition-all duration-300"
            style={{ background: '#1771B7' }}
          >
            <Globe className="w-5 h-5" />
            {isArabic ? 'English' : 'العربية'}
          </button>
        </div>

        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-3xl mb-6 shadow-2xl" style={{background: '#1771B7'}}>
            <UserX className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold text-white mb-4 tracking-tight">
            {isArabic ? 'دليل حذف الحساب' : 'Account Deletion Guide'}
          </h1>
          <p className="text-xl text-blue-200 max-w-3xl mx-auto">
            {isArabic 
              ? 'اتبع هذه الخطوات البسيطة لحذف حساب ورشتك في تطبيق الصناعية'
              : 'Follow these simple steps to delete your Senaeya workshop account'}
          </p>
        </div>

        {/* Important Notice */}
        <div className="bg-red-500/20 backdrop-blur-lg rounded-2xl p-6 mb-12 border-2 border-red-400/50">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0">
              <AlertCircle className="w-8 h-8 text-red-300" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-white">
                {isArabic ? 'تنويه هام' : 'Important Notice'}
              </h3>
              <p className="text-red-100 leading-relaxed">
                {isArabic 
                  ? 'حذف حسابك دائم ولا يمكن التراجع عنه. سيتم حذف جميع بيانات ورشتك ومعلومات العملاء والفواتير بشكل نهائي.'
                  : 'Deleting your account is permanent and cannot be undone. All your workshop data, customer information, and invoices will be permanently removed.'}
              </p>
            </div>
          </div>
        </div>

        {/* Steps */}
        <div className="space-y-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 overflow-hidden hover:scale-102 transition-all duration-300 hover:shadow-2xl"
            >
              <div className="p-8">
                <div className="flex items-start gap-6 mb-6">
                  <div className="flex-shrink-0 w-16 h-16 rounded-2xl flex items-center justify-center shadow-xl" style={{background: '#1771B7'}}>
                    <span className="text-3xl font-bold text-white">{step.number}</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {isArabic ? step.titleAr : step.title}
                    </h3>
                    <p className="text-blue-100 text-lg leading-relaxed">
                      {isArabic ? step.descriptionAr : step.description}
                    </p>
                  </div>
                </div>

                {/* Screenshot Image */}
                <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
                  <div className="flex items-center justify-center">
                    <div className="text-center">
                      <Image
                        src={step.image}
                        alt={`Screenshot ${step.number}`}
                        width={300}
                        height={600}
                        className="rounded-2xl shadow-xl"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {index < steps.length - 1 && (
                <div className="flex justify-center py-4">
                  <ChevronRight className="w-8 h-8 text-blue-300 transform rotate-90" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Success Message */}
        <div className="mt-12 bg-green-500/20 backdrop-blur-lg rounded-2xl p-8 border-2 border-green-400/50">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0">
              <CheckCircle className="w-10 h-10 text-green-300" />
            </div>
            <div className="space-y-3">
              <h3 className="text-2xl font-bold text-white">
                {isArabic ? 'تم حذف الحساب بنجاح' : 'Account Successfully Deleted'}
              </h3>
              <p className="text-green-100 text-lg leading-relaxed">
                {isArabic 
                  ? 'تم حذف حسابك وجميع البيانات المرتبطة به بشكل دائم من نظامنا. شكراً لاستخدامك تطبيق الصناعية.'
                  : 'Your account and all associated data have been permanently removed from our system. Thank you for using Senaeya.'}
              </p>
            </div>
          </div>
        </div>

        {/* Contact Support */}
        <div className="mt-12 bg-white/10 backdrop-blur-xl rounded-2xl p-8 border border-white/20 text-center">
          <h3 className="text-2xl font-bold text-white mb-4">
            {isArabic ? 'هل تحتاج المساعدة؟' : 'Need Help?'}
          </h3>
          <p className="text-blue-100 mb-6">
            {isArabic 
              ? 'إذا كان لديك أي أسئلة أو تحتاج إلى مساعدة في حذف الحساب، يرجى الاتصال بفريق الدعم لدينا.'
              : 'If you have any questions or need assistance with account deletion, please contact our support team.'}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:info@marafy.tv"
              className="inline-flex items-center justify-center px-8 py-4 rounded-xl font-semibold text-white shadow-lg hover:scale-105 transition-all duration-300"
              style={{background: '#1771B7'}}
            >
              📧 info@marafy.tv
            </a>
            <a
              href="tel:+966559307799"
              className="inline-flex items-center justify-center px-8 py-4 rounded-xl font-semibold text-white shadow-lg hover:scale-105 transition-all duration-300"
              style={{background: '#1771B7'}}
            >
              📞 +966 55 930 7799
            </a>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center">
          <p className="text-blue-200 text-sm">
            © 2024 Senaeya - تطبيق الصناعية. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}