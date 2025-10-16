<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>سینماپلاس 🎬</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://cdn.jsdelivr.net/gh/rastikerdar/shabnam-font@v5.0.1/font-face.css" rel="stylesheet">
  <style>
    body { font-family: 'Shabnam', sans-serif; }
    /* Scroll افقی دسته‌بندی‌ها */
    .movies-row::-webkit-scrollbar { height: 8px; }
    .movies-row::-webkit-scrollbar-thumb { background: #555; border-radius: 4px; }
  </style>
</head>
<body class="bg-black text-white">

<!-- هدر -->
<header class="fixed w-full z-50 bg-black/80 backdrop-blur-md px-6 py-4 flex items-center justify-between">
  <h1 class="text-2xl font-bold text-red-600">سینماپلاس</h1>
  <div class="flex items-center gap-4">
    <input type="text" placeholder="جستجو فیلم..." class="bg-gray-800 text-white p-2 rounded w-60 focus:outline-none">
    <div id="userSection" class="flex items-center gap-2">
      <a href="login.html" class="bg-red-600 px-4 py-2 rounded">ورود</a>
    </div>
  </div>
</header>

<main class="pt-28 max-w-6xl mx-auto px-4 space-y-12">

  <!-- بنر اصلی -->
  <section class="relative bg-gray-900 rounded-xl overflow-hidden h-80 flex items-end" style="background-image: url('https://i.ibb.co/gzRxCYr/movie1.jpg'); background-size: cover;">
    <div class="bg-black/50 p-6 w-full">
      <h2 class="text-3xl font-bold mb-2">فیلم نمونه ۱</h2>
      <p class="mb-4">یک فیلم هیجان‌انگیز با داستان جذاب و صحنه‌های دیدنی.</p>
      <button class="bg-red-600 hover:bg-red-700 px-6 py-2 rounded font-bold">تماشا کن</button>
    </div>
  </section>

  <!-- دسته‌بندی فیلم‌ها -->
  <section>
    <h3 class="text-xl font-bold mb-4">محبوب‌ترین‌ها</h3>
    <div class="movies-row flex gap-4 overflow-x-auto">
      <div class="min-w-[200px] bg-gray-800 rounded-lg overflow-hidden relative hover:scale-105 transition-transform cursor-pointer">
        <img src="https://i.ibb.co/gzRxCYr/movie1.jpg" class="w-full h-56 object-cover">
        <p class="absolute bottom-2 right-2 bg-black/60 px-2 py-1 rounded text-sm">فیلم ۱</p>
      </div>
      <div class="min-w-[200px] bg-gray-800 rounded-lg overflow-hidden relative hover:scale-105 transition-transform cursor-pointer">
        <img src="https://i.ibb.co/7JbHw9h/movie2.jpg" class="w-full h-56 object-cover">
        <p class="absolute bottom-2 right-2 bg-black/60 px-2 py-1 rounded text-sm">فیلم ۲</p>
      </div>
      <div class="min-w-[200px] bg-gray-800 rounded-lg overflow-hidden relative hover:scale-105 transition-transform cursor-pointer">
        <img src="https://i.ibb.co/8z9q0yK/movie3.jpg" class="w-full h-56 object-cover">
        <p class="absolute bottom-2 right-2 bg-black/60 px-2 py-1 rounded text-sm">فیلم ۳</p>
      </div>
    </div>
  </section>

  <section>
    <h3 class="text-xl font-bold mb-4">جدیدترین‌ها</h3>
    <div class="movies-row flex gap-4 overflow-x-auto">
      <div class="min-w-[200px] bg-gray-800 rounded-lg overflow-hidden relative hover:scale-105 transition-transform cursor-pointer">
        <img src="https://i.ibb.co/7JbHw9h/movie2.jpg" class="w-full h-56 object-cover">
        <p class="absolute bottom-2 right-2 bg-black/60 px-2 py-1 rounded text-sm">فیلم ۴</p>
      </div>
      <div class="min-w-[200px] bg-gray-800 rounded-lg overflow-hidden relative hover:scale-105 transition-transform cursor-pointer">
        <img src="https://i.ibb.co/gzRxCYr/movie1.jpg" class="w-full h-56 object-cover">
        <p class="absolute bottom-2 right-2 bg-black/60 px-2 py-1 rounded text-sm">فیلم ۵</p>
      </div>
    </div>
  </section>

</main>

<!-- فوتر -->
<footer class="bg-black/90 text-gray-400 mt-12 py-6 px-4 text-center">
  <p>© 2025 سینماپلاس | تمام حقوق محفوظ است</p>
</footer>

<script type="module" src="./js/main.js"></script>
</body>
</html>
