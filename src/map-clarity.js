
import {cards} from './data.js';
// Unique compact map labels. Full names and rules remain available on focus/tap.
export const mapCodes=Object.freeze({
 cairn:'TÚM',mire:'CIÉ',hamlet:'REF',grove:'ARB',crossing:'PUE',altar:'ALT',ruins:'RUI',
 thorn:'ESP',crypt:'CRI',beacon:'FAR',ward:'MON',market:'CAR',nest:'NID',tower:'ATA',
 field:'PRA',rock:'ROC',wood:'BOS',canal:'CAN',desert:'SAL',library:'BIB',garden:'JAR',
 furnace:'HOR',obelisk:'OBE',well:'POZ',bastion:'BAS',orchard:'HUE',rift:'GRI',
 sundial:'REL',ossuary:'OSA',quarry:'CANT',erase:'BOR','camp-tile':'FUE'
});
export function mapKind(id){
 if(id==='camp-tile')return 'camp';
 if(!Object.hasOwn(cards,id))return 'empty';
 const c=cards[id];return c.spawn?'danger':c.heal?'healing':c.zone==='road'?'road-build':c.zone==='near'?'support':'terrain';
}
export function mapBadge(id,hero,mobs=0){
 return (hero?'<span class="map-hero-mark" aria-hidden="true">H</span>':'')+
 (mobs>0?'<span class="map-enemy-mark" aria-hidden="true">!'+mobs+'</span>':'')+
 (Object.hasOwn(mapCodes,id)&&id!=='erase'?'<span class="map-tile-label map-kind-'+mapKind(id)+'" aria-hidden="true">'+mapCodes[id]+'</span>':'');
}
