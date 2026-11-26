import {rm,mkdir,cp} from 'node:fs/promises';
const root=new URL('./',import.meta.url),dist=new URL('./dist/',root);
await rm(dist,{recursive:true,force:true});await mkdir(dist,{recursive:true});
for(const file of ['index.html','mindspace.css','mindspace.js','papers.js','chat.js','guide.js','assets'])await cp(new URL(file,root),new URL(file,dist),{recursive:true});
console.log('Mindspace static build ready in dist/');
