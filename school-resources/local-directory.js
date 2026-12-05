(() => {
  const root=document.querySelector('[data-local-directory]');
  if(!root)return;
  const list=root.querySelector('ul'),rows=[...list.children],form=root.querySelector('form'),input=form.querySelector('input'),status=form.querySelector('[role=status]'),clear=form.querySelector('[type=reset]'),more=root.querySelector('.local-directory-more');
  const type=root.dataset.localDirectory;
  const normalise=text=>text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
  const names=rows.map(row=>normalise(row.querySelector('b')?.textContent||row.textContent));
  let expanded=false;
  const render=()=>{
    const query=normalise(input.value),matches=rows.filter((_,i)=>query.split(' ').every(word=>names[i].split(' ').some(part=>part.startsWith(word))));
    const visible=expanded?matches:matches.slice(0,6),shown=new Set(visible);
    rows.forEach(row=>row.hidden=!shown.has(row));
    clear.hidden=!query;
    status.textContent=matches.length?`Showing ${visible.length} of ${matches.length} ${query?'matching ':''}${type}.`:`No matching ${type}. Try a shorter name${type==='schools'?' or ask about your school below':''}.`;
    more.hidden=matches.length<=6;
    more.textContent=expanded?'Show fewer':`Show all ${matches.length} ${query?'matching ':''}${type}`;
    more.setAttribute('aria-expanded',String(expanded));
  };
  if(type==='schools'){
    const field=document.querySelector('input[name="School"]');
    if(field)for(const row of rows){
      const name=row.querySelector('b')?.textContent.trim();if(!name)continue;
      const action=document.createElement('a');action.className='local-school-enquire';action.href='#enquiry';action.textContent='Ask about this school';action.setAttribute('aria-label',`Ask about ${name}`);
      action.addEventListener('click',()=>{field.value=name;field.dispatchEvent(new Event('input',{bubbles:true}));field.dispatchEvent(new Event('change',{bubbles:true}));requestAnimationFrame(()=>field.focus({preventScroll:true}));});
      row.append(action);
    }
  }
  form.hidden=false;root.classList.add('local-directory-ready');
  input.addEventListener('input',()=>{expanded=false;render();});
  form.addEventListener('reset',()=>{input.value='';expanded=false;render();input.focus();});
  form.addEventListener('submit',e=>{e.preventDefault();const first=rows.find(row=>!row.hidden)?.querySelector('a');first?.focus();});
  more.addEventListener('click',()=>{expanded=!expanded;render();if(!expanded)input.focus();});
  render();
})();

