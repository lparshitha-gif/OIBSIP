const form=document.querySelector('#task-form'),input=document.querySelector('#task-input');
const pendingList=document.querySelector('#pending-list'),completedList=document.querySelector('#completed-list');
let tasks=JSON.parse(localStorage.getItem('daylist-tasks')||'[]');
document.querySelector('#today').textContent=new Intl.DateTimeFormat(undefined,{weekday:'long',month:'long',day:'numeric'}).format(new Date());
function save(){localStorage.setItem('daylist-tasks',JSON.stringify(tasks));render();}
function safeText(text){return String(text).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function render(){
 pendingList.innerHTML='';completedList.innerHTML='';
 const pending=tasks.filter(t=>!t.done),completed=tasks.filter(t=>t.done);
 document.querySelector('#pending-count').textContent=`${pending.length} pending`;
 document.querySelector('#completed-count').textContent=`${completed.length} completed`;
 const pct=tasks.length?Math.round(completed.length/tasks.length*100):0;
 document.querySelector('#progress-count').textContent=pct+'%';document.querySelector('#progress-bar').style.width=pct+'%';
 [[pending,pendingList,'No pending tasks. Enjoy the breathing room!'],[completed,completedList,'Completed tasks will appear here.']].forEach(([items,list,message])=>{
  if(!items.length){list.innerHTML=`<li class="empty">${message}</li>`;return;}
  items.forEach(task=>{const li=document.createElement('li');li.className='task'+(task.done?' done':'');li.dataset.id=task.id;
   li.innerHTML=`<input type="checkbox" aria-label="Mark complete" ${task.done?'checked':''}><span class="task-text">${safeText(task.text)}</span><div class="actions"><button data-action="edit">Edit</button><button data-action="delete">Delete</button></div>`;
   li.querySelector('input').addEventListener('change',()=>{task.done=!task.done;task.completedAt=task.done?new Date().toISOString():null;save();});
   li.querySelector('[data-action=delete]').addEventListener('click',()=>{tasks=tasks.filter(t=>t.id!==task.id);save();});
   li.querySelector('[data-action=edit]').addEventListener('click',()=>editTask(li,task));
   const stamp=document.createElement('small');stamp.textContent='Added '+new Date(task.createdAt).toLocaleString();stamp.style.cssText='display:block;color:#a0aaa2;font-size:.68rem;margin-left:27px;margin-top:-8px;padding-bottom:8px';li.append(stamp);
   list.append(li);
  });
 });
}
function editTask(li,task){const span=li.querySelector('.task-text'),field=document.createElement('input');field.className='edit-input';field.value=task.text;span.replaceWith(field);field.focus();field.select();
 const finish=()=>{const value=field.value.trim();if(value)task.text=value;save();};
 field.addEventListener('keydown',e=>{if(e.key==='Enter')finish();if(e.key==='Escape')render();});field.addEventListener('blur',finish);
}
form.addEventListener('submit',e=>{e.preventDefault();const text=input.value.trim();if(!text){input.focus();return;}tasks.unshift({id:crypto.randomUUID?crypto.randomUUID():String(Date.now()),text,done:false,createdAt:new Date().toISOString(),completedAt:null});input.value='';save();input.focus();});
render();