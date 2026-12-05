import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile,access} from 'node:fs/promises'
import {practiceAreas} from '../src/data/practiceAreasData.js'
import {advocate,team,courts} from '../src/data/advocateData.js'
import {articles} from '../src/data/articlesData.js'

const source = path => readFile(new URL(`../${path}`,import.meta.url),'utf8')

test('practice areas have complete unique detail destinations',()=>{
  assert.equal(practiceAreas.length,8)
  assert.equal(new Set(practiceAreas.map(area=>area.slug)).size,practiceAreas.length)
  for(const area of practiceAreas){
    assert.ok(area.name && area.summary && area.procedure)
    assert.ok(area.overview && area.serviceIntro && area.services.length>0 && area.approach.length>0)
    assert.ok(area.matters.length>0)
    assert.match(area.slug,/^[a-z0-9-]+$/)
  }
})

test('team and firm contact details are present',()=>{
  assert.deepEqual(team.map(member=>member.name),['Deepak Bhardwaj','Shakil Sheikh','Shakeel Abbas','Ayush Singh'])
  assert.equal(advocate.contact_number,'9810376864')
  assert.equal(advocate.international_contact_number,'+919810376864')
  assert.equal(advocate.email,'Deepakbhardwaj0931@gmail.com')
  assert.equal(courts.length,3)
})

test('enquiry form sends directly through the server email function',async()=>{
  const form=await source('src/components/EnquiryForm/EnquiryForm.jsx')
  const service=await source('src/services/enquiryService.js')
  assert.match(form,/await submitEnquiry\(values\)/)
  assert.match(service,/\.netlify\/functions\/send-enquiry/)
  assert.match(service,/formsubmit\.co\/ajax/)

  const {handler}=await import('../netlify/functions/send-enquiry.mjs')
  const previousKey=process.env.RESEND_API_KEY
  const previousFrom=process.env.CONTACT_FROM_EMAIL
  const previousFetch=globalThis.fetch
  process.env.RESEND_API_KEY='test-key'
  process.env.CONTACT_FROM_EMAIL='Website <web@test.example>'
  let sent
  globalThis.fetch=async(_url,options)=>{sent=JSON.parse(options.body);return new Response('{}',{status:200})}
  try {
    const result=await handler({httpMethod:'POST',body:JSON.stringify({fullName:'<script>alert(1)</script>',email:'client@example.com',phone:'9810376864',practiceArea:'Criminal Law',subject:'Consultation',message:'Please contact me.',consent:true})})
    assert.equal(result.statusCode,200)
    assert.equal(sent.to[0],'Deepakbhardwaj0931@gmail.com')
    assert.equal(sent.reply_to,'client@example.com')
    assert.match(sent.text,/Please contact me\./)
    assert.match(sent.html,/New website enquiry/)
    assert.match(sent.html,/&lt;script&gt;alert\(1\)&lt;\/script&gt;/)
    assert.doesNotMatch(sent.html,/<script>alert\(1\)<\/script>/)

    const {submitEnquiry}=await import('../src/services/enquiryService.js')
    const calls=[]
    globalThis.fetch=async(url,options)=>{
      calls.push({url,options})
      return calls.length===1
        ? {ok:false,status:503,json:async()=>({error:'unavailable'})}
        : {ok:true,status:200,json:async()=>({success:'true'})}
    }
    const fallback=await submitEnquiry({fullName:'Test Client',email:'client@example.com',phone:'9810376864',practiceArea:'Criminal Law',subject:'Consultation',message:'Please contact me.',consent:true})
    assert.equal(fallback.success,'true')
    assert.match(calls[1].url,/formsubmit\.co\/ajax\/Deepakbhardwaj0931@gmail\.com/)
    assert.equal(JSON.parse(calls[1].options.body)._template,'table')
  } finally {
    if(previousKey===undefined) delete process.env.RESEND_API_KEY; else process.env.RESEND_API_KEY=previousKey
    if(previousFrom===undefined) delete process.env.CONTACT_FROM_EMAIL; else process.env.CONTACT_FROM_EMAIL=previousFrom
    globalThis.fetch=previousFetch
  }
})

test('practice topics open a detail dialog and link to full overview pages',async()=>{
  const page=await source('src/pages/PracticeAreas/PracticeAreas.jsx')
  assert.match(page,/PracticeAreaExplorer/)
  const explorer=await source('src/components/PracticeAreaExplorer/PracticeAreaExplorer.jsx')
  assert.match(explorer,/role="dialog"|<dialog/)
  assert.match(explorer,/to=\{`\/practice-areas\/\$\{selected\.slug\}`\}/)
  const routes=await source('src/routes/AppRoutes.jsx')
  assert.match(routes,/practice-areas\/:slug/)
  const about=await source('src/pages/About/About.jsx')
  assert.match(about,/<PracticeAreaExplorer eyebrow="Our work" heading="Practice areas"/)
})

test('team has a dedicated route and concise advocate profiles',async()=>{
  const page=await source('src/pages/Team/Team.jsx')
  assert.match(page,/team\.map\(/)
  const routes=await source('src/routes/AppRoutes.jsx')
  assert.match(routes,/\['our-team',Team\]/)
  for(const person of team) assert.ok(person.bio.length>25)
})

test('courts section has a dark background and readable labels',async()=>{
  const css=await source('src/pages/Home/Home.css')
  const page=await source('src/pages/Home/Home.jsx')
  assert.match(css,/\.home-courts\{background:/)
  assert.match(page,/<span>\{court\}<\/span>/)
})

test('WhatsApp button targets the supplied number and all local court photos exist',async()=>{
  const button=await source('src/components/WhatsAppButton/WhatsAppButton.jsx')
  assert.match(button,/wa\.me\/\$\{phone\}/)
  assert.match(button,/const phone = '919810376864'/)
  for(const image of ['courtuniform.jpeg','bombaycourt.jpeg','bombaycourt2.jpeg','supremecourt.jpeg'])
    await access(new URL(`../public/Assets/${image}`,import.meta.url))
})

test('legal insights contain guides, not fictional matters',()=>{
  assert.ok(articles.length>=6)
  assert.ok(articles.every(article=>!article.fictional))
})

test('motion effects respect reduced-motion preferences',async()=>{
  const reveal=await source('src/components/Reveal/Reveal.jsx')
  const services=await source('src/components/PracticeAreaExplorer/PracticeAreaExplorer.jsx')
  const teamPage=await source('src/pages/Team/Team.jsx')
  assert.match(reveal,/useReducedMotion/)
  assert.match(services,/reduceMotion\?undefined/)
  assert.match(teamPage,/useReducedMotion/)
})
