import"./hoisted.CKHRJ_wq.js";async function c(){try{const o=await(await fetch("/products.json")).json(),e=document.getElementById("products"),s=document.getElementById("loading");if(o.length===0){s.innerHTML="<p>Товары не найдены</p>";return}e.innerHTML=o.map(t=>`
        <div data-cat="${t.category}">
          <article class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
            <div class="bg-gray-200 h-48 flex items-center justify-center">
              <span class="text-gray-500">Фото товара</span>
            </div>
            <div class="p-4">
              <h3 class="font-semibold text-lg mb-1">${t.name}</h3>
              <p class="text-gray-600 text-sm mb-2">${t.category}</p>
              <p class="text-xl font-bold">${t.price} ₽</p>
            </div>
          </article>
        </div>
      `).join(""),s.classList.add("hidden"),e.classList.remove("hidden"),l()}catch{document.getElementById("loading").innerHTML="<p>Ошибка загрузки товаров</p>"}}function l(){const a=document.querySelectorAll(".filter-btn"),o=document.querySelectorAll("#products > div");a.forEach(e=>{e.addEventListener("click",()=>{const s=e.dataset.category;a.forEach(t=>{t.classList.toggle("bg-black",t===e),t.classList.toggle("text-white",t===e),t.classList.toggle("bg-gray-200",t!==e)}),o.forEach(t=>{const n=t;n.style.display=!s||n.dataset.cat===s?"":"none"})})})}c();
