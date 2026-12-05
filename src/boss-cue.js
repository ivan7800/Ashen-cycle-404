// Read-only cues for existing engine mechanics; no combat or save mutation.
export function bossCue(e,round){
 const next=round+1;
 switch(e.id){
 case 'keeper': return {title:'Armadura acumulada',detail:'Próximo asalto: '+(e.armor+Math.floor(next/4))+' de defensa. Aumenta cada cuatro asaltos.',urgent:next%4===0};
 case 'choir': {const enraged=e.hp<e.max/2;return {title:enraged?'Coro desatado':'Coro contenido',detail:enraged?'Dos ataques por asalto y veneno.':'Veneno. Acelera al bajar de la mitad de vida.',urgent:enraged};}
 case 'judge': return {title:'Sentencia de sal',detail:'Refleja 3 de daño por golpe y atraviesa el 50% de la armadura.',urgent:true};
 case 'null': return {title:next%3===0?'Doble ataque inminente':'Hambre del vacío',detail:next%3===0?'Próximo asalto: dos ataques. Absorbe vida del daño al héroe.':'Absorbe vida. Dos ataques cada tercer asalto.',urgent:next%3===0};
 default:return null;
 }
}
