const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {scopeFingerprint,narrativeFingerprint,validateReview}=require('../scripts/lib/business-coverage.cjs');
const baseline=require('../content/business-reviews/legacy-baseline.json');
const c={Intl};c.window=c;vm.createContext(c);
for(const f of ['company-data','financial-expansion','financials','figure-walkthroughs','gallery','profile-lessons','company-lessons','short-profile'])vm.runInContext(fs.readFileSync('dist/'+f+'.js','utf8'),c);
const render=id=>c.shortProfile.render(c.COMPANIES.find(x=>x.id===id),{safe:String,mono:()=>'',saveButton:()=>'',profileSources:co=>co.sources});
const load=id=>({record:JSON.parse(fs.readFileSync('content/companies/'+id+'.json')),lesson:JSON.parse(fs.readFileSync('content/company-lessons/'+id+'.json')),html:render(id)});
test('new or changed business scope has a current source-backed map and its material activities reach the page',()=>{
 for(const co of c.COMPANIES){
  const entry=load(co.id),file='content/business-reviews/'+co.id+'.json';
  if(!fs.existsSync(file)){assert.equal(scopeFingerprint(entry.record,entry.lesson),baseline.companies[co.id],co.id+': new or changed business scope needs a source-backed business review');continue}
  const review=JSON.parse(fs.readFileSync(file));
  if(review.reviewKind==='recognition-update')assert.equal(narrativeFingerprint(entry.lesson),baseline.narrativeHashes[co.id],co.id+': a new company or changed business explanation needs a business-scope review');
  assert.deepEqual(validateReview(review,entry),[],co.id);
 }
});
test('a business map rejects a dropped activity, a stale scope and an unavailable source',()=>{
 const entry=load('titan-company'),review=JSON.parse(fs.readFileSync('content/business-reviews/titan-company.json'));
 assert.ok(validateReview(review,{...entry,html:'Only jewellery and watches'}).some(x=>x.includes('page omits')));
 const changed=structuredClone(entry);changed.lesson.summary+=' A different activity.';
 assert.ok(validateReview(review,changed).some(x=>x.includes('scope changed')));
 const uncited=structuredClone(review);uncited.checkedSources.groupStructure='https://example.com/not-reviewed';
 assert.ok(validateReview(uncited,entry).some(x=>x.includes('groupStructure')));
});

test('lessons do not equate profit with loan collection or assume every sale brings immediate cash',()=>{
 for(const co of c.COMPANIES){
  const text=JSON.stringify(c.COMPANY_LESSONS[co.id]);
  assert.ok(!/profit counts only once borrowers actually repay|cash arrives when sales happen/i.test(text),co.id+': distinguish accounting income from cash collection');
 }
});

test('a financial table or source title alone cannot satisfy business coverage',()=>{
 const entry=load('titan-company'),review=JSON.parse(fs.readFileSync('content/business-reviews/titan-company.json'));
 const labels=review.activities.flatMap(x=>x.requiredTerms).join(' ');
 const html='<p>A lifestyle company</p><section id="money">'+labels+'</section><section id="sources">'+labels+'</section>';
 assert.ok(validateReview(review,{...entry,html}).some(x=>x.includes('page omits')));
});
