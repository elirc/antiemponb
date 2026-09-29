import test from 'node:test';import assert from 'node:assert/strict';import {fileURLToPath} from 'node:url';import {loadTypeScript} from './helpers/load-typescript.mjs';
const root=fileURLToPath(new URL('..',import.meta.url));
async function setup(statuses, current={status:'IN_PROGRESS',completedAt:null}){
 const calls=[];const db={onboardingTask:{findMany:async input=>{calls.push(['tasks',JSON.parse(JSON.stringify(input))]);return statuses.map(status=>({status}));}},onboardingCase:{findUnique:async input=>{calls.push(['case',JSON.parse(JSON.stringify(input))]);return current;},update:async input=>{calls.push(['update',input]);return input;}}};
 const mod=await loadTypeScript('backend/src/modules/onboardingCases/onboardingProgress.service.ts',{root,stubs:{'../../db/prisma':{prisma:db}}});return{mod,calls,db};
}
test('completed and skipped tasks contribute to rounded percentage with scoped queries',async()=>{
 const {mod,calls}=await setup(['COMPLETED','SKIPPED','IN_PROGRESS']);assert.equal(await mod.OnboardingProgressService.recalculateOnboardingProgress('case1'),67);
 assert.deepEqual(calls[0],['tasks',{where:{onboardingCaseId:'case1'}}]);assert.deepEqual(calls[1],['case',{where:{id:'case1'},select:{status:true,completedAt:true}}]);assert.deepEqual(JSON.parse(JSON.stringify(calls[2][1])),{where:{id:'case1'},data:{progressPercent:67}});
});
test('empty task set returns zero without reading or updating case',async()=>{
 const {mod,calls}=await setup([]);assert.equal(await mod.OnboardingProgressService.recalculateOnboardingProgress('empty'),0);assert.equal(calls.length,1);
});
test('all complete sets completion once and preserves existing timestamp',async()=>{
 let h=await setup(['COMPLETED','SKIPPED']);await h.mod.OnboardingProgressService.recalculateOnboardingProgress('case1');let data=h.calls[2][1].data;assert.equal(data.status,'COMPLETED');assert.ok(Number.isFinite(data.completedAt.getTime()));
 h=await setup(['SKIPPED'],{status:'COMPLETED',completedAt:new Date('2025-01-01')});await h.mod.OnboardingProgressService.recalculateOnboardingProgress('case1');data=h.calls[2][1].data;assert.equal(data.status,'COMPLETED');assert.equal(Object.hasOwn(data,'completedAt'),false);
});
test('reopening completed case changes status while leaving original timestamp omitted',async()=>{
 const {mod,calls}=await setup(['COMPLETED','IN_PROGRESS'],{status:'COMPLETED',completedAt:new Date('2025-01-01')});assert.equal(await mod.OnboardingProgressService.recalculateOnboardingProgress('case1'),50);assert.deepEqual(JSON.parse(JSON.stringify(calls[2][1].data)),{progressPercent:50,status:'IN_PROGRESS'});
});
test('explicit transaction client is used and late persistence failure propagates',async()=>{
 const {mod,calls}=await setup([]);const tx={onboardingTask:{findMany:async()=>[{status:'COMPLETED'}]},onboardingCase:{findUnique:async()=>({status:'IN_PROGRESS',completedAt:null}),update:async()=>{throw Error('write unavailable');}}};await assert.rejects(mod.OnboardingProgressService.recalculateOnboardingProgress('case1',tx),/write unavailable/);assert.equal(calls.length,0);
});
