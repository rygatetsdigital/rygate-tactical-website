const menu=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',open?'true':'false');menu.textContent=open?'×':'☰'});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu?.setAttribute('aria-expanded','false');if(menu)menu.textContent='☰'}));
const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
const PLATFORM_API_BASE='https://rygate-digital-platform-staging.onrender.com';
const safePublicImageUrl=value=>{
  if(typeof value!=='string'||!value.trim())return '';
  try{
    if(value.startsWith('/api/website-content/media/'))return PLATFORM_API_BASE+value;
    const parsed=new URL(value);
    return parsed.protocol==='https:'?parsed.href:'';
  }catch{return '';}
};
const applyWebsiteContent=content=>{
  if(!content||typeof content!=='object')return;
  document.querySelectorAll('[data-cms]').forEach(node=>{
    const key=node.getAttribute('data-cms');
    if(typeof content[key]==='string'&&content[key].trim())node.textContent=content[key];
  });
  const clients=document.querySelector('[data-cms-client-list]');
  if(clients&&Array.isArray(content.clients)){
    clients.replaceChildren();
    content.clients.slice(0,30).forEach(name=>{
      if(typeof name!=='string'||!name.trim())return;
      const card=document.createElement('div');card.className='client-wordmark';
      const logoUrl=safePublicImageUrl(content.clientLogos?.[name.trim()]);
      if(logoUrl){const logo=document.createElement('img');logo.src=logoUrl;logo.alt=name.trim();logo.loading='lazy';card.appendChild(logo);}
      const label=document.createElement('strong');label.textContent=name.trim();
      card.appendChild(label);clients.appendChild(card);
    });
  }
  const partnerLink=document.querySelector('[data-cms-partner-link]');
  if(partnerLink&&typeof content.partnerUrl==='string'&&/^https:\/\//i.test(content.partnerUrl))partnerLink.href=content.partnerUrl;
  const heroImage=safePublicImageUrl(content.heroImageUrl);
  if(heroImage){const hero=document.querySelector('.hero');if(hero)hero.style.backgroundImage='url("'+heroImage.replace(/"/g,'%22')+'")';}
  const logoImage=safePublicImageUrl(content.logoImageUrl);
  if(logoImage)document.querySelectorAll('.brand img,.footer-brand img').forEach(img=>img.src=logoImage);
  const themes={
    RYGATE_RED:{red:'#C8102E',black:'#090909',charcoal:'#151515'},
    MONOCHROME:{red:'#52525B',black:'#090909',charcoal:'#27272A'},
    NAVY:{red:'#1D4ED8',black:'#0B1220',charcoal:'#172554'}
  };
  const theme=themes[content.theme];if(theme){document.documentElement.style.setProperty('--red',theme.red);document.documentElement.style.setProperty('--black',theme.black);document.documentElement.style.setProperty('--charcoal',theme.charcoal);}
};
fetch(PLATFORM_API_BASE+'/api/website-content/public')
  .then(response=>{if(!response.ok)throw new Error('Website content unavailable');return response.json();})
  .then(result=>applyWebsiteContent(result.content))
  .catch(()=>{/* Keep the published static copy available if the CMS API is sleeping or unavailable. */});

// Public enquiry API. The server separately enforces its ALLOWED_ORIGINS policy.
const ENQUIRY_API=PLATFORM_API_BASE+'/api/enquiries';
const quoteForm=document.getElementById('quoteForm');
const formStatus=document.getElementById('formStatus');
const submitButton=quoteForm?.querySelector('button[type="submit"]');
const servicesSelect=document.getElementById('servicesRequired');
const guardDetails=document.getElementById('guardDetails');
const guardServiceTypes=new Set(['COMMERCIAL_GUARDING','ARMED_RESPONSE','K9_PATROL','VIP_PROTECTION','EVENT_SECURITY']);
const updateGuardFields=()=>{
  const needsGuardDetails=Array.from(servicesSelect?.selectedOptions||[]).some(option=>guardServiceTypes.has(option.value));
  if(guardDetails){
    guardDetails.classList.toggle('is-visible',needsGuardDetails);
    guardDetails.setAttribute('aria-hidden',needsGuardDetails?'false':'true');
  }
};
servicesSelect?.addEventListener('change',updateGuardFields);
updateGuardFields();

document.querySelectorAll('[data-form-kind="assessment"]').forEach(link=>{
  link.addEventListener('click',()=>{
    const assessment=document.querySelector('[name="riskAssessmentRequested"]');
    const quotation=document.querySelector('[name="quotationRequested"]');
    if(assessment)assessment.value='true';
    if(quotation)quotation.value='false';
    const heading=quoteForm?.querySelector('.form-title');
    if(heading)heading.textContent='Security assessment request';
    if(formStatus)formStatus.textContent='Complete the fields below to request a security assessment.';
  });
});

quoteForm?.addEventListener('submit',async event=>{
  event.preventDefault();
  if(!quoteForm.reportValidity())return;
  const data=new FormData(quoteForm);
  const payload={
    contactName:String(data.get('contactName')||'').trim(),
    jobTitle:'Authorised Representative',
    companyName:String(data.get('companyName')||'').trim(),
    email:String(data.get('email')||'').trim(),
    phone:String(data.get('phone')||'').trim(),
    preferredContactMethod:String(data.get('preferredContactMethod')||'PHONE'),
    siteAddress:String(data.get('siteAddress')||'').trim(),
    suburbOrCity:String(data.get('suburbOrCity')||'').trim(),
    province:String(data.get('province')||''),
    siteType:String(data.get('siteType')||''),
    servicesRequired:data.getAll('servicesRequired').map(String),
    numberOfGuards:Number(data.get('numberOfGuards')),
    shiftCoverage:String(data.get('shiftCoverage')||''),
    armedRequirement:String(data.get('armedRequirement')||''),
    targetStartDate:String(data.get('targetStartDate')||''),
    riskAssessmentRequested:data.get('riskAssessmentRequested')==='true',
    quotationRequested:data.get('quotationRequested')==='true',
    securityRequirements:String(data.get('securityRequirements')||'').trim()
  };
  if(submitButton)submitButton.disabled=true;
  if(formStatus)formStatus.textContent='Submitting your enquiry securely…';
  try{
    const response=await fetch(ENQUIRY_API,{
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify(payload)
    });
    const result=await response.json().catch(()=>({}));
    if(!response.ok){
      const message=result.errors?.join(' ')||result.error||'Your enquiry could not be submitted. Please try again.';
      throw new Error(message);
    }
    const reference=result.referenceNumber||result.enquiry?.referenceNumber||'';
    if(formStatus)formStatus.textContent=reference
      ? 'Thank you. Your enquiry has been received. Reference: '+reference+'. Our team will contact you.'
      : 'Thank you. Your enquiry has been received by Rygate Tactical Solutions.';
    quoteForm.reset();
    const assessment=document.querySelector('[name="riskAssessmentRequested"]');
    const quotation=document.querySelector('[name="quotationRequested"]');
    if(assessment)assessment.value='false';
    if(quotation)quotation.value='true';
    const heading=quoteForm.querySelector('.form-title');
    if(heading)heading.textContent='Your enquiry';
  }catch(error){
    if(formStatus)formStatus.textContent=error instanceof Error?error.message:'Submission failed. Please try again.';
  }finally{
    if(submitButton)submitButton.disabled=false;
  }
});


// Secure public recruitment intake. CV files are PDF-only and size-limited by the API.
const RECRUITMENT_API=PLATFORM_API_BASE+'/api/recruitment';
const careerForm=document.getElementById('careerForm');
const careerStatus=document.getElementById('careerStatus');
const careerButton=careerForm?.querySelector('button[type="submit"]');
const vacancySelect=document.getElementById('careerVacancy');
const positionInput=document.getElementById('careerPosition');

if(vacancySelect){
  fetch(RECRUITMENT_API+'/vacancies')
    .then(response=>{if(!response.ok)throw new Error('Vacancies unavailable');return response.json();})
    .then(result=>{
      (result.vacancies||[]).forEach(vacancy=>{
        const option=document.createElement('option');
        option.value=vacancy.id;
        option.textContent=vacancy.title+' — '+(vacancy.location||'South Africa');
        option.dataset.title=vacancy.title;
        vacancySelect.appendChild(option);
      });
    })
    .catch(()=>{if(careerStatus)careerStatus.textContent='You may still submit a general application if no vacancy is listed.';});
  vacancySelect.addEventListener('change',()=>{
    const selected=vacancySelect.selectedOptions[0];
    if(selected?.dataset.title&&positionInput)positionInput.value=selected.dataset.title;
  });
}

careerForm?.addEventListener('submit',async event=>{
  event.preventDefault();
  if(!careerForm.reportValidity())return;
  const data=new FormData(careerForm);
  const file=data.get('cvFile');
  if(!(file instanceof File)||file.size<1||file.size>4*1024*1024||(file.type&&file.type!=='application/pdf')||!file.name.toLowerCase().endsWith('.pdf')){
    if(careerStatus)careerStatus.textContent='Please attach a valid PDF CV no larger than 4 MB.';
    return;
  }
  if(careerButton)careerButton.disabled=true;
  if(careerStatus)careerStatus.textContent='Submitting your application securely…';
  try{
    const cvBase64=await new Promise((resolve,reject)=>{
      const reader=new FileReader();
      reader.onload=()=>resolve(String(reader.result||'').split(',')[1]||'');
      reader.onerror=()=>reject(new Error('Unable to read the CV file.'));
      reader.readAsDataURL(file);
    });
    const payload={
      fullName:String(data.get('fullName')||'').trim(),
      email:String(data.get('email')||'').trim(),
      phone:String(data.get('phone')||'').trim(),
      location:String(data.get('location')||'').trim(),
      vacancyId:String(data.get('vacancyId')||'')||null,
      positionAppliedFor:String(data.get('positionAppliedFor')||'').trim(),
      psiraNumber:String(data.get('psiraNumber')||'').trim(),
      psiraGrade:String(data.get('psiraGrade')||'').trim(),
      psiraExpiry:String(data.get('psiraExpiry')||'')||null,
      coverNote:String(data.get('coverNote')||'').trim(),
      consent:data.get('consent')==='true',
      cvFileName:file.name,
      cvMimeType:'application/pdf',
      cvBase64
    };
    const response=await fetch(RECRUITMENT_API+'/applications',{
      method:'POST',headers:{'Content-Type':'application/json'},credentials:'omit',body:JSON.stringify(payload)
    });
    const result=await response.json().catch(()=>({}));
    if(!response.ok)throw new Error(result.error||'Your application could not be submitted. Please try again.');
    if(careerStatus)careerStatus.textContent='Application received. Your candidate reference is '+result.candidateReference+'. Keep this reference for future correspondence.';
    careerForm.reset();
  }catch(error){
    if(careerStatus)careerStatus.textContent=error instanceof Error?error.message:'Application submission failed. Please try again.';
  }finally{
    if(careerButton)careerButton.disabled=false;
  }
});
