const fs = require('node:fs')
const vm = require('node:vm')
const assert = require('node:assert/strict')
const source = ['ui/icons','courses/network/subnet','courses/network/paper']
  .map(name=>fs.readFileSync(name+'.js','utf8')).join('\n;\n')
const {SubnetLab,NetworkPaper} = vm.runInNewContext(source+'\n;({SubnetLab,NetworkPaper})')
const {calculate} = SubnetLab
const {correct,items} = NetworkPaper
for(const [ip,bits,network,broadcast,first,last,mask] of [
  ['183.80.72.48',18,'183.80.64.0','183.80.127.255','183.80.64.1','183.80.127.254','255.255.192.0'],
  ['192.168.1.60',27,'192.168.1.32','192.168.1.63','192.168.1.33','192.168.1.62','255.255.255.224'],
  ['195.123.0.34',30,'195.123.0.32','195.123.0.35','195.123.0.33','195.123.0.34','255.255.255.252'],
  ['0.0.0.0',0,'0.0.0.0','255.255.255.255','0.0.0.1','255.255.255.254','0.0.0.0']
]){
  const data = calculate(ip,bits)
  assert.equal(data.network,network)
  assert.equal(data.broadcast,broadcast)
  assert.equal(data.first,first)
  assert.equal(data.last,last)
  assert.equal(data.mask,mask)
  assert.equal(data.size,2**(32-bits))
}
for(const bits of [31,32,-1,1.5])assert.equal(calculate('192.168.1.1',bits),null)
for(const bad of ['','192.168.1','256.2.3.4','1.02.3.4','1.2.-1.4','...','0x1.2.3.4'])assert.equal(calculate(bad,24),null)
assert.equal(calculate('192.168.10.31',27).role,'广播地址')
assert.equal(calculate('192.168.10.32',27).role,'网络地址')
assert.equal(items.length,11)
assert.equal(new Set(items.map(q=>q.lesson)).size,11)
assert.equal(items.reduce((n,q)=>n+q.points,0),100)
for(const [i,q] of items.entries()){
  NetworkPaper.select(i+1)
  assert.equal(NetworkPaper.position(),i+1)
  assert.equal(NetworkPaper.page().match(/data-field=/g).length,q.fields.length)
  for(const field of q.fields){
    assert.ok(correct(field,field[1]))
    assert.ok(!correct(field,'')&&!correct(field,'x'))
  }
}
NetworkPaper.select(99)
assert.equal(NetworkPaper.position(),1)
assert.ok(correct(items[6].fields[0],'４、２'))
assert.ok(!correct(items[6].fields[0],'2'))
assert.ok(correct(items[7].fields[2],'7，b'))
assert.ok(correct(items[8].fields[1],'4 3 2 1'))
assert.ok(!correct(items[8].fields[1],'1,2,3,4,5'))
assert.ok(correct(items[10].fields[1],'35CE:0:0:CD30:61AB::'))
assert.ok(!correct(items[10].fields[1],'35CE::CD30:61AB:0:0:0'))
assert.ok(!correct(items[0].fields[0],'0x64'))
for(const [i,hosts] of [30,20,12,8].entries()){
  const [h,mask,offset,first,last]=items[2].fields.slice(5*i,5*i+5).map(f=>Number(f[1]))
  const block=calculate('192.168.10.'+offset,32-h)
  assert.equal(block.network,'192.168.10.'+offset)
  assert.equal(block.mask,'255.255.255.'+mask)
  assert.equal(block.first,'192.168.10.'+first)
  assert.equal(block.last,'192.168.10.'+last)
  assert.ok(block.size-2>=hosts && block.size/2-2<hosts)
}
console.log('Network paper, input validation, VLSM allocation and IPv4 boundary checks passed')
