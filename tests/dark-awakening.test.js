import test from 'node:test';
import assert from 'node:assert/strict';
import {freshProfile,startRun,beginBattle,combatRound,terrainSpawn,dawn} from '../src/engine.js';
import {valid,importSave} from '../src/storage.js';
import {roundEffect} from '../src/audio.js';
const cases=[['ruins','wraith','pilgrim',2],['mire','larva','ashwidow',1],['quarry','colossus','profane',3],['grove','beast','rootmonk',2]];
test('advanced alternation preserves cadence, early regions and first laps',()=>{for(const [card,old,next,rate] of cases){assert.equal(terrainSpawn(card,{chapter:1,lap:4,day:rate*2}),old);assert.equal(terrainSpawn(card,{chapter:2,lap:2,day:rate*2}),old);assert.equal(terrainSpawn(card,{chapter:2,lap:3,day:rate}),old);assert.equal(terrainSpawn(card,{chapter:2,lap:3,day:rate*2}),next);}});
test('actual dawn generates all four new creatures in advanced runs and saves import',()=>{for(const [card,old,id,rate] of cases){const p=freshProfile();p.wins=[0,1];p.unlocked=2;startRun(p,'sentinel',2,42);const r=p.run;r.lap=3;r.day=rate*2-1;r.tiles={[r.path[1].join(',')]:card};r.mobs={};dawn(p);assert.ok(r.mobs[1].includes(id),id);assert.ok(valid(p));assert.deepEqual(importSave(JSON.stringify(p)),p);}});
function fight(id,round=0){const p=freshProfile();startRun(p,'sentinel',0,42);beginBattle(p,[id]);const r=p.run;r.battle.round=round;const e=r.battle.enemies[0];e.hp=e.max=200;e.atk=4;return [p,r,e];}
test('curse and roots emit distinct combat events and preserve valid saves',()=>{let [p,r,e]=fight('pilgrim',2);combatRound(p);assert.ok(r.battle.events.includes('Maldición del peregrino'));assert.equal(roundEffect(['Maldición del peregrino','Herida −1']),'curse');assert.ok(valid(p));[p,r,e]=fight('rootmonk',1);e.hp=100;combatRound(p);assert.ok(r.battle.events.includes('Raíces: +4 vida'));assert.equal(roundEffect(['Raíces: +4 vida']),'roots');assert.ok(valid(p));});
