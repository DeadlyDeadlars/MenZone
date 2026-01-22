import"./hoisted.CKHRJ_wq.js";async function s(){const d=await(await fetch("/api/products")).json(),o=document.getElementById("products-table");o.innerHTML=d.map(e=>`
        <tr class="hover:bg-gray-50">
          <td class="px-4 py-4">
            <div class="flex items-center gap-3">
              <div class="w-12 h-12 bg-gray-200 rounded flex-shrink-0"></div>
              <div>
                <p class="font-medium text-sm">${e.name}</p>
                <p class="text-xs text-gray-500 md:hidden">${e.category}</p>
              </div>
            </div>
          </td>
          <td class="px-4 py-4 text-sm hidden md:table-cell">${e.category}</td>
          <td class="px-4 py-4 text-sm font-medium">${e.price} ₽</td>
          <td class="px-4 py-4 text-right">
            <button onclick="deleteProduct(${e.id})" class="text-red-600 hover:text-red-800 text-sm">Удалить</button>
          </td>
        </tr>
      `).join("")}window.showAddModal=()=>document.getElementById("modal").classList.remove("hidden");window.hideModal=()=>document.getElementById("modal").classList.add("hidden");window.deleteProduct=async t=>{confirm("Удалить товар?")&&(await fetch("/api/products",{method:"DELETE",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:t})}),s())};document.getElementById("product-form").addEventListener("submit",async t=>{t.preventDefault();const d=new FormData(t.target);await fetch("/api/products",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(Object.fromEntries(d))}),t.target.reset(),hideModal(),s()});s();
