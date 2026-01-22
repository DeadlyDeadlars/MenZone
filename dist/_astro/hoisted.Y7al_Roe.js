import"./hoisted.CKHRJ_wq.js";async function a(){const t=await(await fetch("/api/reviews")).json(),n=document.getElementById("reviews-container");n.innerHTML=t.map(e=>`
        <div class="bg-white rounded-lg shadow p-4 md:p-6">
          <div class="flex flex-col sm:flex-row justify-between gap-4 mb-4">
            <div>
              <div class="flex items-center gap-3 mb-2">
                <p class="font-semibold">${e.author}</p>
                <div class="flex">
                  ${'<svg class="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>'.repeat(e.rating)}
                </div>
              </div>
              <p class="text-gray-600 text-sm md:text-base mb-2">${e.text}</p>
              <p class="text-xs text-gray-500">${e.date}</p>
            </div>
            <div class="flex sm:flex-col gap-2">
              ${e.status==="pending"?`
                <button onclick="updateReview(${e.id}, 'approved')" class="bg-green-600 text-white px-4 py-2 rounded text-sm hover:bg-green-700 whitespace-nowrap">
                  Одобрить
                </button>
                <button onclick="updateReview(${e.id}, 'rejected')" class="bg-red-600 text-white px-4 py-2 rounded text-sm hover:bg-red-700 whitespace-nowrap">
                  Отклонить
                </button>
              `:`
                <span class="px-4 py-2 rounded text-sm bg-green-100 text-green-800 text-center">
                  Опубликован
                </span>
              `}
            </div>
          </div>
        </div>
      `).join("")}window.updateReview=async(s,t)=>{await fetch("/api/reviews",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:s,status:t})}),a()};a();
