BI RAY - ZIP 1: Core + Design - Microsoft Official Look
=====================================================
তুমি কোডিং পারো না - শুধু এই ৩টা কাজ করো:

১) ব্যাকআপ (১ মিনিট):
   - তোমার প্রজেক্ট ফোল্ডার C:\Users\HP EliteBook\Projects\field-reporting-saas\bi-ray
     কে কপি করে Desktop এ BI-Ray-Backup নামে রাখো।
   - অথবা Terminal এ: git add . && git commit -m "backup before ZIP1"

২) ZIP পেস্ট করো:
   - এই ZIP এর ভিতরের ফাইলগুলো তোমার bi-ray ফোল্ডারে পেস্ট করো (Replace All দিবে)
   - ফাইল: config/theme.json, app/layout.tsx, app/globals.css, components/Header.tsx, components/Sidebar.tsx
   - আগের ডেটা, Hierarchy, Reports, Supabase - কিছুই মুছবে না, শুধু দেখতে বদলাবে

৩) Terminal এ ২টা কমান্ড:
   npm run build
   vercel --prod

৪) ব্রাউজারে চেক করো:
   - bi-ray.vercel.app খুলো, Incognito তে
   - নতুন Microsoft লুক: সাদা ব্যাকগ্রাউন্ড, হালকা গ্রে কার্ড, নীল বাটন
   - ডিফল্ট English দেখবে, LanguageToggle দিয়ে BN করা যাবে
   - পছন্দ না হলে: ব্যাকআপ ফোল্ডার থেকে আগের ফাইল ফিরিয়ে আনো - ১ ক্লিক Rollback

এই ZIP 1 এ আছে:
- Microsoft Fluent Official Look, হালকা রঙ
- ৬টা থিম: Microsoft Blue (Default), Teal, Green, Purple, Orange, Slate Gray
- ডিফল্ট English, International Standard UI
- Dynamic + Resettable: Theme Reset দিলে Microsoft Blue তে ফিরে যাবে

পরের ZIP: ZIP 2 Transformation 40টা
