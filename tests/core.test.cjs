const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync(require('node:path').join(__dirname, '../dist/app.js'), 'utf8');
const definitions = source.split('const pages=')[0];
const context = vm.createContext({localStorage:{getItem:()=>null},crypto:{randomUUID:()=>String(Math.random())}});
vm.runInContext(definitions,context);
const exec = code => vm.runInContext(code,context);
test('sale totals, costs and reserve',()=>{
 assert.equal(exec('totals([{amount:120,cost:50},{amount:80,cost:20}],25,10).net'),70);
 assert.equal(exec('totals([],25,0).rate'),0);
 assert.equal(exec('totals([{amount:100,cost:60}],0,0).rate'),40);
});
test('target price rounds upward and handles impossible margins',()=>{
 assert.equal(exec('calculate(20,7,10,25,25,0).recommended'),14);
 assert.equal(exec('calculate(20,7,10,25,75,0).recommended'),null);
 assert.equal(exec('calculate(20,7,10,25,25,10).net'),70);
 assert.equal(exec('calculate(10,11,1,25,20,0).net'),-3.5);
});
test('demo and empty payloads validate; invalid inputs rejected',()=>{
 assert.equal(exec('valid(sampleState())'),true);
 assert.equal(exec('valid(emptyState())'),true);
 assert.equal(exec('valid({...emptyState(),reserve:101})'),false);
 assert.equal(exec('valid({...emptyState(),sales:[{id:"s",label:"x",date:"2026-02-31",amount:1,cost:1}]})'),false);
 assert.equal(exec('valid({...emptyState(),stock:[{id:"s",name:"x",qty:-1,threshold:0,cost:1}]})'),false);
});
test('stock alert includes zero and threshold; closed leads are excluded',()=>{
 assert.equal(exec('alerts().length'),2);
 assert.equal(exec('followups().length'),2);
});
