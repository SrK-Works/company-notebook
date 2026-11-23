// A source-backed business map is independent of the page it checks. It makes omissions
// visible during review; it cannot discover every business in an unread annual report.
const {createHash}=require('node:crypto');
function narrativeFingerprint(lesson){
 return createHash('sha256').update(JSON.stringify({summary:lesson.summary,quick:lesson.quick,groups:lesson.groups})).digest('hex');
}
function scopeFingerprint(record,lesson){
 const value={summary:lesson.summary,quick:lesson.quick,groups:lesson.groups,products:lesson.products||record.company.products};
 return createHash('sha256').update(JSON.stringify(value)).digest('hex');
}
function validateReview(review,{record,lesson,html}){
 const errors=[];
 if(!['business-scope','recognition-update'].includes(review.reviewKind))errors.push('reviewKind must distinguish a business-scope review from a targeted recognition update');
 if(review.id!==record.company.id)errors.push('id must match company');
 if(!/^\d{4}-\d{2}-\d{2}$/.test(review.reviewedOn||''))errors.push('reviewedOn must be a date');
 if(review.scopeHash!==scopeFingerprint(record,lesson))errors.push('business scope changed: recheck and update the source-backed map');
 const sources=new Set([...(lesson.sources||[]),...(record.company.sources||[])].map(s=>s[1]));
 for(const key of ['businessDirectory','groupStructure'])if(!sources.has(review.checkedSources?.[key]))errors.push(key+': reviewed source must be available on the company page');
 if(!review.scopeNotes?.trim())errors.push('explain the scope and limitations of the review');
 if(!Array.isArray(review.activities)||!review.activities.length)errors.push('list the material operating businesses checked against the sources');
 // A name in a financial table or source title is not a business explanation.
 const learning=String(html).split(/<section\b[^>]*\bid=["']money["']/i)[0];
 const page=learning.replace(/<[^>]*>/g,' ').replace(/&amp;/g,'&').replace(/&#39;/g,"'").replace(/&quot;/g,'"').toLowerCase();
 for(const [i,activity] of (review.activities||[]).entries()){
  if(!activity.name?.trim())errors.push(`activity ${i}: missing name`);
  if(!sources.has(activity.source))errors.push(`activity ${i}: source must be available on the company page`);
  if(!Array.isArray(activity.requiredTerms)||!activity.requiredTerms.length)errors.push(`activity ${i}: specify the real product, work or service readers must see`);
  for(const term of activity.requiredTerms||[])if(!page.includes(term.toLowerCase()))errors.push(`activity ${i}: page omits "${term}"`);
 }
 return errors;
}
module.exports={scopeFingerprint,narrativeFingerprint,validateReview};
