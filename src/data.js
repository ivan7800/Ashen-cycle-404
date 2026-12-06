export const W=12,H=9;
// All names, rules, values, and artwork in this project are original.
export const classes={
 sentinel:{name:'Centinela',hp:110,attack:12,armor:3,evade:.06,crit:.09,desc:'Equilibrio entre vida, ataque y defensa.',unlock:null},
 stalker:{name:'Acechador',hp:82,attack:16,armor:1,evade:.22,crit:.23,desc:'Golpes críticos y evasión. Dos ataques ocasionales.',unlock:'forge'},
 medium:{name:'Médium',hp:90,attack:10,armor:2,evade:.10,crit:.12,desc:'Invoca un eco que absorbe daño y ataca.',unlock:'archive'},
 warden:{name:'Custodio',hp:124,attack:10,armor:5,evade:.04,crit:.07,desc:'Devuelve 4 de daño al primer adversario que lo hiere cada asalto.',unlock:'watch'},
 alchemist:{name:'Alquimista',hp:88,attack:13,armor:2,evade:.12,crit:.10,desc:'Cada tres asaltos purga 4 de veneno y recupera 6 de vida.',unlock:'infirmary'}
};
// zone: road, near (off-road touching the road), wild (off-road), any
export const cards={
 cairn:{name:'Túmulo',zone:'road',symbol:'†',desc:'Genera un huesudo cada dos días.',spawn:'bone',rate:2},
 mire:{name:'Ciénaga',zone:'road',symbol:'≈',desc:'Genera una larva cada día. Cura recibida -30%.',spawn:'larva',rate:1},
 hamlet:{name:'Refugio',zone:'road',symbol:'⌂',desc:'Cura 12 al cruzarlo; concede 2 XP y 1 vívere.',heal:12},
 grove:{name:'Arboleda negra',zone:'road',symbol:'♠',desc:'Genera una bestia cada dos días.',spawn:'beast',rate:2},
 crossing:{name:'Puesto del cuervo',zone:'road',symbol:'╬',desc:'Entrega una carta y 1 esencia al cruzarlo.'},
 altar:{name:'Altar de sal',zone:'road',symbol:'‡',desc:'Cura 5 y purga veneno al cruzarlo.',heal:5},
 ruins:{name:'Ruinas',zone:'road',symbol:'▥',desc:'Genera un espectro cada dos días.',spawn:'wraith',rate:2},
 thorn:{name:'Espino',zone:'near',symbol:'✦',desc:'Añade una espina enemiga al camino vecino.',spawn:'thornling',rate:2},
 crypt:{name:'Cripta lunar',zone:'near',symbol:'▣',desc:'Genera un vampiro en el camino vecino cada tres días.',spawn:'leech',rate:3},
 beacon:{name:'Faro',zone:'near',symbol:'▲',desc:'Los caminos cercanos otorgan +18% daño.'},
 ward:{name:'Monolito',zone:'near',symbol:'▰',desc:'Reduce 15% daño recibido en caminos vecinos.'},
 market:{name:'Caravana',zone:'near',symbol:'◇',desc:'Obtén un botín extra por vuelta.'},
 nest:{name:'Nido',zone:'near',symbol:'✺',desc:'Genera un alado cada tres días.',spawn:'wing',rate:3},
 tower:{name:'Atalaya',zone:'near',symbol:'♜',desc:'Dispara 4 de daño por asalto en caminos vecinos.'},
 field:{name:'Pradera',zone:'wild',symbol:'✿',desc:'Cura 2 cada amanecer; 4 junto a terreno, 6 junto a canal.'},
 rock:{name:'Peñasco',zone:'wild',symbol:'◆',desc:'+5 vida máxima; +2 por roca vecina.'},
 wood:{name:'Bosque',zone:'wild',symbol:'♣',desc:'+2 puntos porcentuales de ataque adicional; +5 junto a un canal.'},
 canal:{name:'Canal de ceniza',zone:'wild',symbol:'~',desc:'Potencia bosques y praderas contiguos.'},
 desert:{name:'Salinas',zone:'wild',symbol:'░',desc:'Reduce 2% vida enemiga (máx. 24%).'},
 library:{name:'Biblioteca',zone:'wild',symbol:'▤',desc:'+1 XP por combate. Requiere Archivo.',unlock:'archive'},
 garden:{name:'Jardín de huesos',zone:'wild',symbol:'✚',desc:'+1 ataque base; además +2 daño al eco del Médium. Requiere Archivo.',unlock:'archive'},
 furnace:{name:'Horno',zone:'wild',symbol:'▧',desc:'+1 armadura; +2 junto a roca. Requiere Forja.',unlock:'forge'},
 obelisk:{name:'Obelisco',zone:'wild',symbol:'♦',desc:'+3% daño crítico. Requiere Santuario.',unlock:'shrine'},
 well:{name:'Pozo del alba',zone:'road',symbol:'○',desc:'Cura 8 y reduce el veneno en 3 al cruzarlo.',heal:8,unlock:'infirmary'},
 bastion:{name:'Bastión',zone:'near',symbol:'▣',desc:'+2 defensa en caminos vecinos. Requiere Vigía.',unlock:'watch'},
 orchard:{name:'Huerto espectral',zone:'wild',symbol:'✿',desc:'+1 regeneración; +2 si toca bosque. Requiere Huerto.',unlock:'farm'},
 rift:{name:'Grieta de obsidiana',zone:'near',symbol:'✧',desc:'Genera un Desollador cada tres días. Requiere Santuario.',spawn:'husk',rate:3,unlock:'shrine'},
 sundial:{name:'Reloj de sal',zone:'wild',symbol:'◷',desc:'+2% crítico; +4% junto a salinas. Requiere Archivo.',unlock:'archive'},
 ossuary:{name:'Osario resonante',zone:'near',symbol:'♰',desc:'Genera un Cantor cada tres días. Requiere Archivo.',spawn:'cantor',rate:3,unlock:'archive'},
 quarry:{name:'Cantera maldita',zone:'road',symbol:'▨',desc:'Genera un Coloso cada tres días. Requiere Vigía.',spawn:'colossus',rate:3,unlock:'watch'},
 erase:{name:'Disolver',zone:'any',symbol:'×',desc:'Elimina una loseta construida y sus criaturas. No borra el campamento.'}
};
export const enemies={
 shade:{name:'Sombra',hp:18,atk:5,armor:0,speed:1,desc:'Ente menor sin habilidades.'},
 bone:{name:'Huesudo',hp:26,atk:8,armor:2,speed:1,desc:'Armadura de hueso.'},
 larva:{name:'Larva',hp:19,atk:6,armor:0,speed:1,poison:2,desc:'Inflige veneno acumulable.'},
 beast:{name:'Fauces',hp:34,atk:11,armor:1,speed:1,desc:'Cazador de daño elevado.'},
 wraith:{name:'Espectro',hp:23,atk:9,armor:0,speed:1,evade:.19,desc:'Elude ataques.'},
 thornling:{name:'Espina',hp:25,atk:6,armor:3,speed:1,reflect:2,desc:'Refleja daño.'},
 leech:{name:'Sanguijuela',hp:38,atk:10,armor:1,speed:1,leech:.35,desc:'Recupera vida al atacar.'},
 wing:{name:'Alado',hp:21,atk:7,armor:0,speed:2,desc:'Ataca dos veces por asalto.'},
 husk:{name:'Desollador',hp:30,atk:12,armor:1,speed:1,pierce:.4,desc:'Ignora el 40% de la defensa del héroe.'},
 cantor:{name:'Cantor del vacío',hp:26,atk:7,armor:1,speed:1,support:5,desc:'Cada dos asaltos cura 5 de vida a cada aliado vivo; no resucita.'},
 colossus:{name:'Coloso de escoria',hp:48,atk:12,armor:4,speed:1,charge:1.6,desc:'Prepara un golpe potente cada tercer asalto (+60% daño base).'},
 pilgrim:{name:'Peregrino sin rostro',hp:30,atk:9,armor:1,speed:1,curse:.35,desc:'Cada tres asaltos su maldición atraviesa el 35% de la defensa. Aparece en Ruinas avanzadas.'},
 ashwidow:{name:'Viuda de ceniza',hp:24,atk:6,armor:1,speed:1,poison:3,desc:'Su mordedura aplica 3 puntos de veneno. Aparece en Ciénagas avanzadas.'},
 profane:{name:'Caballero profanado',hp:38,atk:10,armor:3,speed:1,reflect:3,desc:'Su armadura devuelve 3 de daño por impacto del héroe. Aparece en Canteras avanzadas.'},
 rootmonk:{name:'Monje de las raíces',hp:32,atk:8,armor:2,speed:1,renew:4,desc:'Recupera hasta 4 de vida en los asaltos pares si sigue vivo. Aparece en Arboledas avanzadas.'},
 keeper:{name:'Guardián del polvo',hp:135,atk:13,armor:4,speed:1,boss:true,desc:'Refuerza su armadura durante el duelo.'},
 choir:{name:'Coro sin rostro',hp:190,atk:17,armor:4,speed:1,boss:true,poison:2,desc:'Envenena y acelera al perder vida.'},
 judge:{name:'Juez de sal',hp:250,atk:21,armor:6,speed:1,boss:true,reflect:3,desc:'Refleja y atraviesa parte de la armadura.'},
 null:{name:'El Ausente',hp:320,atk:23,armor:7,speed:1,boss:true,leech:.2,desc:'Absorbe vida y alterna ataques dobles.'}
};
export const chapters=[
 {name:'I · El último fuego',boss:'keeper',threshold:9,scale:1,story:'La campana ha sonado sin campanero. Alrededor del fuego solo queda un camino.',end:'El polvo recuerda el contorno de una casa.'},
 {name:'II · El coro enterrado',boss:'choir',threshold:13,scale:1.16,story:'Bajo las piedras, muchas voces pronuncian un nombre que no es el tuyo.',end:'Las voces callan. Un mapa vuelve a existir.'},
 {name:'III · La deuda de sal',boss:'judge',threshold:17,scale:1.32,story:'La luz tiene un precio. El juez espera al final del círculo.',end:'La deuda queda pagada. El horizonte vuelve.'},
 {name:'IV · La noche sin dueño',boss:'null',threshold:21,scale:1.48,story:'El mundo no está muerto. Alguien lo está olvidando.',end:'El Ausente cae. El fuego ilumina un mundo imperfecto, pero vivo.'}
];
export const buildings={
 forge:{name:'Forja',cost:{wood:8,stone:5},desc:'Desbloquea Acechador, Horno y +2 ataque por nivel.'},
 archive:{name:'Archivo',cost:{stone:8,essence:5},desc:'Desbloquea Médium y cartas de conocimiento. +1 XP por nivel.'},
 infirmary:{name:'Enfermería',cost:{wood:6,food:6},desc:'Desbloquea Alquimista; +1 poción y +4 curación de campamento por nivel.'},
 shrine:{name:'Santuario',cost:{stone:10,essence:7},desc:'+8 vida máxima por nivel. Desbloquea Obelisco.'},
 farm:{name:'Huerto',cost:{wood:5,food:4},desc:'+2 alimentos al completar una vuelta por nivel.'},
 watch:{name:'Vigía',cost:{wood:9,stone:7},desc:'Desbloquea Custodio; +2 armadura base por nivel.'}
};
export const traits={vigor:{name:'Voluntad férrea',desc:'+20 vida máxima y cura 20.'},fury:{name:'Filo hambriento',desc:'+5 ataque.'},guard:{name:'Piel de hierro',desc:'+3 armadura.'},swift:{name:'Paso fugaz',desc:'+10% evasión.'},vamp:{name:'Sed de ceniza',desc:'Roba 20% del daño infligido.'},study:{name:'Memoria residual',desc:'+2 XP por victoria.'},haste:{name:'Pulso doble',desc:'+20% ataque adicional.'},medicine:{name:'Último remedio',desc:'+1 poción por vuelta.'},focus:{name:'Ojo de ceniza',desc:'+12% crítico.'},mend:{name:'Sangre de raíz',desc:'+2 regeneración.'},bulwark:{name:'Bastión interior',desc:'+12 vida máxima y +2 defensa.'},bond:{name:'Pacto del eco',desc:'+4 daño del eco para Médium; +3 ataque para otras clases.'}};
export const resources={wood:'Madera',stone:'Piedra',food:'Víveres',essence:'Esencia'};
export const slots={weapon:'Arma',armor:'Armadura',shield:'Talismán',ring:'Anillo',boots:'Botas'};
export const rarities=['Común','Inusual','Rara','Reliquia','Legendaria'];
export const legendaries={weapon:{name:'Filo del eclipse',stat:'crit',bonus:.10},armor:{name:'Coraza de la aurora',stat:'armor',bonus:3},shield:{name:'Sello del último fuego',stat:'regen',bonus:3},ring:{name:'Anillo de la sed',stat:'leech',bonus:.12},boots:{name:'Pasos del espectro',stat:'extra',bonus:.15}};
export const starterDeck=['cairn','mire','hamlet','grove','crossing','altar','ruins','thorn','crypt','beacon','ward','market','nest','tower','field','rock','wood','canal','desert','erase'];
