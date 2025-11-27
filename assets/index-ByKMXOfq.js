(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))s(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&s(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function s(i){if(i.ep)return;i.ep=!0;const o=e(i);fetch(i.href,o)}})();class a{static setApiUrl(t){this.apiUrl=t}static async findAll(){return(await fetch(this.apiUrl+"contacts")).json()}static async create(t){return(await fetch(this.apiUrl+"contacts",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({firstname:t.firstname,lastname:t.lastname,email:t.email})})).json()}static async updateOne(t){return(await fetch(this.apiUrl+"contacts/"+t.id,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({firstname:t.firstname,lastname:t.lastname,email:t.email})})).json()}static async deleteOneById(t){return(await fetch(this.apiUrl+"contacts/"+t,{method:"DELETE"})).json()}}function c(n){return`  
  <tr data-id="${n.id}" class="contact-row">
              <td class="p-4">
                <span class="firstname isEditing-hidden">${n.firstname}</span>
                <input
                  type="text"
                  class="input-firstname isEditing-visible w-full mt-1 block w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  value="${n.firstname}"
                />
              </td>
              <td class="p-4">
                <span class="lastname isEditing-hidden">${n.lastname}</span>
                <input
                  type="text"
                  class="input-lastname isEditing-visible w-full mt-1 block w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  value="${n.lastname}"
                />
              </td>
              <td class="p-4">
                <span class="email isEditing-hidden">${n.email}</span>
                <input
                  type="text"
                  class="input-email isEditing-visible w-full mt-1 block w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  value="${n.email}"
                />
              </td>
              <td class="p-4">
                <div class="flex justify-end space-x-2">
                  <button
                    class="btn-check isEditing-visible bg-green-400 hover:bg-green-500 text-white font-bold py-2 px-4 rounded-md"
                  >
                    <i class="fa-solid fa-check"></i>
                  </button>
                  <button
                    class="btn-edit isEditing-hidden bg-yellow-400 hover:bg-yellow-500 text-white font-bold py-2 px-4 rounded-md"
                  >
                    <i class="fa-solid fa-pen-to-square"></i>
                  </button>
                  <button
                    class="btn-delete isEditing-hidden bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-md"
                  >
                    <i class="fa-solid fa-trash"></i>
                  </button>
                </div>
              </td>
  </tr>`}class l{constructor(t){this.id=t.id,this.firstname=t.firstname,this.lastname=t.lastname,this.email=t.email,this.domElt=null}render(){const t=document.createElement("template");return t.innerHTML=c(this),this.domElt=t.content.firstElementChild,this.initEvents(),this.domElt}async update(t){if(window.Contactlist.checkEntries(t))return this.firstname=t.firstname,this.lastname=t.lastname,this.email=t.email,this.domElt.querySelector(".firstname").innerText=this.firstname,this.domElt.querySelector(".lastname").innerText=this.lastname,this.domElt.querySelector(".email").innerText=this.email,this.domElt.classList.remove("isEditing"),await a.updateOne(this)}initEvents(){this.domElt.querySelector(".btn-delete").addEventListener("click",()=>{window.Contactlist.deleteOneById(this.id)}),this.domElt.querySelector(".btn-edit").addEventListener("click",()=>{this.domElt.classList.add("isEditing")}),this.domElt.querySelector(".btn-check").addEventListener("click",()=>{this.update({firstname:this.domElt.querySelector(".input-firstname").value,lastname:this.domElt.querySelector(".input-lastname").value,email:this.domElt.querySelector(".input-email").value})})}}function d(){return`<!-- Aside gauche pour le formulaire -->
      <aside class="w-1/3 bg-gray-200 p-6 pb-12">
        <h2 class="text-xl font-bold mb-4">Add a Contact</h2>
        <div class="mb-4">
          <label class="block text-gray-700">Firstname</label>
          <input
            type="text"
            class="formFirstname mt-1 block w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            placeholder="Alex"
          />
        </div>
        <div class="mb-4">
          <label class="block text-gray-700">Lastname</label>
          <input
            type="text"
            class="formLastname mt-1 block w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            placeholder="Doe"
          />
        </div>
        <div class="mb-4">
          <label class="block text-gray-700">Email</label>
          <input
            type="email"
            class="formEmail mt-1 block w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            placeholder="alex.doe@gmail.com"
          />
        </div>
        <button
          class="addCta w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md"
        >
          Add
        </button>
      </aside>

      <!-- Section droite pour la liste des contacts -->
      <section class="w-2/3 p-6">
        <div class="flex justify-between items-center mb-4">
          <h2 class="text-xl font-bold mb-4">Contacts List</h2>
          <p class="text-gray-600 mb-4">
            Contacts Count : <span class="font-bold contact-count">xxx</span>
          </p>
        </div>

        <!-- Filtre de recherche -->
        <div class="mb-4">
          <input
            type="text"
            class="filterInput mt-1 block w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            placeholder="Search a contact"
          />
        </div>

        <!-- Liste des contacts triée et filtrée -->
        <table class="table-auto w-full contacts-table">
          <thead>
            <tr class="bg-gray-200">
              <th class="text-left p-4 rounded-tl-lg">
                <a class="sortFirstname" href="#">Firstname</a>
              </th>
              <th class="text-left p-4"><a class="sortLastname" href="#">Lastname</a></th>
              <th class="text-left p-4">
                <a class="sortEmail" href="#">Email</a>
              </th>
              <th class="text-right p-4 rounded-tr-lg">Actions</th>
            </tr>
          </thead>
          <tbody class="contact-list">
            
          </tbody>
        </table>
      </section>

      <footer class="w-full bg-gray-500 text-white text-xs p-2">
        &copy; EAFC 2025 Contacts App. All rights reserved.
      </footer>`}class m{constructor(t){this.domEl=document.querySelector(t.el),this.form=null,this.contactList=null,this.contacts=[],a.setApiUrl(t.url),this.loadContacts()}async loadContacts(){const t=await a.findAll();this.contacts=t.map(e=>new l(e)),this.render()}render(){this.domEl.innerHTML=d(),this.form=this.domEl.querySelector("aside"),this.contactList=this.domEl.querySelector(".contact-list"),this.contacts.forEach(t=>this.contactList.append(t.render())),this.renderContactCount(this.contacts),this.initEvents()}getContactCount(t){return t.length}renderContactCount(t){this.domEl.querySelector(".contact-count").innerText=this.getContactCount(t)}resetForm(){this.form.querySelector(".formFirstname").value="",this.form.querySelector(".formLastname").value="",this.form.querySelector(".formEmail").value=""}checkEntries(t){if(!t.firstname||!t.lastname||!t.email){alert("All fields are required");return}return!0}async addContact(t){if(this.checkEntries(t)){const e=await a.create(t),s=new l(e);this.contacts.push(s),this.contactList.append(s.render()),this.renderContactCount(this.contacts)}}async deleteOneById(t){await a.deleteOneById(t),this.contacts.splice(this.contacts.findIndex(e=>e.id==t),1),this.domEl.querySelector(`[data-id="${t}"]`).remove(),this.renderContactCount(this.contacts)}sortContactsByField(t){t.classList.contains("sortFirstname")?this.contacts.sort((e,s)=>e.firstname.localeCompare(s.firstname)):t.classList.contains("sortLastname")?this.contacts.sort((e,s)=>e.lastname.localeCompare(s.lastname)):t.classList.contains("sortEmail")&&this.contacts.sort((e,s)=>e.email.localeCompare(s.email)),this.render()}searchInTable(t){const e=this.contacts.filter(s=>s.firstname.toLowerCase().includes(t)||s.lastname.toLowerCase().includes(t)||s.email.toLowerCase().includes(t));this.contactList.innerHTML="",e.forEach(s=>this.contactList.append(s.render())),this.renderContactCount(e)}initEvents(){this.domEl.querySelector(".addCta").addEventListener("click",t=>{this.addContact({firstname:this.form.querySelector(".formFirstname").value,lastname:this.form.querySelector(".formLastname").value,email:this.form.querySelector(".formEmail").value}),this.resetForm()}),this.domEl.querySelector("thead").addEventListener("click",t=>{this.sortContactsByField(t.target)}),this.domEl.querySelector(".filterInput").addEventListener("input",t=>{const e=t.target.value.toLowerCase();this.searchInTable(e)})}}window.Contactlist=new m({el:"#app",url:"https://691b0e532d8d7855757146d3.mockapi.io/"});
