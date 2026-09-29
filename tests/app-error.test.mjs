import test from 'node:test'; import assert from 'node:assert/strict'; import { fileURLToPath } from 'node:url'; import { loadTypeScript } from './helpers/load-typescript.mjs';
const root=fileURLToPath(new URL('..',import.meta.url));
const m=await loadTypeScript('backend/src/shared/errors/AppError.ts',{root,stubs:{'./errorCodes':{ErrorCode:{UNAUTHORIZED:'UNAUTHORIZED',FORBIDDEN:'FORBIDDEN'},ErrorCodes:{UNAUTHORIZED:'UNAUTHORIZED',FORBIDDEN:'FORBIDDEN'}}}});
test('typed error preserves code and status',()=>{const e=new m.AppError('FORBIDDEN',403,'Denied',{scope:'case'});assert.equal(e.errorCode,'FORBIDDEN');assert.equal(e.statusCode,403);assert.deepEqual(e.metadata,{scope:'case'});});
test('error is an Error and carries its message',()=>{const e=new m.AppError('UNAUTHORIZED',401,'Missing');assert.ok(e instanceof Error);assert.equal(e.message,'Missing');});
