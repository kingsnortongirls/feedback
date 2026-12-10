/* Feedback Hub: every written improvement answer must contain at least 20 words. */
(() => {
'use strict';
const min=20,root=document.getElementById('tasks');
if(!root)return;
const words=s=>(s.trim().match(/\S+/g)||[]).length;
const answers=()=>Array.from(root.querySelectorAll('textarea'));
function check(field){
 let note=field.nextElementSibling;
 if(!note||!note.classList.contains('minimum-word-count')){
  note=document.createElement('div');note.className='minimum-word-count';
  note.setAttribute('role','status');field.insertAdjacentElement('afterend',note);
 }
 const n=words(field.value),remaining=Math.max(0,min-n);
 note.textContent=n+' / '+min+' words minimum'+(remaining?' · '+remaining+' more needed':' ✓');
 note.style.cssText='margin:5px 0 10px;font-size:.83rem;font-weight:700;color:'+(remaining?'#a23b28':'#146c52');
 field.setAttribute('aria-invalid',remaining?'true':'false');
}
const refresh=()=>answers().forEach(check);
root.addEventListener('input',e=>{if(e.target.matches('textarea'))check(e.target)});
new MutationObserver(records=>{
 if(records.some(record=>Array.from(record.addedNodes).some(n=>n.nodeType===1&&(n.matches('textarea')||n.querySelector('textarea')))))refresh();
}).observe(root,{childList:true,subtree:true});
document.addEventListener('click',e=>{
 if(!e.target.closest('#print'))return;
 const fields=answers(),bad=fields.find(f=>words(f.value)<min);
 if(!fields.length||!bad)return;
 e.preventDefault();e.stopImmediatePropagation();
 const n=words(bad.value);
 alert('Each improvement task must contain at least 20 words before printing. Task '+(fields.indexOf(bad)+1)+' has '+n+' words. Write '+(min-n)+' more.');
 bad.focus();
},true);
const style=document.createElement('style');
style.textContent='@media print{.minimum-word-count{display:none!important}}';
document.head.append(style);
refresh();
})();
/* Standard printed Feedback Actioned stamp, including dynamically generated print sheets. */
(()=>{const style=document.createElement('style');style.textContent="@media print{.teacher-stamp.kngs-actioned,.stamp.kngs-actioned,#feedback-stamp.kngs-actioned{display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:5px!important;text-align:center!important;box-sizing:border-box!important}.kngs-actioned .kngs-seen{font-size:10px!important;font-weight:700!important;line-height:1.15!important;margin:0!important}.kngs-actioned .actionedStamp{display:block!important;border:2px solid #185a40!important;border-radius:4px!important;color:#185a40!important;font-size:12px!important;font-weight:900!important;line-height:1.15!important;padding:5px 6px!important;text-transform:uppercase!important;transform:rotate(-7deg)!important;letter-spacing:.3px!important;margin:0!important;-webkit-print-color-adjust:exact;print-color-adjust:exact}}";document.head.append(style);function stamp(){for(const box of document.querySelectorAll('.teacher-stamp,.stamp,#feedback-stamp')){if(box.classList.contains('kngs-actioned')||box.querySelector('.actionedStamp'))continue;if(!/^(teacher\s*(seen|stamp)|feedback\s*stamp)$/i.test(box.textContent.trim()))continue;box.classList.add('kngs-actioned');box.innerHTML='<span class="kngs-seen">Teacher Seen</span><span class="actionedStamp">Feedback<br>Actioned</span>';box.setAttribute('aria-label','Teacher Seen: Feedback Actioned')}}stamp();new MutationObserver(stamp).observe(document.body,{childList:true,subtree:true});window.addEventListener('beforeprint',stamp);})();
