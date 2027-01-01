(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const rt=(n,t,e)=>Math.max(t,Math.min(e,n)),Dt=(n,t)=>(n%t+t)%t,le=(n,t,e)=>n+(t-n)*e,$t=Math.PI*2;function n0(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}const Fr=["Неоновый мегаполис","Небесные острова","Вулканический каньон","Японский перевал","Космическая станция","Пиратская бухта","Замёрзший курорт","Фабрика игрушек","Затерянный храм","Цифровое измерение","Арена «Орбита»","Полигон"],i0=["Петля • поток такси • полёт между башнями","Петля • переворот • длинное парение","Обвалы • хрупкий базальт","Серпантин • тоннель под горой","Двойная петля • штопор • отвесный спуск","Петля • штопор • пушечный залп","Лавина • скользкий лёд","Конвейеры • прессы","Каменные ловушки • водопады","Штопор • порталы • магнитные стены","Свободная езда • попадания","Слалом • шпилька • S-связка • петля"],cc=["Классика","Чистая гонка","Гран-при","Битва на арене","На вылет","Команды","Безумие"],s0=["Круговая гонка. Собирайте капсулы и применяйте способности.","Гонка без оружия и капсул. Используйте дрифт и ускорители.","Серия трасс с общей таблицей очков. Состав сохраняется до конца серии.","За 90 секунд наберите больше всего попаданий. Руль задаёт направление.","Через 30 секунд выбывает последний, далее каждые 15 секунд.","Синие против красных. Побеждает команда с наибольшей суммой очков.","Дополнительные капсулы и смена условий каждые девять секунд."],Xo=["#ff5526","#ffc619","#25e6cf","#2089ff","#a776ff","#ff428c","#90e933","#fcf4da","#303953","#ef243d"],qr=[["Фокс","#ff752b","fox","#066ed4"],["Луна","#f9f2ee","rabbit","#fd5096"],["Бруно","#be7041","bear","#f5b62a"],["Мята","#6ae7b2","cat","#375be9"],["Байт","#9ecdea","bot","#ed5066"],["Риф","#5ccaff","shark","#ff9632"],["Тайга","#ffb538","tiger","#313e61"],["Чили","#ef464c","devil","#6d38be"],["Юки","#f7f5e8","panda","#10bcab"],["Джем","#ad76e8","mouse","#eebe42"],["Нокс","#4e5878","wolf","#1fceb1"],["Киви","#adf649","frog","#fb5846"],["Блинк","#ffadca","pig","#535df9"],["Тико","#f1dbad","dog","#eb4d33"],["Оникс","#384562","owl","#fee158"],["Пиксель","#29d2df","alien","#8459fa"]],fs=[["Спарк",1,[7,7,8,7,6,8]],["Ракета",0,[6,10,9,6,4,8]],["Гром",2,[10,5,5,8,10,5]],["Вектор",1,[8,7,7,6,7,7]],["Моти",0,[6,9,10,8,3,7]],["Буря",2,[9,6,6,7,9,6]],["Спектр",1,[8,6,7,7,6,9]],["Пчела",0,[7,8,9,6,4,10]],["Титан",2,[10,4,5,10,10,6]],["Сёрф",1,[7,8,7,8,6,6]],["Комета",0,[7,9,8,7,4,8]],["Вездеход",2,[9,5,6,9,9,7]],["Мираж",1,[8,7,8,7,5,7]],["Стрела",0,[6,10,9,7,3,9]]],Vs=[["","","",0,""],["Плазма","Ракета следует за целью. Уклоняйтесь в последний момент.","#60faff",1,"M6 17l-3 4 5-2M7 14L5 9l5-1Q15 2 22 2Q21 9 16 14l-1 5-5-2zM14 9l1 1"],["Ракета","Мощная тяга на 2,9 с. Лучше включать на выходе из виража.","#ff8730",3,"M4 5l7 7-7 7M12 5l7 7-7 7"],["Щит","Поглощает один удар за 12 с. Сначала сбейте защиту.","#3d9bff",2,"M12 2l9 4v5q0 7-9 11Q3 18 3 11V6zM8 11l3 3 5-5"],["Масло","Оставляет скользкую лужу. Перепрыгните её или включите сцепление.","#bb95ff",4,"M12 2Q5 11 5 15a7 7 0 0 0 14 0Q19 11 12 2zM9 15l2 2"],["Криоволна","Подмораживает соперников в 30 м. Уходите из радиуса.","#95efff",1,"M12 2v20M3 7l18 10M3 17L21 7M9 4l3 3 3-3M9 20l3-3 3 3"],["ЭМИ","Гасит усиления и блокирует активацию на 3 с в радиусе 48 м.","#ffe545",4,"M2 12h5l3-9 4 18 3-9h5M3 4l2 2m14 12 2 2"],["Гром","Ближняя волна толкает соперников наружу. Держите дистанцию 24 м.","#ff546e",1,"M4 4q-5 8 0 16M20 4q5 8 0 16M8 7q-4 5 0 10M16 7q4 5 0 10M12 11v2"],["Тягач","Разгон в следе соперника до 4,5 с. Смените полосу для отрыва.","#fa63ed",3,"M4 3v10a8 8 0 1 0 16 0V3h-5v10a3 3 0 1 1-6 0V3zM4 8h5m6 0h5"],["Дым","Дымовая завеса остаётся на 6 с. Обходите по другой полосе.","#e3dee1",4,"M6 18a4 4 0 1 1 0-8a6 6 0 0 1 12 0a4 4 0 1 1 0 8zM9 21h6"],["Янтарь","Защита от атак на 5 с. Дождитесь окончания золотого свечения.","#fff285",2,"M12 2l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z"],["Мина","Заряд сзади на 14 с. Объезжайте красный маяк.","#ff3f58",4,"M12 2v4m0 12v4M2 12h4m12 0h4M5 5l3 3m8 8 3 3M5 19l3-3m8-8 3-3M12 6a6 6 0 1 0 .1 0z"],["Форсаж","Повышает мощность на 7 с. Для разгона нужен газ.","#8efa76",3,"M5 20C0 13 9 11 8 6l3 3 3-7Q25 16 17 20l-5-6-3 6z"],["Пульсар","Сквозной диск летит прямо и пробивает строй. Уходите вбок.","#70f7ff",1,"M2 14a10 5 0 1 0 20 0a10 5 0 1 0-20 0M6 13l6-8 6 8z"],["Разряд","Дуга перепрыгивает на три цели. Разорвите строй с интервалом 18 м.","#fbe461",1,"M14 2L4 14h7l-1 8 10-13h-7z"],["Полюс","Стягивает ближайших соперников к точке заряда. Уйдите дальше 32 м.","#ff69cf",1,"M2 7l5 5-5 5m20-10-5 5 5 5M12 3v5m0 8v5M10 12h4"],["Трезубец","Три быстрых импульса расходятся веером. Держитесь между лучами.","#ff9466",1,"M12 21V3m-3 3 3-3 3 3M12 18l-9-9m0 4V9h4m5 9 9-9m-4 0h4v4"],["Рикошет","Бьющийся о борта снаряд. Перепрыгните или включите отражение.","#b4fa54",1,"M3 19L10 4l5 14 6-12m-5 1 5-1 1 5M4 3h10"],["Копьё","Узкий луч после короткой наводки. Сместитесь с линии огня.","#ff5fa5",1,"M3 18L18 3m-2 0h5v5M6 21L21 6M2 9l4 4m5 5 4 4"],["Зеркало","На 4 с возвращает снаряды отправителю. Уязвимо для волн.","#69e7ff",2,"M3 5l8 7-8 7M21 5l-8 7 8 7M12 2v20"],["Перехват","За 6 с сбивает один летящий снаряд в 24 м. Против поля не работает.","#a8f4cd",2,"M12 5a7 7 0 1 0 .1 0M12 2v6m0 8v6M2 12h6m8 0h6M10 12h4"],["Фаза","На 4 с проходите через ловушки, ящики и механизмы. Ракеты всё ещё опасны.","#d7afff",2,"M6 3L2 12l4 9m12-18 4 9-4 9M12 3l-4 9 4 9 4-9z"],["Каскад","Три импульса с паузой в секунду. ЭМИ прерывает серию.","#ffcf42",3,"M3 7l9-5 9 5M3 14l9-5 9 5M3 21l9-5 9 5"],["Взлёт","Прыжок с тягой или воздушный рывок. На рампе сохранится траектория вылета.","#87eaff",3,"M3 16l9-13 9 13-9-5zM8 17l4-2 4 2m-6 4 2-1 2 1"],["Апекс","Двойной темп заряда дрифта на 7 с. Важен угол скольжения.","#ff8bef",3,"M4 20Q1 13 10 11T17 3M10 21Q7 17 15 15T22 4M13 5l4-2 3 3"],["Зацеп","На 6 с нейтрализует лёд и масло, усиливает сцепление шин.","#a2ff6c",3,"M5 3v18m14-18v18M6 4l6 4 6-4M6 10l6 4 6-4M6 16l6 4 6-4"],["Патока","Поле торможения радиусом 6 м. Обходите по краю.","#ffad3a",4,"M5 3h14M5 21h14M7 3q0 7 5 9-5 2-5 9m10 0q0-7-5-9 5-2 5-9M9 6h6"],["Орбита","Поле подбрасывает ближайших преследователей. Пройдите в воздухе или в фазе.","#aa95ff",4,"M12 8a4 4 0 1 0 .1 0M3 19Q-1 14 10 7T21 5Q24 10 14 17T3 19"]],lc=Vs.map(n=>n[0]),bp=Vs.map(n=>n[1]),br=Vs.map(n=>n[2]),Tp=["","Атака","Защита","Разгон","Тактика"];function hc(n){const t=Vs[n]||Vs[0];return'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="'+t[2]+'" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="'+t[4]+'"/></svg>'}const r0=[["Такси","Смотрите на задние фонари. Соседняя полоса свободна."],["Небесный маятник","Заходите со стороны, которую маятник уже прошёл."],["Лавовый выброс","Объезжайте светящееся кольцо до падения базальта."],["Паровой клапан","Следите за решёткой. Между выбросами можно проскочить."],["Лазерный затвор","Когда луч поднят, под ним можно проехать."],["Бортовой залп","Снаряды пересекают дорогу слева направо. Ищите просвет."],["Лавина","На льду начинайте торможение до поворота. Берегитесь снежных глыб."],["Гидропресс","Пройдите под поднятым прессом. Справа лента ускоряет."],["Каменный молот","Проскочите под маятником или держитесь внешнего края."],["Магнитный разлом","Избегайте движущейся катушки. После импульса сохраняйте курс."],["Кольцо арены","Меняйте курс после залпа. Защита действует и при атаке сзади."],["Слалом","Начните справа и чередуйте стороны. Сбитый конус снижает сцепление."]],o0={track:5,mode:0,limit:8,bots:!0,level:1,laps:3,weapons:!0,cup:[5,0,1,4]},jl=n=>Math.floor(n/60)+":"+(Math.floor(n)%60+"").padStart(2,"0")+"."+(Math.floor(n*100)%100+"").padStart(2,"0"),Ep=n=>[-7.6,-2.5,2.5,7.6][n%4],Zu=["Новички","Гонщики","Эксперты"],Bs=(n,t)=>n===1&&t===1;const qo="180",Ap=0,Ju=1,Rp=2,ru=1,Cp=2,Fi=3,vi=0,vn=1,_n=2,hs=0,Cr=1,uc=2,Qu=3,tf=4,Pp=5,Us=100,Lp=101,Ip=102,Dp=103,Up=104,Np=200,Fp=201,Bp=202,kp=203,Yl=204,Kl=205,zp=206,Op=207,Vp=208,Hp=209,Gp=210,Wp=211,Xp=212,qp=213,$p=214,Zl=0,Jl=1,Ql=2,Br=3,th=4,eh=5,nh=6,ih=7,ou=0,jp=1,Yp=2,us=0,Kp=1,Zp=2,Jp=3,Qp=4,tm=5,em=6,nm=7,a0=300,kr=301,zr=302,fc=303,sh=304,Rc=306,dc=1e3,Fs=1001,rh=1002,$n=1003,im=1004,Qo=1005,mi=1006,Wc=1007,as=1008,Pi=1009,c0=1010,l0=1011,Io=1012,au=1013,ds=1014,ri=1015,$r=1016,cu=1017,lu=1018,Do=1020,h0=35902,u0=35899,f0=1021,d0=1022,Nn=1023,Uo=1026,No=1027,hu=1028,Cc=1029,p0=1030,uu=1031,fu=1033,ja=33776,Ya=33777,Ka=33778,Za=33779,oh=35840,ah=35841,ch=35842,lh=35843,hh=36196,uh=37492,fh=37496,dh=37808,ph=37809,mh=37810,gh=37811,xh=37812,_h=37813,vh=37814,yh=37815,Mh=37816,Sh=37817,wh=37818,bh=37819,Th=37820,Eh=37821,Ah=36492,Rh=36494,Ch=36495,Ph=36283,Lh=36284,Ih=36285,Dh=36286,sm=3200,rm=3201,du=0,om=1,os="",Un="srgb",Or="srgb-linear",pc="linear",Re="srgb",Zs=7680,ef=519,am=512,cm=513,lm=514,m0=515,hm=516,um=517,fm=518,dm=519,nf=35044,$o=35048,sf="300 es",gi=2e3,mc=2001;class jr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let rf=1234567;const Eo=Math.PI/180,Fo=180/Math.PI;function Yr(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[e&63|128]+mn[e>>8&255]+"-"+mn[e>>16&255]+mn[e>>24&255]+mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]).toLowerCase()}function ee(n,t,e){return Math.max(t,Math.min(e,n))}function pu(n,t){return(n%t+t)%t}function pm(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function mm(n,t,e){return n!==t?(e-n)/(t-n):0}function Ao(n,t,e){return(1-e)*n+e*t}function gm(n,t,e,i){return Ao(n,t,1-Math.exp(-e*i))}function xm(n,t=1){return t-Math.abs(pu(n,t*2)-t)}function _m(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function vm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function ym(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Mm(n,t){return n+Math.random()*(t-n)}function Sm(n){return n*(.5-Math.random())}function wm(n){n!==void 0&&(rf=n);let t=rf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function bm(n){return n*Eo}function Tm(n){return n*Fo}function Em(n){return(n&n-1)===0&&n!==0}function Am(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Rm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Cm(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),u=o((t-i)/2),m=r((i-t)/2),v=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*f,c*u,a*l);break;case"YZY":n.set(c*u,a*h,c*f,a*l);break;case"ZXZ":n.set(c*f,c*u,a*h,a*l);break;case"XZX":n.set(a*h,c*v,c*m,a*l);break;case"YXY":n.set(c*m,a*h,c*v,a*l);break;case"ZYZ":n.set(c*v,c*m,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function wr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Sn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const ln={DEG2RAD:Eo,RAD2DEG:Fo,generateUUID:Yr,clamp:ee,euclideanModulo:pu,mapLinear:pm,inverseLerp:mm,lerp:Ao,damp:gm,pingpong:xm,smoothstep:_m,smootherstep:vm,randInt:ym,randFloat:Mm,randFloatSpread:Sm,seededRandom:wm,degToRad:bm,radToDeg:Tm,isPowerOfTwo:Em,ceilPowerOfTwo:Am,floorPowerOfTwo:Rm,setQuaternionFromProperEuler:Cm,normalize:Sn,denormalize:wr};class Wt{constructor(t=0,e=0){Wt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Xe{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],f=i[s+3];const u=r[o+0],m=r[o+1],v=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=m,t[e+2]=v,t[e+3]=x;return}if(f!==x||c!==u||l!==m||h!==v){let g=1-a;const p=c*u+l*m+h*v+f*x,d=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){const M=Math.sqrt(_),b=Math.atan2(M,p*d);g=Math.sin(g*b)/M,a=Math.sin(a*b)/M}const y=a*d;if(c=c*g+u*y,l=l*g+m*y,h=h*g+v*y,f=f*g+x*y,g===1-a){const M=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=M,l*=M,h*=M,f*=M}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],f=r[o],u=r[o+1],m=r[o+2],v=r[o+3];return t[e]=a*v+h*f+c*m-l*u,t[e+1]=c*v+h*u+l*f-a*m,t[e+2]=l*v+h*m+a*u-c*f,t[e+3]=h*v-a*f-c*u-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),f=a(r/2),u=c(i/2),m=c(s/2),v=c(r/2);switch(o){case"XYZ":this._x=u*h*f+l*m*v,this._y=l*m*f-u*h*v,this._z=l*h*v+u*m*f,this._w=l*h*f-u*m*v;break;case"YXZ":this._x=u*h*f+l*m*v,this._y=l*m*f-u*h*v,this._z=l*h*v-u*m*f,this._w=l*h*f+u*m*v;break;case"ZXY":this._x=u*h*f-l*m*v,this._y=l*m*f+u*h*v,this._z=l*h*v+u*m*f,this._w=l*h*f-u*m*v;break;case"ZYX":this._x=u*h*f-l*m*v,this._y=l*m*f+u*h*v,this._z=l*h*v-u*m*f,this._w=l*h*f+u*m*v;break;case"YZX":this._x=u*h*f+l*m*v,this._y=l*m*f+u*h*v,this._z=l*h*v-u*m*f,this._w=l*h*f-u*m*v;break;case"XZY":this._x=u*h*f-l*m*v,this._y=l*m*f-u*h*v,this._z=l*h*v+u*m*f,this._w=l*h*f+u*m*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=i+a+f;if(u>0){const m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(i>a&&i>f){const m=2*Math.sqrt(1+i-a-f);this._w=(h-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>f){const m=2*Math.sqrt(1+a-i-f);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+h)/m}else{const m=2*Math.sqrt(1+f-i-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const m=1-e;return this._w=m*o+e*this._w,this._x=m*i+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*f+this._w*u,this._x=i*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(t=0,e=0,i=0){N.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(of.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(of.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+c*l+o*f-a*h,this.y=i+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Xc.copy(this).projectOnVector(t),this.sub(Xc)}reflect(t){return this.sub(Xc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Xc=new N,of=new Xe;class oe{constructor(t,e,i,s,r,o,a,c,l){oe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],f=i[7],u=i[2],m=i[5],v=i[8],x=s[0],g=s[3],p=s[6],d=s[1],_=s[4],y=s[7],M=s[2],b=s[5],T=s[8];return r[0]=o*x+a*d+c*M,r[3]=o*g+a*_+c*b,r[6]=o*p+a*y+c*T,r[1]=l*x+h*d+f*M,r[4]=l*g+h*_+f*b,r[7]=l*p+h*y+f*T,r[2]=u*x+m*d+v*M,r[5]=u*g+m*_+v*b,r[8]=u*p+m*y+v*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,u=a*c-h*r,m=l*r-o*c,v=e*f+i*u+s*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/v;return t[0]=f*x,t[1]=(s*l-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=u*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=m*x,t[7]=(i*c-l*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(qc.makeScale(t,e)),this}rotate(t){return this.premultiply(qc.makeRotation(-t)),this}translate(t,e){return this.premultiply(qc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const qc=new oe;function g0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function gc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Pm(){const n=gc("canvas");return n.style.display="block",n}const af={};function Bo(n){n in af||(af[n]=!0,console.warn(n))}function Lm(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const cf=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lf=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Im(){const n={enabled:!0,workingColorSpace:Or,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Re&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Re&&(s.r=Pr(s.r),s.g=Pr(s.g),s.b=Pr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===os?pc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Bo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Bo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Or]:{primaries:t,whitePoint:i,transfer:pc,toXYZ:cf,fromXYZ:lf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Un},outputColorSpaceConfig:{drawingBufferColorSpace:Un}},[Un]:{primaries:t,whitePoint:i,transfer:Re,toXYZ:cf,fromXYZ:lf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Un}}}),n}const ge=Im();function Gi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Pr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Js;class Dm{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Js===void 0&&(Js=gc("canvas")),Js.width=t.width,Js.height=t.height;const s=Js.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Js}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=gc("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Gi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Gi(e[i]/255)*255):e[i]=Gi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Um=0;class mu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=Yr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push($c(s[o].image)):r.push($c(s[o]))}else r=$c(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function $c(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Dm.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Nm=0;const jc=new N;class yn extends jr{constructor(t=yn.DEFAULT_IMAGE,e=yn.DEFAULT_MAPPING,i=Fs,s=Fs,r=mi,o=as,a=Nn,c=Pi,l=yn.DEFAULT_ANISOTROPY,h=os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=Yr(),this.name="",this.source=new mu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(jc).x}get height(){return this.source.getSize(jc).y}get depth(){return this.source.getSize(jc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==a0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case dc:t.x=t.x-Math.floor(t.x);break;case Fs:t.x=t.x<0?0:1;break;case rh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case dc:t.y=t.y-Math.floor(t.y);break;case Fs:t.y=t.y<0?0:1;break;case rh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=a0;yn.DEFAULT_ANISOTROPY=1;class Me{constructor(t=0,e=0,i=0,s=1){Me.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],m=c[5],v=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(v-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(v+g)<.1&&Math.abs(l+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(l+1)/2,y=(m+1)/2,M=(p+1)/2,b=(h+u)/4,T=(f+x)/4,E=(v+g)/4;return _>y&&_>M?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=b/i,r=T/i):y>M?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=b/s,r=E/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=T/r,s=E/r),this.set(i,s,r,e),this}let d=Math.sqrt((g-v)*(g-v)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(d)<.001&&(d=1),this.x=(g-v)/d,this.y=(f-x)/d,this.z=(u-h)/d,this.w=Math.acos((l+m+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Fm extends jr{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new yn(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:mi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new mu(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class qi extends Fm{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class x0 extends yn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=$n,this.minFilter=$n,this.wrapR=Fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Bm extends yn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=$n,this.minFilter=$n,this.wrapR=Fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class qe{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(hi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(hi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=hi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,hi):hi.fromBufferAttribute(r,o),hi.applyMatrix4(t.matrixWorld),this.expandByPoint(hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ta.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ta.copy(i.boundingBox)),ta.applyMatrix4(t.matrixWorld),this.union(ta)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,hi),hi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(to),ea.subVectors(this.max,to),Qs.subVectors(t.a,to),tr.subVectors(t.b,to),er.subVectors(t.c,to),Ji.subVectors(tr,Qs),Qi.subVectors(er,tr),vs.subVectors(Qs,er);let e=[0,-Ji.z,Ji.y,0,-Qi.z,Qi.y,0,-vs.z,vs.y,Ji.z,0,-Ji.x,Qi.z,0,-Qi.x,vs.z,0,-vs.x,-Ji.y,Ji.x,0,-Qi.y,Qi.x,0,-vs.y,vs.x,0];return!Yc(e,Qs,tr,er,ea)||(e=[1,0,0,0,1,0,0,0,1],!Yc(e,Qs,tr,er,ea))?!1:(na.crossVectors(Ji,Qi),e=[na.x,na.y,na.z],Yc(e,Qs,tr,er,ea))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Li=[new N,new N,new N,new N,new N,new N,new N,new N],hi=new N,ta=new qe,Qs=new N,tr=new N,er=new N,Ji=new N,Qi=new N,vs=new N,to=new N,ea=new N,na=new N,ys=new N;function Yc(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ys.fromArray(n,r);const a=s.x*Math.abs(ys.x)+s.y*Math.abs(ys.y)+s.z*Math.abs(ys.z),c=t.dot(ys),l=e.dot(ys),h=i.dot(ys);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const km=new qe,eo=new N,Kc=new N;class Fn{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):km.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;eo.subVectors(t,this.center);const e=eo.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(eo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Kc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(eo.copy(t.center).add(Kc)),this.expandByPoint(eo.copy(t.center).sub(Kc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Ii=new N,Zc=new N,ia=new N,ts=new N,Jc=new N,sa=new N,Qc=new N;class jo{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ii.copy(this.origin).addScaledVector(this.direction,e),Ii.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Zc.copy(t).add(e).multiplyScalar(.5),ia.copy(e).sub(t).normalize(),ts.copy(this.origin).sub(Zc);const r=t.distanceTo(e)*.5,o=-this.direction.dot(ia),a=ts.dot(this.direction),c=-ts.dot(ia),l=ts.lengthSq(),h=Math.abs(1-o*o);let f,u,m,v;if(h>0)if(f=o*c-a,u=o*a-c,v=r*h,f>=0)if(u>=-v)if(u<=v){const x=1/h;f*=x,u*=x,m=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*c)+l;else u<=-v?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-c),r),m=-f*f+u*(u+2*c)+l):u<=v?(f=0,u=Math.min(Math.max(-r,-c),r),m=u*(u+2*c)+l):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-c),r),m=-f*f+u*(u+2*c)+l);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Zc).addScaledVector(ia,u),m}intersectSphere(t,e){Ii.subVectors(t.center,this.origin);const i=Ii.dot(this.direction),s=Ii.dot(Ii)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ii)!==null}intersectTriangle(t,e,i,s,r){Jc.subVectors(e,t),sa.subVectors(i,t),Qc.crossVectors(Jc,sa);let o=this.direction.dot(Qc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ts.subVectors(this.origin,t);const c=a*this.direction.dot(sa.crossVectors(ts,sa));if(c<0)return null;const l=a*this.direction.dot(Jc.cross(ts));if(l<0||c+l>o)return null;const h=-a*ts.dot(Qc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Qt{constructor(t,e,i,s,r,o,a,c,l,h,f,u,m,v,x,g){Qt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,f,u,m,v,x,g)}set(t,e,i,s,r,o,a,c,l,h,f,u,m,v,x,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=f,p[14]=u,p[3]=m,p[7]=v,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qt().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/nr.setFromMatrixColumn(t,0).length(),r=1/nr.setFromMatrixColumn(t,1).length(),o=1/nr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const u=o*h,m=o*f,v=a*h,x=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=m+v*l,e[5]=u-x*l,e[9]=-a*c,e[2]=x-u*l,e[6]=v+m*l,e[10]=o*c}else if(t.order==="YXZ"){const u=c*h,m=c*f,v=l*h,x=l*f;e[0]=u+x*a,e[4]=v*a-m,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=m*a-v,e[6]=x+u*a,e[10]=o*c}else if(t.order==="ZXY"){const u=c*h,m=c*f,v=l*h,x=l*f;e[0]=u-x*a,e[4]=-o*f,e[8]=v+m*a,e[1]=m+v*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const u=o*h,m=o*f,v=a*h,x=a*f;e[0]=c*h,e[4]=v*l-m,e[8]=u*l+x,e[1]=c*f,e[5]=x*l+u,e[9]=m*l-v,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const u=o*c,m=o*l,v=a*c,x=a*l;e[0]=c*h,e[4]=x-u*f,e[8]=v*f+m,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=m*f+v,e[10]=u-x*f}else if(t.order==="XZY"){const u=o*c,m=o*l,v=a*c,x=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+x,e[5]=o*h,e[9]=m*f-v,e[2]=v*f-m,e[6]=a*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zm,t,Om)}lookAt(t,e,i){const s=this.elements;return zn.subVectors(t,e),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),es.crossVectors(i,zn),es.lengthSq()===0&&(Math.abs(i.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),es.crossVectors(i,zn)),es.normalize(),ra.crossVectors(zn,es),s[0]=es.x,s[4]=ra.x,s[8]=zn.x,s[1]=es.y,s[5]=ra.y,s[9]=zn.y,s[2]=es.z,s[6]=ra.z,s[10]=zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],f=i[5],u=i[9],m=i[13],v=i[2],x=i[6],g=i[10],p=i[14],d=i[3],_=i[7],y=i[11],M=i[15],b=s[0],T=s[4],E=s[8],w=s[12],S=s[1],A=s[5],R=s[9],I=s[13],P=s[2],D=s[6],z=s[10],q=s[14],k=s[3],$=s[7],H=s[11],X=s[15];return r[0]=o*b+a*S+c*P+l*k,r[4]=o*T+a*A+c*D+l*$,r[8]=o*E+a*R+c*z+l*H,r[12]=o*w+a*I+c*q+l*X,r[1]=h*b+f*S+u*P+m*k,r[5]=h*T+f*A+u*D+m*$,r[9]=h*E+f*R+u*z+m*H,r[13]=h*w+f*I+u*q+m*X,r[2]=v*b+x*S+g*P+p*k,r[6]=v*T+x*A+g*D+p*$,r[10]=v*E+x*R+g*z+p*H,r[14]=v*w+x*I+g*q+p*X,r[3]=d*b+_*S+y*P+M*k,r[7]=d*T+_*A+y*D+M*$,r[11]=d*E+_*R+y*z+M*H,r[15]=d*w+_*I+y*q+M*X,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],m=t[14],v=t[3],x=t[7],g=t[11],p=t[15];return v*(+r*c*f-s*l*f-r*a*u+i*l*u+s*a*m-i*c*m)+x*(+e*c*m-e*l*u+r*o*u-s*o*m+s*l*h-r*c*h)+g*(+e*l*f-e*a*m-r*o*f+i*o*m+r*a*h-i*l*h)+p*(-s*a*h-e*c*f+e*a*u+s*o*f-i*o*u+i*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],m=t[11],v=t[12],x=t[13],g=t[14],p=t[15],d=f*g*l-x*u*l+x*c*m-a*g*m-f*c*p+a*u*p,_=v*u*l-h*g*l-v*c*m+o*g*m+h*c*p-o*u*p,y=h*x*l-v*f*l+v*a*m-o*x*m-h*a*p+o*f*p,M=v*f*c-h*x*c-v*a*u+o*x*u+h*a*g-o*f*g,b=e*d+i*_+s*y+r*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/b;return t[0]=d*T,t[1]=(x*u*r-f*g*r-x*s*m+i*g*m+f*s*p-i*u*p)*T,t[2]=(a*g*r-x*c*r+x*s*l-i*g*l-a*s*p+i*c*p)*T,t[3]=(f*c*r-a*u*r-f*s*l+i*u*l+a*s*m-i*c*m)*T,t[4]=_*T,t[5]=(h*g*r-v*u*r+v*s*m-e*g*m-h*s*p+e*u*p)*T,t[6]=(v*c*r-o*g*r-v*s*l+e*g*l+o*s*p-e*c*p)*T,t[7]=(o*u*r-h*c*r+h*s*l-e*u*l-o*s*m+e*c*m)*T,t[8]=y*T,t[9]=(v*f*r-h*x*r-v*i*m+e*x*m+h*i*p-e*f*p)*T,t[10]=(o*x*r-v*a*r+v*i*l-e*x*l-o*i*p+e*a*p)*T,t[11]=(h*a*r-o*f*r-h*i*l+e*f*l+o*i*m-e*a*m)*T,t[12]=M*T,t[13]=(h*x*s-v*f*s+v*i*u-e*x*u-h*i*g+e*f*g)*T,t[14]=(v*a*s-o*x*s-v*i*c+e*x*c+o*i*g-e*a*g)*T,t[15]=(o*f*s-h*a*s+h*i*c-e*f*c-o*i*u+e*a*u)*T,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,u=r*l,m=r*h,v=r*f,x=o*h,g=o*f,p=a*f,d=c*l,_=c*h,y=c*f,M=i.x,b=i.y,T=i.z;return s[0]=(1-(x+p))*M,s[1]=(m+y)*M,s[2]=(v-_)*M,s[3]=0,s[4]=(m-y)*b,s[5]=(1-(u+p))*b,s[6]=(g+d)*b,s[7]=0,s[8]=(v+_)*T,s[9]=(g-d)*T,s[10]=(1-(u+x))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=nr.set(s[0],s[1],s[2]).length();const o=nr.set(s[4],s[5],s[6]).length(),a=nr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ui.copy(this);const l=1/r,h=1/o,f=1/a;return ui.elements[0]*=l,ui.elements[1]*=l,ui.elements[2]*=l,ui.elements[4]*=h,ui.elements[5]*=h,ui.elements[6]*=h,ui.elements[8]*=f,ui.elements[9]*=f,ui.elements[10]*=f,e.setFromRotationMatrix(ui),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=gi,c=!1){const l=this.elements,h=2*r/(e-t),f=2*r/(i-s),u=(e+t)/(e-t),m=(i+s)/(i-s);let v,x;if(c)v=r/(o-r),x=o*r/(o-r);else if(a===gi)v=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===mc)v=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=gi,c=!1){const l=this.elements,h=2/(e-t),f=2/(i-s),u=-(e+t)/(e-t),m=-(i+s)/(i-s);let v,x;if(c)v=1/(o-r),x=o/(o-r);else if(a===gi)v=-2/(o-r),x=-(o+r)/(o-r);else if(a===mc)v=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=v,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const nr=new N,ui=new Qt,zm=new N(0,0,0),Om=new N(1,1,1),es=new N,ra=new N,zn=new N,hf=new Qt,uf=new Xe;class yi{constructor(t=0,e=0,i=0,s=yi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ee(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ee(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return hf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return uf.setFromEuler(this),this.setFromQuaternion(uf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}yi.DEFAULT_ORDER="XYZ";class gu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Vm=0;const ff=new N,ir=new Xe,Di=new Qt,oa=new N,no=new N,Hm=new N,Gm=new Xe,df=new N(1,0,0),pf=new N(0,1,0),mf=new N(0,0,1),gf={type:"added"},Wm={type:"removed"},sr={type:"childadded",child:null},tl={type:"childremoved",child:null};class We extends jr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=Yr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=We.DEFAULT_UP.clone();const t=new N,e=new yi,i=new Xe,s=new N(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qt},normalMatrix:{value:new oe}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=We.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=We.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ir.setFromAxisAngle(t,e),this.quaternion.multiply(ir),this}rotateOnWorldAxis(t,e){return ir.setFromAxisAngle(t,e),this.quaternion.premultiply(ir),this}rotateX(t){return this.rotateOnAxis(df,t)}rotateY(t){return this.rotateOnAxis(pf,t)}rotateZ(t){return this.rotateOnAxis(mf,t)}translateOnAxis(t,e){return ff.copy(t).applyQuaternion(this.quaternion),this.position.add(ff.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(df,t)}translateY(t){return this.translateOnAxis(pf,t)}translateZ(t){return this.translateOnAxis(mf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?oa.copy(t):oa.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),no.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(no,oa,this.up):Di.lookAt(oa,no,this.up),this.quaternion.setFromRotationMatrix(Di),s&&(Di.extractRotation(s.matrixWorld),ir.setFromRotationMatrix(Di),this.quaternion.premultiply(ir.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gf),sr.child=t,this.dispatchEvent(sr),sr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wm),tl.child=t,this.dispatchEvent(tl),tl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Di.multiply(t.parent.matrixWorld)),t.applyMatrix4(Di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gf),sr.child=t,this.dispatchEvent(sr),sr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(no,t,Hm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(no,Gm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),m=o(t.animations),v=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),m.length>0&&(i.animations=m),v.length>0&&(i.nodes=v)}return i.object=s,i;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}We.DEFAULT_UP=new N(0,1,0);We.DEFAULT_MATRIX_AUTO_UPDATE=!0;We.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const fi=new N,Ui=new N,el=new N,Ni=new N,rr=new N,or=new N,xf=new N,nl=new N,il=new N,sl=new N,rl=new Me,ol=new Me,al=new Me;class un{constructor(t=new N,e=new N,i=new N){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),fi.subVectors(t,e),s.cross(fi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){fi.subVectors(s,e),Ui.subVectors(i,e),el.subVectors(t,e);const o=fi.dot(fi),a=fi.dot(Ui),c=fi.dot(el),l=Ui.dot(Ui),h=Ui.dot(el),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;const u=1/f,m=(l*c-a*h)*u,v=(o*h-a*c)*u;return r.set(1-m-v,v,m)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Ni)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ni.x),c.addScaledVector(o,Ni.y),c.addScaledVector(a,Ni.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return rl.setScalar(0),ol.setScalar(0),al.setScalar(0),rl.fromBufferAttribute(t,e),ol.fromBufferAttribute(t,i),al.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(rl,r.x),o.addScaledVector(ol,r.y),o.addScaledVector(al,r.z),o}static isFrontFacing(t,e,i,s){return fi.subVectors(i,e),Ui.subVectors(t,e),fi.cross(Ui).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fi.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),fi.cross(Ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return un.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return un.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return un.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return un.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return un.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;rr.subVectors(s,i),or.subVectors(r,i),nl.subVectors(t,i);const c=rr.dot(nl),l=or.dot(nl);if(c<=0&&l<=0)return e.copy(i);il.subVectors(t,s);const h=rr.dot(il),f=or.dot(il);if(h>=0&&f<=h)return e.copy(s);const u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(rr,o);sl.subVectors(t,r);const m=rr.dot(sl),v=or.dot(sl);if(v>=0&&m<=v)return e.copy(r);const x=m*l-c*v;if(x<=0&&l>=0&&v<=0)return a=l/(l-v),e.copy(i).addScaledVector(or,a);const g=h*v-m*f;if(g<=0&&f-h>=0&&m-v>=0)return xf.subVectors(r,s),a=(f-h)/(f-h+(m-v)),e.copy(s).addScaledVector(xf,a);const p=1/(g+x+u);return o=x*p,a=u*p,e.copy(i).addScaledVector(rr,o).addScaledVector(or,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const _0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ns={h:0,s:0,l:0},aa={h:0,s:0,l:0};function cl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Xt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Un){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=i,ge.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ge.workingColorSpace){if(t=pu(t,1),e=ee(e,0,1),i=ee(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=cl(o,r,t+1/3),this.g=cl(o,r,t),this.b=cl(o,r,t-1/3)}return ge.colorSpaceToWorking(this,s),this}setStyle(t,e=Un){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Un){const i=_0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gi(t.r),this.g=Gi(t.g),this.b=Gi(t.b),this}copyLinearToSRGB(t){return this.r=Pr(t.r),this.g=Pr(t.g),this.b=Pr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Un){return ge.workingToColorSpace(gn.copy(this),t),Math.round(ee(gn.r*255,0,255))*65536+Math.round(ee(gn.g*255,0,255))*256+Math.round(ee(gn.b*255,0,255))}getHexString(t=Un){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(gn.copy(this),e);const i=gn.r,s=gn.g,r=gn.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(gn.copy(this),e),t.r=gn.r,t.g=gn.g,t.b=gn.b,t}getStyle(t=Un){ge.workingToColorSpace(gn.copy(this),t);const e=gn.r,i=gn.g,s=gn.b;return t!==Un?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ns),this.setHSL(ns.h+t,ns.s+e,ns.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ns),t.getHSL(aa);const i=Ao(ns.h,aa.h,e),s=Ao(ns.s,aa.s,e),r=Ao(ns.l,aa.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const gn=new Xt;Xt.NAMES=_0;let Xm=0;class Zi extends jr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=Yr(),this.name="",this.type="Material",this.blending=Cr,this.side=vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yl,this.blendDst=Kl,this.blendEquation=Us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=Br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ef,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zs,this.stencilZFail=Zs,this.stencilZPass=Zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Cr&&(i.blending=this.blending),this.side!==vi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Yl&&(i.blendSrc=this.blendSrc),this.blendDst!==Kl&&(i.blendDst=this.blendDst),this.blendEquation!==Us&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Br&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ef&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Zs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Zs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class $i extends Zi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=ou,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Hi=qm();function qm(){const n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(i[c]=0,i[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,s[c]=24,s[c|256]=24):(i[c]=31744,i[c|256]=64512,s[c]=13,s[c|256]=13)}const r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function $m(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=ee(n,-65504,65504),Hi.floatView[0]=n;const t=Hi.uint32View[0],e=t>>23&511;return Hi.baseTable[e]+((t&8388607)>>Hi.shiftTable[e])}function jm(n){const t=n>>10;return Hi.uint32View[0]=Hi.mantissaTable[Hi.offsetTable[t]+(n&1023)]+Hi.exponentTable[t],Hi.floatView[0]}class Ym{static toHalfFloat(t){return $m(t)}static fromHalfFloat(t){return jm(t)}}const je=new N,ca=new Wt;let Km=0;class Pe{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Km++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=nf,this.updateRanges=[],this.gpuType=ri,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ca.fromBufferAttribute(this,e),ca.applyMatrix3(t),this.setXY(e,ca.x,ca.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=wr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Sn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=wr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Sn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=wr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Sn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=wr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Sn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=wr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Sn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Sn(e,this.array),i=Sn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Sn(e,this.array),i=Sn(i,this.array),s=Sn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Sn(e,this.array),i=Sn(i,this.array),s=Sn(s,this.array),r=Sn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==nf&&(t.usage=this.usage),t}}class v0 extends Pe{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class y0 extends Pe{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Se extends Pe{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Zm=0;const Jn=new Qt,ll=new We,ar=new N,On=new qe,io=new qe,nn=new N;class Ue extends jr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=Yr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(g0(t)?y0:v0)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new oe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Jn.makeRotationFromQuaternion(t),this.applyMatrix4(Jn),this}rotateX(t){return Jn.makeRotationX(t),this.applyMatrix4(Jn),this}rotateY(t){return Jn.makeRotationY(t),this.applyMatrix4(Jn),this}rotateZ(t){return Jn.makeRotationZ(t),this.applyMatrix4(Jn),this}translate(t,e,i){return Jn.makeTranslation(t,e,i),this.applyMatrix4(Jn),this}scale(t,e,i){return Jn.makeScale(t,e,i),this.applyMatrix4(Jn),this}lookAt(t){return ll.lookAt(t),ll.updateMatrix(),this.applyMatrix4(ll.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ar).negate(),this.translate(ar.x,ar.y,ar.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Se(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qe);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];On.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){const i=this.boundingSphere.center;if(On.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];io.setFromBufferAttribute(a),this.morphTargetsRelative?(nn.addVectors(On.min,io.min),On.expandByPoint(nn),nn.addVectors(On.max,io.max),On.expandByPoint(nn)):(On.expandByPoint(io.min),On.expandByPoint(io.max))}On.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)nn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(nn));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)nn.fromBufferAttribute(a,l),c&&(ar.fromBufferAttribute(t,l),nn.add(ar)),s=Math.max(s,i.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pe(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<i.count;E++)a[E]=new N,c[E]=new N;const l=new N,h=new N,f=new N,u=new Wt,m=new Wt,v=new Wt,x=new N,g=new N;function p(E,w,S){l.fromBufferAttribute(i,E),h.fromBufferAttribute(i,w),f.fromBufferAttribute(i,S),u.fromBufferAttribute(r,E),m.fromBufferAttribute(r,w),v.fromBufferAttribute(r,S),h.sub(l),f.sub(l),m.sub(u),v.sub(u);const A=1/(m.x*v.y-v.x*m.y);isFinite(A)&&(x.copy(h).multiplyScalar(v.y).addScaledVector(f,-m.y).multiplyScalar(A),g.copy(f).multiplyScalar(m.x).addScaledVector(h,-v.x).multiplyScalar(A),a[E].add(x),a[w].add(x),a[S].add(x),c[E].add(g),c[w].add(g),c[S].add(g))}let d=this.groups;d.length===0&&(d=[{start:0,count:t.count}]);for(let E=0,w=d.length;E<w;++E){const S=d[E],A=S.start,R=S.count;for(let I=A,P=A+R;I<P;I+=3)p(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const _=new N,y=new N,M=new N,b=new N;function T(E){M.fromBufferAttribute(s,E),b.copy(M);const w=a[E];_.copy(w),_.sub(M.multiplyScalar(M.dot(w))).normalize(),y.crossVectors(b,w);const A=y.dot(c[E])<0?-1:1;o.setXYZW(E,_.x,_.y,_.z,A)}for(let E=0,w=d.length;E<w;++E){const S=d[E],A=S.start,R=S.count;for(let I=A,P=A+R;I<P;I+=3)T(t.getX(I+0)),T(t.getX(I+1)),T(t.getX(I+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Pe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,m=i.count;u<m;u++)i.setXYZ(u,0,0,0);const s=new N,r=new N,o=new N,a=new N,c=new N,l=new N,h=new N,f=new N;if(t)for(let u=0,m=t.count;u<m;u+=3){const v=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,v),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),a.add(h),c.add(h),l.add(h),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)nn.fromBufferAttribute(t,e),nn.normalize(),t.setXYZ(e,nn.x,nn.y,nn.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h);let m=0,v=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?m=c[x]*a.data.stride+a.offset:m=c[x]*h;for(let p=0;p<h;p++)u[v++]=l[m++]}return new Pe(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ue,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,i);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){const u=l[h],m=t(u,i);c.push(m)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){const m=l[f];h.push(m.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],f=r[l];for(let u=0,m=f.length;u<m;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const _f=new Qt,Ms=new jo,la=new Fn,vf=new N,ha=new N,ua=new N,fa=new N,hl=new N,da=new N,yf=new N,pa=new N;class ve extends We{constructor(t=new Ue,e=new $i){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){da.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],f=r[c];h!==0&&(hl.fromBufferAttribute(f,t),o?da.addScaledVector(hl,h):da.addScaledVector(hl.sub(e),h))}e.add(da)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),la.copy(i.boundingSphere),la.applyMatrix4(r),Ms.copy(t.ray).recast(t.near),!(la.containsPoint(Ms.origin)===!1&&(Ms.intersectSphere(la,vf)===null||Ms.origin.distanceToSquared(vf)>(t.far-t.near)**2))&&(_f.copy(r).invert(),Ms.copy(t.ray).applyMatrix4(_f),!(i.boundingBox!==null&&Ms.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ms)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,x=u.length;v<x;v++){const g=u[v],p=o[g.materialIndex],d=Math.max(g.start,m.start),_=Math.min(a.count,Math.min(g.start+g.count,m.start+m.count));for(let y=d,M=_;y<M;y+=3){const b=a.getX(y),T=a.getX(y+1),E=a.getX(y+2);s=ma(this,p,t,i,l,h,f,b,T,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const v=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let g=v,p=x;g<p;g+=3){const d=a.getX(g),_=a.getX(g+1),y=a.getX(g+2);s=ma(this,o,t,i,l,h,f,d,_,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let v=0,x=u.length;v<x;v++){const g=u[v],p=o[g.materialIndex],d=Math.max(g.start,m.start),_=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let y=d,M=_;y<M;y+=3){const b=y,T=y+1,E=y+2;s=ma(this,p,t,i,l,h,f,b,T,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const v=Math.max(0,m.start),x=Math.min(c.count,m.start+m.count);for(let g=v,p=x;g<p;g+=3){const d=g,_=g+1,y=g+2;s=ma(this,o,t,i,l,h,f,d,_,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function Jm(n,t,e,i,s,r,o,a){let c;if(t.side===vn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===vi,a),c===null)return null;pa.copy(a),pa.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(pa);return l<e.near||l>e.far?null:{distance:l,point:pa.clone(),object:n}}function ma(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,ha),n.getVertexPosition(c,ua),n.getVertexPosition(l,fa);const h=Jm(n,t,e,i,ha,ua,fa,yf);if(h){const f=new N;un.getBarycoord(yf,ha,ua,fa,f),s&&(h.uv=un.getInterpolatedAttribute(s,a,c,l,f,new Wt)),r&&(h.uv1=un.getInterpolatedAttribute(r,a,c,l,f,new Wt)),o&&(h.normal=un.getInterpolatedAttribute(o,a,c,l,f,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new N,materialIndex:0};un.getNormal(ha,ua,fa,u.normal),h.face=u,h.barycoord=f}return h}class ji extends Ue{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],f=[];let u=0,m=0;v("z","y","x",-1,-1,i,e,t,o,r,0),v("z","y","x",1,-1,i,e,-t,o,r,1),v("x","z","y",1,1,t,i,e,s,o,2),v("x","z","y",1,-1,t,i,-e,s,o,3),v("x","y","z",1,-1,t,e,i,s,r,4),v("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Se(l,3)),this.setAttribute("normal",new Se(h,3)),this.setAttribute("uv",new Se(f,2));function v(x,g,p,d,_,y,M,b,T,E,w){const S=y/T,A=M/E,R=y/2,I=M/2,P=b/2,D=T+1,z=E+1;let q=0,k=0;const $=new N;for(let H=0;H<z;H++){const X=H*A-I;for(let nt=0;nt<D;nt++){const et=nt*S-R;$[x]=et*d,$[g]=X*_,$[p]=P,l.push($.x,$.y,$.z),$[x]=0,$[g]=0,$[p]=b>0?1:-1,h.push($.x,$.y,$.z),f.push(nt/T),f.push(1-H/E),q+=1}}for(let H=0;H<E;H++)for(let X=0;X<T;X++){const nt=u+X+D*H,et=u+X+D*(H+1),ht=u+(X+1)+D*(H+1),G=u+(X+1)+D*H;c.push(nt,et,G),c.push(et,ht,G),k+=6}a.addGroup(m,k,w),m+=k,u+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ji(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Vr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function wn(n){const t={};for(let e=0;e<n.length;e++){const i=Vr(n[e]);for(const s in i)t[s]=i[s]}return t}function Qm(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function M0(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}const t1={clone:Vr,merge:wn};var e1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,n1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class jn extends Zi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=e1,this.fragmentShader=n1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vr(t.uniforms),this.uniformsGroups=Qm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class S0 extends We{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const is=new N,Mf=new Wt,Sf=new Wt;class Gn extends S0{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Fo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Eo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fo*2*Math.atan(Math.tan(Eo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(is.x,is.y).multiplyScalar(-t/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(is.x,is.y).multiplyScalar(-t/is.z)}getViewSize(t,e){return this.getViewBounds(t,Mf,Sf),e.subVectors(Sf,Mf)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Eo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const cr=-90,lr=1;class i1 extends We{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Gn(cr,lr,t,e);s.layers=this.layers,this.add(s);const r=new Gn(cr,lr,t,e);r.layers=this.layers,this.add(r);const o=new Gn(cr,lr,t,e);o.layers=this.layers,this.add(o);const a=new Gn(cr,lr,t,e);a.layers=this.layers,this.add(a);const c=new Gn(cr,lr,t,e);c.layers=this.layers,this.add(c);const l=new Gn(cr,lr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===gi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===mc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,u,m),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class w0 extends yn{constructor(t=[],e=kr,i,s,r,o,a,c,l,h){super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class s1 extends qi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new w0(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ji(5,5,5),r=new jn({name:"CubemapFromEquirect",uniforms:Vr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:vn,blending:hs});r.uniforms.tEquirect.value=e;const o=new ve(s,r),a=e.minFilter;return e.minFilter===as&&(e.minFilter=mi),new i1(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}class Tr extends We{constructor(){super(),this.isGroup=!0,this.type="Group"}}const r1={type:"move"};class ul{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,i),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),m=.02,v=.005;l.inputState.pinching&&u>m+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=m-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(r1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Tr;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class xu{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Xt(t),this.near=e,this.far=i}clone(){return new xu(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class xc extends We{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yi,this.environmentIntensity=1,this.environmentRotation=new yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Lr extends yn{constructor(t=null,e=1,i=1,s,r,o,a,c,l=$n,h=$n,f,u){super(null,o,a,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Uh extends Pe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const hr=new Qt,wf=new Qt,ga=[],bf=new qe,o1=new Qt,so=new ve,ro=new Fn;class _i extends ve{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Uh(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,o1)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new qe),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,hr),bf.copy(t.boundingBox).applyMatrix4(hr),this.boundingBox.union(bf)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,hr),ro.copy(t.boundingSphere).applyMatrix4(hr),this.boundingSphere.union(ro)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(so.geometry=this.geometry,so.material=this.material,so.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ro.copy(this.boundingSphere),ro.applyMatrix4(i),t.ray.intersectsSphere(ro)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,hr),wf.multiplyMatrices(i,hr),so.matrixWorld=wf,so.raycast(t,ga);for(let o=0,a=ga.length;o<a;o++){const c=ga[o];c.instanceId=r,c.object=this,e.push(c)}ga.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Uh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Lr(new Float32Array(s*this.count),s,this.count,hu,ri));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<i.length;l++)o+=i[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const fl=new N,a1=new N,c1=new oe;class zi{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=fl.subVectors(i,e).cross(a1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(fl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||c1.getNormalMatrix(t),s=this.coplanarPoint(fl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ss=new Fn,l1=new Wt(.5,.5),xa=new N;class Kr{constructor(t=new zi,e=new zi,i=new zi,s=new zi,r=new zi,o=new zi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=gi,i=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],m=r[7],v=r[8],x=r[9],g=r[10],p=r[11],d=r[12],_=r[13],y=r[14],M=r[15];if(s[0].setComponents(l-o,m-h,p-v,M-d).normalize(),s[1].setComponents(l+o,m+h,p+v,M+d).normalize(),s[2].setComponents(l+a,m+f,p+x,M+_).normalize(),s[3].setComponents(l-a,m-f,p-x,M-_).normalize(),i)s[4].setComponents(c,u,g,y).normalize(),s[5].setComponents(l-c,m-u,p-g,M-y).normalize();else if(s[4].setComponents(l-c,m-u,p-g,M-y).normalize(),e===gi)s[5].setComponents(l+c,m+u,p+g,M+y).normalize();else if(e===mc)s[5].setComponents(c,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(t){Ss.center.set(0,0,0);const e=l1.distanceTo(t.center);return Ss.radius=.7071067811865476+e,Ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(xa.x=s.normal.x>0?t.max.x:t.min.x,xa.y=s.normal.y>0?t.max.y:t.min.y,xa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(xa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Si=new Qt,wi=new Kr;class _u{constructor(){this.coordinateSystem=gi}intersectsObject(t,e){if(!e.isArrayCamera||e.cameras.length===0)return!1;for(let i=0;i<e.cameras.length;i++){const s=e.cameras[i];if(Si.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),wi.setFromProjectionMatrix(Si,s.coordinateSystem,s.reversedDepth),wi.intersectsObject(t))return!0}return!1}intersectsSprite(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let i=0;i<e.cameras.length;i++){const s=e.cameras[i];if(Si.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),wi.setFromProjectionMatrix(Si,s.coordinateSystem,s.reversedDepth),wi.intersectsSprite(t))return!0}return!1}intersectsSphere(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let i=0;i<e.cameras.length;i++){const s=e.cameras[i];if(Si.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),wi.setFromProjectionMatrix(Si,s.coordinateSystem,s.reversedDepth),wi.intersectsSphere(t))return!0}return!1}intersectsBox(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let i=0;i<e.cameras.length;i++){const s=e.cameras[i];if(Si.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),wi.setFromProjectionMatrix(Si,s.coordinateSystem,s.reversedDepth),wi.intersectsBox(t))return!0}return!1}containsPoint(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let i=0;i<e.cameras.length;i++){const s=e.cameras[i];if(Si.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),wi.setFromProjectionMatrix(Si,s.coordinateSystem,s.reversedDepth),wi.containsPoint(t))return!0}return!1}clone(){return new _u}}function dl(n,t){return n-t}function h1(n,t){return n.z-t.z}function u1(n,t){return t.z-n.z}class f1{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,i,s){const r=this.pool,o=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});const a=r[this.index];o.push(a),this.index++,a.start=t,a.count=e,a.z=i,a.index=s}reset(){this.list.length=0,this.index=0}}const Ln=new Qt,d1=new Xt(1,1,1),Tf=new Kr,p1=new _u,_a=new qe,ws=new Fn,oo=new N,Ef=new N,m1=new N,pl=new f1,xn=new ve,va=[];function g1(n,t,e=0){const i=t.itemSize;if(n.isInterleavedBufferAttribute||n.array.constructor!==t.array.constructor){const s=n.count;for(let r=0;r<s;r++)for(let o=0;o<i;o++)t.setComponent(r+e,o,n.getComponent(r,o))}else t.array.set(n.array,e*i);t.needsUpdate=!0}function bs(n,t){if(n.constructor!==t.constructor){const e=Math.min(n.length,t.length);for(let i=0;i<e;i++)t[i]=n[i]}else{const e=Math.min(n.length,t.length);t.set(new n.constructor(n.buffer,0,e))}}class x1 extends ve{constructor(t,e,i=e*2,s){super(new Ue,s),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=i,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4),i=new Lr(e,t,t,Nn,ri);this._matricesTexture=i}_initIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);const e=new Uint32Array(t*t),i=new Lr(e,t,t,Cc,ds);this._indirectTexture=i}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);const e=new Float32Array(t*t*4).fill(1),i=new Lr(e,t,t,Nn,ri);i.colorSpace=ge.workingColorSpace,this._colorsTexture=i}_initializeGeometry(t){const e=this.geometry,i=this._maxVertexCount,s=this._maxIndexCount;if(this._geometryInitialized===!1){for(const r in t.attributes){const o=t.getAttribute(r),{array:a,itemSize:c,normalized:l}=o,h=new a.constructor(i*c),f=new Pe(h,c,l);e.setAttribute(r,f)}if(t.getIndex()!==null){const r=i>65535?new Uint32Array(s):new Uint16Array(s);e.setIndex(new Pe(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){const e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(const i in e.attributes){if(!t.hasAttribute(i))throw new Error(`THREE.BatchedMesh: Added geometry missing "${i}". All geometries must have consistent attributes.`);const s=t.getAttribute(i),r=e.getAttribute(i);if(s.itemSize!==r.itemSize||s.normalized!==r.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(t){const e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){const e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qe);const t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let i=0,s=e.length;i<s;i++){if(e[i].active===!1)continue;const r=e[i].geometryIndex;this.getMatrixAt(i,Ln),this.getBoundingBoxAt(r,_a).applyMatrix4(Ln),t.union(_a)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fn);const t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let i=0,s=e.length;i<s;i++){if(e[i].active===!1)continue;const r=e[i].geometryIndex;this.getMatrixAt(i,Ln),this.getBoundingSphereAt(r,ws).applyMatrix4(Ln),t.union(ws)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");const i={visible:!0,active:!0,geometryIndex:t};let s=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(dl),s=this._availableInstanceIds.shift(),this._instanceInfo[s]=i):(s=this._instanceInfo.length,this._instanceInfo.push(i));const r=this._matricesTexture;Ln.identity().toArray(r.image.data,s*16),r.needsUpdate=!0;const o=this._colorsTexture;return o&&(d1.toArray(o.image.data,s*4),o.needsUpdate=!0),this._visibilityChanged=!0,s}addGeometry(t,e=-1,i=-1){this._initializeGeometry(t),this._validateGeometry(t);const s={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;s.vertexStart=this._nextVertexStart,s.reservedVertexCount=e===-1?t.getAttribute("position").count:e;const o=t.getIndex();if(o!==null&&(s.indexStart=this._nextIndexStart,s.reservedIndexCount=i===-1?o.count:i),s.indexStart!==-1&&s.indexStart+s.reservedIndexCount>this._maxIndexCount||s.vertexStart+s.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let c;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(dl),c=this._availableGeometryIds.shift(),r[c]=s):(c=this._geometryCount,this._geometryCount++,r.push(s)),this.setGeometryAt(c,t),this._nextIndexStart=s.indexStart+s.reservedIndexCount,this._nextVertexStart=s.vertexStart+s.reservedVertexCount,c}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);const i=this.geometry,s=i.getIndex()!==null,r=i.getIndex(),o=e.getIndex(),a=this._geometryInfo[t];if(s&&o.count>a.reservedIndexCount||e.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");const c=a.vertexStart,l=a.reservedVertexCount;a.vertexCount=e.getAttribute("position").count;for(const h in i.attributes){const f=e.getAttribute(h),u=i.getAttribute(h);g1(f,u,c);const m=f.itemSize;for(let v=f.count,x=l;v<x;v++){const g=c+v;for(let p=0;p<m;p++)u.setComponent(g,p,0)}u.needsUpdate=!0,u.addUpdateRange(c*m,l*m)}if(s){const h=a.indexStart,f=a.reservedIndexCount;a.indexCount=e.getIndex().count;for(let u=0;u<o.count;u++)r.setX(h+u,c+o.getX(u));for(let u=o.count,m=f;u<m;u++)r.setX(h+u,c);r.needsUpdate=!0,r.addUpdateRange(h,a.reservedIndexCount)}return a.start=s?a.indexStart:a.vertexStart,a.count=s?a.indexCount:a.vertexCount,a.boundingBox=null,e.boundingBox!==null&&(a.boundingBox=e.boundingBox.clone()),a.boundingSphere=null,e.boundingSphere!==null&&(a.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){const e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;const i=this._instanceInfo;for(let s=0,r=i.length;s<r;s++)i[s].active&&i[s].geometryIndex===t&&this.deleteInstance(s);return e[t].active=!1,this._availableGeometryIds.push(t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,this._availableInstanceIds.push(t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0;const i=this._geometryInfo,s=i.map((o,a)=>a).sort((o,a)=>i[o].vertexStart-i[a].vertexStart),r=this.geometry;for(let o=0,a=i.length;o<a;o++){const c=s[o],l=i[c];if(l.active!==!1){if(r.index!==null){if(l.indexStart!==e){const{indexStart:h,vertexStart:f,reservedIndexCount:u}=l,m=r.index,v=m.array,x=t-f;for(let g=h;g<h+u;g++)v[g]=v[g]+x;m.array.copyWithin(e,h,h+u),m.addUpdateRange(e,u),l.indexStart=e}e+=l.reservedIndexCount}if(l.vertexStart!==t){const{vertexStart:h,reservedVertexCount:f}=l,u=r.attributes;for(const m in u){const v=u[m],{array:x,itemSize:g}=v;x.copyWithin(t*g,h*g,(h+f)*g),v.addUpdateRange(t*g,f*g)}l.vertexStart=t}t+=l.reservedVertexCount,l.start=r.index?l.indexStart:l.vertexStart,this._nextIndexStart=r.index?l.indexStart+l.reservedIndexCount:0,this._nextVertexStart=l.vertexStart+l.reservedVertexCount}}return this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;const i=this.geometry,s=this._geometryInfo[t];if(s.boundingBox===null){const r=new qe,o=i.index,a=i.attributes.position;for(let c=s.start,l=s.start+s.count;c<l;c++){let h=c;o&&(h=o.getX(h)),r.expandByPoint(oo.fromBufferAttribute(a,h))}s.boundingBox=r}return e.copy(s.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;const i=this.geometry,s=this._geometryInfo[t];if(s.boundingSphere===null){const r=new Fn;this.getBoundingBoxAt(t,_a),_a.getCenter(r.center);const o=i.index,a=i.attributes.position;let c=0;for(let l=s.start,h=s.start+s.count;l<h;l++){let f=l;o&&(f=o.getX(f)),oo.fromBufferAttribute(a,f),c=Math.max(c,r.center.distanceToSquared(oo))}r.radius=Math.sqrt(c),s.boundingSphere=r}return e.copy(s.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);const i=this._matricesTexture,s=this._matricesTexture.image.data;return e.toArray(s,t*16),i.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);const i=this._geometryInfo[t];return e.vertexStart=i.vertexStart,e.vertexCount=i.vertexCount,e.reservedVertexCount=i.reservedVertexCount,e.indexStart=i.indexStart,e.indexCount=i.indexCount,e.reservedIndexCount=i.reservedIndexCount,e.start=i.start,e.count=i.count,e}setInstanceCount(t){const e=this._availableInstanceIds,i=this._instanceInfo;for(e.sort(dl);e[e.length-1]===i.length-1;)i.pop(),e.pop();if(t<i.length)throw new Error(`BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);const s=new Int32Array(t),r=new Int32Array(t);bs(this._multiDrawCounts,s),bs(this._multiDrawStarts,r),this._multiDrawCounts=s,this._multiDrawStarts=r,this._maxInstanceCount=t;const o=this._indirectTexture,a=this._matricesTexture,c=this._colorsTexture;o.dispose(),this._initIndirectTexture(),bs(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),bs(a.image.data,this._matricesTexture.image.data),c&&(c.dispose(),this._initColorsTexture(),bs(c.image.data,this._colorsTexture.image.data))}setGeometrySize(t,e){const i=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...i.map(a=>a.vertexStart+a.reservedVertexCount))>t)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...i.map(c=>c.indexStart+c.reservedIndexCount))>e)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);const r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Ue,this._initializeGeometry(r));const o=this.geometry;r.index&&bs(r.index.array,o.index.array);for(const a in r.attributes)bs(r.attributes[a].array,o.attributes[a].array)}raycast(t,e){const i=this._instanceInfo,s=this._geometryInfo,r=this.matrixWorld,o=this.geometry;xn.material=this.material,xn.geometry.index=o.index,xn.geometry.attributes=o.attributes,xn.geometry.boundingBox===null&&(xn.geometry.boundingBox=new qe),xn.geometry.boundingSphere===null&&(xn.geometry.boundingSphere=new Fn);for(let a=0,c=i.length;a<c;a++){if(!i[a].visible||!i[a].active)continue;const l=i[a].geometryIndex,h=s[l];xn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(a,xn.matrixWorld).premultiply(r),this.getBoundingBoxAt(l,xn.geometry.boundingBox),this.getBoundingSphereAt(l,xn.geometry.boundingSphere),xn.raycast(t,va);for(let f=0,u=va.length;f<u;f++){const m=va[f];m.object=this,m.batchId=a,e.push(m)}va.length=0}xn.material=null,xn.geometry.index=null,xn.geometry.attributes={},xn.geometry.setDrawRange(0,1/0)}copy(t){return super.copy(t),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this._geometryInfo=t._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox!==null?e.boundingBox.clone():null,boundingSphere:e.boundingSphere!==null?e.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(e=>({...e})),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(t,e,i,s,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;const o=s.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,c=this._instanceInfo,l=this._multiDrawStarts,h=this._multiDrawCounts,f=this._geometryInfo,u=this.perObjectFrustumCulled,m=this._indirectTexture,v=m.image.data,x=i.isArrayCamera?p1:Tf;u&&!i.isArrayCamera&&(Ln.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).multiply(this.matrixWorld),Tf.setFromProjectionMatrix(Ln,i.coordinateSystem,i.reversedDepth));let g=0;if(this.sortObjects){Ln.copy(this.matrixWorld).invert(),oo.setFromMatrixPosition(i.matrixWorld).applyMatrix4(Ln),Ef.set(0,0,-1).transformDirection(i.matrixWorld).transformDirection(Ln);for(let _=0,y=c.length;_<y;_++)if(c[_].visible&&c[_].active){const M=c[_].geometryIndex;this.getMatrixAt(_,Ln),this.getBoundingSphereAt(M,ws).applyMatrix4(Ln);let b=!1;if(u&&(b=!x.intersectsSphere(ws,i)),!b){const T=f[M],E=m1.subVectors(ws.center,oo).dot(Ef);pl.push(T.start,T.count,E,_)}}const p=pl.list,d=this.customSort;d===null?p.sort(r.transparent?u1:h1):d.call(this,p,i);for(let _=0,y=p.length;_<y;_++){const M=p[_];l[g]=M.start*a,h[g]=M.count,v[g]=M.index,g++}pl.reset()}else for(let p=0,d=c.length;p<d;p++)if(c[p].visible&&c[p].active){const _=c[p].geometryIndex;let y=!1;if(u&&(this.getMatrixAt(p,Ln),this.getBoundingSphereAt(_,ws).applyMatrix4(Ln),y=!x.intersectsSphere(ws,i)),!y){const M=f[_];l[g]=M.start*a,h[g]=M.count,v[g]=p,g++}}m.needsUpdate=!0,this._multiDrawCount=g,this._visibilityChanged=!1}onBeforeShadow(t,e,i,s,r,o){this.onBeforeRender(t,null,s,r,o)}}class b0 extends Zi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const _c=new N,vc=new N,Af=new Qt,ao=new jo,ya=new Fn,ml=new N,Rf=new N;class Pc extends We{constructor(t=new Ue,e=new b0){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)_c.fromBufferAttribute(e,s-1),vc.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=_c.distanceTo(vc);t.setAttribute("lineDistance",new Se(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ya.copy(i.boundingSphere),ya.applyMatrix4(s),ya.radius+=r,t.ray.intersectsSphere(ya)===!1)return;Af.copy(s).invert(),ao.copy(t.ray).applyMatrix4(Af);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){const m=Math.max(0,o.start),v=Math.min(h.count,o.start+o.count);for(let x=m,g=v-1;x<g;x+=l){const p=h.getX(x),d=h.getX(x+1),_=Ma(this,t,ao,c,p,d,x);_&&e.push(_)}if(this.isLineLoop){const x=h.getX(v-1),g=h.getX(m),p=Ma(this,t,ao,c,x,g,v-1);p&&e.push(p)}}else{const m=Math.max(0,o.start),v=Math.min(u.count,o.start+o.count);for(let x=m,g=v-1;x<g;x+=l){const p=Ma(this,t,ao,c,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){const x=Ma(this,t,ao,c,v-1,m,v-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Ma(n,t,e,i,s,r,o){const a=n.geometry.attributes.position;if(_c.fromBufferAttribute(a,s),vc.fromBufferAttribute(a,r),e.distanceSqToSegment(_c,vc,ml,Rf)>i)return;ml.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(ml);if(!(l<t.near||l>t.far))return{distance:l,point:Rf.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const Cf=new N,Pf=new N;class T0 extends Pc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Cf.fromBufferAttribute(e,s),Pf.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Cf.distanceTo(Pf);t.setAttribute("lineDistance",new Se(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class _1 extends Pc{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class v1 extends Zi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Lf=new Qt,Nh=new jo,Sa=new Fn,wa=new N;class E0 extends We{constructor(t=new Ue,e=new v1){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Sa.copy(i.boundingSphere),Sa.applyMatrix4(s),Sa.radius+=r,t.ray.intersectsSphere(Sa)===!1)return;Lf.copy(s).invert(),Nh.copy(t.ray).applyMatrix4(Lf);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,f=i.attributes.position;if(l!==null){const u=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let v=u,x=m;v<x;v++){const g=l.getX(v);wa.fromBufferAttribute(f,g),If(wa,g,c,s,t,e,this)}}else{const u=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let v=u,x=m;v<x;v++)wa.fromBufferAttribute(f,v),If(wa,v,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function If(n,t,e,i,s,r,o){const a=Nh.distanceSqToPoint(n);if(a<e){const c=new N;Nh.closestPointToPoint(n,c),c.applyMatrix4(i);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class y1 extends yn{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class vu extends yn{constructor(t,e,i=ds,s,r,o,a=$n,c=$n,l,h=Uo,f=1){if(h!==Uo&&h!==No)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:f};super(u,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new mu(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class A0 extends yn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class yu extends Ue{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],u=[],m=[];let v=0;const x=[],g=i/2;let p=0;d(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Se(f,3)),this.setAttribute("normal",new Se(u,3)),this.setAttribute("uv",new Se(m,2));function d(){const y=new N,M=new N;let b=0;const T=(e-t)/i;for(let E=0;E<=r;E++){const w=[],S=E/r,A=S*(e-t)+t;for(let R=0;R<=s;R++){const I=R/s,P=I*c+a,D=Math.sin(P),z=Math.cos(P);M.x=A*D,M.y=-S*i+g,M.z=A*z,f.push(M.x,M.y,M.z),y.set(D,T,z).normalize(),u.push(y.x,y.y,y.z),m.push(I,1-S),w.push(v++)}x.push(w)}for(let E=0;E<s;E++)for(let w=0;w<r;w++){const S=x[w][E],A=x[w+1][E],R=x[w+1][E+1],I=x[w][E+1];(t>0||w!==0)&&(h.push(S,A,I),b+=3),(e>0||w!==r-1)&&(h.push(A,R,I),b+=3)}l.addGroup(p,b,0),p+=b}function _(y){const M=v,b=new Wt,T=new N;let E=0;const w=y===!0?t:e,S=y===!0?1:-1;for(let R=1;R<=s;R++)f.push(0,g*S,0),u.push(0,S,0),m.push(.5,.5),v++;const A=v;for(let R=0;R<=s;R++){const P=R/s*c+a,D=Math.cos(P),z=Math.sin(P);T.x=w*z,T.y=g*S,T.z=w*D,f.push(T.x,T.y,T.z),u.push(0,S,0),b.x=D*.5+.5,b.y=z*.5*S+.5,m.push(b.x,b.y),v++}for(let R=0;R<s;R++){const I=M+R,P=A+R;y===!0?h.push(P,P+1,I):h.push(P+1,P,I),E+=3}l.addGroup(p,E,y===!0?1:2),p+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yu(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Mu extends Ue{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new Se(r,3)),this.setAttribute("normal",new Se(r.slice(),3)),this.setAttribute("uv",new Se(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(d){const _=new N,y=new N,M=new N;for(let b=0;b<e.length;b+=3)m(e[b+0],_),m(e[b+1],y),m(e[b+2],M),c(_,y,M,d)}function c(d,_,y,M){const b=M+1,T=[];for(let E=0;E<=b;E++){T[E]=[];const w=d.clone().lerp(y,E/b),S=_.clone().lerp(y,E/b),A=b-E;for(let R=0;R<=A;R++)R===0&&E===b?T[E][R]=w:T[E][R]=w.clone().lerp(S,R/A)}for(let E=0;E<b;E++)for(let w=0;w<2*(b-E)-1;w++){const S=Math.floor(w/2);w%2===0?(u(T[E][S+1]),u(T[E+1][S]),u(T[E][S])):(u(T[E][S+1]),u(T[E+1][S+1]),u(T[E+1][S]))}}function l(d){const _=new N;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(d),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function h(){const d=new N;for(let _=0;_<r.length;_+=3){d.x=r[_+0],d.y=r[_+1],d.z=r[_+2];const y=g(d)/2/Math.PI+.5,M=p(d)/Math.PI+.5;o.push(y,1-M)}v(),f()}function f(){for(let d=0;d<o.length;d+=6){const _=o[d+0],y=o[d+2],M=o[d+4],b=Math.max(_,y,M),T=Math.min(_,y,M);b>.9&&T<.1&&(_<.2&&(o[d+0]+=1),y<.2&&(o[d+2]+=1),M<.2&&(o[d+4]+=1))}}function u(d){r.push(d.x,d.y,d.z)}function m(d,_){const y=d*3;_.x=t[y+0],_.y=t[y+1],_.z=t[y+2]}function v(){const d=new N,_=new N,y=new N,M=new N,b=new Wt,T=new Wt,E=new Wt;for(let w=0,S=0;w<r.length;w+=9,S+=6){d.set(r[w+0],r[w+1],r[w+2]),_.set(r[w+3],r[w+4],r[w+5]),y.set(r[w+6],r[w+7],r[w+8]),b.set(o[S+0],o[S+1]),T.set(o[S+2],o[S+3]),E.set(o[S+4],o[S+5]),M.copy(d).add(_).add(y).divideScalar(3);const A=g(M);x(b,S+0,d,A),x(T,S+2,_,A),x(E,S+4,y,A)}}function x(d,_,y,M){M<0&&d.x===1&&(o[_]=d.x-1),y.x===0&&y.z===0&&(o[_]=M/2/Math.PI+.5)}function g(d){return Math.atan2(d.z,-d.x)}function p(d){return Math.atan2(-d.y,Math.sqrt(d.x*d.x+d.z*d.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mu(t.vertices,t.indices,t.radius,t.details)}}class M1{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);const h=i[s],u=i[s+1]-h,m=(o-h)/u;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Wt:new N);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new N,s=[],r=[],o=[],a=new N,c=new Qt;for(let m=0;m<=t;m++){const v=m/t;s[m]=this.getTangentAt(v,new N)}r[0]=new N,o[0]=new N;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),u<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();const v=Math.acos(ee(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(a,v))}o[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(ee(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let v=1;v<=t;v++)r[v].applyMatrix4(c.makeRotationAxis(s[v],m*v)),o[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}function Su(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,m=(a-o)/h-(c-o)/(h+f)+(c-a)/f;u*=h,m*=h,s(o,a,u,m)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const ba=new N,gl=new Su,xl=new Su,_l=new Su;class Fh extends M1{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new N){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(ba.subVectors(s[0],s[1]).add(s[0]),l=ba);const f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ba.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ba),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let v=Math.pow(l.distanceToSquared(f),m),x=Math.pow(f.distanceToSquared(u),m),g=Math.pow(u.distanceToSquared(h),m);x<1e-4&&(x=1),v<1e-4&&(v=x),g<1e-4&&(g=x),gl.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,v,x,g),xl.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,v,x,g),_l.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,v,x,g)}else this.curveType==="catmullrom"&&(gl.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),xl.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),_l.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return i.set(gl.calc(c),xl.calc(c),_l.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}class wu extends Mu{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new wu(t.radius,t.detail)}}class bu extends Ue{constructor(t=[new Wt(0,-.5),new Wt(.5,0),new Wt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ee(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,f=new N,u=new Wt,m=new N,v=new N,x=new N;let g=0,p=0;for(let d=0;d<=t.length-1;d++)switch(d){case 0:g=t[d+1].x-t[d].x,p=t[d+1].y-t[d].y,m.x=p*1,m.y=-g,m.z=p*0,x.copy(m),m.normalize(),c.push(m.x,m.y,m.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:g=t[d+1].x-t[d].x,p=t[d+1].y-t[d].y,m.x=p*1,m.y=-g,m.z=p*0,v.copy(m),m.x+=x.x,m.y+=x.y,m.z+=x.z,m.normalize(),c.push(m.x,m.y,m.z),x.copy(v)}for(let d=0;d<=e;d++){const _=i+d*h*s,y=Math.sin(_),M=Math.cos(_);for(let b=0;b<=t.length-1;b++){f.x=t[b].x*y,f.y=t[b].y,f.z=t[b].x*M,o.push(f.x,f.y,f.z),u.x=d/e,u.y=b/(t.length-1),a.push(u.x,u.y);const T=c[3*b+0]*y,E=c[3*b+1],w=c[3*b+0]*M;l.push(T,E,w)}}for(let d=0;d<e;d++)for(let _=0;_<t.length-1;_++){const y=_+d*t.length,M=y,b=y+t.length,T=y+t.length+1,E=y+1;r.push(M,b,E),r.push(T,E,b)}this.setIndex(r),this.setAttribute("position",new Se(o,3)),this.setAttribute("uv",new Se(a,2)),this.setAttribute("normal",new Se(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bu(t.points,t.segments,t.phiStart,t.phiLength)}}class gs extends Ue{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,f=t/a,u=e/c,m=[],v=[],x=[],g=[];for(let p=0;p<h;p++){const d=p*u-o;for(let _=0;_<l;_++){const y=_*f-r;v.push(y,-d,0),x.push(0,0,1),g.push(_/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let d=0;d<a;d++){const _=d+l*p,y=d+l*(p+1),M=d+1+l*(p+1),b=d+1+l*p;m.push(_,y,b),m.push(y,M,b)}this.setIndex(m),this.setAttribute("position",new Se(v,3)),this.setAttribute("normal",new Se(x,3)),this.setAttribute("uv",new Se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gs(t.width,t.height,t.widthSegments,t.heightSegments)}}class Yo extends Ue{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const h=[],f=new N,u=new N,m=[],v=[],x=[],g=[];for(let p=0;p<=i;p++){const d=[],_=p/i;let y=0;p===0&&o===0?y=.5/e:p===i&&c===Math.PI&&(y=-.5/e);for(let M=0;M<=e;M++){const b=M/e;f.x=-t*Math.cos(s+b*r)*Math.sin(o+_*a),f.y=t*Math.cos(o+_*a),f.z=t*Math.sin(s+b*r)*Math.sin(o+_*a),v.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),g.push(b+y,1-_),d.push(l++)}h.push(d)}for(let p=0;p<i;p++)for(let d=0;d<e;d++){const _=h[p][d+1],y=h[p][d],M=h[p+1][d],b=h[p+1][d+1];(p!==0||o>0)&&m.push(_,y,b),(p!==i-1||c<Math.PI)&&m.push(y,M,b)}this.setIndex(m),this.setAttribute("position",new Se(v,3)),this.setAttribute("normal",new Se(x,3)),this.setAttribute("uv",new Se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yo(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Lc extends Ue{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new N,f=new N,u=new N;for(let m=0;m<=i;m++)for(let v=0;v<=s;v++){const x=v/s*r,g=m/i*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(x),f.y=(t+e*Math.cos(g))*Math.sin(x),f.z=e*Math.sin(g),a.push(f.x,f.y,f.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),u.subVectors(f,h).normalize(),c.push(u.x,u.y,u.z),l.push(v/s),l.push(m/i)}for(let m=1;m<=i;m++)for(let v=1;v<=s;v++){const x=(s+1)*m+v-1,g=(s+1)*(m-1)+v-1,p=(s+1)*(m-1)+v,d=(s+1)*m+v;o.push(x,g,d),o.push(g,p,d)}this.setIndex(o),this.setAttribute("position",new Se(a,3)),this.setAttribute("normal",new Se(c,3)),this.setAttribute("uv",new Se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lc(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Tu extends Zi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=du,this.normalScale=new Wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class S1 extends Tu{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Wt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ee(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Xt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class ko extends Zi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Xt(16777215),this.specular=new Xt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=du,this.normalScale=new Wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=ou,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class w1 extends Zi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class b1 extends Zi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Eu extends We{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class T1 extends Eu{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const vl=new Qt,Df=new N,Uf=new N;class R0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Wt(512,512),this.mapType=Pi,this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Kr,this._frameExtents=new Wt(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Df.setFromMatrixPosition(t.matrixWorld),e.position.copy(Df),Uf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Uf),e.updateMatrixWorld(),vl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(vl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Nf=new Qt,co=new N,yl=new N;class E1 extends R0{constructor(){super(new Gn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Wt(4,2),this._viewportCount=6,this._viewports=[new Me(2,1,1,1),new Me(0,1,1,1),new Me(3,1,1,1),new Me(1,1,1,1),new Me(3,0,1,1),new Me(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),co.setFromMatrixPosition(t.matrixWorld),i.position.copy(co),yl.copy(i.position),yl.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(yl),i.updateMatrixWorld(),s.makeTranslation(-co.x,-co.y,-co.z),Nf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nf,i.coordinateSystem,i.reversedDepth)}}class A1 extends Eu{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new E1}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Au extends S0{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class R1 extends R0{constructor(){super(new Au(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Bh extends Eu{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.target=new We,this.shadow=new R1}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class C1 extends Gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const Ff=new Qt;class P1{constructor(t,e,i=0,s=1/0){this.ray=new jo(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new gu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ff.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ff),this}intersectObject(t,e=!0,i=[]){return kh(t,this,i,e),i.sort(Bf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)kh(t[s],this,i,e);return i.sort(Bf),i}}function Bf(n,t){return n.distance-t.distance}function kh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)kh(r[o],t,e,!0)}}const kf=new N,Ta=new N,ur=new N,fr=new N,Ml=new N,L1=new N,I1=new N;class Yi{constructor(t=new N,e=new N){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){kf.subVectors(t,this.start),Ta.subVectors(this.end,this.start);const i=Ta.dot(Ta);let r=Ta.dot(kf)/i;return e&&(r=ee(r,0,1)),r}closestPointToPoint(t,e,i){const s=this.closestPointToPointParameter(t,e);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=L1,i=I1){const s=10000000000000001e-32;let r,o;const a=this.start,c=t.start,l=this.end,h=t.end;ur.subVectors(l,a),fr.subVectors(h,c),Ml.subVectors(a,c);const f=ur.dot(ur),u=fr.dot(fr),m=fr.dot(Ml);if(f<=s&&u<=s)return e.copy(a),i.copy(c),e.sub(i),e.dot(e);if(f<=s)r=0,o=m/u,o=ee(o,0,1);else{const v=ur.dot(Ml);if(u<=s)o=0,r=ee(-v/f,0,1);else{const x=ur.dot(fr),g=f*u-x*x;g!==0?r=ee((x*m-v*u)/g,0,1):r=0,o=(x*r+m)/u,o<0?(o=0,r=ee(-v/f,0,1)):o>1&&(o=1,r=ee((x-v)/f,0,1))}}return e.copy(a).add(ur.multiplyScalar(r)),i.copy(c).add(fr.multiplyScalar(o)),e.sub(i),e.dot(e)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}function zf(n,t,e,i){const s=D1(i);switch(e){case f0:return n*t;case hu:return n*t/s.components*s.byteLength;case Cc:return n*t/s.components*s.byteLength;case p0:return n*t*2/s.components*s.byteLength;case uu:return n*t*2/s.components*s.byteLength;case d0:return n*t*3/s.components*s.byteLength;case Nn:return n*t*4/s.components*s.byteLength;case fu:return n*t*4/s.components*s.byteLength;case ja:case Ya:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ka:case Za:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ah:case lh:return Math.max(n,16)*Math.max(t,8)/4;case oh:case ch:return Math.max(n,8)*Math.max(t,8)/2;case hh:case uh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case fh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case dh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ph:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case mh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case gh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case xh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case _h:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case vh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case yh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Mh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Sh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case wh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case bh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Th:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Eh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ah:case Rh:case Ch:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ph:case Lh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ih:case Dh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function D1(n){switch(n){case Pi:case c0:return{byteLength:1,components:1};case Io:case l0:case $r:return{byteLength:2,components:1};case cu:case lu:return{byteLength:2,components:4};case ds:case au:case ri:return{byteLength:4,components:1};case h0:case u0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:qo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=qo);function C0(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function U1(n){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,f=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,h),a.onUploadCallback();let m;if(l instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=n.SHORT;else if(l instanceof Uint32Array)m=n.UNSIGNED_INT;else if(l instanceof Int32Array)m=n.INT;else if(l instanceof Int8Array)m=n.BYTE;else if(l instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){const h=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,h);else{f.sort((m,v)=>m.start-v.start);let u=0;for(let m=1;m<f.length;m++){const v=f[u],x=f[m];x.start<=v.start+v.count+1?v.count=Math.max(v.count,x.start+x.count-v.start):(++u,f[u]=x)}f.length=u+1;for(let m=0,v=f.length;m<v;m++){const x=f[m];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var N1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,F1=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,B1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,k1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,z1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,O1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,V1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,H1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,G1=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,W1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,X1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,q1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$1=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,j1=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Y1=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,K1=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Z1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,J1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Q1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,eg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ng=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ig=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,sg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,rg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,og=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,ag=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ug="gl_FragColor = linearToOutputTexel( gl_FragColor );",fg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,pg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,mg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,gg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,_g=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,wg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Eg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Ag=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Rg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ig=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Dg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ug=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ng=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Fg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Og=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Wg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$g=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Yg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Zg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Qg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,tx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ex=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ix=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,sx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ox=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ax=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,hx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ux=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,px=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,xx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,_x=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,vx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,yx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Sx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,bx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ex=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ax=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Cx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Dx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ux=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ox=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Vx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Hx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Gx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,$x=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,jx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Yx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Zx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Qx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,t_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,e_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,n_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,i_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,s_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,r_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,o_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,a_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,c_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,l_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,h_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,u_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,f_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,d_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ce={alphahash_fragment:N1,alphahash_pars_fragment:F1,alphamap_fragment:B1,alphamap_pars_fragment:k1,alphatest_fragment:z1,alphatest_pars_fragment:O1,aomap_fragment:V1,aomap_pars_fragment:H1,batching_pars_vertex:G1,batching_vertex:W1,begin_vertex:X1,beginnormal_vertex:q1,bsdfs:$1,iridescence_fragment:j1,bumpmap_pars_fragment:Y1,clipping_planes_fragment:K1,clipping_planes_pars_fragment:Z1,clipping_planes_pars_vertex:J1,clipping_planes_vertex:Q1,color_fragment:tg,color_pars_fragment:eg,color_pars_vertex:ng,color_vertex:ig,common:sg,cube_uv_reflection_fragment:rg,defaultnormal_vertex:og,displacementmap_pars_vertex:ag,displacementmap_vertex:cg,emissivemap_fragment:lg,emissivemap_pars_fragment:hg,colorspace_fragment:ug,colorspace_pars_fragment:fg,envmap_fragment:dg,envmap_common_pars_fragment:pg,envmap_pars_fragment:mg,envmap_pars_vertex:gg,envmap_physical_pars_fragment:Ag,envmap_vertex:xg,fog_vertex:_g,fog_pars_vertex:vg,fog_fragment:yg,fog_pars_fragment:Mg,gradientmap_pars_fragment:Sg,lightmap_pars_fragment:wg,lights_lambert_fragment:bg,lights_lambert_pars_fragment:Tg,lights_pars_begin:Eg,lights_toon_fragment:Rg,lights_toon_pars_fragment:Cg,lights_phong_fragment:Pg,lights_phong_pars_fragment:Lg,lights_physical_fragment:Ig,lights_physical_pars_fragment:Dg,lights_fragment_begin:Ug,lights_fragment_maps:Ng,lights_fragment_end:Fg,logdepthbuf_fragment:Bg,logdepthbuf_pars_fragment:kg,logdepthbuf_pars_vertex:zg,logdepthbuf_vertex:Og,map_fragment:Vg,map_pars_fragment:Hg,map_particle_fragment:Gg,map_particle_pars_fragment:Wg,metalnessmap_fragment:Xg,metalnessmap_pars_fragment:qg,morphinstance_vertex:$g,morphcolor_vertex:jg,morphnormal_vertex:Yg,morphtarget_pars_vertex:Kg,morphtarget_vertex:Zg,normal_fragment_begin:Jg,normal_fragment_maps:Qg,normal_pars_fragment:tx,normal_pars_vertex:ex,normal_vertex:nx,normalmap_pars_fragment:ix,clearcoat_normal_fragment_begin:sx,clearcoat_normal_fragment_maps:rx,clearcoat_pars_fragment:ox,iridescence_pars_fragment:ax,opaque_fragment:cx,packing:lx,premultiplied_alpha_fragment:hx,project_vertex:ux,dithering_fragment:fx,dithering_pars_fragment:dx,roughnessmap_fragment:px,roughnessmap_pars_fragment:mx,shadowmap_pars_fragment:gx,shadowmap_pars_vertex:xx,shadowmap_vertex:_x,shadowmask_pars_fragment:vx,skinbase_vertex:yx,skinning_pars_vertex:Mx,skinning_vertex:Sx,skinnormal_vertex:wx,specularmap_fragment:bx,specularmap_pars_fragment:Tx,tonemapping_fragment:Ex,tonemapping_pars_fragment:Ax,transmission_fragment:Rx,transmission_pars_fragment:Cx,uv_pars_fragment:Px,uv_pars_vertex:Lx,uv_vertex:Ix,worldpos_vertex:Dx,background_vert:Ux,background_frag:Nx,backgroundCube_vert:Fx,backgroundCube_frag:Bx,cube_vert:kx,cube_frag:zx,depth_vert:Ox,depth_frag:Vx,distanceRGBA_vert:Hx,distanceRGBA_frag:Gx,equirect_vert:Wx,equirect_frag:Xx,linedashed_vert:qx,linedashed_frag:$x,meshbasic_vert:jx,meshbasic_frag:Yx,meshlambert_vert:Kx,meshlambert_frag:Zx,meshmatcap_vert:Jx,meshmatcap_frag:Qx,meshnormal_vert:t_,meshnormal_frag:e_,meshphong_vert:n_,meshphong_frag:i_,meshphysical_vert:s_,meshphysical_frag:r_,meshtoon_vert:o_,meshtoon_frag:a_,points_vert:c_,points_frag:l_,shadow_vert:h_,shadow_frag:u_,sprite_vert:f_,sprite_frag:d_},bt={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},Ti={basic:{uniforms:wn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:wn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:wn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:wn([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:wn([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:wn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:wn([bt.points,bt.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:wn([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:wn([bt.common,bt.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:wn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:wn([bt.sprite,bt.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distanceRGBA:{uniforms:wn([bt.common,bt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distanceRGBA_vert,fragmentShader:ce.distanceRGBA_frag},shadow:{uniforms:wn([bt.lights,bt.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};Ti.physical={uniforms:wn([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};const Ea={r:0,b:0,g:0},Ts=new yi,p_=new Qt;function m_(n,t,e,i,s,r,o){const a=new Xt(0);let c=r===!0?0:1,l,h,f=null,u=0,m=null;function v(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?e:t).get(y)),y}function x(_){let y=!1;const M=v(_);M===null?p(a,c):M&&M.isColor&&(p(M,1),y=!0);const b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(_,y){const M=v(y);M&&(M.isCubeTexture||M.mapping===Rc)?(h===void 0&&(h=new ve(new ji(1,1,1),new jn({name:"BackgroundCubeMaterial",uniforms:Vr(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ts.copy(y.backgroundRotation),Ts.x*=-1,Ts.y*=-1,Ts.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ts.y*=-1,Ts.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(p_.makeRotationFromEuler(Ts)),h.material.toneMapped=ge.getTransfer(M.colorSpace)!==Re,(f!==M||u!==M.version||m!==n.toneMapping)&&(h.material.needsUpdate=!0,f=M,u=M.version,m=n.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ve(new gs(2,2),new jn({name:"BackgroundMaterial",uniforms:Vr(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ge.getTransfer(M.colorSpace)!==Re,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||u!==M.version||m!==n.toneMapping)&&(l.material.needsUpdate=!0,f=M,u=M.version,m=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,y){_.getRGB(Ea,M0(n)),i.buffers.color.setClear(Ea.r,Ea.g,Ea.b,y,o)}function d(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(a,c)},render:x,addToRenderList:g,dispose:d}}function g_(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null);let r=s,o=!1;function a(S,A,R,I,P){let D=!1;const z=f(I,R,A);r!==z&&(r=z,l(r.object)),D=m(S,I,R,P),D&&v(S,I,R,P),P!==null&&t.update(P,n.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,y(S,A,R,I),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function c(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function f(S,A,R){const I=R.wireframe===!0;let P=i[S.id];P===void 0&&(P={},i[S.id]=P);let D=P[A.id];D===void 0&&(D={},P[A.id]=D);let z=D[I];return z===void 0&&(z=u(c()),D[I]=z),z}function u(S){const A=[],R=[],I=[];for(let P=0;P<e;P++)A[P]=0,R[P]=0,I[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:R,attributeDivisors:I,object:S,attributes:{},index:null}}function m(S,A,R,I){const P=r.attributes,D=A.attributes;let z=0;const q=R.getAttributes();for(const k in q)if(q[k].location>=0){const H=P[k];let X=D[k];if(X===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(X=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(X=S.instanceColor)),H===void 0||H.attribute!==X||X&&H.data!==X.data)return!0;z++}return r.attributesNum!==z||r.index!==I}function v(S,A,R,I){const P={},D=A.attributes;let z=0;const q=R.getAttributes();for(const k in q)if(q[k].location>=0){let H=D[k];H===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(H=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(H=S.instanceColor));const X={};X.attribute=H,H&&H.data&&(X.data=H.data),P[k]=X,z++}r.attributes=P,r.attributesNum=z,r.index=I}function x(){const S=r.newAttributes;for(let A=0,R=S.length;A<R;A++)S[A]=0}function g(S){p(S,0)}function p(S,A){const R=r.newAttributes,I=r.enabledAttributes,P=r.attributeDivisors;R[S]=1,I[S]===0&&(n.enableVertexAttribArray(S),I[S]=1),P[S]!==A&&(n.vertexAttribDivisor(S,A),P[S]=A)}function d(){const S=r.newAttributes,A=r.enabledAttributes;for(let R=0,I=A.length;R<I;R++)A[R]!==S[R]&&(n.disableVertexAttribArray(R),A[R]=0)}function _(S,A,R,I,P,D,z){z===!0?n.vertexAttribIPointer(S,A,R,P,D):n.vertexAttribPointer(S,A,R,I,P,D)}function y(S,A,R,I){x();const P=I.attributes,D=R.getAttributes(),z=A.defaultAttributeValues;for(const q in D){const k=D[q];if(k.location>=0){let $=P[q];if($===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&($=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&($=S.instanceColor)),$!==void 0){const H=$.normalized,X=$.itemSize,nt=t.get($);if(nt===void 0)continue;const et=nt.buffer,ht=nt.type,G=nt.bytesPerElement,U=ht===n.INT||ht===n.UNSIGNED_INT||$.gpuType===au;if($.isInterleavedBufferAttribute){const O=$.data,j=O.stride,st=$.offset;if(O.isInstancedInterleavedBuffer){for(let pt=0;pt<k.locationSize;pt++)p(k.location+pt,O.meshPerAttribute);S.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let pt=0;pt<k.locationSize;pt++)g(k.location+pt);n.bindBuffer(n.ARRAY_BUFFER,et);for(let pt=0;pt<k.locationSize;pt++)_(k.location+pt,X/k.locationSize,ht,H,j*G,(st+X/k.locationSize*pt)*G,U)}else{if($.isInstancedBufferAttribute){for(let O=0;O<k.locationSize;O++)p(k.location+O,$.meshPerAttribute);S.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let O=0;O<k.locationSize;O++)g(k.location+O);n.bindBuffer(n.ARRAY_BUFFER,et);for(let O=0;O<k.locationSize;O++)_(k.location+O,X/k.locationSize,ht,H,X*G,X/k.locationSize*O*G,U)}}else if(z!==void 0){const H=z[q];if(H!==void 0)switch(H.length){case 2:n.vertexAttrib2fv(k.location,H);break;case 3:n.vertexAttrib3fv(k.location,H);break;case 4:n.vertexAttrib4fv(k.location,H);break;default:n.vertexAttrib1fv(k.location,H)}}}}d()}function M(){E();for(const S in i){const A=i[S];for(const R in A){const I=A[R];for(const P in I)h(I[P].object),delete I[P];delete A[R]}delete i[S]}}function b(S){if(i[S.id]===void 0)return;const A=i[S.id];for(const R in A){const I=A[R];for(const P in I)h(I[P].object),delete I[P];delete A[R]}delete i[S.id]}function T(S){for(const A in i){const R=i[A];if(R[S.id]===void 0)continue;const I=R[S.id];for(const P in I)h(I[P].object),delete I[P];delete R[S.id]}}function E(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:w,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:g,disableUnusedAttributes:d}}function x_(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,f){f!==0&&(n.drawArraysInstanced(i,l,h,f),e.update(h,i,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,f);let m=0;for(let v=0;v<f;v++)m+=h[v];e.update(m,i,1)}function c(l,h,f,u){if(f===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let v=0;v<l.length;v++)o(l[v],h[v],u[v]);else{m.multiDrawArraysInstancedWEBGL(i,l,0,h,0,u,0,f);let v=0;for(let x=0;x<f;x++)v+=h[x]*u[x];e.update(v,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function __(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Nn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const E=T===$r&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Pi&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==ri&&!E)}function c(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const f=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),d=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=v>0,b=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:d,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:M,maxSamples:b}}function v_(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new zi,a=new oe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const m=f.length!==0||u||i!==0||s;return s=u,i=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,m){const v=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,p=n.get(f);if(!s||v===null||v.length===0||r&&!g)r?h(null):l();else{const d=r?0:i,_=d*4;let y=p.clippingState||null;c.value=y,y=h(v,u,_,m);for(let M=0;M!==_;++M)y[M]=e[M];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=d}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,m,v){const x=f!==null?f.length:0;let g=null;if(x!==0){if(g=c.value,v!==!0||g===null){const p=m+x*4,d=u.matrixWorldInverse;a.getNormalMatrix(d),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,y=m;_!==x;++_,y+=4)o.copy(f[_]).applyMatrix4(d,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function y_(n){let t=new WeakMap;function e(o,a){return a===fc?o.mapping=kr:a===sh&&(o.mapping=zr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===fc||a===sh)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new s1(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const Er=4,Of=[.125,.215,.35,.446,.526,.582],Ns=20,Sl=new Au,Vf=new Xt;let wl=null,bl=0,Tl=0,El=!1;const Is=(1+Math.sqrt(5))/2,dr=1/Is,Hf=[new N(-Is,dr,0),new N(Is,dr,0),new N(-dr,0,Is),new N(dr,0,Is),new N(0,Is,-dr),new N(0,Is,dr),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],M_=new N;class Gf{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:o=256,position:a=M_}=r;wl=this._renderer.getRenderTarget(),bl=this._renderer.getActiveCubeFace(),Tl=this._renderer.getActiveMipmapLevel(),El=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(wl,bl,Tl),this._renderer.xr.enabled=El,t.scissorTest=!1,Aa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===kr||t.mapping===zr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),wl=this._renderer.getRenderTarget(),bl=this._renderer.getActiveCubeFace(),Tl=this._renderer.getActiveMipmapLevel(),El=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:mi,minFilter:mi,generateMipmaps:!1,type:$r,format:Nn,colorSpace:Or,depthBuffer:!1},s=Wf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wf(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=S_(r)),this._blurMaterial=w_(r,t,e)}return s}_compileMaterial(t){const e=new ve(this._lodPlanes[0],t);this._renderer.compile(e,Sl)}_sceneToCubeUV(t,e,i,s,r){const c=new Gn(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,m=f.toneMapping;f.getClearColor(Vf),f.toneMapping=us,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));const x=new $i({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1}),g=new ve(new ji,x);let p=!1;const d=t.background;d?d.isColor&&(x.color.copy(d),t.background=null,p=!0):(x.color.copy(Vf),p=!0);for(let _=0;_<6;_++){const y=_%3;y===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[_],r.y,r.z)):y===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[_]));const M=this._cubeSize;Aa(s,y*M,_>2?M:0,M,M),f.setRenderTarget(s),p&&f.render(g,c),f.render(t,c)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=m,f.autoClear=u,t.background=d}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===kr||t.mapping===zr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=qf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xf());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new ve(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Aa(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,Sl)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Hf[(s-r-1)%Hf.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new ve(this._lodPlanes[s],l),u=l.uniforms,m=this._sizeLods[i]-1,v=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Ns-1),x=r/v,g=isFinite(r)?1+Math.floor(h*x):Ns;g>Ns&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ns}`);const p=[];let d=0;for(let T=0;T<Ns;++T){const E=T/x,w=Math.exp(-E*E/2);p.push(w),T===0?d+=w:T<g&&(d+=2*w)}for(let T=0;T<p.length;T++)p[T]=p[T]/d;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:_}=this;u.dTheta.value=v,u.mipInt.value=_-i;const y=this._sizeLods[s],M=3*y*(s>_-Er?s-_+Er:0),b=4*(this._cubeSize-y);Aa(e,M,b,3*y,2*y),c.setRenderTarget(e),c.render(f,Sl)}}function S_(n){const t=[],e=[],i=[];let s=n;const r=n-Er+1+Of.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>n-Er?c=Of[o-n+Er-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],m=6,v=6,x=3,g=2,p=1,d=new Float32Array(x*v*m),_=new Float32Array(g*v*m),y=new Float32Array(p*v*m);for(let b=0;b<m;b++){const T=b%3*2/3-1,E=b>2?0:-1,w=[T,E,0,T+2/3,E,0,T+2/3,E+1,0,T,E,0,T+2/3,E+1,0,T,E+1,0];d.set(w,x*v*b),_.set(u,g*v*b);const S=[b,b,b,b,b,b];y.set(S,p*v*b)}const M=new Ue;M.setAttribute("position",new Pe(d,x)),M.setAttribute("uv",new Pe(_,g)),M.setAttribute("faceIndex",new Pe(y,p)),t.push(M),s>Er&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Wf(n,t,e){const i=new qi(n,t,e);return i.texture.mapping=Rc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Aa(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function w_(n,t,e){const i=new Float32Array(Ns),s=new N(0,1,0);return new jn({name:"SphericalGaussianBlur",defines:{n:Ns,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ru(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:hs,depthTest:!1,depthWrite:!1})}function Xf(){return new jn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ru(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:hs,depthTest:!1,depthWrite:!1})}function qf(){return new jn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ru(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hs,depthTest:!1,depthWrite:!1})}function Ru(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function b_(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===fc||c===sh,h=c===kr||c===zr;if(l||h){let f=t.get(a);const u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Gf(n)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const m=a.image;return l&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new Gf(n)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function T_(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Bo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function E_(n,t,e,i){const s={},r=new WeakMap;function o(f){const u=f.target;u.index!==null&&t.remove(u.index);for(const v in u.attributes)t.remove(u.attributes[v]);u.removeEventListener("dispose",o),delete s[u.id];const m=r.get(u);m&&(t.remove(m),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(f){const u=f.attributes;for(const m in u)t.update(u[m],n.ARRAY_BUFFER)}function l(f){const u=[],m=f.index,v=f.attributes.position;let x=0;if(m!==null){const d=m.array;x=m.version;for(let _=0,y=d.length;_<y;_+=3){const M=d[_+0],b=d[_+1],T=d[_+2];u.push(M,b,b,T,T,M)}}else if(v!==void 0){const d=v.array;x=v.version;for(let _=0,y=d.length/3-1;_<y;_+=3){const M=_+0,b=_+1,T=_+2;u.push(M,b,b,T,T,M)}}else return;const g=new(g0(u)?y0:v0)(u,1);g.version=x;const p=r.get(f);p&&t.remove(p),r.set(f,g)}function h(f){const u=r.get(f);if(u){const m=f.index;m!==null&&u.version<m.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function A_(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,m){n.drawElements(i,m,r,u*o),e.update(m,i,1)}function l(u,m,v){v!==0&&(n.drawElementsInstanced(i,m,r,u*o,v),e.update(m,i,v))}function h(u,m,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,u,0,v);let g=0;for(let p=0;p<v;p++)g+=m[p];e.update(g,i,1)}function f(u,m,v,x){if(v===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)l(u[p]/o,m[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,m,0,r,u,0,x,0,v);let p=0;for(let d=0;d<v;d++)p+=m[d]*x[d];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function R_(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function C_(n,t,e){const i=new WeakMap,s=new Me;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let u=i.get(a);if(u===void 0||u.count!==f){let S=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",S)};var m=S;u!==void 0&&u.texture.dispose();const v=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let y=0;v===!0&&(y=1),x===!0&&(y=2),g===!0&&(y=3);let M=a.attributes.position.count*y,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const T=new Float32Array(M*b*4*f),E=new x0(T,M,b,f);E.type=ri,E.needsUpdate=!0;const w=y*4;for(let A=0;A<f;A++){const R=p[A],I=d[A],P=_[A],D=M*b*4*A;for(let z=0;z<R.count;z++){const q=z*w;v===!0&&(s.fromBufferAttribute(R,z),T[D+q+0]=s.x,T[D+q+1]=s.y,T[D+q+2]=s.z,T[D+q+3]=0),x===!0&&(s.fromBufferAttribute(I,z),T[D+q+4]=s.x,T[D+q+5]=s.y,T[D+q+6]=s.z,T[D+q+7]=0),g===!0&&(s.fromBufferAttribute(P,z),T[D+q+8]=s.x,T[D+q+9]=s.y,T[D+q+10]=s.z,T[D+q+11]=P.itemSize===4?s.w:1)}}u={count:f,texture:E,size:new Wt(M,b)},i.set(a,u),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let v=0;for(let g=0;g<l.length;g++)v+=l[g];const x=a.morphTargetsRelative?1:1-v;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function P_(n,t,e,i){let s=new WeakMap;function r(c){const l=i.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return f}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const P0=new yn,$f=new vu(1,1),L0=new x0,I0=new Bm,D0=new w0,jf=[],Yf=[],Kf=new Float32Array(16),Zf=new Float32Array(9),Jf=new Float32Array(4);function Zr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=jf[s];if(r===void 0&&(r=new Float32Array(s),jf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function tn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function en(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ic(n,t){let e=Yf[t];e===void 0&&(e=new Int32Array(t),Yf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function L_(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function I_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;n.uniform2fv(this.addr,t),en(e,t)}}function D_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(tn(e,t))return;n.uniform3fv(this.addr,t),en(e,t)}}function U_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;n.uniform4fv(this.addr,t),en(e,t)}}function N_(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(tn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),en(e,t)}else{if(tn(e,i))return;Jf.set(i),n.uniformMatrix2fv(this.addr,!1,Jf),en(e,i)}}function F_(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(tn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),en(e,t)}else{if(tn(e,i))return;Zf.set(i),n.uniformMatrix3fv(this.addr,!1,Zf),en(e,i)}}function B_(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(tn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),en(e,t)}else{if(tn(e,i))return;Kf.set(i),n.uniformMatrix4fv(this.addr,!1,Kf),en(e,i)}}function k_(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function z_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;n.uniform2iv(this.addr,t),en(e,t)}}function O_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;n.uniform3iv(this.addr,t),en(e,t)}}function V_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;n.uniform4iv(this.addr,t),en(e,t)}}function H_(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function G_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;n.uniform2uiv(this.addr,t),en(e,t)}}function W_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;n.uniform3uiv(this.addr,t),en(e,t)}}function X_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;n.uniform4uiv(this.addr,t),en(e,t)}}function q_(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?($f.compareFunction=m0,r=$f):r=P0,e.setTexture2D(t||r,s)}function $_(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||I0,s)}function j_(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||D0,s)}function Y_(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||L0,s)}function K_(n){switch(n){case 5126:return L_;case 35664:return I_;case 35665:return D_;case 35666:return U_;case 35674:return N_;case 35675:return F_;case 35676:return B_;case 5124:case 35670:return k_;case 35667:case 35671:return z_;case 35668:case 35672:return O_;case 35669:case 35673:return V_;case 5125:return H_;case 36294:return G_;case 36295:return W_;case 36296:return X_;case 35678:case 36198:case 36298:case 36306:case 35682:return q_;case 35679:case 36299:case 36307:return $_;case 35680:case 36300:case 36308:case 36293:return j_;case 36289:case 36303:case 36311:case 36292:return Y_}}function Z_(n,t){n.uniform1fv(this.addr,t)}function J_(n,t){const e=Zr(t,this.size,2);n.uniform2fv(this.addr,e)}function Q_(n,t){const e=Zr(t,this.size,3);n.uniform3fv(this.addr,e)}function tv(n,t){const e=Zr(t,this.size,4);n.uniform4fv(this.addr,e)}function ev(n,t){const e=Zr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function nv(n,t){const e=Zr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function iv(n,t){const e=Zr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function sv(n,t){n.uniform1iv(this.addr,t)}function rv(n,t){n.uniform2iv(this.addr,t)}function ov(n,t){n.uniform3iv(this.addr,t)}function av(n,t){n.uniform4iv(this.addr,t)}function cv(n,t){n.uniform1uiv(this.addr,t)}function lv(n,t){n.uniform2uiv(this.addr,t)}function hv(n,t){n.uniform3uiv(this.addr,t)}function uv(n,t){n.uniform4uiv(this.addr,t)}function fv(n,t,e){const i=this.cache,s=t.length,r=Ic(e,s);tn(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||P0,r[o])}function dv(n,t,e){const i=this.cache,s=t.length,r=Ic(e,s);tn(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||I0,r[o])}function pv(n,t,e){const i=this.cache,s=t.length,r=Ic(e,s);tn(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||D0,r[o])}function mv(n,t,e){const i=this.cache,s=t.length,r=Ic(e,s);tn(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||L0,r[o])}function gv(n){switch(n){case 5126:return Z_;case 35664:return J_;case 35665:return Q_;case 35666:return tv;case 35674:return ev;case 35675:return nv;case 35676:return iv;case 5124:case 35670:return sv;case 35667:case 35671:return rv;case 35668:case 35672:return ov;case 35669:case 35673:return av;case 5125:return cv;case 36294:return lv;case 36295:return hv;case 36296:return uv;case 35678:case 36198:case 36298:case 36306:case 35682:return fv;case 35679:case 36299:case 36307:return dv;case 35680:case 36300:case 36308:case 36293:return pv;case 36289:case 36303:case 36311:case 36292:return mv}}class xv{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=K_(e.type)}}class _v{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=gv(e.type)}}class vv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const Al=/(\w+)(\])?(\[|\.)?/g;function Qf(n,t){n.seq.push(t),n.map[t.id]=t}function yv(n,t,e){const i=n.name,s=i.length;for(Al.lastIndex=0;;){const r=Al.exec(i),o=Al.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Qf(e,l===void 0?new xv(a,n,t):new _v(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new vv(a),Qf(e,f)),e=f}}}class Ja{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);yv(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function td(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Mv=37297;let Sv=0;function wv(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const ed=new oe;function bv(n){ge._getMatrix(ed,ge.workingColorSpace,n);const t=`mat3( ${ed.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(n)){case pc:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function nd(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+wv(n.getShaderSource(t),a)}else return r}function Tv(n,t){const e=bv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Ev(n,t){let e;switch(t){case Kp:e="Linear";break;case Zp:e="Reinhard";break;case Jp:e="Cineon";break;case Qp:e="ACESFilmic";break;case em:e="AgX";break;case nm:e="Neutral";break;case tm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ra=new N;function Av(){ge.getLuminanceCoefficients(Ra);const n=Ra.x.toFixed(4),t=Ra.y.toFixed(4),e=Ra.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(So).join(`
`)}function Cv(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Pv(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function So(n){return n!==""}function id(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function sd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Lv=/^[ \t]*#include +<([\w\d./]+)>/gm;function zh(n){return n.replace(Lv,Dv)}const Iv=new Map;function Dv(n,t){let e=ce[t];if(e===void 0){const i=Iv.get(t);if(i!==void 0)e=ce[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return zh(e)}const Uv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rd(n){return n.replace(Uv,Nv)}function Nv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function od(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Fv(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ru?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Cp?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Fi&&(t="SHADOWMAP_TYPE_VSM"),t}function Bv(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case kr:case zr:t="ENVMAP_TYPE_CUBE";break;case Rc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function kv(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===zr&&(t="ENVMAP_MODE_REFRACTION"),t}function zv(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ou:t="ENVMAP_BLENDING_MULTIPLY";break;case jp:t="ENVMAP_BLENDING_MIX";break;case Yp:t="ENVMAP_BLENDING_ADD";break}return t}function Ov(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Vv(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=Fv(e),l=Bv(e),h=kv(e),f=zv(e),u=Ov(e),m=Rv(e),v=Cv(r),x=s.createProgram();let g,p,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(So).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(So).join(`
`),p.length>0&&(p+=`
`)):(g=[od(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(So).join(`
`),p=[od(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==us?"#define TONE_MAPPING":"",e.toneMapping!==us?ce.tonemapping_pars_fragment:"",e.toneMapping!==us?Ev("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,Tv("linearToOutputTexel",e.outputColorSpace),Av(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(So).join(`
`)),o=zh(o),o=id(o,e),o=sd(o,e),a=zh(a),a=id(a,e),a=sd(a,e),o=rd(o),a=rd(a),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===sf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=d+g+o,y=d+p+a,M=td(s,s.VERTEX_SHADER,_),b=td(s,s.FRAGMENT_SHADER,y);s.attachShader(x,M),s.attachShader(x,b),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(A){if(n.debug.checkShaderErrors){const R=s.getProgramInfoLog(x)||"",I=s.getShaderInfoLog(M)||"",P=s.getShaderInfoLog(b)||"",D=R.trim(),z=I.trim(),q=P.trim();let k=!0,$=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,M,b);else{const H=nd(s,M,"vertex"),X=nd(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+D+`
`+H+`
`+X)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(z===""||q==="")&&($=!1);$&&(A.diagnostics={runnable:k,programLog:D,vertexShader:{log:z,prefix:g},fragmentShader:{log:q,prefix:p}})}s.deleteShader(M),s.deleteShader(b),E=new Ja(s,x),w=Pv(s,x)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,Mv)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Sv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=b,this}let Hv=0;class Gv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Wv(t),e.set(t,i)),i}}class Wv{constructor(t){this.id=Hv++,this.code=t,this.usedTimes=0}}function Xv(n,t,e,i,s,r,o){const a=new gu,c=new Gv,l=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures;let m=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return l.add(w),w===0?"uv":`uv${w}`}function g(w,S,A,R,I){const P=R.fog,D=I.geometry,z=w.isMeshStandardMaterial?R.environment:null,q=(w.isMeshStandardMaterial?e:t).get(w.envMap||z),k=q&&q.mapping===Rc?q.image.height:null,$=v[w.type];w.precision!==null&&(m=s.getMaxPrecision(w.precision),m!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",m,"instead."));const H=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,X=H!==void 0?H.length:0;let nt=0;D.morphAttributes.position!==void 0&&(nt=1),D.morphAttributes.normal!==void 0&&(nt=2),D.morphAttributes.color!==void 0&&(nt=3);let et,ht,G,U;if($){const pe=Ti[$];et=pe.vertexShader,ht=pe.fragmentShader}else et=w.vertexShader,ht=w.fragmentShader,c.update(w),G=c.getVertexShaderID(w),U=c.getFragmentShaderID(w);const O=n.getRenderTarget(),j=n.state.buffers.depth.getReversed(),st=I.isInstancedMesh===!0,pt=I.isBatchedMesh===!0,Nt=!!w.map,fe=!!w.matcap,V=!!q,yt=!!w.aoMap,Lt=!!w.lightMap,Pt=!!w.bumpMap,mt=!!w.normalMap,ae=!!w.displacementMap,ut=!!w.emissiveMap,Ht=!!w.metalnessMap,me=!!w.roughnessMap,we=w.anisotropy>0,F=w.clearcoat>0,C=w.dispersion>0,Z=w.iridescence>0,J=w.sheen>0,lt=w.transmission>0,it=we&&!!w.anisotropyMap,zt=F&&!!w.clearcoatMap,Mt=F&&!!w.clearcoatNormalMap,Bt=F&&!!w.clearcoatRoughnessMap,It=Z&&!!w.iridescenceMap,gt=Z&&!!w.iridescenceThicknessMap,Tt=J&&!!w.sheenColorMap,Gt=J&&!!w.sheenRoughnessMap,Ot=!!w.specularMap,wt=!!w.specularColorMap,ne=!!w.specularIntensityMap,W=lt&&!!w.transmissionMap,ct=lt&&!!w.thicknessMap,_t=!!w.gradientMap,Et=!!w.alphaMap,ft=w.alphaTest>0,at=!!w.alphaHash,Ft=!!w.extensions;let ie=us;w.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(ie=n.toneMapping);const Te={shaderID:$,shaderType:w.type,shaderName:w.name,vertexShader:et,fragmentShader:ht,defines:w.defines,customVertexShaderID:G,customFragmentShaderID:U,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:m,batching:pt,batchingColor:pt&&I._colorsTexture!==null,instancing:st,instancingColor:st&&I.instanceColor!==null,instancingMorph:st&&I.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:O===null?n.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Or,alphaToCoverage:!!w.alphaToCoverage,map:Nt,matcap:fe,envMap:V,envMapMode:V&&q.mapping,envMapCubeUVHeight:k,aoMap:yt,lightMap:Lt,bumpMap:Pt,normalMap:mt,displacementMap:u&&ae,emissiveMap:ut,normalMapObjectSpace:mt&&w.normalMapType===om,normalMapTangentSpace:mt&&w.normalMapType===du,metalnessMap:Ht,roughnessMap:me,anisotropy:we,anisotropyMap:it,clearcoat:F,clearcoatMap:zt,clearcoatNormalMap:Mt,clearcoatRoughnessMap:Bt,dispersion:C,iridescence:Z,iridescenceMap:It,iridescenceThicknessMap:gt,sheen:J,sheenColorMap:Tt,sheenRoughnessMap:Gt,specularMap:Ot,specularColorMap:wt,specularIntensityMap:ne,transmission:lt,transmissionMap:W,thicknessMap:ct,gradientMap:_t,opaque:w.transparent===!1&&w.blending===Cr&&w.alphaToCoverage===!1,alphaMap:Et,alphaTest:ft,alphaHash:at,combine:w.combine,mapUv:Nt&&x(w.map.channel),aoMapUv:yt&&x(w.aoMap.channel),lightMapUv:Lt&&x(w.lightMap.channel),bumpMapUv:Pt&&x(w.bumpMap.channel),normalMapUv:mt&&x(w.normalMap.channel),displacementMapUv:ae&&x(w.displacementMap.channel),emissiveMapUv:ut&&x(w.emissiveMap.channel),metalnessMapUv:Ht&&x(w.metalnessMap.channel),roughnessMapUv:me&&x(w.roughnessMap.channel),anisotropyMapUv:it&&x(w.anisotropyMap.channel),clearcoatMapUv:zt&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:Mt&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Bt&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:It&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&x(w.sheenRoughnessMap.channel),specularMapUv:Ot&&x(w.specularMap.channel),specularColorMapUv:wt&&x(w.specularColorMap.channel),specularIntensityMapUv:ne&&x(w.specularIntensityMap.channel),transmissionMapUv:W&&x(w.transmissionMap.channel),thicknessMapUv:ct&&x(w.thicknessMap.channel),alphaMapUv:Et&&x(w.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(mt||we),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!D.attributes.uv&&(Nt||Et),fog:!!P,useFog:w.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:j,skinning:I.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:nt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:ie,decodeVideoTexture:Nt&&w.map.isVideoTexture===!0&&ge.getTransfer(w.map.colorSpace)===Re,decodeVideoTextureEmissive:ut&&w.emissiveMap.isVideoTexture===!0&&ge.getTransfer(w.emissiveMap.colorSpace)===Re,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===_n,flipSided:w.side===vn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ft&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&w.extensions.multiDraw===!0||pt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Te.vertexUv1s=l.has(1),Te.vertexUv2s=l.has(2),Te.vertexUv3s=l.has(3),l.clear(),Te}function p(w){const S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(const A in w.defines)S.push(A),S.push(w.defines[A]);return w.isRawShaderMaterial===!1&&(d(S,w),_(S,w),S.push(n.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function d(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function _(w,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),w.push(a.mask)}function y(w){const S=v[w.type];let A;if(S){const R=Ti[S];A=t1.clone(R.uniforms)}else A=w.uniforms;return A}function M(w,S){let A;for(let R=0,I=h.length;R<I;R++){const P=h[R];if(P.cacheKey===S){A=P,++A.usedTimes;break}}return A===void 0&&(A=new Vv(n,S,w,r),h.push(A)),A}function b(w){if(--w.usedTimes===0){const S=h.indexOf(w);h[S]=h[h.length-1],h.pop(),w.destroy()}}function T(w){c.remove(w)}function E(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:M,releaseProgram:b,releaseShaderCache:T,programs:h,dispose:E}}function qv(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function $v(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function ad(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function cd(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,u,m,v,x,g){let p=n[t];return p===void 0?(p={id:f.id,object:f,geometry:u,material:m,groupOrder:v,renderOrder:f.renderOrder,z:x,group:g},n[t]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=m,p.groupOrder=v,p.renderOrder=f.renderOrder,p.z=x,p.group=g),t++,p}function a(f,u,m,v,x,g){const p=o(f,u,m,v,x,g);m.transmission>0?i.push(p):m.transparent===!0?s.push(p):e.push(p)}function c(f,u,m,v,x,g){const p=o(f,u,m,v,x,g);m.transmission>0?i.unshift(p):m.transparent===!0?s.unshift(p):e.unshift(p)}function l(f,u){e.length>1&&e.sort(f||$v),i.length>1&&i.sort(u||ad),s.length>1&&s.sort(u||ad)}function h(){for(let f=t,u=n.length;f<u;f++){const m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function jv(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new cd,n.set(i,[o])):s>=r.length?(o=new cd,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Yv(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new Xt};break;case"SpotLight":e={position:new N,direction:new N,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new N,halfWidth:new N,halfHeight:new N};break}return n[t.id]=e,e}}}function Kv(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let Zv=0;function Jv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Qv(n){const t=new Yv,e=Kv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new N);const s=new N,r=new Qt,o=new Qt;function a(l){let h=0,f=0,u=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let m=0,v=0,x=0,g=0,p=0,d=0,_=0,y=0,M=0,b=0,T=0;l.sort(Jv);for(let w=0,S=l.length;w<S;w++){const A=l[w],R=A.color,I=A.intensity,P=A.distance,D=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=R.r*I,f+=R.g*I,u+=R.b*I;else if(A.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(A.sh.coefficients[z],I);T++}else if(A.isDirectionalLight){const z=t.get(A);if(z.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const q=A.shadow,k=e.get(A);k.shadowIntensity=q.intensity,k.shadowBias=q.bias,k.shadowNormalBias=q.normalBias,k.shadowRadius=q.radius,k.shadowMapSize=q.mapSize,i.directionalShadow[m]=k,i.directionalShadowMap[m]=D,i.directionalShadowMatrix[m]=A.shadow.matrix,d++}i.directional[m]=z,m++}else if(A.isSpotLight){const z=t.get(A);z.position.setFromMatrixPosition(A.matrixWorld),z.color.copy(R).multiplyScalar(I),z.distance=P,z.coneCos=Math.cos(A.angle),z.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),z.decay=A.decay,i.spot[x]=z;const q=A.shadow;if(A.map&&(i.spotLightMap[M]=A.map,M++,q.updateMatrices(A),A.castShadow&&b++),i.spotLightMatrix[x]=q.matrix,A.castShadow){const k=e.get(A);k.shadowIntensity=q.intensity,k.shadowBias=q.bias,k.shadowNormalBias=q.normalBias,k.shadowRadius=q.radius,k.shadowMapSize=q.mapSize,i.spotShadow[x]=k,i.spotShadowMap[x]=D,y++}x++}else if(A.isRectAreaLight){const z=t.get(A);z.color.copy(R).multiplyScalar(I),z.halfWidth.set(A.width*.5,0,0),z.halfHeight.set(0,A.height*.5,0),i.rectArea[g]=z,g++}else if(A.isPointLight){const z=t.get(A);if(z.color.copy(A.color).multiplyScalar(A.intensity),z.distance=A.distance,z.decay=A.decay,A.castShadow){const q=A.shadow,k=e.get(A);k.shadowIntensity=q.intensity,k.shadowBias=q.bias,k.shadowNormalBias=q.normalBias,k.shadowRadius=q.radius,k.shadowMapSize=q.mapSize,k.shadowCameraNear=q.camera.near,k.shadowCameraFar=q.camera.far,i.pointShadow[v]=k,i.pointShadowMap[v]=D,i.pointShadowMatrix[v]=A.shadow.matrix,_++}i.point[v]=z,v++}else if(A.isHemisphereLight){const z=t.get(A);z.skyColor.copy(A.color).multiplyScalar(I),z.groundColor.copy(A.groundColor).multiplyScalar(I),i.hemi[p]=z,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=bt.LTC_FLOAT_1,i.rectAreaLTC2=bt.LTC_FLOAT_2):(i.rectAreaLTC1=bt.LTC_HALF_1,i.rectAreaLTC2=bt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;const E=i.hash;(E.directionalLength!==m||E.pointLength!==v||E.spotLength!==x||E.rectAreaLength!==g||E.hemiLength!==p||E.numDirectionalShadows!==d||E.numPointShadows!==_||E.numSpotShadows!==y||E.numSpotMaps!==M||E.numLightProbes!==T)&&(i.directional.length=m,i.spot.length=x,i.rectArea.length=g,i.point.length=v,i.hemi.length=p,i.directionalShadow.length=d,i.directionalShadowMap.length=d,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=d,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=y+M-b,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=T,E.directionalLength=m,E.pointLength=v,E.spotLength=x,E.rectAreaLength=g,E.hemiLength=p,E.numDirectionalShadows=d,E.numPointShadows=_,E.numSpotShadows=y,E.numSpotMaps=M,E.numLightProbes=T,i.version=Zv++)}function c(l,h){let f=0,u=0,m=0,v=0,x=0;const g=h.matrixWorldInverse;for(let p=0,d=l.length;p<d;p++){const _=l[p];if(_.isDirectionalLight){const y=i.directional[f];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(_.isSpotLight){const y=i.spot[m];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),m++}else if(_.isRectAreaLight){const y=i.rectArea[v];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),v++}else if(_.isPointLight){const y=i.point[u];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),u++}else if(_.isHemisphereLight){const y=i.hemi[x];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:i}}function ld(n){const t=new Qv(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function t2(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new ld(n),t.set(s,[a])):r>=o.length?(a=new ld(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const e2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function i2(n,t,e){let i=new Kr;const s=new Wt,r=new Wt,o=new Me,a=new w1({depthPacking:rm}),c=new b1,l={},h=e.maxTextureSize,f={[vi]:vn,[vn]:vi,[_n]:_n},u=new jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:e2,fragmentShader:n2}),m=u.clone();m.defines.HORIZONTAL_PASS=1;const v=new Ue;v.setAttribute("position",new Pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ve(v,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ru;let p=this.type;this.render=function(b,T,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;const w=n.getRenderTarget(),S=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),R=n.state;R.setBlending(hs),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);const I=p!==Fi&&this.type===Fi,P=p===Fi&&this.type!==Fi;for(let D=0,z=b.length;D<z;D++){const q=b[D],k=q.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const $=k.getFrameExtents();if(s.multiply($),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,k.mapSize.y=r.y)),k.map===null||I===!0||P===!0){const X=this.type!==Fi?{minFilter:$n,magFilter:$n}:{};k.map!==null&&k.map.dispose(),k.map=new qi(s.x,s.y,X),k.map.texture.name=q.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();const H=k.getViewportCount();for(let X=0;X<H;X++){const nt=k.getViewport(X);o.set(r.x*nt.x,r.y*nt.y,r.x*nt.z,r.y*nt.w),R.viewport(o),k.updateMatrices(q,X),i=k.getFrustum(),y(T,E,k.camera,q,this.type)}k.isPointLightShadow!==!0&&this.type===Fi&&d(k,E),k.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(w,S,A)};function d(b,T){const E=t.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new qi(s.x,s.y)),u.uniforms.shadow_pass.value=b.map.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(T,null,E,u,x,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value=b.mapSize,m.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(T,null,E,m,x,null)}function _(b,T,E,w){let S=null;const A=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(A!==void 0)S=A;else if(S=E.isPointLight===!0?c:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const R=S.uuid,I=T.uuid;let P=l[R];P===void 0&&(P={},l[R]=P);let D=P[I];D===void 0&&(D=S.clone(),P[I]=D,T.addEventListener("dispose",M)),S=D}if(S.visible=T.visible,S.wireframe=T.wireframe,w===Fi?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:f[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,E.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const R=n.properties.get(S);R.light=E}return S}function y(b,T,E,w,S){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===Fi)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);const I=t.update(b),P=b.material;if(Array.isArray(P)){const D=I.groups;for(let z=0,q=D.length;z<q;z++){const k=D[z],$=P[k.materialIndex];if($&&$.visible){const H=_(b,$,w,S);b.onBeforeShadow(n,b,T,E,I,H,k),n.renderBufferDirect(E,null,I,H,b,k),b.onAfterShadow(n,b,T,E,I,H,k)}}}else if(P.visible){const D=_(b,P,w,S);b.onBeforeShadow(n,b,T,E,I,D,null),n.renderBufferDirect(E,null,I,D,b,null),b.onAfterShadow(n,b,T,E,I,D,null)}}const R=b.children;for(let I=0,P=R.length;I<P;I++)y(R[I],T,E,w,S)}function M(b){b.target.removeEventListener("dispose",M);for(const E in l){const w=l[E],S=b.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}const s2={[Zl]:Jl,[Ql]:nh,[th]:ih,[Br]:eh,[Jl]:Zl,[nh]:Ql,[ih]:th,[eh]:Br};function r2(n,t){function e(){let W=!1;const ct=new Me;let _t=null;const Et=new Me(0,0,0,0);return{setMask:function(ft){_t!==ft&&!W&&(n.colorMask(ft,ft,ft,ft),_t=ft)},setLocked:function(ft){W=ft},setClear:function(ft,at,Ft,ie,Te){Te===!0&&(ft*=ie,at*=ie,Ft*=ie),ct.set(ft,at,Ft,ie),Et.equals(ct)===!1&&(n.clearColor(ft,at,Ft,ie),Et.copy(ct))},reset:function(){W=!1,_t=null,Et.set(-1,0,0,0)}}}function i(){let W=!1,ct=!1,_t=null,Et=null,ft=null;return{setReversed:function(at){if(ct!==at){const Ft=t.get("EXT_clip_control");at?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT),ct=at;const ie=ft;ft=null,this.setClear(ie)}},getReversed:function(){return ct},setTest:function(at){at?O(n.DEPTH_TEST):j(n.DEPTH_TEST)},setMask:function(at){_t!==at&&!W&&(n.depthMask(at),_t=at)},setFunc:function(at){if(ct&&(at=s2[at]),Et!==at){switch(at){case Zl:n.depthFunc(n.NEVER);break;case Jl:n.depthFunc(n.ALWAYS);break;case Ql:n.depthFunc(n.LESS);break;case Br:n.depthFunc(n.LEQUAL);break;case th:n.depthFunc(n.EQUAL);break;case eh:n.depthFunc(n.GEQUAL);break;case nh:n.depthFunc(n.GREATER);break;case ih:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Et=at}},setLocked:function(at){W=at},setClear:function(at){ft!==at&&(ct&&(at=1-at),n.clearDepth(at),ft=at)},reset:function(){W=!1,_t=null,Et=null,ft=null,ct=!1}}}function s(){let W=!1,ct=null,_t=null,Et=null,ft=null,at=null,Ft=null,ie=null,Te=null;return{setTest:function(pe){W||(pe?O(n.STENCIL_TEST):j(n.STENCIL_TEST))},setMask:function(pe){ct!==pe&&!W&&(n.stencilMask(pe),ct=pe)},setFunc:function(pe,li,Yn){(_t!==pe||Et!==li||ft!==Yn)&&(n.stencilFunc(pe,li,Yn),_t=pe,Et=li,ft=Yn)},setOp:function(pe,li,Yn){(at!==pe||Ft!==li||ie!==Yn)&&(n.stencilOp(pe,li,Yn),at=pe,Ft=li,ie=Yn)},setLocked:function(pe){W=pe},setClear:function(pe){Te!==pe&&(n.clearStencil(pe),Te=pe)},reset:function(){W=!1,ct=null,_t=null,Et=null,ft=null,at=null,Ft=null,ie=null,Te=null}}}const r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap;let h={},f={},u=new WeakMap,m=[],v=null,x=!1,g=null,p=null,d=null,_=null,y=null,M=null,b=null,T=new Xt(0,0,0),E=0,w=!1,S=null,A=null,R=null,I=null,P=null;const D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,q=0;const k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(k)[1]),z=q>=1):k.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),z=q>=2);let $=null,H={};const X=n.getParameter(n.SCISSOR_BOX),nt=n.getParameter(n.VIEWPORT),et=new Me().fromArray(X),ht=new Me().fromArray(nt);function G(W,ct,_t,Et){const ft=new Uint8Array(4),at=n.createTexture();n.bindTexture(W,at),n.texParameteri(W,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(W,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ft=0;Ft<_t;Ft++)W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?n.texImage3D(ct,0,n.RGBA,1,1,Et,0,n.RGBA,n.UNSIGNED_BYTE,ft):n.texImage2D(ct+Ft,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ft);return at}const U={};U[n.TEXTURE_2D]=G(n.TEXTURE_2D,n.TEXTURE_2D,1),U[n.TEXTURE_CUBE_MAP]=G(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),U[n.TEXTURE_2D_ARRAY]=G(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),U[n.TEXTURE_3D]=G(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),O(n.DEPTH_TEST),o.setFunc(Br),Pt(!1),mt(Ju),O(n.CULL_FACE),yt(hs);function O(W){h[W]!==!0&&(n.enable(W),h[W]=!0)}function j(W){h[W]!==!1&&(n.disable(W),h[W]=!1)}function st(W,ct){return f[W]!==ct?(n.bindFramebuffer(W,ct),f[W]=ct,W===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ct),W===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ct),!0):!1}function pt(W,ct){let _t=m,Et=!1;if(W){_t=u.get(ct),_t===void 0&&(_t=[],u.set(ct,_t));const ft=W.textures;if(_t.length!==ft.length||_t[0]!==n.COLOR_ATTACHMENT0){for(let at=0,Ft=ft.length;at<Ft;at++)_t[at]=n.COLOR_ATTACHMENT0+at;_t.length=ft.length,Et=!0}}else _t[0]!==n.BACK&&(_t[0]=n.BACK,Et=!0);Et&&n.drawBuffers(_t)}function Nt(W){return v!==W?(n.useProgram(W),v=W,!0):!1}const fe={[Us]:n.FUNC_ADD,[Lp]:n.FUNC_SUBTRACT,[Ip]:n.FUNC_REVERSE_SUBTRACT};fe[Dp]=n.MIN,fe[Up]=n.MAX;const V={[Np]:n.ZERO,[Fp]:n.ONE,[Bp]:n.SRC_COLOR,[Yl]:n.SRC_ALPHA,[Gp]:n.SRC_ALPHA_SATURATE,[Vp]:n.DST_COLOR,[zp]:n.DST_ALPHA,[kp]:n.ONE_MINUS_SRC_COLOR,[Kl]:n.ONE_MINUS_SRC_ALPHA,[Hp]:n.ONE_MINUS_DST_COLOR,[Op]:n.ONE_MINUS_DST_ALPHA,[Wp]:n.CONSTANT_COLOR,[Xp]:n.ONE_MINUS_CONSTANT_COLOR,[qp]:n.CONSTANT_ALPHA,[$p]:n.ONE_MINUS_CONSTANT_ALPHA};function yt(W,ct,_t,Et,ft,at,Ft,ie,Te,pe){if(W===hs){x===!0&&(j(n.BLEND),x=!1);return}if(x===!1&&(O(n.BLEND),x=!0),W!==Pp){if(W!==g||pe!==w){if((p!==Us||y!==Us)&&(n.blendEquation(n.FUNC_ADD),p=Us,y=Us),pe)switch(W){case Cr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case uc:n.blendFunc(n.ONE,n.ONE);break;case Qu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case tf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case Cr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case uc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Qu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}d=null,_=null,M=null,b=null,T.set(0,0,0),E=0,g=W,w=pe}return}ft=ft||ct,at=at||_t,Ft=Ft||Et,(ct!==p||ft!==y)&&(n.blendEquationSeparate(fe[ct],fe[ft]),p=ct,y=ft),(_t!==d||Et!==_||at!==M||Ft!==b)&&(n.blendFuncSeparate(V[_t],V[Et],V[at],V[Ft]),d=_t,_=Et,M=at,b=Ft),(ie.equals(T)===!1||Te!==E)&&(n.blendColor(ie.r,ie.g,ie.b,Te),T.copy(ie),E=Te),g=W,w=!1}function Lt(W,ct){W.side===_n?j(n.CULL_FACE):O(n.CULL_FACE);let _t=W.side===vn;ct&&(_t=!_t),Pt(_t),W.blending===Cr&&W.transparent===!1?yt(hs):yt(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);const Et=W.stencilWrite;a.setTest(Et),Et&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),ut(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?O(n.SAMPLE_ALPHA_TO_COVERAGE):j(n.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(W){S!==W&&(W?n.frontFace(n.CW):n.frontFace(n.CCW),S=W)}function mt(W){W!==Ap?(O(n.CULL_FACE),W!==A&&(W===Ju?n.cullFace(n.BACK):W===Rp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):j(n.CULL_FACE),A=W}function ae(W){W!==R&&(z&&n.lineWidth(W),R=W)}function ut(W,ct,_t){W?(O(n.POLYGON_OFFSET_FILL),(I!==ct||P!==_t)&&(n.polygonOffset(ct,_t),I=ct,P=_t)):j(n.POLYGON_OFFSET_FILL)}function Ht(W){W?O(n.SCISSOR_TEST):j(n.SCISSOR_TEST)}function me(W){W===void 0&&(W=n.TEXTURE0+D-1),$!==W&&(n.activeTexture(W),$=W)}function we(W,ct,_t){_t===void 0&&($===null?_t=n.TEXTURE0+D-1:_t=$);let Et=H[_t];Et===void 0&&(Et={type:void 0,texture:void 0},H[_t]=Et),(Et.type!==W||Et.texture!==ct)&&($!==_t&&(n.activeTexture(_t),$=_t),n.bindTexture(W,ct||U[W]),Et.type=W,Et.texture=ct)}function F(){const W=H[$];W!==void 0&&W.type!==void 0&&(n.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function C(){try{n.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Z(){try{n.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function J(){try{n.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function lt(){try{n.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function it(){try{n.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function zt(){try{n.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Mt(){try{n.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Bt(){try{n.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function It(){try{n.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function gt(){try{n.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Tt(W){et.equals(W)===!1&&(n.scissor(W.x,W.y,W.z,W.w),et.copy(W))}function Gt(W){ht.equals(W)===!1&&(n.viewport(W.x,W.y,W.z,W.w),ht.copy(W))}function Ot(W,ct){let _t=l.get(ct);_t===void 0&&(_t=new WeakMap,l.set(ct,_t));let Et=_t.get(W);Et===void 0&&(Et=n.getUniformBlockIndex(ct,W.name),_t.set(W,Et))}function wt(W,ct){const Et=l.get(ct).get(W);c.get(ct)!==Et&&(n.uniformBlockBinding(ct,Et,W.__bindingPointIndex),c.set(ct,Et))}function ne(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},$=null,H={},f={},u=new WeakMap,m=[],v=null,x=!1,g=null,p=null,d=null,_=null,y=null,M=null,b=null,T=new Xt(0,0,0),E=0,w=!1,S=null,A=null,R=null,I=null,P=null,et.set(0,0,n.canvas.width,n.canvas.height),ht.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:O,disable:j,bindFramebuffer:st,drawBuffers:pt,useProgram:Nt,setBlending:yt,setMaterial:Lt,setFlipSided:Pt,setCullFace:mt,setLineWidth:ae,setPolygonOffset:ut,setScissorTest:Ht,activeTexture:me,bindTexture:we,unbindTexture:F,compressedTexImage2D:C,compressedTexImage3D:Z,texImage2D:It,texImage3D:gt,updateUBOMapping:Ot,uniformBlockBinding:wt,texStorage2D:Mt,texStorage3D:Bt,texSubImage2D:J,texSubImage3D:lt,compressedTexSubImage2D:it,compressedTexSubImage3D:zt,scissor:Tt,viewport:Gt,reset:ne}}function o2(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Wt,h=new WeakMap;let f;const u=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(F,C){return m?new OffscreenCanvas(F,C):gc("canvas")}function x(F,C,Z){let J=1;const lt=we(F);if((lt.width>Z||lt.height>Z)&&(J=Z/Math.max(lt.width,lt.height)),J<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){const it=Math.floor(J*lt.width),zt=Math.floor(J*lt.height);f===void 0&&(f=v(it,zt));const Mt=C?v(it,zt):f;return Mt.width=it,Mt.height=zt,Mt.getContext("2d").drawImage(F,0,0,it,zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+it+"x"+zt+")."),Mt}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),F;return F}function g(F){return F.generateMipmaps}function p(F){n.generateMipmap(F)}function d(F){return F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?n.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(F,C,Z,J,lt=!1){if(F!==null){if(n[F]!==void 0)return n[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let it=C;if(C===n.RED&&(Z===n.FLOAT&&(it=n.R32F),Z===n.HALF_FLOAT&&(it=n.R16F),Z===n.UNSIGNED_BYTE&&(it=n.R8)),C===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(it=n.R8UI),Z===n.UNSIGNED_SHORT&&(it=n.R16UI),Z===n.UNSIGNED_INT&&(it=n.R32UI),Z===n.BYTE&&(it=n.R8I),Z===n.SHORT&&(it=n.R16I),Z===n.INT&&(it=n.R32I)),C===n.RG&&(Z===n.FLOAT&&(it=n.RG32F),Z===n.HALF_FLOAT&&(it=n.RG16F),Z===n.UNSIGNED_BYTE&&(it=n.RG8)),C===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(it=n.RG8UI),Z===n.UNSIGNED_SHORT&&(it=n.RG16UI),Z===n.UNSIGNED_INT&&(it=n.RG32UI),Z===n.BYTE&&(it=n.RG8I),Z===n.SHORT&&(it=n.RG16I),Z===n.INT&&(it=n.RG32I)),C===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(it=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(it=n.RGB16UI),Z===n.UNSIGNED_INT&&(it=n.RGB32UI),Z===n.BYTE&&(it=n.RGB8I),Z===n.SHORT&&(it=n.RGB16I),Z===n.INT&&(it=n.RGB32I)),C===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(it=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(it=n.RGBA16UI),Z===n.UNSIGNED_INT&&(it=n.RGBA32UI),Z===n.BYTE&&(it=n.RGBA8I),Z===n.SHORT&&(it=n.RGBA16I),Z===n.INT&&(it=n.RGBA32I)),C===n.RGB&&(Z===n.UNSIGNED_INT_5_9_9_9_REV&&(it=n.RGB9_E5),Z===n.UNSIGNED_INT_10F_11F_11F_REV&&(it=n.R11F_G11F_B10F)),C===n.RGBA){const zt=lt?pc:ge.getTransfer(J);Z===n.FLOAT&&(it=n.RGBA32F),Z===n.HALF_FLOAT&&(it=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(it=zt===Re?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT_4_4_4_4&&(it=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(it=n.RGB5_A1)}return(it===n.R16F||it===n.R32F||it===n.RG16F||it===n.RG32F||it===n.RGBA16F||it===n.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function y(F,C){let Z;return F?C===null||C===ds||C===Do?Z=n.DEPTH24_STENCIL8:C===ri?Z=n.DEPTH32F_STENCIL8:C===Io&&(Z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===ds||C===Do?Z=n.DEPTH_COMPONENT24:C===ri?Z=n.DEPTH_COMPONENT32F:C===Io&&(Z=n.DEPTH_COMPONENT16),Z}function M(F,C){return g(F)===!0||F.isFramebufferTexture&&F.minFilter!==$n&&F.minFilter!==mi?Math.log2(Math.max(C.width,C.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?C.mipmaps.length:1}function b(F){const C=F.target;C.removeEventListener("dispose",b),E(C),C.isVideoTexture&&h.delete(C)}function T(F){const C=F.target;C.removeEventListener("dispose",T),S(C)}function E(F){const C=i.get(F);if(C.__webglInit===void 0)return;const Z=F.source,J=u.get(Z);if(J){const lt=J[C.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&w(F),Object.keys(J).length===0&&u.delete(Z)}i.remove(F)}function w(F){const C=i.get(F);n.deleteTexture(C.__webglTexture);const Z=F.source,J=u.get(Z);delete J[C.__cacheKey],o.memory.textures--}function S(F){const C=i.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),i.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(C.__webglFramebuffer[J]))for(let lt=0;lt<C.__webglFramebuffer[J].length;lt++)n.deleteFramebuffer(C.__webglFramebuffer[J][lt]);else n.deleteFramebuffer(C.__webglFramebuffer[J]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[J])}else{if(Array.isArray(C.__webglFramebuffer))for(let J=0;J<C.__webglFramebuffer.length;J++)n.deleteFramebuffer(C.__webglFramebuffer[J]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let J=0;J<C.__webglColorRenderbuffer.length;J++)C.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[J]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const Z=F.textures;for(let J=0,lt=Z.length;J<lt;J++){const it=i.get(Z[J]);it.__webglTexture&&(n.deleteTexture(it.__webglTexture),o.memory.textures--),i.remove(Z[J])}i.remove(F)}let A=0;function R(){A=0}function I(){const F=A;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),A+=1,F}function P(F){const C=[];return C.push(F.wrapS),C.push(F.wrapT),C.push(F.wrapR||0),C.push(F.magFilter),C.push(F.minFilter),C.push(F.anisotropy),C.push(F.internalFormat),C.push(F.format),C.push(F.type),C.push(F.generateMipmaps),C.push(F.premultiplyAlpha),C.push(F.flipY),C.push(F.unpackAlignment),C.push(F.colorSpace),C.join()}function D(F,C){const Z=i.get(F);if(F.isVideoTexture&&Ht(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&Z.__version!==F.version){const J=F.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{U(Z,F,C);return}}else F.isExternalTexture&&(Z.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+C)}function z(F,C){const Z=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&Z.__version!==F.version){U(Z,F,C);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+C)}function q(F,C){const Z=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&Z.__version!==F.version){U(Z,F,C);return}e.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+C)}function k(F,C){const Z=i.get(F);if(F.version>0&&Z.__version!==F.version){O(Z,F,C);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+C)}const $={[dc]:n.REPEAT,[Fs]:n.CLAMP_TO_EDGE,[rh]:n.MIRRORED_REPEAT},H={[$n]:n.NEAREST,[im]:n.NEAREST_MIPMAP_NEAREST,[Qo]:n.NEAREST_MIPMAP_LINEAR,[mi]:n.LINEAR,[Wc]:n.LINEAR_MIPMAP_NEAREST,[as]:n.LINEAR_MIPMAP_LINEAR},X={[am]:n.NEVER,[dm]:n.ALWAYS,[cm]:n.LESS,[m0]:n.LEQUAL,[lm]:n.EQUAL,[fm]:n.GEQUAL,[hm]:n.GREATER,[um]:n.NOTEQUAL};function nt(F,C){if(C.type===ri&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===mi||C.magFilter===Wc||C.magFilter===Qo||C.magFilter===as||C.minFilter===mi||C.minFilter===Wc||C.minFilter===Qo||C.minFilter===as)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(F,n.TEXTURE_WRAP_S,$[C.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,$[C.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,$[C.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,H[C.magFilter]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,H[C.minFilter]),C.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,X[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===$n||C.minFilter!==Qo&&C.minFilter!==as||C.type===ri&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){const Z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(F,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function et(F,C){let Z=!1;F.__webglInit===void 0&&(F.__webglInit=!0,C.addEventListener("dispose",b));const J=C.source;let lt=u.get(J);lt===void 0&&(lt={},u.set(J,lt));const it=P(C);if(it!==F.__cacheKey){lt[it]===void 0&&(lt[it]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),lt[it].usedTimes++;const zt=lt[F.__cacheKey];zt!==void 0&&(lt[F.__cacheKey].usedTimes--,zt.usedTimes===0&&w(C)),F.__cacheKey=it,F.__webglTexture=lt[it].texture}return Z}function ht(F,C,Z){return Math.floor(Math.floor(F/Z)/C)}function G(F,C,Z,J){const it=F.updateRanges;if(it.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,Z,J,C.data);else{it.sort((gt,Tt)=>gt.start-Tt.start);let zt=0;for(let gt=1;gt<it.length;gt++){const Tt=it[zt],Gt=it[gt],Ot=Tt.start+Tt.count,wt=ht(Gt.start,C.width,4),ne=ht(Tt.start,C.width,4);Gt.start<=Ot+1&&wt===ne&&ht(Gt.start+Gt.count-1,C.width,4)===wt?Tt.count=Math.max(Tt.count,Gt.start+Gt.count-Tt.start):(++zt,it[zt]=Gt)}it.length=zt+1;const Mt=n.getParameter(n.UNPACK_ROW_LENGTH),Bt=n.getParameter(n.UNPACK_SKIP_PIXELS),It=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let gt=0,Tt=it.length;gt<Tt;gt++){const Gt=it[gt],Ot=Math.floor(Gt.start/4),wt=Math.ceil(Gt.count/4),ne=Ot%C.width,W=Math.floor(Ot/C.width),ct=wt,_t=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ne),n.pixelStorei(n.UNPACK_SKIP_ROWS,W),e.texSubImage2D(n.TEXTURE_2D,0,ne,W,ct,_t,Z,J,C.data)}F.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Mt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Bt),n.pixelStorei(n.UNPACK_SKIP_ROWS,It)}}function U(F,C,Z){let J=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(J=n.TEXTURE_3D);const lt=et(F,C),it=C.source;e.bindTexture(J,F.__webglTexture,n.TEXTURE0+Z);const zt=i.get(it);if(it.version!==zt.__version||lt===!0){e.activeTexture(n.TEXTURE0+Z);const Mt=ge.getPrimaries(ge.workingColorSpace),Bt=C.colorSpace===os?null:ge.getPrimaries(C.colorSpace),It=C.colorSpace===os||Mt===Bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let gt=x(C.image,!1,s.maxTextureSize);gt=me(C,gt);const Tt=r.convert(C.format,C.colorSpace),Gt=r.convert(C.type);let Ot=_(C.internalFormat,Tt,Gt,C.colorSpace,C.isVideoTexture);nt(J,C);let wt;const ne=C.mipmaps,W=C.isVideoTexture!==!0,ct=zt.__version===void 0||lt===!0,_t=it.dataReady,Et=M(C,gt);if(C.isDepthTexture)Ot=y(C.format===No,C.type),ct&&(W?e.texStorage2D(n.TEXTURE_2D,1,Ot,gt.width,gt.height):e.texImage2D(n.TEXTURE_2D,0,Ot,gt.width,gt.height,0,Tt,Gt,null));else if(C.isDataTexture)if(ne.length>0){W&&ct&&e.texStorage2D(n.TEXTURE_2D,Et,Ot,ne[0].width,ne[0].height);for(let ft=0,at=ne.length;ft<at;ft++)wt=ne[ft],W?_t&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,wt.width,wt.height,Tt,Gt,wt.data):e.texImage2D(n.TEXTURE_2D,ft,Ot,wt.width,wt.height,0,Tt,Gt,wt.data);C.generateMipmaps=!1}else W?(ct&&e.texStorage2D(n.TEXTURE_2D,Et,Ot,gt.width,gt.height),_t&&G(C,gt,Tt,Gt)):e.texImage2D(n.TEXTURE_2D,0,Ot,gt.width,gt.height,0,Tt,Gt,gt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){W&&ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Et,Ot,ne[0].width,ne[0].height,gt.depth);for(let ft=0,at=ne.length;ft<at;ft++)if(wt=ne[ft],C.format!==Nn)if(Tt!==null)if(W){if(_t)if(C.layerUpdates.size>0){const Ft=zf(wt.width,wt.height,C.format,C.type);for(const ie of C.layerUpdates){const Te=wt.data.subarray(ie*Ft/wt.data.BYTES_PER_ELEMENT,(ie+1)*Ft/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,ie,wt.width,wt.height,1,Tt,Te)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,wt.width,wt.height,gt.depth,Tt,wt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ft,Ot,wt.width,wt.height,gt.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?_t&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,wt.width,wt.height,gt.depth,Tt,Gt,wt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ft,Ot,wt.width,wt.height,gt.depth,0,Tt,Gt,wt.data)}else{W&&ct&&e.texStorage2D(n.TEXTURE_2D,Et,Ot,ne[0].width,ne[0].height);for(let ft=0,at=ne.length;ft<at;ft++)wt=ne[ft],C.format!==Nn?Tt!==null?W?_t&&e.compressedTexSubImage2D(n.TEXTURE_2D,ft,0,0,wt.width,wt.height,Tt,wt.data):e.compressedTexImage2D(n.TEXTURE_2D,ft,Ot,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?_t&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,wt.width,wt.height,Tt,Gt,wt.data):e.texImage2D(n.TEXTURE_2D,ft,Ot,wt.width,wt.height,0,Tt,Gt,wt.data)}else if(C.isDataArrayTexture)if(W){if(ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Et,Ot,gt.width,gt.height,gt.depth),_t)if(C.layerUpdates.size>0){const ft=zf(gt.width,gt.height,C.format,C.type);for(const at of C.layerUpdates){const Ft=gt.data.subarray(at*ft/gt.data.BYTES_PER_ELEMENT,(at+1)*ft/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,at,gt.width,gt.height,1,Tt,Gt,Ft)}C.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Tt,Gt,gt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ot,gt.width,gt.height,gt.depth,0,Tt,Gt,gt.data);else if(C.isData3DTexture)W?(ct&&e.texStorage3D(n.TEXTURE_3D,Et,Ot,gt.width,gt.height,gt.depth),_t&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Tt,Gt,gt.data)):e.texImage3D(n.TEXTURE_3D,0,Ot,gt.width,gt.height,gt.depth,0,Tt,Gt,gt.data);else if(C.isFramebufferTexture){if(ct)if(W)e.texStorage2D(n.TEXTURE_2D,Et,Ot,gt.width,gt.height);else{let ft=gt.width,at=gt.height;for(let Ft=0;Ft<Et;Ft++)e.texImage2D(n.TEXTURE_2D,Ft,Ot,ft,at,0,Tt,Gt,null),ft>>=1,at>>=1}}else if(ne.length>0){if(W&&ct){const ft=we(ne[0]);e.texStorage2D(n.TEXTURE_2D,Et,Ot,ft.width,ft.height)}for(let ft=0,at=ne.length;ft<at;ft++)wt=ne[ft],W?_t&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Tt,Gt,wt):e.texImage2D(n.TEXTURE_2D,ft,Ot,Tt,Gt,wt);C.generateMipmaps=!1}else if(W){if(ct){const ft=we(gt);e.texStorage2D(n.TEXTURE_2D,Et,Ot,ft.width,ft.height)}_t&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Tt,Gt,gt)}else e.texImage2D(n.TEXTURE_2D,0,Ot,Tt,Gt,gt);g(C)&&p(J),zt.__version=it.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function O(F,C,Z){if(C.image.length!==6)return;const J=et(F,C),lt=C.source;e.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+Z);const it=i.get(lt);if(lt.version!==it.__version||J===!0){e.activeTexture(n.TEXTURE0+Z);const zt=ge.getPrimaries(ge.workingColorSpace),Mt=C.colorSpace===os?null:ge.getPrimaries(C.colorSpace),Bt=C.colorSpace===os||zt===Mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);const It=C.isCompressedTexture||C.image[0].isCompressedTexture,gt=C.image[0]&&C.image[0].isDataTexture,Tt=[];for(let at=0;at<6;at++)!It&&!gt?Tt[at]=x(C.image[at],!0,s.maxCubemapSize):Tt[at]=gt?C.image[at].image:C.image[at],Tt[at]=me(C,Tt[at]);const Gt=Tt[0],Ot=r.convert(C.format,C.colorSpace),wt=r.convert(C.type),ne=_(C.internalFormat,Ot,wt,C.colorSpace),W=C.isVideoTexture!==!0,ct=it.__version===void 0||J===!0,_t=lt.dataReady;let Et=M(C,Gt);nt(n.TEXTURE_CUBE_MAP,C);let ft;if(It){W&&ct&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Et,ne,Gt.width,Gt.height);for(let at=0;at<6;at++){ft=Tt[at].mipmaps;for(let Ft=0;Ft<ft.length;Ft++){const ie=ft[Ft];C.format!==Nn?Ot!==null?W?_t&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ft,0,0,ie.width,ie.height,Ot,ie.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ft,ne,ie.width,ie.height,0,ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ft,0,0,ie.width,ie.height,Ot,wt,ie.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ft,ne,ie.width,ie.height,0,Ot,wt,ie.data)}}}else{if(ft=C.mipmaps,W&&ct){ft.length>0&&Et++;const at=we(Tt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Et,ne,at.width,at.height)}for(let at=0;at<6;at++)if(gt){W?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Tt[at].width,Tt[at].height,Ot,wt,Tt[at].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,ne,Tt[at].width,Tt[at].height,0,Ot,wt,Tt[at].data);for(let Ft=0;Ft<ft.length;Ft++){const Te=ft[Ft].image[at].image;W?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ft+1,0,0,Te.width,Te.height,Ot,wt,Te.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ft+1,ne,Te.width,Te.height,0,Ot,wt,Te.data)}}else{W?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Ot,wt,Tt[at]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,ne,Ot,wt,Tt[at]);for(let Ft=0;Ft<ft.length;Ft++){const ie=ft[Ft];W?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ft+1,0,0,Ot,wt,ie.image[at]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ft+1,ne,Ot,wt,ie.image[at])}}}g(C)&&p(n.TEXTURE_CUBE_MAP),it.__version=lt.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function j(F,C,Z,J,lt,it){const zt=r.convert(Z.format,Z.colorSpace),Mt=r.convert(Z.type),Bt=_(Z.internalFormat,zt,Mt,Z.colorSpace),It=i.get(C),gt=i.get(Z);if(gt.__renderTarget=C,!It.__hasExternalTextures){const Tt=Math.max(1,C.width>>it),Gt=Math.max(1,C.height>>it);lt===n.TEXTURE_3D||lt===n.TEXTURE_2D_ARRAY?e.texImage3D(lt,it,Bt,Tt,Gt,C.depth,0,zt,Mt,null):e.texImage2D(lt,it,Bt,Tt,Gt,0,zt,Mt,null)}e.bindFramebuffer(n.FRAMEBUFFER,F),ut(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,lt,gt.__webglTexture,0,ae(C)):(lt===n.TEXTURE_2D||lt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,lt,gt.__webglTexture,it),e.bindFramebuffer(n.FRAMEBUFFER,null)}function st(F,C,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,F),C.depthBuffer){const J=C.depthTexture,lt=J&&J.isDepthTexture?J.type:null,it=y(C.stencilBuffer,lt),zt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Mt=ae(C);ut(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Mt,it,C.width,C.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Mt,it,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,it,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,zt,n.RENDERBUFFER,F)}else{const J=C.textures;for(let lt=0;lt<J.length;lt++){const it=J[lt],zt=r.convert(it.format,it.colorSpace),Mt=r.convert(it.type),Bt=_(it.internalFormat,zt,Mt,it.colorSpace),It=ae(C);Z&&ut(C)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,It,Bt,C.width,C.height):ut(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,It,Bt,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Bt,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function pt(F,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,F),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=i.get(C.depthTexture);J.__renderTarget=C,(!J.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),D(C.depthTexture,0);const lt=J.__webglTexture,it=ae(C);if(C.depthTexture.format===Uo)ut(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,lt,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,lt,0);else if(C.depthTexture.format===No)ut(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,lt,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function Nt(F){const C=i.get(F),Z=F.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==F.depthTexture){const J=F.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),J){const lt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,J.removeEventListener("dispose",lt)};J.addEventListener("dispose",lt),C.__depthDisposeCallback=lt}C.__boundDepthTexture=J}if(F.depthTexture&&!C.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");const J=F.texture.mipmaps;J&&J.length>0?pt(C.__webglFramebuffer[0],F):pt(C.__webglFramebuffer,F)}else if(Z){C.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[J]),C.__webglDepthbuffer[J]===void 0)C.__webglDepthbuffer[J]=n.createRenderbuffer(),st(C.__webglDepthbuffer[J],F,!1);else{const lt=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,it=C.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,it),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,it)}}else{const J=F.texture.mipmaps;if(J&&J.length>0?e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),st(C.__webglDepthbuffer,F,!1);else{const lt=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,it=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,it),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,it)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function fe(F,C,Z){const J=i.get(F);C!==void 0&&j(J.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&Nt(F)}function V(F){const C=F.texture,Z=i.get(F),J=i.get(C);F.addEventListener("dispose",T);const lt=F.textures,it=F.isWebGLCubeRenderTarget===!0,zt=lt.length>1;if(zt||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=C.version,o.memory.textures++),it){Z.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(C.mipmaps&&C.mipmaps.length>0){Z.__webglFramebuffer[Mt]=[];for(let Bt=0;Bt<C.mipmaps.length;Bt++)Z.__webglFramebuffer[Mt][Bt]=n.createFramebuffer()}else Z.__webglFramebuffer[Mt]=n.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){Z.__webglFramebuffer=[];for(let Mt=0;Mt<C.mipmaps.length;Mt++)Z.__webglFramebuffer[Mt]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(zt)for(let Mt=0,Bt=lt.length;Mt<Bt;Mt++){const It=i.get(lt[Mt]);It.__webglTexture===void 0&&(It.__webglTexture=n.createTexture(),o.memory.textures++)}if(F.samples>0&&ut(F)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let Mt=0;Mt<lt.length;Mt++){const Bt=lt[Mt];Z.__webglColorRenderbuffer[Mt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[Mt]);const It=r.convert(Bt.format,Bt.colorSpace),gt=r.convert(Bt.type),Tt=_(Bt.internalFormat,It,gt,Bt.colorSpace,F.isXRRenderTarget===!0),Gt=ae(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,Gt,Tt,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,Z.__webglColorRenderbuffer[Mt])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),st(Z.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(it){e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),nt(n.TEXTURE_CUBE_MAP,C);for(let Mt=0;Mt<6;Mt++)if(C.mipmaps&&C.mipmaps.length>0)for(let Bt=0;Bt<C.mipmaps.length;Bt++)j(Z.__webglFramebuffer[Mt][Bt],F,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Bt);else j(Z.__webglFramebuffer[Mt],F,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);g(C)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(zt){for(let Mt=0,Bt=lt.length;Mt<Bt;Mt++){const It=lt[Mt],gt=i.get(It);let Tt=n.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Tt=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Tt,gt.__webglTexture),nt(Tt,It),j(Z.__webglFramebuffer,F,It,n.COLOR_ATTACHMENT0+Mt,Tt,0),g(It)&&p(Tt)}e.unbindTexture()}else{let Mt=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Mt=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Mt,J.__webglTexture),nt(Mt,C),C.mipmaps&&C.mipmaps.length>0)for(let Bt=0;Bt<C.mipmaps.length;Bt++)j(Z.__webglFramebuffer[Bt],F,C,n.COLOR_ATTACHMENT0,Mt,Bt);else j(Z.__webglFramebuffer,F,C,n.COLOR_ATTACHMENT0,Mt,0);g(C)&&p(Mt),e.unbindTexture()}F.depthBuffer&&Nt(F)}function yt(F){const C=F.textures;for(let Z=0,J=C.length;Z<J;Z++){const lt=C[Z];if(g(lt)){const it=d(F),zt=i.get(lt).__webglTexture;e.bindTexture(it,zt),p(it),e.unbindTexture()}}}const Lt=[],Pt=[];function mt(F){if(F.samples>0){if(ut(F)===!1){const C=F.textures,Z=F.width,J=F.height;let lt=n.COLOR_BUFFER_BIT;const it=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,zt=i.get(F),Mt=C.length>1;if(Mt)for(let It=0;It<C.length;It++)e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer);const Bt=F.texture.mipmaps;Bt&&Bt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,zt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let It=0;It<C.length;It++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(lt|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(lt|=n.STENCIL_BUFFER_BIT)),Mt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,zt.__webglColorRenderbuffer[It]);const gt=i.get(C[It]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,gt,0)}n.blitFramebuffer(0,0,Z,J,0,0,Z,J,lt,n.NEAREST),c===!0&&(Lt.length=0,Pt.length=0,Lt.push(n.COLOR_ATTACHMENT0+It),F.depthBuffer&&F.resolveDepthBuffer===!1&&(Lt.push(it),Pt.push(it),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Pt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Lt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Mt)for(let It=0;It<C.length;It++){e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.RENDERBUFFER,zt.__webglColorRenderbuffer[It]);const gt=i.get(C[It]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.TEXTURE_2D,gt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&c){const C=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function ae(F){return Math.min(s.maxSamples,F.samples)}function ut(F){const C=i.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Ht(F){const C=o.render.frame;h.get(F)!==C&&(h.set(F,C),F.update())}function me(F,C){const Z=F.colorSpace,J=F.format,lt=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||Z!==Or&&Z!==os&&(ge.getTransfer(Z)===Re?(J!==Nn||lt!==Pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),C}function we(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(l.width=F.naturalWidth||F.width,l.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(l.width=F.displayWidth,l.height=F.displayHeight):(l.width=F.width,l.height=F.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=R,this.setTexture2D=D,this.setTexture2DArray=z,this.setTexture3D=q,this.setTextureCube=k,this.rebindTextures=fe,this.setupRenderTarget=V,this.updateRenderTargetMipmap=yt,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=j,this.useMultisampledRTT=ut}function a2(n,t){function e(i,s=os){let r;const o=ge.getTransfer(s);if(i===Pi)return n.UNSIGNED_BYTE;if(i===cu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===lu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===h0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===u0)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===c0)return n.BYTE;if(i===l0)return n.SHORT;if(i===Io)return n.UNSIGNED_SHORT;if(i===au)return n.INT;if(i===ds)return n.UNSIGNED_INT;if(i===ri)return n.FLOAT;if(i===$r)return n.HALF_FLOAT;if(i===f0)return n.ALPHA;if(i===d0)return n.RGB;if(i===Nn)return n.RGBA;if(i===Uo)return n.DEPTH_COMPONENT;if(i===No)return n.DEPTH_STENCIL;if(i===hu)return n.RED;if(i===Cc)return n.RED_INTEGER;if(i===p0)return n.RG;if(i===uu)return n.RG_INTEGER;if(i===fu)return n.RGBA_INTEGER;if(i===ja||i===Ya||i===Ka||i===Za)if(o===Re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ja)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ja)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ka)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Za)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===oh||i===ah||i===ch||i===lh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===oh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ah)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ch)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===lh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===hh||i===uh||i===fh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===hh||i===uh)return o===Re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===fh)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===dh||i===ph||i===mh||i===gh||i===xh||i===_h||i===vh||i===yh||i===Mh||i===Sh||i===wh||i===bh||i===Th||i===Eh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===dh)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ph)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===mh)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===gh)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xh)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===_h)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===vh)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===yh)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Mh)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Sh)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wh)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===bh)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Th)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Eh)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ah||i===Rh||i===Ch)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ah)return o===Re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Rh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ch)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ph||i===Lh||i===Ih||i===Dh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ph)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Lh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ih)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Dh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Do?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const c2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,l2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class h2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new A0(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new jn({vertexShader:c2,fragmentShader:l2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ve(new gs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class u2 extends jr{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,m=null,v=null;const x=typeof XRWebGLBinding<"u",g=new h2,p={},d=e.getContextAttributes();let _=null,y=null;const M=[],b=[],T=new Wt;let E=null;const w=new Gn;w.viewport=new Me;const S=new Gn;S.viewport=new Me;const A=[w,S],R=new C1;let I=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let O=M[U];return O===void 0&&(O=new ul,M[U]=O),O.getTargetRaySpace()},this.getControllerGrip=function(U){let O=M[U];return O===void 0&&(O=new ul,M[U]=O),O.getGripSpace()},this.getHand=function(U){let O=M[U];return O===void 0&&(O=new ul,M[U]=O),O.getHandSpace()};function D(U){const O=b.indexOf(U.inputSource);if(O===-1)return;const j=M[O];j!==void 0&&(j.update(U.inputSource,U.frame,l||o),j.dispatchEvent({type:U.type,data:U.inputSource}))}function z(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",q);for(let U=0;U<M.length;U++){const O=b[U];O!==null&&(b[U]=null,M[U].disconnect(O))}I=null,P=null,g.reset();for(const U in p)delete p[U];t.setRenderTarget(_),m=null,u=null,f=null,s=null,y=null,G.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){a=U,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(U){l=U},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(U){if(s=U,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",z),s.addEventListener("inputsourceschange",q),d.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,st=null,pt=null;d.depth&&(pt=d.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=d.stencil?No:Uo,st=d.stencil?Do:ds);const Nt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Nt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new qi(u.textureWidth,u.textureHeight,{format:Nn,type:Pi,depthTexture:new vu(u.textureWidth,u.textureHeight,st,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:d.stencil,colorSpace:t.outputColorSpace,samples:d.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const j={antialias:d.antialias,alpha:!0,depth:d.depth,stencil:d.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,j),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new qi(m.framebufferWidth,m.framebufferHeight,{format:Nn,type:Pi,colorSpace:t.outputColorSpace,stencilBuffer:d.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),G.setContext(s),G.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function q(U){for(let O=0;O<U.removed.length;O++){const j=U.removed[O],st=b.indexOf(j);st>=0&&(b[st]=null,M[st].disconnect(j))}for(let O=0;O<U.added.length;O++){const j=U.added[O];let st=b.indexOf(j);if(st===-1){for(let Nt=0;Nt<M.length;Nt++)if(Nt>=b.length){b.push(j),st=Nt;break}else if(b[Nt]===null){b[Nt]=j,st=Nt;break}if(st===-1)break}const pt=M[st];pt&&pt.connect(j)}}const k=new N,$=new N;function H(U,O,j){k.setFromMatrixPosition(O.matrixWorld),$.setFromMatrixPosition(j.matrixWorld);const st=k.distanceTo($),pt=O.projectionMatrix.elements,Nt=j.projectionMatrix.elements,fe=pt[14]/(pt[10]-1),V=pt[14]/(pt[10]+1),yt=(pt[9]+1)/pt[5],Lt=(pt[9]-1)/pt[5],Pt=(pt[8]-1)/pt[0],mt=(Nt[8]+1)/Nt[0],ae=fe*Pt,ut=fe*mt,Ht=st/(-Pt+mt),me=Ht*-Pt;if(O.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(me),U.translateZ(Ht),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert(),pt[10]===-1)U.projectionMatrix.copy(O.projectionMatrix),U.projectionMatrixInverse.copy(O.projectionMatrixInverse);else{const we=fe+Ht,F=V+Ht,C=ae-me,Z=ut+(st-me),J=yt*V/F*we,lt=Lt*V/F*we;U.projectionMatrix.makePerspective(C,Z,J,lt,we,F),U.projectionMatrixInverse.copy(U.projectionMatrix).invert()}}function X(U,O){O===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(O.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(s===null)return;let O=U.near,j=U.far;g.texture!==null&&(g.depthNear>0&&(O=g.depthNear),g.depthFar>0&&(j=g.depthFar)),R.near=S.near=w.near=O,R.far=S.far=w.far=j,(I!==R.near||P!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),I=R.near,P=R.far),R.layers.mask=U.layers.mask|6,w.layers.mask=R.layers.mask&3,S.layers.mask=R.layers.mask&5;const st=U.parent,pt=R.cameras;X(R,st);for(let Nt=0;Nt<pt.length;Nt++)X(pt[Nt],st);pt.length===2?H(R,w,S):R.projectionMatrix.copy(w.projectionMatrix),nt(U,R,st)};function nt(U,O,j){j===null?U.matrix.copy(O.matrixWorld):(U.matrix.copy(j.matrixWorld),U.matrix.invert(),U.matrix.multiply(O.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(O.projectionMatrix),U.projectionMatrixInverse.copy(O.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=Fo*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(u===null&&m===null))return c},this.setFoveation=function(U){c=U,u!==null&&(u.fixedFoveation=U),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=U)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(R)},this.getCameraTexture=function(U){return p[U]};let et=null;function ht(U,O){if(h=O.getViewerPose(l||o),v=O,h!==null){const j=h.views;m!==null&&(t.setRenderTargetFramebuffer(y,m.framebuffer),t.setRenderTarget(y));let st=!1;j.length!==R.cameras.length&&(R.cameras.length=0,st=!0);for(let V=0;V<j.length;V++){const yt=j[V];let Lt=null;if(m!==null)Lt=m.getViewport(yt);else{const mt=f.getViewSubImage(u,yt);Lt=mt.viewport,V===0&&(t.setRenderTargetTextures(y,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(y))}let Pt=A[V];Pt===void 0&&(Pt=new Gn,Pt.layers.enable(V),Pt.viewport=new Me,A[V]=Pt),Pt.matrix.fromArray(yt.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(yt.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(Lt.x,Lt.y,Lt.width,Lt.height),V===0&&(R.matrix.copy(Pt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),st===!0&&R.cameras.push(Pt)}const pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=i.getBinding();const V=f.getDepthInformation(j[0]);V&&V.isValid&&V.texture&&g.init(V,s.renderState)}if(pt&&pt.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let V=0;V<j.length;V++){const yt=j[V].camera;if(yt){let Lt=p[yt];Lt||(Lt=new A0,p[yt]=Lt);const Pt=f.getCameraImage(yt);Lt.sourceTexture=Pt}}}}for(let j=0;j<M.length;j++){const st=b[j],pt=M[j];st!==null&&pt!==void 0&&pt.update(st,O,l||o)}et&&et(U,O),O.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:O}),v=null}const G=new C0;G.setAnimationLoop(ht),this.setAnimationLoop=function(U){et=U},this.dispose=function(){}}}const Es=new yi,f2=new Qt;function d2(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,M0(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,d,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&m(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),v(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,d,_):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===vn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===vn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const d=t.get(p),_=d.envMap,y=d.envMapRotation;_&&(g.envMap.value=_,Es.copy(y),Es.x*=-1,Es.y*=-1,Es.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Es.y*=-1,Es.z*=-1),g.envMapRotation.value.setFromMatrix4(f2.makeRotationFromEuler(Es)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,d,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*d,g.scale.value=_*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function m(g,p,d){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===vn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=d.texture,g.transmissionSamplerSize.value.set(d.width,d.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){const d=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(d.matrixWorld),g.nearDistance.value=d.shadow.camera.near,g.farDistance.value=d.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function p2(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(d,_){const y=_.program;i.uniformBlockBinding(d,y)}function l(d,_){let y=s[d.id];y===void 0&&(v(d),y=h(d),s[d.id]=y,d.addEventListener("dispose",g));const M=_.program;i.updateUBOMapping(d,M);const b=t.render.frame;r[d.id]!==b&&(u(d),r[d.id]=b)}function h(d){const _=f();d.__bindingPointIndex=_;const y=n.createBuffer(),M=d.__size,b=d.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,M,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,y),y}function f(){for(let d=0;d<a;d++)if(o.indexOf(d)===-1)return o.push(d),d;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(d){const _=s[d.id],y=d.uniforms,M=d.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let b=0,T=y.length;b<T;b++){const E=Array.isArray(y[b])?y[b]:[y[b]];for(let w=0,S=E.length;w<S;w++){const A=E[w];if(m(A,b,w,M)===!0){const R=A.__offset,I=Array.isArray(A.value)?A.value:[A.value];let P=0;for(let D=0;D<I.length;D++){const z=I[D],q=x(z);typeof z=="number"||typeof z=="boolean"?(A.__data[0]=z,n.bufferSubData(n.UNIFORM_BUFFER,R+P,A.__data)):z.isMatrix3?(A.__data[0]=z.elements[0],A.__data[1]=z.elements[1],A.__data[2]=z.elements[2],A.__data[3]=0,A.__data[4]=z.elements[3],A.__data[5]=z.elements[4],A.__data[6]=z.elements[5],A.__data[7]=0,A.__data[8]=z.elements[6],A.__data[9]=z.elements[7],A.__data[10]=z.elements[8],A.__data[11]=0):(z.toArray(A.__data,P),P+=q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,R,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(d,_,y,M){const b=d.value,T=_+"_"+y;if(M[T]===void 0)return typeof b=="number"||typeof b=="boolean"?M[T]=b:M[T]=b.clone(),!0;{const E=M[T];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return M[T]=b,!0}else if(E.equals(b)===!1)return E.copy(b),!0}return!1}function v(d){const _=d.uniforms;let y=0;const M=16;for(let T=0,E=_.length;T<E;T++){const w=Array.isArray(_[T])?_[T]:[_[T]];for(let S=0,A=w.length;S<A;S++){const R=w[S],I=Array.isArray(R.value)?R.value:[R.value];for(let P=0,D=I.length;P<D;P++){const z=I[P],q=x(z),k=y%M,$=k%q.boundary,H=k+$;y+=$,H!==0&&M-H<q.storage&&(y+=M-H),R.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=y,y+=q.storage}}}const b=y%M;return b>0&&(y+=M-b),d.__size=y,d.__cache={},this}function x(d){const _={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(_.boundary=4,_.storage=4):d.isVector2?(_.boundary=8,_.storage=8):d.isVector3||d.isColor?(_.boundary=16,_.storage=12):d.isVector4?(_.boundary=16,_.storage=16):d.isMatrix3?(_.boundary=48,_.storage=48):d.isMatrix4?(_.boundary=64,_.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),_}function g(d){const _=d.target;_.removeEventListener("dispose",g);const y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(const d in s)n.deleteBuffer(s[d]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class m2{constructor(t={}){const{canvas:e=Pm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const v=new Uint32Array(4),x=new Int32Array(4);let g=null,p=null;const d=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=us,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let M=!1;this._outputColorSpace=Un;let b=0,T=0,E=null,w=-1,S=null;const A=new Me,R=new Me;let I=null;const P=new Xt(0);let D=0,z=e.width,q=e.height,k=1,$=null,H=null;const X=new Me(0,0,z,q),nt=new Me(0,0,z,q);let et=!1;const ht=new Kr;let G=!1,U=!1;const O=new Qt,j=new N,st=new Me,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Nt=!1;function fe(){return E===null?k:1}let V=i;function yt(L,Y){return e.getContext(L,Y)}try{const L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${qo}`),e.addEventListener("webglcontextlost",_t,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",ft,!1),V===null){const Y="webgl2";if(V=yt(Y,L),V===null)throw yt(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let Lt,Pt,mt,ae,ut,Ht,me,we,F,C,Z,J,lt,it,zt,Mt,Bt,It,gt,Tt,Gt,Ot,wt,ne;function W(){Lt=new T_(V),Lt.init(),Ot=new a2(V,Lt),Pt=new __(V,Lt,t,Ot),mt=new r2(V,Lt),Pt.reversedDepthBuffer&&u&&mt.buffers.depth.setReversed(!0),ae=new R_(V),ut=new qv,Ht=new o2(V,Lt,mt,ut,Pt,Ot,ae),me=new y_(y),we=new b_(y),F=new U1(V),wt=new g_(V,F),C=new E_(V,F,ae,wt),Z=new P_(V,C,F,ae),gt=new C_(V,Pt,Ht),Mt=new v_(ut),J=new Xv(y,me,we,Lt,Pt,wt,Mt),lt=new d2(y,ut),it=new jv,zt=new t2(Lt),It=new m_(y,me,we,mt,Z,m,c),Bt=new i2(y,Z,Pt),ne=new p2(V,ae,Pt,mt),Tt=new x_(V,Lt,ae),Gt=new A_(V,Lt,ae),ae.programs=J.programs,y.capabilities=Pt,y.extensions=Lt,y.properties=ut,y.renderLists=it,y.shadowMap=Bt,y.state=mt,y.info=ae}W();const ct=new u2(y,V);this.xr=ct,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const L=Lt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=Lt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(L){L!==void 0&&(k=L,this.setSize(z,q,!1))},this.getSize=function(L){return L.set(z,q)},this.setSize=function(L,Y,Q=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=L,q=Y,e.width=Math.floor(L*k),e.height=Math.floor(Y*k),Q===!0&&(e.style.width=L+"px",e.style.height=Y+"px"),this.setViewport(0,0,L,Y)},this.getDrawingBufferSize=function(L){return L.set(z*k,q*k).floor()},this.setDrawingBufferSize=function(L,Y,Q){z=L,q=Y,k=Q,e.width=Math.floor(L*Q),e.height=Math.floor(Y*Q),this.setViewport(0,0,L,Y)},this.getCurrentViewport=function(L){return L.copy(A)},this.getViewport=function(L){return L.copy(X)},this.setViewport=function(L,Y,Q,tt){L.isVector4?X.set(L.x,L.y,L.z,L.w):X.set(L,Y,Q,tt),mt.viewport(A.copy(X).multiplyScalar(k).round())},this.getScissor=function(L){return L.copy(nt)},this.setScissor=function(L,Y,Q,tt){L.isVector4?nt.set(L.x,L.y,L.z,L.w):nt.set(L,Y,Q,tt),mt.scissor(R.copy(nt).multiplyScalar(k).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(L){mt.setScissorTest(et=L)},this.setOpaqueSort=function(L){$=L},this.setTransparentSort=function(L){H=L},this.getClearColor=function(L){return L.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(L=!0,Y=!0,Q=!0){let tt=0;if(L){let K=!1;if(E!==null){const vt=E.texture.format;K=vt===fu||vt===uu||vt===Cc}if(K){const vt=E.texture.type,At=vt===Pi||vt===ds||vt===Io||vt===Do||vt===cu||vt===lu,kt=It.getClearColor(),Ut=It.getClearAlpha(),Jt=kt.r,te=kt.g,qt=kt.b;At?(v[0]=Jt,v[1]=te,v[2]=qt,v[3]=Ut,V.clearBufferuiv(V.COLOR,0,v)):(x[0]=Jt,x[1]=te,x[2]=qt,x[3]=Ut,V.clearBufferiv(V.COLOR,0,x))}else tt|=V.COLOR_BUFFER_BIT}Y&&(tt|=V.DEPTH_BUFFER_BIT),Q&&(tt|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),It.dispose(),it.dispose(),zt.dispose(),ut.dispose(),me.dispose(),we.dispose(),Z.dispose(),wt.dispose(),ne.dispose(),J.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Yn),ct.removeEventListener("sessionend",Ko),xs.stop()};function _t(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Et(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const L=ae.autoReset,Y=Bt.enabled,Q=Bt.autoUpdate,tt=Bt.needsUpdate,K=Bt.type;W(),ae.autoReset=L,Bt.enabled=Y,Bt.autoUpdate=Q,Bt.needsUpdate=tt,Bt.type=K}function ft(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function at(L){const Y=L.target;Y.removeEventListener("dispose",at),Ft(Y)}function Ft(L){ie(L),ut.remove(L)}function ie(L){const Y=ut.get(L).programs;Y!==void 0&&(Y.forEach(function(Q){J.releaseProgram(Q)}),L.isShaderMaterial&&J.releaseShaderCache(L))}this.renderBufferDirect=function(L,Y,Q,tt,K,vt){Y===null&&(Y=pt);const At=K.isMesh&&K.matrixWorld.determinant()<0,kt=_p(L,Y,Q,tt,K);mt.setMaterial(tt,At);let Ut=Q.index,Jt=1;if(tt.wireframe===!0){if(Ut=C.getWireframeAttribute(Q),Ut===void 0)return;Jt=2}const te=Q.drawRange,qt=Q.attributes.position;let he=te.start*Jt,Ae=(te.start+te.count)*Jt;vt!==null&&(he=Math.max(he,vt.start*Jt),Ae=Math.min(Ae,(vt.start+vt.count)*Jt)),Ut!==null?(he=Math.max(he,0),Ae=Math.min(Ae,Ut.count)):qt!=null&&(he=Math.max(he,0),Ae=Math.min(Ae,qt.count));const Ve=Ae-he;if(Ve<0||Ve===1/0)return;wt.setup(K,tt,kt,Q,Ut);let Ne,Ce=Tt;if(Ut!==null&&(Ne=F.get(Ut),Ce=Gt,Ce.setIndex(Ne)),K.isMesh)tt.wireframe===!0?(mt.setLineWidth(tt.wireframeLinewidth*fe()),Ce.setMode(V.LINES)):Ce.setMode(V.TRIANGLES);else if(K.isLine){let Yt=tt.linewidth;Yt===void 0&&(Yt=1),mt.setLineWidth(Yt*fe()),K.isLineSegments?Ce.setMode(V.LINES):K.isLineLoop?Ce.setMode(V.LINE_LOOP):Ce.setMode(V.LINE_STRIP)}else K.isPoints?Ce.setMode(V.POINTS):K.isSprite&&Ce.setMode(V.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Bo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ce.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(Lt.get("WEBGL_multi_draw"))Ce.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const Yt=K._multiDrawStarts,ze=K._multiDrawCounts,ye=K._multiDrawCount,Bn=Ut?F.get(Ut).bytesPerElement:1,Ks=ut.get(tt).currentProgram.getUniforms();for(let kn=0;kn<ye;kn++)Ks.setValue(V,"_gl_DrawID",kn),Ce.render(Yt[kn]/Bn,ze[kn])}else if(K.isInstancedMesh)Ce.renderInstances(he,Ve,K.count);else if(Q.isInstancedBufferGeometry){const Yt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,ze=Math.min(Q.instanceCount,Yt);Ce.renderInstances(he,Ve,ze)}else Ce.render(he,Ve)};function Te(L,Y,Q){L.transparent===!0&&L.side===_n&&L.forceSinglePass===!1?(L.side=vn,L.needsUpdate=!0,Jo(L,Y,Q),L.side=vi,L.needsUpdate=!0,Jo(L,Y,Q),L.side=_n):Jo(L,Y,Q)}this.compile=function(L,Y,Q=null){Q===null&&(Q=L),p=zt.get(Q),p.init(Y),_.push(p),Q.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),L!==Q&&L.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),p.setupLights();const tt=new Set;return L.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const vt=K.material;if(vt)if(Array.isArray(vt))for(let At=0;At<vt.length;At++){const kt=vt[At];Te(kt,Q,K),tt.add(kt)}else Te(vt,Q,K),tt.add(vt)}),p=_.pop(),tt},this.compileAsync=function(L,Y,Q=null){const tt=this.compile(L,Y,Q);return new Promise(K=>{function vt(){if(tt.forEach(function(At){ut.get(At).currentProgram.isReady()&&tt.delete(At)}),tt.size===0){K(L);return}setTimeout(vt,10)}Lt.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let pe=null;function li(L){pe&&pe(L)}function Yn(){xs.stop()}function Ko(){xs.start()}const xs=new C0;xs.setAnimationLoop(li),typeof self<"u"&&xs.setContext(self),this.setAnimationLoop=function(L){pe=L,ct.setAnimationLoop(L),L===null?xs.stop():xs.start()},ct.addEventListener("sessionstart",Yn),ct.addEventListener("sessionend",Ko),this.render=function(L,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(Y),Y=ct.getCamera()),L.isScene===!0&&L.onBeforeRender(y,L,Y,E),p=zt.get(L,_.length),p.init(Y),_.push(p),O.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),ht.setFromProjectionMatrix(O,gi,Y.reversedDepth),U=this.localClippingEnabled,G=Mt.init(this.clippingPlanes,U),g=it.get(L,d.length),g.init(),d.push(g),ct.enabled===!0&&ct.isPresenting===!0){const vt=y.xr.getDepthSensingMesh();vt!==null&&Hc(vt,Y,-1/0,y.sortObjects)}Hc(L,Y,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort($,H),Nt=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,Nt&&It.addToRenderList(g,L),this.info.render.frame++,G===!0&&Mt.beginShadows();const Q=p.state.shadowsArray;Bt.render(Q,L,Y),G===!0&&Mt.endShadows(),this.info.autoReset===!0&&this.info.reset();const tt=g.opaque,K=g.transmissive;if(p.setupLights(),Y.isArrayCamera){const vt=Y.cameras;if(K.length>0)for(let At=0,kt=vt.length;At<kt;At++){const Ut=vt[At];$u(tt,K,L,Ut)}Nt&&It.render(L);for(let At=0,kt=vt.length;At<kt;At++){const Ut=vt[At];qu(g,L,Ut,Ut.viewport)}}else K.length>0&&$u(tt,K,L,Y),Nt&&It.render(L),qu(g,L,Y);E!==null&&T===0&&(Ht.updateMultisampleRenderTarget(E),Ht.updateRenderTargetMipmap(E)),L.isScene===!0&&L.onAfterRender(y,L,Y),wt.resetDefaultState(),w=-1,S=null,_.pop(),_.length>0?(p=_[_.length-1],G===!0&&Mt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,d.pop(),d.length>0?g=d[d.length-1]:g=null};function Hc(L,Y,Q,tt){if(L.visible===!1)return;if(L.layers.test(Y.layers)){if(L.isGroup)Q=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(Y);else if(L.isLight)p.pushLight(L),L.castShadow&&p.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||ht.intersectsSprite(L)){tt&&st.setFromMatrixPosition(L.matrixWorld).applyMatrix4(O);const At=Z.update(L),kt=L.material;kt.visible&&g.push(L,At,kt,Q,st.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||ht.intersectsObject(L))){const At=Z.update(L),kt=L.material;if(tt&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),st.copy(L.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),st.copy(At.boundingSphere.center)),st.applyMatrix4(L.matrixWorld).applyMatrix4(O)),Array.isArray(kt)){const Ut=At.groups;for(let Jt=0,te=Ut.length;Jt<te;Jt++){const qt=Ut[Jt],he=kt[qt.materialIndex];he&&he.visible&&g.push(L,At,he,Q,st.z,qt)}}else kt.visible&&g.push(L,At,kt,Q,st.z,null)}}const vt=L.children;for(let At=0,kt=vt.length;At<kt;At++)Hc(vt[At],Y,Q,tt)}function qu(L,Y,Q,tt){const K=L.opaque,vt=L.transmissive,At=L.transparent;p.setupLightsView(Q),G===!0&&Mt.setGlobalState(y.clippingPlanes,Q),tt&&mt.viewport(A.copy(tt)),K.length>0&&Zo(K,Y,Q),vt.length>0&&Zo(vt,Y,Q),At.length>0&&Zo(At,Y,Q),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function $u(L,Y,Q,tt){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[tt.id]===void 0&&(p.state.transmissionRenderTarget[tt.id]=new qi(1,1,{generateMipmaps:!0,type:Lt.has("EXT_color_buffer_half_float")||Lt.has("EXT_color_buffer_float")?$r:Pi,minFilter:as,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ge.workingColorSpace}));const vt=p.state.transmissionRenderTarget[tt.id],At=tt.viewport||A;vt.setSize(At.z*y.transmissionResolutionScale,At.w*y.transmissionResolutionScale);const kt=y.getRenderTarget(),Ut=y.getActiveCubeFace(),Jt=y.getActiveMipmapLevel();y.setRenderTarget(vt),y.getClearColor(P),D=y.getClearAlpha(),D<1&&y.setClearColor(16777215,.5),y.clear(),Nt&&It.render(Q);const te=y.toneMapping;y.toneMapping=us;const qt=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),p.setupLightsView(tt),G===!0&&Mt.setGlobalState(y.clippingPlanes,tt),Zo(L,Q,tt),Ht.updateMultisampleRenderTarget(vt),Ht.updateRenderTargetMipmap(vt),Lt.has("WEBGL_multisampled_render_to_texture")===!1){let he=!1;for(let Ae=0,Ve=Y.length;Ae<Ve;Ae++){const Ne=Y[Ae],Ce=Ne.object,Yt=Ne.geometry,ze=Ne.material,ye=Ne.group;if(ze.side===_n&&Ce.layers.test(tt.layers)){const Bn=ze.side;ze.side=vn,ze.needsUpdate=!0,ju(Ce,Q,tt,Yt,ze,ye),ze.side=Bn,ze.needsUpdate=!0,he=!0}}he===!0&&(Ht.updateMultisampleRenderTarget(vt),Ht.updateRenderTargetMipmap(vt))}y.setRenderTarget(kt,Ut,Jt),y.setClearColor(P,D),qt!==void 0&&(tt.viewport=qt),y.toneMapping=te}function Zo(L,Y,Q){const tt=Y.isScene===!0?Y.overrideMaterial:null;for(let K=0,vt=L.length;K<vt;K++){const At=L[K],kt=At.object,Ut=At.geometry,Jt=At.group;let te=At.material;te.allowOverride===!0&&tt!==null&&(te=tt),kt.layers.test(Q.layers)&&ju(kt,Y,Q,Ut,te,Jt)}}function ju(L,Y,Q,tt,K,vt){L.onBeforeRender(y,Y,Q,tt,K,vt),L.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),K.onBeforeRender(y,Y,Q,tt,L,vt),K.transparent===!0&&K.side===_n&&K.forceSinglePass===!1?(K.side=vn,K.needsUpdate=!0,y.renderBufferDirect(Q,Y,tt,K,L,vt),K.side=vi,K.needsUpdate=!0,y.renderBufferDirect(Q,Y,tt,K,L,vt),K.side=_n):y.renderBufferDirect(Q,Y,tt,K,L,vt),L.onAfterRender(y,Y,Q,tt,K,vt)}function Jo(L,Y,Q){Y.isScene!==!0&&(Y=pt);const tt=ut.get(L),K=p.state.lights,vt=p.state.shadowsArray,At=K.state.version,kt=J.getParameters(L,K.state,vt,Y,Q),Ut=J.getProgramCacheKey(kt);let Jt=tt.programs;tt.environment=L.isMeshStandardMaterial?Y.environment:null,tt.fog=Y.fog,tt.envMap=(L.isMeshStandardMaterial?we:me).get(L.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&L.envMap===null?Y.environmentRotation:L.envMapRotation,Jt===void 0&&(L.addEventListener("dispose",at),Jt=new Map,tt.programs=Jt);let te=Jt.get(Ut);if(te!==void 0){if(tt.currentProgram===te&&tt.lightsStateVersion===At)return Ku(L,kt),te}else kt.uniforms=J.getUniforms(L),L.onBeforeCompile(kt,y),te=J.acquireProgram(kt,Ut),Jt.set(Ut,te),tt.uniforms=kt.uniforms;const qt=tt.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(qt.clippingPlanes=Mt.uniform),Ku(L,kt),tt.needsLights=yp(L),tt.lightsStateVersion=At,tt.needsLights&&(qt.ambientLightColor.value=K.state.ambient,qt.lightProbe.value=K.state.probe,qt.directionalLights.value=K.state.directional,qt.directionalLightShadows.value=K.state.directionalShadow,qt.spotLights.value=K.state.spot,qt.spotLightShadows.value=K.state.spotShadow,qt.rectAreaLights.value=K.state.rectArea,qt.ltc_1.value=K.state.rectAreaLTC1,qt.ltc_2.value=K.state.rectAreaLTC2,qt.pointLights.value=K.state.point,qt.pointLightShadows.value=K.state.pointShadow,qt.hemisphereLights.value=K.state.hemi,qt.directionalShadowMap.value=K.state.directionalShadowMap,qt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,qt.spotShadowMap.value=K.state.spotShadowMap,qt.spotLightMatrix.value=K.state.spotLightMatrix,qt.spotLightMap.value=K.state.spotLightMap,qt.pointShadowMap.value=K.state.pointShadowMap,qt.pointShadowMatrix.value=K.state.pointShadowMatrix),tt.currentProgram=te,tt.uniformsList=null,te}function Yu(L){if(L.uniformsList===null){const Y=L.currentProgram.getUniforms();L.uniformsList=Ja.seqWithValue(Y.seq,L.uniforms)}return L.uniformsList}function Ku(L,Y){const Q=ut.get(L);Q.outputColorSpace=Y.outputColorSpace,Q.batching=Y.batching,Q.batchingColor=Y.batchingColor,Q.instancing=Y.instancing,Q.instancingColor=Y.instancingColor,Q.instancingMorph=Y.instancingMorph,Q.skinning=Y.skinning,Q.morphTargets=Y.morphTargets,Q.morphNormals=Y.morphNormals,Q.morphColors=Y.morphColors,Q.morphTargetsCount=Y.morphTargetsCount,Q.numClippingPlanes=Y.numClippingPlanes,Q.numIntersection=Y.numClipIntersection,Q.vertexAlphas=Y.vertexAlphas,Q.vertexTangents=Y.vertexTangents,Q.toneMapping=Y.toneMapping}function _p(L,Y,Q,tt,K){Y.isScene!==!0&&(Y=pt),Ht.resetTextureUnits();const vt=Y.fog,At=tt.isMeshStandardMaterial?Y.environment:null,kt=E===null?y.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Or,Ut=(tt.isMeshStandardMaterial?we:me).get(tt.envMap||At),Jt=tt.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,te=!!Q.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),qt=!!Q.morphAttributes.position,he=!!Q.morphAttributes.normal,Ae=!!Q.morphAttributes.color;let Ve=us;tt.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Ve=y.toneMapping);const Ne=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Ce=Ne!==void 0?Ne.length:0,Yt=ut.get(tt),ze=p.state.lights;if(G===!0&&(U===!0||L!==S)){const Mn=L===S&&tt.id===w;Mt.setState(tt,L,Mn)}let ye=!1;tt.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==ze.state.version||Yt.outputColorSpace!==kt||K.isBatchedMesh&&Yt.batching===!1||!K.isBatchedMesh&&Yt.batching===!0||K.isBatchedMesh&&Yt.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Yt.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Yt.instancing===!1||!K.isInstancedMesh&&Yt.instancing===!0||K.isSkinnedMesh&&Yt.skinning===!1||!K.isSkinnedMesh&&Yt.skinning===!0||K.isInstancedMesh&&Yt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Yt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Yt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Yt.instancingMorph===!1&&K.morphTexture!==null||Yt.envMap!==Ut||tt.fog===!0&&Yt.fog!==vt||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==Mt.numPlanes||Yt.numIntersection!==Mt.numIntersection)||Yt.vertexAlphas!==Jt||Yt.vertexTangents!==te||Yt.morphTargets!==qt||Yt.morphNormals!==he||Yt.morphColors!==Ae||Yt.toneMapping!==Ve||Yt.morphTargetsCount!==Ce)&&(ye=!0):(ye=!0,Yt.__version=tt.version);let Bn=Yt.currentProgram;ye===!0&&(Bn=Jo(tt,Y,K));let Ks=!1,kn=!1,Qr=!1;const Oe=Bn.getUniforms(),Kn=Yt.uniforms;if(mt.useProgram(Bn.program)&&(Ks=!0,kn=!0,Qr=!0),tt.id!==w&&(w=tt.id,kn=!0),Ks||S!==L){mt.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Oe.setValue(V,"projectionMatrix",L.projectionMatrix),Oe.setValue(V,"viewMatrix",L.matrixWorldInverse);const Pn=Oe.map.cameraPosition;Pn!==void 0&&Pn.setValue(V,j.setFromMatrixPosition(L.matrixWorld)),Pt.logarithmicDepthBuffer&&Oe.setValue(V,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Oe.setValue(V,"isOrthographic",L.isOrthographicCamera===!0),S!==L&&(S=L,kn=!0,Qr=!0)}if(K.isSkinnedMesh){Oe.setOptional(V,K,"bindMatrix"),Oe.setOptional(V,K,"bindMatrixInverse");const Mn=K.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),Oe.setValue(V,"boneTexture",Mn.boneTexture,Ht))}K.isBatchedMesh&&(Oe.setOptional(V,K,"batchingTexture"),Oe.setValue(V,"batchingTexture",K._matricesTexture,Ht),Oe.setOptional(V,K,"batchingIdTexture"),Oe.setValue(V,"batchingIdTexture",K._indirectTexture,Ht),Oe.setOptional(V,K,"batchingColorTexture"),K._colorsTexture!==null&&Oe.setValue(V,"batchingColorTexture",K._colorsTexture,Ht));const Zn=Q.morphAttributes;if((Zn.position!==void 0||Zn.normal!==void 0||Zn.color!==void 0)&&gt.update(K,Q,Bn),(kn||Yt.receiveShadow!==K.receiveShadow)&&(Yt.receiveShadow=K.receiveShadow,Oe.setValue(V,"receiveShadow",K.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(Kn.envMap.value=Ut,Kn.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&Y.environment!==null&&(Kn.envMapIntensity.value=Y.environmentIntensity),kn&&(Oe.setValue(V,"toneMappingExposure",y.toneMappingExposure),Yt.needsLights&&vp(Kn,Qr),vt&&tt.fog===!0&&lt.refreshFogUniforms(Kn,vt),lt.refreshMaterialUniforms(Kn,tt,k,q,p.state.transmissionRenderTarget[L.id]),Ja.upload(V,Yu(Yt),Kn,Ht)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(Ja.upload(V,Yu(Yt),Kn,Ht),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Oe.setValue(V,"center",K.center),Oe.setValue(V,"modelViewMatrix",K.modelViewMatrix),Oe.setValue(V,"normalMatrix",K.normalMatrix),Oe.setValue(V,"modelMatrix",K.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){const Mn=tt.uniformsGroups;for(let Pn=0,Gc=Mn.length;Pn<Gc;Pn++){const _s=Mn[Pn];ne.update(_s,Bn),ne.bind(_s,Bn)}}return Bn}function vp(L,Y){L.ambientLightColor.needsUpdate=Y,L.lightProbe.needsUpdate=Y,L.directionalLights.needsUpdate=Y,L.directionalLightShadows.needsUpdate=Y,L.pointLights.needsUpdate=Y,L.pointLightShadows.needsUpdate=Y,L.spotLights.needsUpdate=Y,L.spotLightShadows.needsUpdate=Y,L.rectAreaLights.needsUpdate=Y,L.hemisphereLights.needsUpdate=Y}function yp(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(L,Y,Q){const tt=ut.get(L);tt.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),ut.get(L.texture).__webglTexture=Y,ut.get(L.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:Q,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,Y){const Q=ut.get(L);Q.__webglFramebuffer=Y,Q.__useDefaultFramebuffer=Y===void 0};const Mp=V.createFramebuffer();this.setRenderTarget=function(L,Y=0,Q=0){E=L,b=Y,T=Q;let tt=!0,K=null,vt=!1,At=!1;if(L){const Ut=ut.get(L);if(Ut.__useDefaultFramebuffer!==void 0)mt.bindFramebuffer(V.FRAMEBUFFER,null),tt=!1;else if(Ut.__webglFramebuffer===void 0)Ht.setupRenderTarget(L);else if(Ut.__hasExternalTextures)Ht.rebindTextures(L,ut.get(L.texture).__webglTexture,ut.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const qt=L.depthTexture;if(Ut.__boundDepthTexture!==qt){if(qt!==null&&ut.has(qt)&&(L.width!==qt.image.width||L.height!==qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(L)}}const Jt=L.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(At=!0);const te=ut.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(te[Y])?K=te[Y][Q]:K=te[Y],vt=!0):L.samples>0&&Ht.useMultisampledRTT(L)===!1?K=ut.get(L).__webglMultisampledFramebuffer:Array.isArray(te)?K=te[Q]:K=te,A.copy(L.viewport),R.copy(L.scissor),I=L.scissorTest}else A.copy(X).multiplyScalar(k).floor(),R.copy(nt).multiplyScalar(k).floor(),I=et;if(Q!==0&&(K=Mp),mt.bindFramebuffer(V.FRAMEBUFFER,K)&&tt&&mt.drawBuffers(L,K),mt.viewport(A),mt.scissor(R),mt.setScissorTest(I),vt){const Ut=ut.get(L.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ut.__webglTexture,Q)}else if(At){const Ut=Y;for(let Jt=0;Jt<L.textures.length;Jt++){const te=ut.get(L.textures[Jt]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Jt,te.__webglTexture,Q,Ut)}}else if(L!==null&&Q!==0){const Ut=ut.get(L.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ut.__webglTexture,Q)}w=-1},this.readRenderTargetPixels=function(L,Y,Q,tt,K,vt,At,kt=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=ut.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&At!==void 0&&(Ut=Ut[At]),Ut){mt.bindFramebuffer(V.FRAMEBUFFER,Ut);try{const Jt=L.textures[kt],te=Jt.format,qt=Jt.type;if(!Pt.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pt.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=L.width-tt&&Q>=0&&Q<=L.height-K&&(L.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+kt),V.readPixels(Y,Q,tt,K,Ot.convert(te),Ot.convert(qt),vt))}finally{const Jt=E!==null?ut.get(E).__webglFramebuffer:null;mt.bindFramebuffer(V.FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(L,Y,Q,tt,K,vt,At,kt=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=ut.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&At!==void 0&&(Ut=Ut[At]),Ut)if(Y>=0&&Y<=L.width-tt&&Q>=0&&Q<=L.height-K){mt.bindFramebuffer(V.FRAMEBUFFER,Ut);const Jt=L.textures[kt],te=Jt.format,qt=Jt.type;if(!Pt.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pt.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const he=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,he),V.bufferData(V.PIXEL_PACK_BUFFER,vt.byteLength,V.STREAM_READ),L.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+kt),V.readPixels(Y,Q,tt,K,Ot.convert(te),Ot.convert(qt),0);const Ae=E!==null?ut.get(E).__webglFramebuffer:null;mt.bindFramebuffer(V.FRAMEBUFFER,Ae);const Ve=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Lm(V,Ve,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,he),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,vt),V.deleteBuffer(he),V.deleteSync(Ve),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,Y=null,Q=0){const tt=Math.pow(2,-Q),K=Math.floor(L.image.width*tt),vt=Math.floor(L.image.height*tt),At=Y!==null?Y.x:0,kt=Y!==null?Y.y:0;Ht.setTexture2D(L,0),V.copyTexSubImage2D(V.TEXTURE_2D,Q,0,0,At,kt,K,vt),mt.unbindTexture()};const Sp=V.createFramebuffer(),wp=V.createFramebuffer();this.copyTextureToTexture=function(L,Y,Q=null,tt=null,K=0,vt=null){vt===null&&(K!==0?(Bo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),vt=K,K=0):vt=0);let At,kt,Ut,Jt,te,qt,he,Ae,Ve;const Ne=L.isCompressedTexture?L.mipmaps[vt]:L.image;if(Q!==null)At=Q.max.x-Q.min.x,kt=Q.max.y-Q.min.y,Ut=Q.isBox3?Q.max.z-Q.min.z:1,Jt=Q.min.x,te=Q.min.y,qt=Q.isBox3?Q.min.z:0;else{const Zn=Math.pow(2,-K);At=Math.floor(Ne.width*Zn),kt=Math.floor(Ne.height*Zn),L.isDataArrayTexture?Ut=Ne.depth:L.isData3DTexture?Ut=Math.floor(Ne.depth*Zn):Ut=1,Jt=0,te=0,qt=0}tt!==null?(he=tt.x,Ae=tt.y,Ve=tt.z):(he=0,Ae=0,Ve=0);const Ce=Ot.convert(Y.format),Yt=Ot.convert(Y.type);let ze;Y.isData3DTexture?(Ht.setTexture3D(Y,0),ze=V.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(Ht.setTexture2DArray(Y,0),ze=V.TEXTURE_2D_ARRAY):(Ht.setTexture2D(Y,0),ze=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,Y.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,Y.unpackAlignment);const ye=V.getParameter(V.UNPACK_ROW_LENGTH),Bn=V.getParameter(V.UNPACK_IMAGE_HEIGHT),Ks=V.getParameter(V.UNPACK_SKIP_PIXELS),kn=V.getParameter(V.UNPACK_SKIP_ROWS),Qr=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,Ne.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ne.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Jt),V.pixelStorei(V.UNPACK_SKIP_ROWS,te),V.pixelStorei(V.UNPACK_SKIP_IMAGES,qt);const Oe=L.isDataArrayTexture||L.isData3DTexture,Kn=Y.isDataArrayTexture||Y.isData3DTexture;if(L.isDepthTexture){const Zn=ut.get(L),Mn=ut.get(Y),Pn=ut.get(Zn.__renderTarget),Gc=ut.get(Mn.__renderTarget);mt.bindFramebuffer(V.READ_FRAMEBUFFER,Pn.__webglFramebuffer),mt.bindFramebuffer(V.DRAW_FRAMEBUFFER,Gc.__webglFramebuffer);for(let _s=0;_s<Ut;_s++)Oe&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ut.get(L).__webglTexture,K,qt+_s),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ut.get(Y).__webglTexture,vt,Ve+_s)),V.blitFramebuffer(Jt,te,At,kt,he,Ae,At,kt,V.DEPTH_BUFFER_BIT,V.NEAREST);mt.bindFramebuffer(V.READ_FRAMEBUFFER,null),mt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(K!==0||L.isRenderTargetTexture||ut.has(L)){const Zn=ut.get(L),Mn=ut.get(Y);mt.bindFramebuffer(V.READ_FRAMEBUFFER,Sp),mt.bindFramebuffer(V.DRAW_FRAMEBUFFER,wp);for(let Pn=0;Pn<Ut;Pn++)Oe?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Zn.__webglTexture,K,qt+Pn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Zn.__webglTexture,K),Kn?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Mn.__webglTexture,vt,Ve+Pn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Mn.__webglTexture,vt),K!==0?V.blitFramebuffer(Jt,te,At,kt,he,Ae,At,kt,V.COLOR_BUFFER_BIT,V.NEAREST):Kn?V.copyTexSubImage3D(ze,vt,he,Ae,Ve+Pn,Jt,te,At,kt):V.copyTexSubImage2D(ze,vt,he,Ae,Jt,te,At,kt);mt.bindFramebuffer(V.READ_FRAMEBUFFER,null),mt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Kn?L.isDataTexture||L.isData3DTexture?V.texSubImage3D(ze,vt,he,Ae,Ve,At,kt,Ut,Ce,Yt,Ne.data):Y.isCompressedArrayTexture?V.compressedTexSubImage3D(ze,vt,he,Ae,Ve,At,kt,Ut,Ce,Ne.data):V.texSubImage3D(ze,vt,he,Ae,Ve,At,kt,Ut,Ce,Yt,Ne):L.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,vt,he,Ae,At,kt,Ce,Yt,Ne.data):L.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,vt,he,Ae,Ne.width,Ne.height,Ce,Ne.data):V.texSubImage2D(V.TEXTURE_2D,vt,he,Ae,At,kt,Ce,Yt,Ne);V.pixelStorei(V.UNPACK_ROW_LENGTH,ye),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Bn),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Ks),V.pixelStorei(V.UNPACK_SKIP_ROWS,kn),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Qr),vt===0&&Y.generateMipmaps&&V.generateMipmap(ze),mt.unbindTexture()},this.initRenderTarget=function(L){ut.get(L).__webglFramebuffer===void 0&&Ht.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?Ht.setTextureCube(L,0):L.isData3DTexture?Ht.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?Ht.setTexture2DArray(L,0):Ht.setTexture2D(L,0),mt.unbindTexture()},this.resetState=function(){b=0,T=0,E=null,mt.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}}const hd=[[[0,0],[0,205],[77,274],[234,270],[297,335],[423,322],[458,175],[365,120],[248,121],[216,16],[300,-40],[485,-37],[502,-162],[414,-216],[270,-172],[100,-216],[2,-143]],[[0,0],[-45,167],[31,267],[170,204],[267,248],[326,374],[464,349],[515,224],[396,93],[480,-47],[395,-168],[292,-95],[229,36],[105,3],[66,-132],[-52,-125]],[[0,0],[30,115],[-3,249],[101,337],[238,287],[212,149],[283,81],[346,208],[467,211],[533,59],[405,-57],[296,-195],[171,-199],[125,-94],[55,-123],[-44,-118]],[[0,0],[0,141],[96,213],[262,196],[302,282],[179,345],[197,429],[377,411],[460,262],[406,133],[320,25],[445,-70],[352,-149],[235,-104],[189,16],[114,29],[92,-151],[-14,-166]],[[0,0],[0,160],[0,290],[104,357],[286,314],[464,373],[563,221],[436,95],[522,-43],[396,-182],[228,-164],[239,3],[137,74],[95,-97],[-17,-130]],[[0,0],[0,173],[83,261],[202,258],[289,158],[424,240],[518,187],[530,33],[388,-43],[305,33],[222,-1],[249,-148],[107,-216],[-19,-138]],[[0,0],[6,172],[96,247],[223,244],[249,370],[378,430],[527,309],[414,218],[327,116],[466,21],[391,-72],[242,24],[165,-41],[213,-195],[96,-239],[-30,-152]],[[0,0],[0,226],[102,298],[189,195],[124,103],[184,18],[290,93],[327,273],[478,280],[543,138],[483,4],[510,-123],[399,-215],[264,-125],[114,-199],[-13,-130]],[[0,0],[-67,167],[42,254],[163,274],[224,329],[366,286],[315,144],[429,85],[563,141],[535,-23],[381,-116],[244,-69],[182,58],[71,57],[91,-138],[-27,-167]],[[0,0],[10,238],[156,320],[252,188],[424,251],[504,138],[385,37],[513,-122],[396,-220],[245,-149],[275,13],[156,65],[132,-108],[6,-169]]],Ee=18.7,Je=Ee/2,Qa=15.4,Jr=n=>n===1?.115:.705,Dc=n=>n===1?.22:.815,Cu=(n,t)=>(Dc(t)-Jr(t))*(n===4?.07:.145);function ud(n,t){const e=Jr(t),i=Dc(t),s=Cu(n,t);let r=0,o=1;for(let l=0;l<36;l++){const h=(r+o)*.5;Pu(n,h)<Ee?r=h:o=h}const a=Math.asin(Math.sqrt((r+o)*.5))/(Math.PI*(n===4?2.45:1)),c=(i-e-s)*a;return[e,e+s,e+s+c,i-c,i]}const En=n=>n>=.115&&n<.22?1:n>=.705&&n<.815?2:0,Ri=(n,t)=>(n+t)%2?1:-1,Pu=(n,t)=>(22+n%3*3)*t+(Ee-17)*t*t*t,rn=(n,t,e)=>{const i=Jr(e),s=Dc(e),r=Cu(n,e),o=rt((t-i-r)/(s-i-r),0,1);return(Je+Pu(n,Math.sin(Math.min(.5,Math.min(o,1-o)*(n===4?2.45:1))*Math.PI)**2))*Ri(n,e)};function ni(n,t){return t.x+(t.branch?rn(n.id,Dt(t.s,n.L)/n.L,t.branch):0)}function zo(n,t,e){if(t.branch===e.branch)return!0;if(t.branch&&e.branch)return!1;const i=t.branch?t:e;return Math.abs(rn(n.id,Dt(i.s,n.L)/n.L,i.branch))<Ee+Je}function Oo(n,t,e){return t.branch===e.branch?t.x-e.x:ni(n,t)-ni(n,e)}function Oh(n,t,e){const i=rt((Math.abs(rn(n,t,e))-Ee-Je)/(Pu(n,1)-Ee),0,1);return i*i*(3-2*i)*(e===1?4.8:-3.6)}function Hs(n,t,e,i){const s=.38+xi(n),r=t>=s&&t<s+.038,o=r||t>.655&&t<.68||n===1&&t>.26&&t<.34||e===2&&Math.abs(rn(n,t,e))>Ee+Je;return{half:e?Je:r?Qa:Ee,center:r?Ir(n,t,i):0,open:o,deck:r}}const xi=n=>n===1?.108:n===4?.069:.078,g2=n=>n>0?12:6,U0=n=>[.564*n,.588*n],pi=(n,t)=>t>.392&&t<.38+xi(n);function Ir(n,t,e){const i=.38+xi(n);return t>=i&&t<i+.038?Math.sin(e*1.5+n)*4*Math.sin(Math.PI*rt((i+.038-t)/.014,0,1)/2)**2:0}function Lu(n,t,e){return n===9&&t>.535&&t<.635?Math.sin((t-.535)*Math.PI*10)**2*Math.sin(e*1.5)*7:0}const Ei=21,An=[.38,.647,.882];function Dr(n,t){for(let e=0;e<3;e++){const i=(An[e]-n)*t;if(i>=-1e-8&&i<Ei){const s=rt(1-i/Ei,0,1);return(e?2.9:4.3)*s*s*s*(4.2+s*(-4.85+1.65*s))}}return 0}function De(n,t,e,i=0){return n===10||i?0:Dr(t,e)}function Uc(n,t){return n===6&&t>.14&&t<.78?"ice":n===5&&t>.51&&t<.62?"water":n===7&&t>.47&&t<.65?"belt":n===4&&t<.19||n===9&&t>.23&&t<.36?"mag":(n===2||n===8)&&t>.54&&t<.615?"crumble":"road"}function Gs(n,t,e){const i=e*(1.3+n*.067)+t.id*3;let s=t.x,r=0,o=t.s,a=2,c=1.5,l=3,h=0,f=!0;switch(n){case 0:s=t.id%2?5:-5,o+=Math.sin(i*.42)*29,a=1.84,c=2.75,l=2.6;break;case 1:case 8:{h=Math.sin(i*(n===1?.79:.62))*.94;const u=n===1?13:14;s=u*Math.sin(h),r=.2+u*(1-Math.cos(h)),a=c=n===1?2.45:2.85,l=2*a;break}case 2:r=Math.max(0,Math.sin(i)*14),a=c=2.6,l=4.8;break;case 3:l=rt((Math.sin(i)+.11)*14,0,5.8),f=l>.7,a=c=2.2;break;case 4:s=Math.sin(i*.61)*9,a=4.65,r=.26+rt(Math.sin(i)*6,0,4),l=1.5,c=.62;break;case 5:s=Dt(i*16,2*Ee)-Ee,r=.71+2*Math.sin((s+Ee)/(2*Ee)*Math.PI),a=2.16,l=1.8,c=.9;break;case 6:s=Dt(i*6,2*Ee+4)-Ee-2,a=c=2.7,l=5.1;break;case 7:r=Math.max(0,Math.sin(i)*9),a=4.16,c=1.75,l=3.62;break;case 9:s=Math.sin(i*.85)*9,a=2.45,c=1.18,l=4.65;break;case 11:a=c=1.04,l=2.31;break}return f=f&&r<2.35,{s:o,x:s,y:r,w:a,z:c,h:l,tilt:h,active:f,a:i}}const Rl=new Map;function ks(n){return Rl.has(n)||Rl.set(n,new x2(n)),Rl.get(n)}class x2{id;L;frames=[];features=[];mapX;mapZ;mapScale;loopEnd=0;constructor(t){this.id=t;const e=hd[t===10||t===11?5:t].map(([d,_],y)=>{let M=y/hd[t===10||t===11?5:t].length*$t,b=(Math.sin(M*2+t*.6)+.52*Math.sin(5*M+t*.7))*(t===6||t===3?28:t===5?8:t===1?28:18);return t===4&&y<3&&(b=0),new N(d,b,-_)});if(t===4){e.length=0,e.push(new N(0,0,0),new N(0,0,-66));for(let d=0;d<=96;d++){const _=d/48*$t;e.push(new N(44*(_-Math.sin(_))/$t,48*(1-Math.cos(_)),-134-48*Math.sin(_)-d*.64))}for(const[d,_,y]of[[119,0,-390],[94,32,-545],[288,102,-769],[560,206,-780],[760,245,-690],[837,240,-482],[852,202,-429],[858,-54,-395],[906,-104,-321],[1156,-151,-320],[1368,-104,-256],[1410,23,24],[1250,112,214],[1007,123,192],[877,100,-36],[685,58,-226],[697,32,-560],[1124,50,-587],[1217,9,-416],[1175,-46,-158],[938,-80,132],[764,-90,352],[502,40,458],[318,115,300],[341,124,80],[510,49,-107],[504,-43,-317],[351,-92,-416],[210,-82,-295],[201,-59,13],[232,27,269],[79,45,375],[-42,15,292],[0,0,123]])e.push(new N(d*.74,_*.85,y*.74))}if(t!==4&&t!==10&&t!==11){const d=[4,5,4,6,0,5,5,6,4,4][t];e.forEach((w,S)=>{w.x*=1.49,w.z*=1.49,w.y=w.y*1.35+22*Math.sin($t*S/e.length+t),(S===d||S===d-1)&&(w.y+=S===d?164+t*4:98),S===d+1&&(w.y-=20)});const _=Math.min(...e.map(w=>w.y));for(const w of e)w.y-=_;const y=e[0].y,M=[1,-1,-1,1,1,1,1,-1,-1,1][t],b=[41,44,37,43,48,36,45,38,42,44][t],T=104,E=[new N(0,y,-53)];for(let w=0;w<=48;w++){const S=$t*w/48;E.push(new N(M*49*(S-Math.sin(S))/$t,y+b*(1-Math.cos(S)),-T-b*Math.sin(S)-w*.64))}E.push(new N(M*49,y,-190)),e[1].z=Math.min(e[1].z,-250),e[1].x=M*44,e.splice(1,0,...E),this.loopEnd=Math.round(T+b*$t+50)}else t===4&&(this.loopEnd=804);if(t===11){e.length=0;for(const d of[0,160,360,540,595])e.push(new N(0,28,-d));for(let d=0;d<=64;d++){const _=$t*d/64;e.push(new N(54*(_-Math.sin(_))/$t,28+41*(1-Math.cos(_)),-636-41*Math.sin(_)-d*.5))}this.loopEnd=636+Math.round(41*$t)+54;for(const[d,_,y]of[[54,28,-742],[54,28,-1140],[54,28,-1410],[78,28,-1466],[134,28,-1490],[520,28,-1490],[885,28,-1490],[934,28,-1470],[955,28,-1420],[934,28,-1370],[885,28,-1350],[590,38,-1350],[470,47,-1300],[398,54,-1170],[402,50,-992],[515,56,-842],[730,89,-787],[955,125,-826],[1150,123,-967],[1370,95,-1010],[1540,51,-895],[1580,33,-684],[1440,28,-510],[1250,28,-475],[1080,28,-344],[1030,28,-165],[1070,28,5],[1200,36,160],[1230,44,327],[1150,66,535],[955,90,680],[670,72,740],[395,45,710],[170,28,580],[35,28,364],[0,28,220],[0,28,110]])e.push(new N(d,_,y))}const i=new Fh(e,!0,"centripetal");i.arcLengthDivisions=4600;const s=i.getSpacedPoints(Math.round(i.getLength()));s.pop();const r=[];for(let d=0;d<s.length;d+=4){const _=t===8?29:19,y=this.loopEnd?_-(_-5)*rt(Math.min(d-10,this.loopEnd+(t===4?76:46)-d)/65,0,1):_,M=new N;let b=0;for(let T=-Math.floor(3*y);T<=3*y;T++){const E=Math.exp(-.5*(T/y)**2);M.addScaledVector(s[Dt(d+T,s.length)],E),b+=E}r.push(M.divideScalar(b))}const o=new Fh(r,!0,"centripetal");o.arcLengthDivisions=3600,this.L=Math.round(o.getLength());const a=new N(0,1,0),c=new N(1,0,0),l=new Qt;for(let d=0;d<this.L;d++){const _=d/this.L,y=o.getPointAt(_),M=o.getTangentAt(_).negate(),b=d>42&&d<this.loopEnd,T=a.clone().cross(M).normalize();b&&T.lerp(c.clone().addScaledVector(M,-M.x).normalize(),rt(Math.min(d-42,this.loopEnd-d)/30,0,1)).normalize();const E=M.clone().cross(T),w=o.getTangentAt(Dt(d+5,this.L)/this.L).sub(o.getTangentAt(Dt(d-5,this.L)/this.L)).dot(T)/10;let S=rt(o.getTangentAt(Dt(d+17,this.L)/this.L).sub(o.getTangentAt(Dt(d-17,this.L)/this.L)).dot(T)*.34,-.29,.29);S*=1.14,b&&(S*=1-rt(Math.min(d-42,this.loopEnd-d)/30,0,1)),t===9&&_>.23&&_<.36&&(S+=Math.sin((_-.23)/.13*Math.PI)**2*1.54),t===4&&_>.821&&_<.87&&(S-=Math.sin((_-.821)/.049*Math.PI)**2*1.48);const A=I=>{const P=rt(I,0,1);return P*P*(3-2*P)};if(t===4&&(S+=$t*A((_-.135)/.079),S+=Math.PI*(A((_-.51)/.036)-A((_-.589)/.037))),t!==4&&t!==10&&t!==11){const I=t%2?-1:1,P=[.225,.51,.225,.51,0,.225,.51,.225,.225,.51][t];S+=I*$t*A((_-P)/(P<.4?.14:.119)),_>.82&&_<.875&&(S-=I*1.37*Math.sin(Math.PI*(_-.82)/.055)**2)}t===1&&(S+=Math.PI*(A((_-.21)/.052)-A((_-.292)/.061)));const R=new Xe().setFromRotationMatrix(l.makeBasis(T,E,M)).multiply(new Xe().setFromAxisAngle(new N(0,0,1),S));this.frames.push({o:y,q:R,turn:w,slope:-M.y})}const h=this.frames.map(d=>d.o.x),f=this.frames.map(d=>d.o.z),u=Math.min(...h),m=Math.max(...h),v=Math.min(...f),x=Math.max(...f);this.mapX=(u+m)/2,this.mapZ=(v+x)/2,this.mapScale=Math.min(321/(m-u+90),252/(x-v+90));const g=(d,_,y,M=0)=>this.features.push({s:d*this.L,x:_,kind:y,branch:M,id:this.features.length});if(t===10){for(let d=0;d<20;d++){const _=d/20*$t,y=d%2?47:23;this.features.push({x:y*Math.cos(_),s:y*Math.sin(_),kind:"item",branch:0,id:d})}return}if(t===11){for(let d=0;d<5;d++)for(const _ of[-16,-12,-8,-4,0,4])g((280+d*69)/this.L,(d%2?-1:1)*_,"hazard");for(const d of[190/this.L,.28,.368,.57,.633,.864])g(d,0,"boost");for(const d of An)g(d,0,d===.38?"wing":"jump");return}if(t!==4)for(const d of[146/this.L,.291,.849])g(d,0,"boost");if(t===4)for(const d of[184,495])for(const _ of[-7,0,7])g(d/this.L,_,"boost");const p=(t*7%9-4)*.0028;for(const d of[.046,.258+p,.505,.683,.841,.946+p]){for(let _=0;_<4;_++)g(d,Ep(_),"item");for(let _=0;_<3;_++)g(d+.016,(_-1)*7,"extra")}for(const d of[.084+p,.237,.332-p,.517+p,.633,.857,.913-p])g(d,((Math.round(d*100)+t)%3-1)*7,"boost");for(let d=1;d<=2;d++){const _=d===1?.156:.754;g(_,0,"boost",d),g(_+.025,0,"item",d),g(_-.019,3.8,"crate",d)}for(const[d,_]of[.074-p,.193+p,.294-p,.541,.592+p,.789,.929].entries())g(_,((t+d)%3-1)*6,"hazard"),g(_+.017,((t+d+1)%3-1)*7,"crate");for(const d of[.38,.647,.882])g(d,0,d===.38?"wing":"jump");for(const d of[.29,.55,.81])for(const _ of[-1,1])g(.38+xi(t)*d,_*(d===.55?10:6),"ring");if(t===9)for(let d=0;d<2;d++)g(d?.836:.268,d?-6:6,"portal")}at(t){return this.frames[Dt(Math.floor(t),this.L)]}frame(t){const e=Math.floor(t),i=this.at(e),s=this.at(e+1),r=t-e;return{o:i.o.clone().lerp(s.o,r),q:i.q.clone().slerp(s.q,r),turn:le(i.turn,s.turn,r),slope:le(i.slope,s.slope,r)}}positionOrigin=new N;positionRotation=new Xe;pos(t,e=0,i=0,s=0,r=0,o=new N){if(this.id===10)return o.set(e,i,-t);const a=Dt(t,this.L)/this.L,c=Math.floor(t),l=this.at(c),h=this.at(c+1);return this.positionRotation.copy(l.q).slerp(h.q,t-c),this.positionOrigin.copy(l.o).lerp(h.o,t-c),s&&(e+=rn(this.id,a,s),i+=Oh(this.id,a,s)),o.set(e+Lu(this.id,a,r),i,0).applyQuaternion(this.positionRotation).add(this.positionOrigin)}}const fd=[[1.525,2.01,.36],[1.5,2.02,.41],[1.58,2.035,.31],[1.52,2.02,.33],[1.485,2.005,.38],[1.56,2.03,.31],[1.54,2.02,.28],[1.5,2.005,.43],[1.59,2.03,.31],[1.52,2.025,.34],[1.51,2.015,.37],[1.59,2.04,.29],[1.53,2.015,.33],[1.505,2.02,.34]],dd=new N,pd=new N,Ca=Math.SQRT1_2;function md(n,t,e,i,s){const r=Math.abs(n*e-t*i),o=Math.abs(t*e+n*i);return s[0]*r+s[1]*o-s[2]*Math.min(r,o)}class _2{nx=0;nz=0;gap=0;scale=1;padding=0;test(t,e,i,s,r,o,a=0,c=0){if(this.gap=1/0,Math.abs(i)>5.5||Math.abs(s)>9||Math.abs(t.y-e.y)>2.35||t.out||e.out||t.finished||e.finished||t.fall||e.fall||!zo(r,t,e))return!1;const l=r.id===10;let h=1;if(!l&&Math.abs(s)>.001){const T=(ni(r,t)+ni(r,e))*.5,E=(t.y+e.y)*.5;r.pos(t.s,T,E,0,o,dd),r.pos(e.s,T,E,0,o,pd),h=rt(dd.distanceTo(pd)/Math.abs(s),.52,1)}const f=s*h;if(this.scale=h,f*f+i*i>29)return!1;const u=t.heading-t.spinAngle-t.stunt*t.stunt*(3-2*t.stunt)*$t+a,m=e.heading-e.spinAngle-e.stunt*e.stunt*(3-2*e.stunt)*$t+c,v=Math.cos(u),x=Math.sin(u),g=Math.cos(m),p=Math.sin(m),d=fd[t.car],_=fd[e.car];let y=-1/0,M=0,b=0;for(let T=0;T<8;T++){const E=T<4==(i<0||i===0&&s<0),w=E?v:g,S=E?x:p,A=T&3,R=A===0?w:A===1?S:A===2?(w+S)*Ca:(w-S)*Ca,I=A===0?-S:A===1?w:A===2?(w-S)*Ca:-(w+S)*Ca,P=i*R+f*I,D=Math.abs(P)-md(R,I,v,x,d)-md(R,I,g,p,_);if(D>y){y=D;const z=P<0?-1:1;M=R*z,b=I*z}}return this.nx=M,this.nz=b,this.gap=y-this.padding,!0}pair(t,e,i,s,r=0,o=0){const a=t.s-e.s;return Math.abs(a)>9&&(i.id===10||Math.abs(a)<i.L-9)?(this.gap=1/0,!1):this.test(t,e,Oo(i,t,e),i.id===10?a:Dt(a+i.L/2,i.L)-i.L/2,i,s,r,o)}}const Vh=2.162,v2=n=>Dt(n+Math.PI,$t)-Math.PI,N0=Array.from({length:2},()=>({p:new N,right:new N,forward:new N,normal:new N,scale:0,shear:0})),Iu=new N,y2=new Xe,M2=new N,S2=N0.map(()=>({tr:void 0,s:0,x:0,lane:0,t:0,air:!1}));function Ws(n,t,e,i,s,r,o=0){const a=N0[o],c=S2[o],l=n.id===9?s:0;if(c.tr===n&&c.s===t&&c.x===e&&c.lane===i&&c.air===r&&c.t===l)return a;c.tr=n,c.s=t,c.x=e,c.lane=i,c.air=r,c.t=l;const h=Dt(t,n.L)/n.L;n.pos(t,e,r?0:De(n.id,h,n.L,i),i,s,a.p);const f=Math.floor(t),u=a.right.set(1,0,0).applyQuaternion(y2.copy(n.at(f).q).slerp(n.at(f+1).q,t-f));let m=t-.45,v=t+.45;if(!r)for(const y of An){const M=(y-h)*n.L;M>=0&&M<.45&&(v=t),M<0&&M>-.45&&(m=t)}const x=(y,M)=>n.pos(y,e,r?0:De(n.id,Dt(y,n.L)/n.L,n.L,i),i,s,M),g=x(v,a.forward).sub(x(m,Iu)).divideScalar(v-m),p=g.dot(u),d=g.addScaledVector(u,-p),_=Math.max(.15,d.length());return d.normalize(),a.normal.copy(u).cross(d).normalize(),a.scale=_,a.shear=p,a}function Xs(n,t){return n.forward.clone().multiplyScalar(Math.cos(t)).addScaledVector(n.right,Math.sin(t))}function gd(n,t,e,i=t.heading){if(n.id===10)return new Xe().setFromAxisAngle(new N(0,1,0),-i);const s=Ws(n,t.s,t.x,t.branch,e,!!t.air),r=Xs(s,i).negate();return new Xe().setFromRotationMatrix(new Qt().makeBasis(s.normal.clone().cross(r),s.normal,r))}function F0(n,t,e){return Xs(Ws(n,t.s,t.x,t.branch,e,!!t.air),t.heading)}function w2(n,t,e,i,s,r,o,a){for(let c=0;c<2;c++){const l=Iu.copy(e).sub(t.p),h=rt(l.dot(t.forward)/t.scale,-4,4);i+=h,s+=l.dot(t.right)-h*t.shear,c===0&&(t=Ws(n,i,s,r,o,a,1))}return{s:i,x:s}}function b2(n,t,e){if(n.id===10||t.air)return{axle:0,camber:0,twist:0,support:0};const i=Ws(n,t.s,t.x,t.branch,e,!1),s=Xs(i,t.heading),r=Xs(i,t.heading+Math.PI/2),o=Math.cos(t.heading),a=Math.sin(t.heading),c=Dt(t.s,n.L)/n.L;function l(v,x){const g=M2.copy(i.p).addScaledVector(s,x).addScaledVector(r,v),p=x*o-v*a,d=t.s+p/i.scale,_=Dt(d,n.L)/n.L;for(const M of An)if(Math.abs((_-M)*n.L)<3&&(_-M)*(c-M)<0)return 0;const y=t.x+v*o+x*a-i.shear*p/i.scale;return rt(n.pos(d,y,De(n.id,_,n.L,t.branch),t.branch,e,Iu).sub(g).dot(i.normal),-.24,.24)}const h=l(-1.11,1.081),f=l(1.11,1.081),u=l(-1.11,-1.081),m=l(1.11,-1.081);return{axle:Math.atan((h+f-u-m)/4.324),camber:Math.atan((f+m-h-u)/4.44),twist:(f+u-h-m)/4,support:rt((h+f+u+m)/4,-.04,.15)}}function T2(n,t,e,i,s){const[,,r,o,a,c]=fs[n.car][2],l=Math.abs(n.v),h=n.rackTime>0&&t!==0,f=rt((l-20)/63,0,1),u=rt(n.rackTime/(.17+.045*f),0,1),m=t*(h?.31+.69*u*u*(3-2*u):.76+.24*Math.abs(t)),v=!!n.drift&&i;n.gripMix+=(Number(v)-n.gripMix)*(1-Math.exp(-s*15));const x=Math.atan((.59+.014*(r-7))/Math.sqrt(1+(l/8.4)**2)),g=!t,p=g?25:t*n.rack<0?23:21-3*f,d=s*(g?13:v&&t*n.drift<0?14:11-1.6*f);n.rack+=rt((m-n.rack)*(1-Math.exp(-p*s)),-d,d),n.wheel=n.rack*x;const _=rt(e*(.89+o*.016),.48,1.15),y=v&&t*n.drift<0,M=rt((l-83)/14.222222,0,1),b=.24+.01*(10-c)+.16*M,T=rt(_*(1-.09*Math.abs(n.ax)/59),.42,1.12),E=1/(1+.18*(Math.min(l,83)/75)**2/T),w=n.v*Math.tan(n.wheel)/Vh*E,S=2.95-.43*f,A=i?w*(1+n.gripMix*(.27+.25*n.trailBrake)):n.rack*(n.wing?2.16:2.32),R=n.omega,I=s*(i?25-5*f:18);n.omega+=rt((rt(A,-S,S)-R)*(1-Math.exp(-s*(y?24:i?19:13)*_)),-I,I);const P=(R+n.omega)*.5*s,D=Math.atan((.48+.008*(a-6))*Math.tan(n.wheel)),z=i?(23+((y?10:17*b)-23)*n.gripMix)*T:n.wing?12:10,q=n.beta,k=.64+.05*n.gripMix;return n.beta=rt(D+(q-P-D)*Math.exp(-z*s),-k,k),l<2&&(n.beta*=l*.5),n.slipRate=(n.beta-q)/s,n.slip=rt(-n.beta*2.15,-1.45,1.45),n.sideForce=n.v*(n.omega+n.slipRate),n.heading=v2(n.heading+P),P}function B0(n){if(n<=0)return 7.2;const t=rt((.19-n)/.08,0,1);return 2.45+20*t*t*(3-2*t)}function k0(n){return B0(n.bump)}function tc(n){const t=rt((n-.04)/.1,0,1);return t*t*(3-2*t)}function E2(n,t,e){let i=t,s=n.bump,r=n.kickX;const o=Math.abs(n.scrubX),a=(n.dx-r)/(1-o*tc(s));let c=n.x;for(;i>1e-8;){const l=Math.min(i,.016666666666666666),h=B0(s-l*.5),f=Math.exp(-h*l);c+=a*(1-o*tc(s-l*.5))*l+r*(1-f)/h,r*=f,s-=l,i-=l}e.x=c,e.dx=a*(1-o*tc(s))+r}function A2(n,t,e,i,s,r){const o=Ws(n,t.s,t.x,t.branch,e,!s),a=t.s,c=t.x,l=Xs(o,t.heading),h=Xs(o,t.heading+t.beta-r*.5).multiplyScalar(t.v);if(t.wall&&s){const g=z0(o,t.wall),p=h.dot(g);p<=0||t.wallTime<=0?t.wall=0:h.addScaledVector(g,-p-t.rebound),t.rebound*=Math.exp(-i*17)}if(t.scrubX){const g=h.dot(o.right);g*t.scrubX<=0||t.wall?t.scrubX=0:h.addScaledVector(o.right,-g*Math.abs(t.scrubX)*tc(t.bump))}const f=k0(t),u=Math.exp(-f*i),m=o.p.clone().addScaledVector(h,i).addScaledVector(o.right,t.kickX*(1-u)/f).addScaledVector(o.forward,t.kickS*(1-u)/f);t.kickX*=u,t.kickS*=u;const v=w2(n,o,m,a,c,t.branch,e,!s),x=Ws(n,v.s,v.x,t.branch,e,!s,1);l.applyQuaternion(new Xe().setFromUnitVectors(o.normal,x.normal)),t.heading=Math.atan2(l.dot(x.right),l.dot(x.forward)),t.ds=(v.s-a)/i,t.dx=(v.x-c)/i,t.s=v.s,t.x=v.x}function z0(n,t){return n.right.clone().multiplyScalar(n.scale).addScaledVector(n.forward,-n.shear).normalize().multiplyScalar(t)}function R2(n,t,e,i){const s=Ws(n,t.s,t.x,t.branch,e,!1),r=z0(s,i),o=Xs(s,t.heading+t.beta).multiplyScalar(t.v),a=o.dot(r);if(a<=0)return;const c=t.wall!==i||t.wallTime<=0;t.wallTime=.24,t.wall=i,t.dx=0,c&&!t.wallLatch&&a>.65&&(t.wallLatch=i,t.rebound=Math.min(11,a*.29),t.v*=1-.018-.088*rt(a/Math.max(1,Math.abs(t.v)),0,1),t.hit=Math.max(t.hit,.115)),t.ds=o.addScaledVector(r,-a).dot(s.forward)/s.scale}const Tn=350/3.6,bn=1/60,Hh=1,Ar=2,ii=4,si=8,Nc=16,O0=32,Du=64,Uu=128,ec={key:0,turn:0};function V0(n,t,e){return{s:n,x:t,car:e,v:0,dx:0,y:0,vy:0,heading:0,wheel:0,omega:0,beta:0,ds:0,steer:0,axle:0,twist:0,camber:0,support:0,ax:0,slip:0,shock:0,load:1,compression:0,spring:0,pitch:0,roll:0,wingOpen:0,air:0,spinAngle:0,stunt:0,rough:0,branch:0,charge:0,drift:0,boost:0,wing:0,trick:0,spin:0,freeze:0,blind:0,emp:0,shield:0,inv:0,magnet:0,engine:0,fall:0,guard:0,pad:0,hop:0,prev:0,item:0,score:0,finished:0,out:0,place:1,cp:0,lap:0,fallCount:0,hit:0,warp:0,chain:0,comboTime:0,perfect:0,draft:0,clean:0,airtime:0,launch:0,launchG:0,tow:0,pass:0,counterTime:0,rackTime:0,sideForce:0,slipRate:0,yaw:0,trailBrake:0,kickX:0,kickS:0,rack:0,gripMix:0,wall:0,wallTime:0,wallLatch:0,rebound:0,bump:0,guardShot:0,mirror:0,phase:0,salvo:0,apex:0,rubber:0,slow:0,lift:0,towLock:0,oil:0,discharge:0,celebration:0,dash:0,confirm:0,scrubX:0}}const wo=Object.keys(V0(0,0,0)),C2=wo.map(n=>["heading","beta","wheel","omega","rack","gripMix","rackTime"].includes(n)?1e6:1e3),P2=-1900;function L2(n){if(n[1]===P2){const e=V0(n[0],0,0);e.load=e.place=0;let i=2;for(let s=1;s<wo.length;s+=26){let r=n[i++]|0;for(;r;){const o=s+31-Math.clz32(r&-r),a=wo[o],c=n[i++];a&&(e[a]=a==="v"&&c===-1e6?Tn:c/C2[o]),r&=r-1}}return e}const t={};for(let e=0;e<wo.length;e++)t[wo[e]]=n[e]??0;return t}const Fc=n=>n>2.2?3:n>1.17?2:n>.44?1:0,Cl=n=>{n.chain=n.clean=n.draft=n.comboTime=n.airtime=n.launch=n.launchG=0,n.fall=1.28,n.fallCount++,n.v=0,n.scrubX=n.kickX=n.kickS=n.trailBrake=n.sideForce=n.slipRate=n.yaw=n.dx=0,n.bump=n.wall=n.wallTime=n.wallLatch=n.rebound=n.gripMix=n.rack=0,n.rackTime=n.counterTime=n.charge=n.drift=n.boost=n.wing=n.trick=n.vy=0};function Pa(n,t){n.chain=n.comboTime>0?Math.min(5,n.chain+1):1,n.comboTime=3.35,n.boost=Math.min(4.2,Math.max(t,n.boost)+.13*(n.chain-1)+Math.min(.5,n.boost*.27))}function Gh(n,t){return t!==6||n<9?0:1+Math.floor(n/9)%4}const I2=b2;function D2(n,t){return n.ds||n.v*Math.cos(n.heading+n.beta)}const H0=2.1,U2=Ee-4.2;function nc(n,t,e,i,s,r=bn){if(n.finished||n.out)return;const o=Math.ceil((Math.abs(n.v)*1.17+Math.hypot(n.kickX,n.kickS)+Math.abs(n.vy)+2)*r/.66);if(o>1&&r>=bn-1e-5){for(let yt=1;yt<=o;yt++)nc(n,t,e,i-r+yt*r/o,s,r/o);return}const{L:a,id:c}=e,l=Dt(n.s,a)/a,h=s===3;for(const yt of["guard","wallTime","bump","guardShot","mirror","phase","apex","rubber","slow","lift","towLock","oil","discharge","celebration","dash","confirm","pad","boost","spin","emp","blind","shield","freeze","inv","magnet","engine","hop","hit","shock","rough","comboTime","perfect","pass","tow"])n[yt]>0&&(n[yt]=Math.max(0,n[yt]-r));if(n.bump<=.04&&(n.scrubX=0),n.fall>0){n.fall=Math.max(0,n.fall-r),n.y-=r*Math.min(20,(1.28-n.fall)*32),n.fall===0&&(n.y=.65,n.air=1,n.vy=0,n.ax=n.slip=n.compression=n.spring=0,n.x=0,n.heading=n.wheel=n.omega=n.beta=n.ds=n.dx=0,n.v=18,n.inv=2,n.branch=0,(pi(c,l)||l>=.38&&l<.38+xi(c))&&(n.s+=a*(.38+xi(c)+.005-l)),n.s=Math.max(-18,n.s-5));return}if(n.salvo){const yt=n.salvo;n.salvo=Math.max(0,yt-r),(yt>1&&n.salvo<=1||!n.salvo)&&Pa(n,.96)}n.comboTime||(n.chain=0),n.shock||n.hit||n.spin||n.freeze?n.comboTime=n.chain=n.clean=0:!h&&n.v>44&&!n.air&&(n.clean+=r,n.clean>=7&&(n.boost=Math.max(.82,n.boost),n.clean=0));const[f,u,,,,m]=fs[n.car][2],v=Gh(i,s),x=h?"road":Uc(c,l),g=n.freeze>0?0:t.key,p=g&~n.prev,d=n.freeze?0:g&(ii|si)?+!!(g&si)-+!!(g&ii):rt(t.turn,-1,1),_=(x==="ice"||v===2||n.oil>0)&&!n.inv&&!n.rubber,y=De(c,l,a,n.branch),M=n.y<=y+.002&&n.vy<=0&&!n.wing,b=(yt,Lt,Pt)=>le(yt,Lt,1-Math.exp(-r*Pt)),T=n.v,E=!h&&M&&!n.spin&&!n.freeze;n.steer=b(n.steer,n.freeze||n.spin?0:d,d?25:32);const w=!!(g&(ii|si)),S=n.prev&(ii|si);n.rackTime=w&&d?Math.min(.2,(S===(g&(ii|si))?n.rackTime:0)+r):0;const A=n.drift*d<-.12;n.spinAngle+=n.spin?r*$t*(n.spin>1?1.5:1.16):0,n.spin||(n.spinAngle=b(n.spinAngle,Math.round(n.spinAngle/$t)*$t,11));const R=!!(g&Nc)&&!n.spin&&!n.freeze;if(R&&M&&n.v>6&&Math.abs(d)>.15&&(n.drift||(n.drift=Math.sign(d)),A&&n.counterTime>.19&&n.omega*n.drift<0&&(n.drift=Math.sign(d),n.counterTime=0)),!R||n.v<4||n.wing){const yt=Fc(n.charge);yt&&!n.spin&&!n.hit&&!n.freeze&&Pa(n,[0,.78,1.32,2.1][yt]),n.drift=n.charge=0}n.counterTime=M&&n.drift*d<-.4?n.counterTime+r:0;const I=M&&n.drift&&g&Ar&&n.v>12;if(n.trailBrake=b(n.trailBrake,I?1:0,I?14:10),n.drift&&M&&!n.hit){const yt=rt((Math.abs(n.beta)-.024)*5,0,1);n.charge=Math.min(3,n.charge+r*yt*(n.apex?2:1)*(.84+m*.066)*(A?1.12:1))}M&&p&Uu&&!R&&!n.drift&&!n.hop&&(n.vy=8,n.hop=.6),!M&&p&Du&&!n.trick&&!n.stunt&&(n.trick=.001,n.stunt=.001),n.stunt&&(n.stunt+=r*1.95,n.stunt>=1&&(n.stunt=0)),n.trick&&(n.trick=Math.min(1,n.trick+r*1.65));const P=!!n.boost||!!n.towLock,D=P||n.engine||v===1||x==="belt"&&n.x>0,z=64+(f-6)*1.85,q=Math.min(Tn,88.5+(f-6)*.65+Math.max(0,n.chain-1)*3.1+9*rt((n.boost-1.6)/.48,0,1));let k=h?(35+f*1.15)*(D?1.39:1):D?q:Math.min(72,z+n.draft*3+(n.branch?4:0)+(s===6?2:0));x==="water"&&!n.inv&&(k*=.84),x==="belt"&&n.x<=0&&(k*=.82);const $=Math.min(1,Math.abs(n.slip));E&&(k-=Math.min(1,Math.abs(n.omega)*.5)*(1.7-1.3*$)),n.slow&&(k*=.68),n.discharge&&(k*=.76),(n.freeze||n.spin)&&(k=7);const H=!!(g&Hh)||P||n.wing,X=(n.rubber?1.12:_?.62:n.rough?.64:1)*(.78+.22*n.load),nt=E?7*rt(1-n.v/58,0,1):0,et=P?59:(h?13+u*1.5:23+u*1.95+n.draft*6+nt)*X;let ht=n.freeze||n.spin?-Math.max(0,n.v-3)*4:g&Ar&&!n.wing?n.v>1?-(49-15*n.trailBrake)*X:-15:H?rt((k-n.v)*2.65,M?n.drift&&A?-6:-16:-3,et):rt(-n.v*6,-10,10);if(!h&&M&&Math.abs(n.v)>2){const yt=rt(F0(e,n,i).y,-1,.86);ht-=yt*13*(yt<0?rt((k-n.v)/8,0,1):.74)}n.shock&&(ht-=Math.sign(n.v)*40),(n.slow||n.discharge)&&(ht-=Math.sign(n.v)*(n.slow?16:10)),n.rough&&(ht-=Math.sign(n.v)*22),n.ax=b(n.ax,rt(ht,-58,59),n.shock?26:14),n.v=rt(n.v+n.ax*r,-13,Tn),n.bump&&M&&(n.v*=Math.exp(-r*.078*Math.min(1,n.bump*12))),k===Tn&&n.v>Tn-.06&&n.ax>0&&(n.v=Tn),!H&&!(g&Ar)&&T*n.v<=0&&(n.ax=n.v=0),n.wing&&(n.v=Math.max(n.v,Math.min(32,T+r*18)));const G=T2(n,n.spin||n.freeze?0:d,X,M,r);if(h){const yt=n.heading+n.beta;n.dx=n.v*Math.sin(yt),n.ds=n.v*Math.cos(yt);const Lt=k0(n),Pt=Math.exp(-Lt*r);n.s+=r*n.ds+n.kickS*(1-Pt)/Lt,n.x+=r*n.dx+n.kickX*(1-Pt)/Lt,n.kickX*=Pt,n.kickS*=Pt;const mt=Math.hypot(n.x,n.s);if(mt>62){if(n.x*=62/mt,n.s*=62/mt,!n.guard){const ae=Math.max(0,(n.x*n.dx+n.s*n.ds)/62);n.kickX=-n.x/62*ae*1.25,n.kickS=-n.s/62*ae*1.25,n.v*=.92,n.guard=.48}n.hit=.27}}else{if(A2(e,n,i,r,M,G),M&&(n.x+=Ir(c,l,i)-Ir(c,l,i-r)),n.ds<0)for(const ut of An)l>ut&&l<ut+.02&&Dt(n.s,a)/a<=ut&&n.y<2&&(n.s=Math.floor(n.s/a)*a+ut*a+.015,n.v=n.ax=0);const yt=Dt(n.s,a)/a,Lt=En(yt);if(n.branch&&Lt!==n.branch&&(n.x+=Je*Ri(c,n.branch),n.branch=0),Lt&&!n.wing){const ut=Ri(c,Lt),Ht=rn(c,yt,Lt),me=ut*(n.x+(n.branch?Ht:0)),we=Math.abs(Ht)-Je;we<=U2&&(!n.branch&&me>=we+H0?(n.x-=Ht,n.branch=Lt):n.branch&&me<we+1.5&&(n.x+=Ht,n.branch=0))}for(const[ut,Ht]of An.entries())if(n.ds>0&&l<=Ht&&yt>Ht&&yt<Ht+.01){const me=Dr(Ht,a),we=(me-Dr(Ht-.08/a,a))/.08;if(n.y>me+.28&&ut!==0)continue;const F=rt(n.ds*we,ut?6:9,ut===0?23:ut===1?22:27);n.launch=ut+1,n.airtime=0,n.y=Math.max(n.y,me),n.vy=Math.max(n.vy,F);const C=c===4?19:v===3?23:29,Z=(ut===1?.052:.094)*a,J=Math.max(0,(Tn-n.v)/59),lt=Z>(n.v+Tn)*J*.5?J+(Z-(n.v+Tn)*J*.5)/Tn:(Math.sqrt(n.v*n.v+118*Z)-n.v)/59;n.launchG=Math.max(C,2*(F*lt+me)/(lt*lt)),ut===0&&(n.boost=Math.max(.85,n.boost)),n.wing=ut===0?1:0,n.hop=.7}c===7&&yt>.55&&yt<.6&&M&&U0(a).forEach((ut,Ht)=>{const me=ut-yt*a;me*me+n.x*n.x<134&&(n.x+=r*(Ht?1:-1)*me*1.52)});const{half:Pt,center:mt,open:ae}=Hs(c,yt,n.branch,i);if(n.wing&&yt>=.38+xi(c)&&yt<.65&&(n.wing=0),!n.wing&&n.y<1&&pi(c,yt)&&!n.branch){Cl(n);return}if(n.wing&&(yt<.38||Math.abs(n.x)>Pt+14)){Cl(n);return}if(n.wallLatch&&(n.wallLatch*(n.x-mt)<Pt-2.4||ae||n.air)&&(n.wallLatch=0),!n.wing&&Math.abs(n.x-mt)>Pt-1.44&&n.y<=y+.65){const ut=Math.sign(n.x-mt);if(ae&&Math.abs(n.x-mt)>Pt&&!n.inv){Cl(n);return}(!ae||n.inv)&&(n.x=mt+ut*(Pt-1.44),n.kickX*ut>0&&(n.kickX=0),n.dx*ut>0&&R2(e,n,i,ut))}if(n.s>0&&n.ds>0){const ut=Math.floor(n.s/a*12);ut===n.cp+1&&(n.cp=ut),n.lap=Math.floor(n.cp/12)}}const U=Dt(n.s,a)/a,O=De(c,U,a,n.branch);if(n.wing){const yt=g&Ar?6:g&Hh?11:15;n.vy+=((yt-n.y)*6-n.vy*3.5)*r}else n.vy-=(n.launch?n.launchG:n.lift?16:c===4?19:v===3?23:31)*r;(n.air||n.launch)&&(n.airtime+=r),n.y+=n.vy*r,M&&!n.hop&&!n.wing&&n.vy<=0&&(n.y=O),(n.y<=O||n.vy<=0&&n.y<=O+.002)&&!n.wing&&(n.launch&&n.airtime>.36&&Math.abs(n.x-Ir(c,U,i))<3.6&&Math.abs(n.dx)<5&&!n.spin&&!n.stunt&&(n.perfect=.84,Pa(n,.82)),n.trick&&(Pa(n,1.28),n.trick=0),n.launch=n.launchG=n.airtime=0,n.air&&(n.spring-=rt(-n.vy*.108,0,2.7)),n.y=O,n.vy=0),n.air=+(n.y>O+.002||!!n.wing||n.vy>0),n.wingOpen=b(n.wingOpen,n.wing,n.wing?7:10);const j=I2(e,n,i),st=n.air?0:1,pt=n.air?10:42;n.axle=b(n.axle,j.axle*st,pt),n.camber=b(n.camber,j.camber*st,pt),n.twist=b(n.twist,j.twist*st,pt),n.support=b(n.support,j.support*st,46);const Nt=h?0:(e.at(n.s+2).slope-e.at(n.s-2).slope)/4;n.load=b(n.load,n.air?0:rt(1+Nt*n.v*n.v*.022-Math.abs(n.twist)*1.5,.58,1.42),17);const fe=n.air?.045:rt(-Nt*n.v*n.v*.001,-.07,.05);n.spring+=r*((fe-n.compression)*250-23*n.spring),n.compression=rt(n.compression+r*n.spring,-.11,.08),n.pitch=b(n.pitch,n.air?rt(-n.vy*.014,-.23,.29):rt(-(n.v-T)/r*.0017,-.065,.082),11),n.yaw=-n.beta;const V=n.sideForce*(.36+.012*fs[n.car][2][4])/.46;n.roll=b(n.roll,rt(V*.00155+n.slip*.046-n.kickX*.009,-.124,.124),10),n.prev=g}function La(n,t,e,i){if(i){n.s+=e;return}if(!e)return;const s=Dt(n.s,t.L)/t.L,r=s+e/t.L;if(!(Math.floor(s*12)!==Math.floor(r*12)||En(s)!==En(r))){for(const o of An)if(s<=o!=r<=o)return;n.s+=e,n.air||(n.y=De(t.id,r,t.L,n.branch))}}function Wh(n,t,e){if(n.fall||t.id===10)return;const i=Dt(n.s,t.L)/t.L,s=Hs(t.id,i,n.branch,e);if(n.y>De(t.id,i,t.L,n.branch)+.65||n.wing)return;const r=s.open?0:1.44,o=s.half-r;if(Math.abs(n.x-s.center)>o){const a=Math.sign(n.x-s.center);n.x=s.center+a*o,!s.open&&n.kickX*a>0&&(n.kickX=0),!s.open&&n.dx*a>0&&(n.sideForce=n.dx=0)}}const G0=["KeyW","KeyS","KeyA","KeyD","Space","KeyQ","ShiftLeft","KeyC","Escape","KeyX"],N2=["Газ","Тормоз / назад","Влево","Вправо","Дрифт","Бонус","Трюк","Камера","Меню","Прыжок"],yc=["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","","KeyE","ShiftRight","","",""],Mc=n=>n.replace("Key","").replace("Digit","").replace("ArrowUp","↑").replace("ArrowDown","↓").replace("ArrowLeft","←").replace("ArrowRight","→").replace("ShiftLeft","Shift").replace("ShiftRight","R Shift").replace("Escape","Esc"),Ct={quality:2,blur:1,music:!0,audio:!0,volume:.42,musicLevel:.38,keys:G0.slice(),fps:!1};try{Object.assign(Ct,JSON.parse(localStorage.virageSettings||"{}"))}catch{}for(const n of["audio","music"])typeof Ct[n]!="boolean"&&(Ct[n]=!0);for(const n of["volume","musicLevel"])Ct[n]=Number.isFinite(Ct[n])?rt(Ct[n],0,1):n==="volume"?.42:.38;Ct.keys[9]||(Ct.keys[9]=["KeyX","KeyV","KeyR","KeyF","KeyB","KeyN","KeyZ","KeyG","KeyT","KeyU"].find(n=>!Ct.keys.includes(n)));function zs(){localStorage.virageSettings=JSON.stringify(Ct)}class F2{keys=new Set;gamepad=!1;prevCam=!1;prevMenu=!1;capture=-1;lastDirection=0;changed;action;constructor(t){this.action=t,window.addEventListener("keydown",e=>{if(this.capture>=0){if(e.preventDefault(),e.code!=="Escape"&&!["MetaLeft","MetaRight","ControlLeft","ControlRight","AltLeft","AltRight"].includes(e.code)){const i=Ct.keys.indexOf(e.code);i!==-1&&(Ct.keys[i]=Ct.keys[this.capture]),Ct.keys[this.capture]=e.code,zs()}this.capture=-1,this.action("keys");return}if(e.code===Ct.keys[8]&&!e.repeat){this.action("esc");return}if(!(e.target instanceof HTMLInputElement||e.target instanceof HTMLSelectElement||e.metaKey||e.ctrlKey||e.altKey)){if(this.keys.add(e.code),!e.repeat){for(const i of[2,3])(e.code===Ct.keys[i]||e.code===yc[i])&&(this.lastDirection=i===2?ii:si);this.changed?.(e.timeStamp)}e.code===Ct.keys[7]&&!e.repeat&&this.action("camera"),(e.code==="Space"||e.code.startsWith("Arrow"))&&e.preventDefault()}}),window.addEventListener("keyup",e=>{this.keys.delete(e.code)&&this.changed?.(e.timeStamp)}),window.addEventListener("blur",()=>{this.keys.clear(),this.changed?.(performance.now())})}get(){const t=navigator.getGamepads?.().find(Boolean);this.gamepad=!!t;const e=a=>t?.buttons[a]?.pressed||!1,i=e(3),s=e(9);i&&!this.prevCam&&this.action("camera"),s&&!this.prevMenu&&this.action("esc"),this.prevMenu=s,this.prevCam=i;let r=0,o=t?.axes[0]||0;for(const[a,c]of[Hh,Ar,ii,si,Nc,O0,Du].entries())(this.keys.has(Ct.keys[a])||this.keys.has(yc[a])||e([7,6,14,15,0,2,1][a]))&&(r|=c);return(r&(ii|si))===(ii|si)&&(r=r&-13|this.lastDirection),(this.keys.has(Ct.keys[9])||e(5))&&(r|=Uu),o=Math.sign(o)*rt((Math.abs(o)-.1)/.9,0,1),{key:r,turn:o}}}class B2{ctx;master;motor;overtone;airBand;turbine;turbineBand;thump;impactBand;gear=0;bumpAt=-1;bumpPower=0;bumpPan;shiftAt=-1;lastVertical=0;inFlight=!1;powered=!1;lastMix=-1;activated=!1;retryAt=0;clockAt=0;clockValue=-1;shifts=[0,17,34,51,68,85,1/0];skid;rubber;wind;level;filter;music=new Audio;lastCount=10;drift=0;air=!1;lastHit=0;alert="";warning(t){this.alert!==t&&t&&this.ctx&&(this.fx(966,425,.22,.14,"square"),this.fx(1540,877,.136,.1)),this.alert=t}last=0;constructor(){this.music.loop=!0,this.music.preload="auto",document.body.appendChild(this.music),fetch("/turbo.mp3").then(i=>{if(!i.ok)throw Error("Music unavailable");return i.blob()}).then(i=>{this.music.src=URL.createObjectURL(i),this.apply()}).catch(()=>console.warn("Музыка не загружена. Проверьте соединение с сервером игры."));const t=()=>this.unlock();window.addEventListener("pointerdown",t),window.addEventListener("keydown",t);const e=()=>{this.activated&&!document.hidden&&this.unlock()};window.addEventListener("focus",e),window.addEventListener("pageshow",e),document.addEventListener("visibilitychange",e),navigator.mediaDevices?.addEventListener("devicechange",e)}unlock(){if(this.activated=!0,!this.ctx||this.ctx.state==="closed"){let t;try{t=new AudioContext}catch{this.retryAt=performance.now()+2e3,this.apply();return}this.ctx=t,this.bumpAt=this.lastMix=this.shiftAt=-1,this.clockAt=performance.now(),this.clockValue=-1,t.onstatechange=()=>{this.ctx!==t||document.hidden||!Ct.audio||t.state==="running"||this.checkOutput()};const e=this.master=t.createGain(),i=this.motor=t.createOscillator(),s=this.level=t.createGain(),r=this.filter=t.createBiquadFilter(),o=t.createDynamicsCompressor();o.threshold.value=-7,o.knee.value=6,o.ratio.value=8,o.attack.value=.003,o.release.value=.12,e.connect(o).connect(t.destination),i.type="sawtooth",r.type="lowpass",r.frequency.value=320,i.connect(r).connect(s).connect(e),s.gain.value=0,i.start();const a=this.overtone=t.createOscillator(),c=t.createGain();a.type="triangle",a.detune.value=-7,c.gain.value=.29,a.connect(c).connect(r),a.start();const l=t.createBuffer(1,t.sampleRate*2,t.sampleRate),h=l.getChannelData(0);for(let d=0;d<h.length;d++)h[d]=Math.random()*2-1;const f=t.createBufferSource(),u=t.createBiquadFilter();f.buffer=l,f.loop=!0,this.airBand=u,u.type="bandpass",u.frequency.value=870,u.Q.value=.49,this.wind=t.createGain(),this.wind.gain.value=0,f.connect(u).connect(this.wind).connect(e),this.skid=t.createGain(),this.skid.gain.value=0,this.rubber=t.createBiquadFilter(),this.rubber.type="bandpass",this.rubber.Q.value=5,f.connect(this.rubber).connect(this.skid).connect(e);const m=this.turbine=t.createGain(),v=this.turbineBand=t.createBiquadFilter();m.gain.value=0,v.type="bandpass",v.Q.value=2.2,f.connect(v).connect(m).connect(e);const x=this.thump=t.createGain(),g=this.impactBand=t.createBiquadFilter();x.gain.value=0,g.type="lowpass",g.Q.value=.8;const p=this.bumpPan=t.createStereoPanner();f.connect(g).connect(x).connect(p).connect(e),f.start()}this.ctx.state!=="running"&&(this.retryAt=performance.now()+1250,this.ctx.resume().catch(()=>{})),this.apply()}checkOutput(){if(!this.activated||!Ct.audio||document.hidden)return;const t=performance.now(),e=this.ctx;if(e?.state==="running"){if(this.clockValue!==e.currentTime){this.clockValue=e.currentTime,this.clockAt=t;return}if(t-this.clockAt<1600||t<this.retryAt)return;e.onstatechange=null,this.master?.disconnect(),e.close().catch(()=>{}),this.ctx=void 0}t>=this.retryAt&&(this.retryAt=t+1250,this.unlock())}preview(){this.unlock(),this.impact(.42,1220,.16),this.fx(90,385,.32,.21,"triangle"),this.fx(182,725,.28,.085,"sine")}apply(){this.music.volume=Ct.volume*Ct.musicLevel,this.master&&(this.master.gain.value=Ct.audio?Ct.volume:0),Ct.music&&this.activated&&this.music.src?this.music.paused&&this.music.play().catch(()=>{}):this.music.pause()}fx(t,e,i=.13,s=.21,r="sine"){if(!this.ctx||this.ctx.state==="closed"||!Ct.audio||!this.master)return;const o=this.ctx,a=o.currentTime,c=o.createOscillator(),l=o.createGain();c.type=r,c.connect(l).connect(this.master),c.frequency.setValueAtTime(t,a),c.frequency.exponentialRampToValueAtTime(e,a+i),l.gain.setValueAtTime(.001,a),l.gain.linearRampToValueAtTime(s,a+.01),l.gain.exponentialRampToValueAtTime(1e-4,a+i),c.start(),c.stop(a+i+.03)}click(){this.fx(540,860,.082,.14)}impact(t,e,i,s){if(!this.ctx||!this.thump||!this.impactBand||!Ct.audio)return;const r=this.ctx.currentTime,o=this.thump.gain;s===void 0&&r-this.bumpAt<.072||(this.bumpPan?.pan.setTargetAtTime(s??0,r,.004),this.impactBand.frequency.setTargetAtTime(e,r,.005),o.cancelScheduledValues(r),o.setValueAtTime(o.value,r),o.linearRampToValueAtTime(t,r+.006),o.exponentialRampToValueAtTime(1e-4,r+i))}stop(){this.gear=this.lastHit=this.drift=this.lastVertical=0,this.bumpAt=this.lastMix=this.shiftAt=-1,this.air=this.inFlight=this.powered=!1,this.ctx&&this.thump&&(this.thump.gain.cancelScheduledValues(this.ctx.currentTime),this.thump.gain.setTargetAtTime(0,this.ctx.currentTime,.015),this.turbine?.gain.setTargetAtTime(0,this.ctx.currentTime,.045)),this.alert="",this.lastCount=10,this.last=0,this.skid?.gain.setTargetAtTime(0,this.ctx.currentTime,.04),this.wind?.gain.setTargetAtTime(0,this.ctx.currentTime,.05),this.level?.gain.setTargetAtTime(0,this.ctx.currentTime,.05)}update(t,e,i,s){if(this.checkOutput(),!this.ctx||this.ctx.state!=="running")return;const r=rt(Math.abs(t.v)/Tn,0,1),o=this.ctx.currentTime,a=!t.out&&!t.finished&&!t.fall,c=!!(a&&(t.boost||t.engine||t.towLock));if(a&&this.inFlight&&!t.air&&this.lastVertical<-3){const x=rt(-this.lastVertical/22,.18,1);this.impact(.42*x,480,.18),this.fx(104,40,.16,.17*x,"sine")}this.inFlight=!!(a&&t.air),this.lastVertical=t.vy,c&&!this.powered&&this.impact(.18,2450,.24),this.powered=c;const l=this.gear;for(;this.gear<5&&t.v>=this.shifts[this.gear+1];)this.gear++;for(;this.gear>0&&t.v<this.shifts[this.gear]-3;)this.gear--;if(this.gear>l&&a&&!t.air&&o-this.shiftAt>.17&&(this.shiftAt=o,this.impact(.13,740,.084)),o-this.lastMix>=1/90){this.lastMix=o;const x=rt(1-(o-this.shiftAt)/.115,0,1),g=rt(t.ax/42,-1,1),p=!a||t.air?0:rt(Math.abs(t.slip)*r*1.35+Math.max(0,-g-.65)*r*.55,0,1);this.airBand?.frequency.setTargetAtTime(420+r*910+(t.wing?380:0),o,.13),this.wind?.gain.setTargetAtTime(a?r**2.15*.31+(t.wing?.11:0):0,o,.11),this.turbineBand?.frequency.setTargetAtTime(1180+r*1590,o,.07),this.turbine?.gain.setTargetAtTime(c?.132+.087*r:0,o,c?.045:.115),this.rubber?.frequency.setTargetAtTime(680+550*r+250*p+p*37*Math.sin(o*24),o,.065),this.skid?.gain.setTargetAtTime(.35*p+(a&&!t.air?.017*r:0),o,.046);const d=46+r*222-this.gear*20+(c?18:0)+g*7-x*9+Math.sin(o*33)*1.1;this.motor.frequency.setTargetAtTime(d,o,.04),this.overtone?.frequency.setTargetAtTime(d*2,o,.042),this.level.gain.setTargetAtTime(a?(t.wing?.052:.086+r*.093+(c?.03:0))*(1-.46*x):0,o,.046),this.filter.frequency.setTargetAtTime(201+r*638+Math.max(g,0)*198+(t.drift?195:0),o,.075)}let h=Math.ceil(-e);h!==this.lastCount&&h<=3&&h>=0&&(this.fx(h?550:1080,h?490:1510,h?.25:.63,.37,"triangle"),this.lastCount=h);const f=Fc(t.charge);f>this.drift&&this.fx(620+f*190,1200+f*230,.27),!f&&this.drift&&t.boost&&this.fx(175,715,.54,.16,"triangle"),this.drift=f,t.wing&&!this.air&&this.fx(115,940,.86,.15,"triangle"),this.air=!!t.wing,!this.lastHit&&t.hit&&(this.impact(.35+r*.26,1580,.19),this.fx(126,36,.19,.12+r*.08,"triangle")),this.lastHit=t.hit;let u=0,m=0,v=0;for(let x of i)if(x.id>this.last){if(this.last=x.id,x.b!==s&&x.a!==s)continue;if(x.k>=113&&x.k<=127){const g=x.k-113,p=[1442,2250,340,224,850,1220,1470,612,345,126,180,518,730,215,421][g],d=[367,113,83,997,1664,2118,816,1170,1260,644,884,1825,1040,54,151][g];this.fx(p,d,.18+.037*(g%7),.135,["sawtooth","square","triangle","sine"][g%4]),this.fx(d*.64,p*.45,.09+.025*(g%6),.065,"triangle")}else if(x.k===20&&x.a===s&&x.b!==s)this.fx(890,2050,.19,.16,"triangle");else if(x.k>=30&&x.k<=37){const[g,p]=[[880,2100],[2020,560],[1800,127],[322,640],[900,2290],[168,1180],[253,932],[343,65]][x.k-30];this.fx(g,p,.26,.12,x.k===37?"sawtooth":"triangle")}else if(x.k>=1&&x.k<=12){const[g,p,d]=[[0,0,0],[1640,180,.21],[84,880,.53],[510,1520,.3],[176,53,.28],[2470,740,.6],[1450,38,.44],[172,25,.58],[348,712,.67],[220,77,.53],[847,1980,.54],[667,323,.16],[110,511,.38]][x.k];this.fx(g,p,d,.15,["sine","triangle","sawtooth","square"][x.k%4]),this.fx(g*.56,p*.79,d*.62,.08,"triangle")}else if(x.k===13)this.fx(520,1750,.25);else if(x.k===25){const g=x.a===s?0:2,p=x.kick?x.kick[g]*.1:t.kickX,d=Math.hypot(p,x.kick?x.kick[g+1]*.1:t.kickS);u=Math.max(u,d,3),m+=d,v-=p}else x.k===19?this.fx(510,1590,.84,.38,"triangle"):x.k===15||x.k===20?this.fx(226,37,.32,.16,"sawtooth"):this.fx(127+x.k*27,907-x.k*14,.36,.19,"triangle")}if(u){const x=rt((u+.38*(m-u))/23,.13,1);(o-this.bumpAt>.065||o-this.bumpAt>.027&&x>this.bumpPower+.25)&&(this.bumpAt=o,this.bumpPower=x,this.impact(.31+.64*x,2200-1050*x,.196,.79*v/Math.max(1,m)),this.fx(192,44,.196,.116+.34*x,"triangle"),x>.48&&this.fx(114,52,.154,.132*x,"sine"),this.fx(950,211,.078,.03+.09*x,"triangle"))}}}const k2={play:'<path d="M6 3.9Q6 2 7.7 3L21 11q1.5 1 0 2L7.7 21Q6 22 6 20z" fill="currentColor" stroke="none"/>',right:'<path d="m9 5 7 7-7 7"/>',left:'<path d="m15 5-7 7 7 7"/>',arrow:'<path d="M3 12h17M13 5l7 7-7 7"/>',back:'<path d="M21 12H4M11 5l-7 7 7 7"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20v-1a6 5 0 0 1 6-5h2a6 5 0 0 1 6 5v1M16 5a3 3 0 0 1 0 6m2 3q4 1 4 6"/>',garage:'<path d="M2 10V7l10-5 10 5v3M5 18v3m14-3v3M3 18v-4l2-1 2-5h10l2 5 2 1v4zM5 13h14M7 15.6h1m8 0h1"/>',gear:'<path d="m9 4 1-2h4l1 2 2 1 2-.3 2 3.3-1.6 1.8v4.4L21 16l-2 3.3-2-.3-2 1-1 2h-4l-1-2-2-1-2 .3L3 16l1.6-1.8V9.8L3 8l2-3.3L7 5z"/><circle cx="12" cy="12" r="3.5"/>',on:'<path d="M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8m3-11q7 7 0 14"/>',off:'<path d="M3 9h4l5-4v14l-5-4H3zM17 10l5 5m0-5-5 5"/>',close:'<path d="m5 5 14 14m0-14L5 19"/>',copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V3H3v12h2"/>',bars:'<path d="M3 20v-4m6 4v-8m6 8V8m6 12V4" stroke-width="3"/>',full:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 5v2"/>',trophy:'<path d="M7 3h10v6a5 6 0 0 1-10 0zM7 5H3q0 7 5 7m9-7h4q0 7-5 7m-4 3v6m-5 0h10"/>',flag:'<path d="M4 22V4c6-6 10 5 17 0v11c-8 5-11-6-17 0"/>',plus:'<path d="M4 12h16M12 4v16"/>',minus:'<path d="M4 12h16"/>',check:'<path d="m3 13 6 6L21 5"/>',bolt:'<path d="M14 2 4 14h7l-1 8 10-13h-7z" fill="currentColor"/>',edit:'<path d="M4 20v-5L16 3l5 5L9 20zm10-15 5 5"/>',pad:'<path d="M8 6q4 1 8 0 4-1 5 5l1 6q-1 5-6-1H8q-5 6-6 1l1-6q1-6 5-5M6 11h4m-2-2v4m7-1h.1m3-2h.1"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 5 2l-2 2v1m0 3h.1"/>',pause:'<path d="M8 5v14m8-14v14" stroke-width="4"/>'};function qs(n){return'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+k2[n]+"</svg>"}const z2='<div class="brand"><div class="brand-main"><i></i>ВИРАЖ</div><div class="brand-sub"><b></b>KART CLUB<b></b></div></div>',oi=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;"),ue=(n,t,e="",i="",s="")=>`<button data-a="${n}" class="${e}">${i?qs(i):""}<span>${t}</span>${s?qs(s):""}</button>`,Ze=(n,t,e,i="")=>`<button class="icon ${i}" data-a="${n}" title="${t}" aria-label="${t}">${qs(e)}</button>`;function O2(n){const{mode:t}=n.cfg,e=n.cfg.weapons&&n.cfg.track!==11||t===3,i=t===3?10:n.cfg.track,s=Bs(t,n.people.length)&&i!==11,r=(...l)=>l.map(h=>"<kbd>"+oi(Mc(Ct.keys[h]))+"</kbd>").join(""),o=(l,h,f)=>"<section><div>"+h+"</div><article><b>"+l+"</b><p>"+f+"</p></article></section>",a=t===3?"90 СЕКУНД":(ks(i).L/1e3).toFixed(2).replace(".",",")+" КМ",c=s?["Свободная тренировка","Сравните время на основной дороге и на экспрессе. Движущиеся препятствия отключены."]:r0[i];return`<div id="brief">
    <main>
     <header><span class="briefRound">${cc[t]}${t===2?"  /  "+n.round+" из "+n.rounds:""}</span><div>До отсчёта <strong id="briefSec">20</strong> с</div><i id="briefBar"></i></header>
     <div class="briefGrid">
      <article><div class="briefPhoto"><img src="/tracks/${i}.webp" alt="${Fr[i]}"><div><small>${a}</small><h1>${Fr[i]}</h1></div></div>
      <aside><b>${qs("bolt")} ${c[0]}</b><p>${c[1]}</p></aside><p class="briefMode">${!e&&t===0?"Круговая гонка без капсул. Используйте ускорители.":s0[t]} ${t===3?"":i0[i]+"."}</p></article>
      <div class="briefRight">
       <nav><button id="briefKeys" data-a="briefKeys" aria-pressed="true">Управление</button>${e?'<button id="briefGear" data-a="briefGear" aria-pressed="false">Арсенал · 27</button>':""}</nav>
       <div class="briefKeys">
        ${o("Газ и тормоз",r(0,1),"Сбавляйте скорость до входа в вираж.")}
        ${o("Поворот",r(2,3),"Для перестроения коротко поверните туда и обратно.")}
        ${o("Дрифт",r(4),"Удерживайте с поворотом. Когда появятся искры, отпустите для турбо.")}
        ${o("Трюк в воздухе",r(6),"Нажмите после отрыва от дороги. На посадке получите ускорение.")}
        ${e?o("Применить бонус",r(5)+"<kbd>E</kbd>","Подберите капсулу. При угрозе сзади используйте защиту."):o("Прыжок",r(9),"Короткий прыжок с земли. Дрифт выполняется отдельно.")}
       </div>
       <div class="briefGear" tabindex="0">${Vs.slice(1).map(([l,h,,f],u)=>o(l,hc(u+1),Tp[f]+" · "+h)).join("")}</div>
      </div>
     </div>
     <footer><span>Готовы <b id="briefReady" aria-live="polite"></b></span><div id="briefDots"></div><button class="primary" data-a="skip" id="skip">Пропустить</button></footer>
    </main>
  </div>`}let xd;function Nu(n,t,e){const i=u=>document.getElementById(u),s=Math.min(2e4,Math.max(0,n.next-Date.now()-e)),r=String(Math.ceil(s/1e3)),o=i("briefSec");o.textContent!==r&&(o.textContent=r),i("briefBar").style.transform="scaleX("+s/2e4+")";const a=i("briefDots");if(xd===n)return;xd=n;const c=t+n.people.map(u=>u.online&&!u.bot&&!u.withdrawn?Number(n.ready?.includes(u.id)):"-").join("");if(a.dataset.key===c)return;a.dataset.key=c;const l=n.people.filter(u=>u.online&&!u.bot&&!u.withdrawn),h=u=>n.ready?.includes(u);i("briefReady").textContent=l.filter(u=>h(u.id)).length+"/"+l.length,a.innerHTML=l.map(u=>'<i title="'+oi(u.name)+'" class="'+(h(u.id)?"ready":"")+'"></i>').join("");const f=i("skip");f.disabled=!!h(t),f.textContent=f.disabled?"Вы готовы ✓":"Пропустить"}class V2{queue=[];held=ec;latest=ec;clear(){this.queue.length=0,this.held=this.latest=ec}push(t,e){if(e.key===this.latest.key&&e.turn===this.latest.turn)return;const i=this.queue[this.queue.length-1];this.queue.push({time:Math.max(t,i?.time??0),input:e}),this.latest=e}at=t=>{let e=0;for(;this.queue.length&&this.queue[0].time<=t+1e-6;){const i=this.queue.shift().input,s=i.key&~this.held.key;s&(ii|si)&&(e&=-13),e|=s&(ii|si|Nc|Uu|O0|Du),this.held=i}return this.held.key&(ii|si)&&(e&=-13),e?{key:this.held.key|e,turn:this.held.turn}:this.held}}const ic=new Map,W0=["Основная","Экспресс","Секретный путь"],Xh=(n,t,e,i)=>["virage.split.v1",n,t,e,i].join(".");function qh(n){if(!ic.has(n)){let t=0;try{t=Number(localStorage.getItem(n))}catch{}ic.set(n,Number.isFinite(t)&&t>0?t:1/0)}return ic.get(n)}let _d="",Pl="";function X0(n,t,e,i){const s=Xh(n,t,e.gate,e.branch),r=i+"-"+s+"-"+e.at;if(_d===r)return Pl;_d=r;const o=qh(s),a=qh(Xh(n,t,e.gate,e.branch?0:e.gate));if(e.seconds<o){ic.set(s,e.seconds);try{localStorage.setItem(s,String(e.seconds))}catch{}}const c=Number.isFinite(a)?a:o,l=e.seconds-c,h=Number.isFinite(c)?" · "+(l>0?"+":"")+l.toFixed(2)+" с к "+(Number.isFinite(a)?e.branch?"основной":"объезду":"рекорду"):" · первый заезд";return Pl=W0[e.branch]+" · "+e.seconds.toFixed(2)+" с"+h,Pl}function H2(n){const t=n.results[0]?.sectors;if(!Bs(n.cfg.mode,n.people.length)||!t?.length)return"";const e=n.people[0].car;return"<small>Лучшие участки на этом карте</small><table><thead><tr><th>Развилка</th><th>Основная</th><th>Объезд</th></tr></thead><tbody>"+[1,2].map(s=>{const r=o=>{const a=qh(Xh(n.cfg.track,e,s,o));return Number.isFinite(a)?a.toFixed(2)+" с":"—"};return"<tr><td>"+W0[s]+"</td><td>"+r(0)+"</td><td>"+r(s)+"</td></tr>"}).join("")+"</tbody></table>"}const vd=fs.map(n=>1/(3+n[2][4]));class q0{plane=new _2;copies=[];view=[];moved=new Uint8Array(14);walls=new Float64Array(28);order=new Uint8Array(14);visual=!1;copy(t,e){if(!this.visual||this.moved[e])return t[e];this.moved[e]=1;const i=this.copies[e]??(this.copies[e]={});return t[e]=Object.assign(i,t[e])}previous=[];saved=[];display(t,e,i,s=-1,r,o){const a=this.previous;this.previous=this.view,this.view=a;const c=this.saved;this.saved=this.copies,this.copies=c,this.view.length=t.length;for(let l=0;l<t.length;l++)this.view[l]=t[l];return this.solve(this.view,e,i,!0,s,r,o),this.view}solve(t,e,i,s=!1,r=-1,o,a){const c=t.length;if(c<2)return;this.visual=s,this.moved.fill(0);const l=this.plane,h=e.id===10;for(let f=0;f<c;f++){const u=t[f];let m=f;for(;m>0;){const g=t[this.order[m-1]];if(g.x<u.x||g.x===u.x&&g.s<=u.s)break;this.order[m]=this.order[m-1],m--}this.order[m]=f;const v=Hs(e.id,Dt(u.s,e.L)/e.L,u.branch,i),x=h||v.open||!!u.air||!!u.wing;this.walls[f*2]=x?-1/0:v.center-v.half+1.44,this.walls[f*2+1]=x?1/0:v.center+v.half-1.44}for(let f=0;f<96;f++){let u=0;for(let m=0;m<c;m++)for(let v=m+1;v<c;v++){const x=this.order[f%2?c-1-m:m],g=this.order[f%2?c-1-v:v];if(l.padding=a?a[x]+a[g]:0,!l.pair(t[x],t[g],e,i,o?.[x],o?.[g]))continue;const p=Math.abs(t[x].y-t[g].y),d=p>1.65?(p-1.65)*7:0;if(l.gap+d>=0)continue;const _=this.copy(t,x),y=this.copy(t,g),M=vd[_.car],b=vd[y.car],T=s&&c===2;let E=T&&x===r?0:T&&g===r?1:M/(M+b);const w=(-l.gap-d)*(f<3?1:1.38)+.006,S=l.nx*w,A=l.nz*w/l.scale,R=_.x,I=y.x,P=_.s,D=y.s,z=S>0?this.walls[2*x+1]-R:R-this.walls[2*x],q=S<0?this.walls[2*g+1]-I:I-this.walls[2*g];if(E&&1-E&&Math.abs(S)>1e-5&&(E*Math.abs(S)>z?E=Math.max(0,z/Math.abs(S)):(1-E)*Math.abs(S)>q&&(E=1-Math.max(0,q/Math.abs(S)))),_.x+=E*S,y.x-=(1-E)*S,s?(_.s+=E*A,y.s-=(1-E)*A):(La(_,e,E*A,h),La(y,e,-(1-E)*A,h),E&&_.s===P&&A?La(y,e,-E*A,h):E<1&&y.s===D&&A&&La(_,e,(1-E)*A,h)),!h&&(s&&(_.y=Math.max(_.y,De(e.id,Dt(_.s,e.L)/e.L,e.L,_.branch)),y.y=Math.max(y.y,De(e.id,Dt(y.s,e.L)/e.L,e.L,y.branch))),Wh(_,e,i),Wh(y,e,i),s&&(E===0||E===1)&&Math.abs(_.x-y.x-R+I-S)>1e-5)){const k=Math.sign(P-D)||1;E?_.s=P+k*Math.max(Math.abs(A),4.21/l.scale-Math.abs(P-D)):y.s=D-k*Math.max(Math.abs(A),4.21/l.scale-Math.abs(P-D))}u++}if(!u)break}if(s&&!h){for(let f=0;f<c;f++)if(this.moved[f]){const u=t[f];u.y=Math.max(u.y,De(e.id,Dt(u.s,e.L)/e.L,e.L,u.branch))}}}}const Bc=[[.54,.66,.97],[.843,1.278,1.42],[.79,.596,.85],[.82,.913,.81],[.55,.478,.65],[.74,.54,.84],[.45,.637,1],[.48,.625,.78],[.8,.58,.98],[.67,.642,.94],[.884,.931,.89],[.72,.534,.8],[.69,.54,.84],[0,1.297,1.88]],Fu=[16775657,4587506,16764697,4653042,16773564,16768051,16120831,16765468,16755482,5636069,16643804,16240001,14125823,9564992],Ll=[[1.052,.45,.51,1.1,.529,.711],[1.04,.423,.486,1.08,.506,.7],[1.018,.536,.644,1.112,.582,.786],[1.02,.471,.551,1.092,.525,.72],[1.02,.446,.483,1.047,.488,.57],[1.002,.527,.61,1.08,.567,.75],[1.043,.447,.523,1.1,.548,.753],[1.012,.423,.483,1.07,.523,.64],[1.001,.558,.635,1.099,.575,.8],[1.032,.462,.538,1.087,.519,.66],[1.018,.454,.48,1.05,.482,.58],[1.009,.532,.649,1.09,.569,.773],[1.035,.467,.552,1.077,.497,.642],[1.025,.411,.489,1.063,.523,.661]];function G2(n,t){const e=t?3:0;return[Ll[n][e],Ll[n][e+1],Ll[n][e+2]]}class W2{x=0;z=0;vx=0;vz=0;compression=0;speed=0;dx=0;dz=0;loadSum=0;reset(){this.x=this.z=this.vx=this.vz=0,this.compression=this.speed=this.dx=this.dz=this.loadSum=0}load(t,e){if(!t.kick)return;const i=t.a===e?0:2,s=t.kick[i]*.1,r=t.kick[i+1]*.1;this.dx+=s,this.dz+=r,this.loadSum+=Math.hypot(s,r)}advance(t){this.loadSum&&(this.vx=rt(this.vx+this.dx,-28,28),this.vz=rt(this.vz+this.dz,-20,20),this.speed=rt(this.speed+this.loadSum*1.67,-43,43),this.dx=this.dz=this.loadSum=0);const e=Math.exp(-9*t);if(this.x=rt((this.x+this.vx*t)*e,-1.23,1.23),this.z=rt((this.z+this.vz*t)*e,-.91,.91),this.vx*=e,this.vz*=e,this.compression||this.speed){const i=this.compression,s=this.speed+11*i,r=Math.cos(24*t),o=Math.sin(24*t),a=Math.exp(-11*t);this.compression=rt((i*r+s*o/24)*a,-.42,1.16),this.speed=(s*r-24*i*o)*a-11*this.compression}Math.abs(this.x)+Math.abs(this.z)+Math.abs(this.vx)+Math.abs(this.vz)+Math.abs(this.compression)+Math.abs(this.speed)<1e-4&&this.reset()}}const lo=24,Il=.139;class X2{position=new Pe(new Float32Array(lo*4*3),3);colors=new Pe(new Float32Array(lo*4*4),4);mesh;points=[];pool=Array.from({length:lo},()=>({a:new N,b:new N,right:new N,age:0,hot:0}));point=new N;constructor(t){const e=new Ue,i=[];for(let r=0;r<lo-1;r++)for(const o of[0,2]){const a=r*4+o;i.push(a,a+1,a+4,a+4,a+1,a+5)}e.setAttribute("position",this.position),e.setAttribute("color",this.colors),e.setIndex(i);const s=new $i({transparent:!0,vertexColors:!0,blending:uc,side:_n,depthWrite:!1});s.forceSinglePass=!0,this.mesh=new ve(e,s),this.mesh.frustumCulled=!1,this.mesh.visible=!1,t.add(this.mesh)}update(t,e,i,s,r,o){const a=this.points;if(this.mesh.visible=!1,o||t.fall||t.out||t.finished||r>.12)for(;a.length;)this.pool.push(a.pop());if(!(t.fall||t.out||t.finished)){for(const c of a)c.age+=r;for(;a.length&&a[a.length-1].age>Il;)this.pool.push(a.pop());if(s>.08&&t.v>30){const[c,l]=Bc[t.car];if(this.point.set(-(c||.108),l,-2.36).applyQuaternion(i).add(e),a.length&&a[0].a.distanceTo(this.point)>Math.max(3,r*190))for(;a.length;)this.pool.push(a.pop());const h=a.length>1&&a[1].age<Il/(lo-1),f=h?a[0]:this.pool.pop()??a.pop();f.a.copy(this.point),f.b.set(c||.108,l,-2.36).applyQuaternion(i).add(e),f.right.set(1,0,0).applyQuaternion(i),f.age=0,f.hot=s,h||a.unshift(f)}if(!(a.length<2)){for(let c=0;c<a.length;c++){const l=a[c],h=rt(1-l.age/Il,0,1),f=.084*h*(2-h)*l.hot;for(let u=0;u<4;u++){const m=u<2?l.a:l.b,v=u%2?f:-f,x=4*c+u;this.position.setXYZ(x,m.x+l.right.x*v,m.y+l.right.y*v,m.z+l.right.z*v),this.colors.setXYZW(x,.06+.42*h*h,.25+.66*h,1,h*h*l.hot*.59)}}this.position.needsUpdate=this.colors.needsUpdate=!0,this.mesh.geometry.setDrawRange(0,12*(a.length-1)),this.mesh.visible=!0}}}}const As=256;function q2(){return{brake:0,fallSpeed:0,flash:0,side:1,smoke:0,sparks:0,thrust:0,level:0,last:[null,null]}}class $2{live=[];pool=Array.from({length:As},()=>({p:new N,v:new N,gravity:new N,drag:0,age:0,life:0,size:0,tint:0,angle:0,spark:!1}));spawn(){const t=this.pool.pop();return t.age=t.drag=0,this.live.push(t),t}data=new Uh(new Float32Array(As*4),4);mesh;temp=new We;color=new Xt;count=0;nozzle=new N;constructor(t){const e=new gs;e.setAttribute("params",this.data);const i=new jn({transparent:!0,depthWrite:!1,vertexShader:`
        attribute vec4 params;
        varying vec2 coord;
        varying vec4 tint;
        void main(){
          coord=uv*2.-1.;
          tint=vec4(instanceColor,params.w);
          float c=cos(params.z),s=sin(params.z);
          vec4 center=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
          center.xy+=mat2(c,s,-s,c)*(position.xy*params.xy);
          gl_Position=projectionMatrix*center;
        }`,fragmentShader:`
        varying vec2 coord;
        varying vec4 tint;
        void main(){
          float alpha=max(0.,1.-dot(coord,coord));
          gl_FragColor=vec4(tint.rgb,tint.a*alpha*alpha);
          #include <colorspace_fragment>
        }`});this.mesh=new _i(e,i,As),this.mesh.setColorAt(0,this.color),this.mesh.frustumCulled=!1,this.mesh.count=0,t.add(this.mesh)}stamp(t,e,i,s,r,o){const a=this.count;a>=As||(this.temp.matrix.makeTranslation(t.x,t.y,t.z),this.mesh.setMatrixAt(a,this.temp.matrix),this.mesh.setColorAt(a,this.color.setHex(e)),this.data.setXYZW(a,i,s,r,o),this.count++)}airflow(t,e,i,s){if(i<.015||s===0)return;const r=Math.tan(t.fov*Math.PI/360);for(let o=0;o<s*6;o++){const a=o%2?1:-1,c=(o*.618034+e*(.85+.023*o))%1,l=.41+.55*c*c,h=Math.sin(o*37.4)*.69,f=8/(l+.07),u=this.nozzle.set(a*l*t.aspect,h*l,-1/r).multiplyScalar(r*f).applyQuaternion(t.quaternion).add(t.position),m=i*.26*Math.sin(c*Math.PI)**2;this.stamp(u,13758207,.52+1.9*c,.05,Math.atan2(h,a*t.aspect),m)}}clash(t,e,i,s,r=!0){const o=(1-i)**1.18*(r?1:.58),a=.45+.77*s,c=Math.max(0,1-2.7*i)*(r?1:.58);if(c>0&&(this.stamp(t,16747033,3.8*a,3.8*a,0,.84*c),this.stamp(t,16772202,5.1*a,.65*a,.14,c),this.stamp(t,16776420,1.8*a,1.8*a,0,c)),r&&s>.4)for(let l=0;l<6;l++){const h=l*1.047+.29,f=a*(.35+2.55*(1-Math.exp(-4*i))),u=this.nozzle.set(Math.cos(h)*f,.21+Math.sin(h)*f*.86+i*(2.45-3.1*i),0).applyQuaternion(e.quaternion).add(t);this.stamp(u,16745505,.512*a,.331*a,h+i*8,o),this.stamp(u,16776100,.265*a,.167*a,h+i*8,o)}for(let l=0;l<11;l+=r?1:2){const h=.13+l*.5712+.19*Math.sin(2.07*l),f=Math.cos(h),u=Math.sin(h),m=u<0?1+.57*u:1,v=a*(.35+i*(3.25+l%3))*(l%2?.84:1)*m,x=this.nozzle.set(f*v,u*v-.32*i*i,0).applyQuaternion(e.quaternion).add(t),g=(1.03+.49*(l*7%4))*a*(1-.64*i)*m;this.stamp(x,l%3?16755475:16770409,g,.24*a,h,Math.min(1,o*1.65)),this.stamp(x,16776683,g*.64,.112*a,h,Math.min(1,2*o)),u>0&&l%2&&(x.set(f*v*1.32-.28,u*v*1.1+.13-i*i*.96,0).applyQuaternion(e.quaternion).add(t),this.stamp(x,16772456,.32*a,.19*a,h,o))}}burst(t,e,i,s,r){const o=i===1,a=i===2;for(let c=0;c<s&&this.live.length<As-40;c++){const l=c*2.39996+Math.random()*.5,h=(o?17:a?6:11)*(.38+.62*Math.random()),f=this.spawn();f.p.copy(t),f.v.set(Math.cos(l)*h,(a?3:1)+Math.random()*h*.89,Math.sin(l)*h).applyQuaternion(e),f.spark=!o||c%3!==0,f.life=(o?.36:a?.23:.15)*(.72+Math.random()*.67),f.size=(f.spark?a?.32:.68:2.7)*(.68+Math.random()*.64),f.tint=f.spark?c%4?r:16774332:16736804,f.angle=l,f.gravity.set(0,a?-32:-19,0).applyQuaternion(e),f.drag=o?3:1.9}}emit(t,e,i,s,r,o,a,c,l){const h=Fc(e.charge),f=c&&e.drift?rt((Math.abs(e.slip)-.14)*1.25,0,1)*rt(e.v/38,0,1):0,u=t.thrust,m=l&&c&&e.v>12;if(m&&Math.random()<i*s*30){const _=this.nozzle.set(Math.random()>.5?1.12:-1.12,.15,-1.23).applyQuaternion(a).add(r);this.burst(_,o,2,4,9693951)}const v=c&&e.prev&Ar&&e.v>1;t.brake+=((v?1:0)-t.brake)*(1-Math.exp(-i*21));const x=[16764268,5110783,16764722,16738025][h];t.flash=h>t.level?1:t.flash*Math.exp(-i*9);const g=c?rt((t.fallSpeed-5)/16,0,1):0;if(t.fallSpeed=e.air&&!e.fall?-e.vy:0,t.brake>.03||f||g)for(const _ of[-1,1]){if(t.brake>.03){const M=this.nozzle.set(_*.66,1.005,-1.59).applyQuaternion(a).add(r);this.stamp(M,16717577,1.12,.62,0,t.brake*.92),this.stamp(M,16763778,.43,.18,0,t.brake)}const y=this.nozzle.set(_*1.11,.16,-1.49).applyQuaternion(a).add(r);if(h&&f&&this.stamp(y,x,1.22+t.flash*.78,.68+t.flash*.58,0,f*(.51+t.flash*.49)),g){const M=1+Math.floor(g*s*3);for(let b=0;b<M&&this.live.length<As-32;b++){const T=this.spawn();T.p.copy(y),T.v.set(-_*(2+3*g+b*.6),.85+b*.84,-e.v*(.28-.08*b)).applyQuaternion(o),T.gravity.set(0,-12,0).applyQuaternion(o),T.drag=2.8,T.life=.18+.035*b,T.size=.9+g*1.2,T.tint=l?12053247:15330810,T.angle=_*.16,T.spark=l&&b>0}}}if(u>.04)for(const _ of[-1,1]){const y=this.nozzle.set(_*.53,.73,-1.98).applyQuaternion(a).add(r);this.stamp(y,5631999,1.35,1.35,0,u*.64)}const p=h>t.level;t.level=h;const d=Math.min(i,.06)*s;t.smoke+=d*(m?0:f)*32,t.sparks+=d*(f*(10+h*5)+u*9),p&&f>.1&&(t.sparks+=3);for(const _ of[!1,!0]){const y=_?"sparks":"smoke",M=Math.floor(t[y]);t[y]-=M;for(let b=0;b<M&&this.live.length<As-32;b++){const T=_?Math.random()<.5?-1:1:t.side*=-1,E=_&&u>.1&&!f;if(!E&&!f)continue;const w=this.spawn(),S=Bc[e.car];w.p.set(T*(E?S[0]:1.08),E?S[1]:.16,E?-2.16:-1.4).applyQuaternion(a).add(r),w.v.set(-T*(1+Math.random()*4),E?Math.random()-.5:1+Math.random()*3,-e.v*(_?.72:.74)).applyQuaternion(o),w.life=_?.085+Math.random()*.065:.19+Math.random()*.1,w.size=_?.36+Math.random()*.36:.76+Math.random()*.45,w.tint=E?10485759:_?x:14871028,w.angle=T*(.4+Math.random()*.75),w.spark=_}}}draw(t){let e=0;for(const i of this.live){const s=i.age/i.life;if(s>=1){this.pool.push(i);continue}this.live[e++]=i;const r=Math.min(1,(i.age+.012)*50)*(1-s)**1.25,o=i.size*(i.spark?1-s*.6:.4+s*1.5);this.stamp(i.p,i.tint,o,i.spark?.125:o,i.angle,r*(i.spark?1:.48)),i.spark&&this.stamp(i.p,16776174,o*.55,.058,i.angle,r),i.age+=t,i.drag&&i.v.multiplyScalar(Math.exp(-t*(i.drag||0))).addScaledVector(i.gravity,t),i.p.addScaledVector(i.v,t)}this.live.length=e,this.mesh.count=this.count,this.count&&(this.mesh.instanceMatrix.needsUpdate=this.data.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)),this.count=0}}const yd="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}";class j2{step=0;samples=0;elapsed=0;fast=0;adapt(t){if(t<=0||t>.12||(this.samples++,this.elapsed+=t,this.elapsed<2.5))return;const e=this.elapsed*1e3/this.samples;this.fast=e<16.95?this.fast+1:0,e>19.5?this.step=Math.min(3,this.step+1):this.fast>=3&&(this.step=Math.max(0,this.step-1),this.fast=0),this.elapsed=this.samples=0}target=new qi(1,1,{depthTexture:new vu(1,1)});glow=new qi(1,1,{depthBuffer:!1});scene=new xc;extract=new xc;camera=new Au(-1,1,1,-1,0,1);u={frame:{value:this.target.texture},zmap:{value:this.target.depthTexture},glowMap:{value:this.glow.texture},quality:{value:1},stepUV:{value:new Wt},sun:{value:new N},speed:{value:0},pulse:{value:0},time:{value:0},blur:{value:0},origin:{value:new Wt(.5,.52)}};constructor(){const t=new gs(2,2);this.extract.add(new ve(t,new jn({uniforms:{frame:this.u.frame,stepUV:this.u.stepUV,zmap:this.u.zmap,sun:this.u.sun},vertexShader:yd,fragmentShader:`varying vec2 v;uniform sampler2D frame,zmap;uniform vec2 stepUV;uniform vec3 sun;
      void main(){
        vec3 light=vec3(0.);
        for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
          vec3 a=texture2D(frame,v+vec2(float(i),float(j))*stepUV*1.6).rgb;
          light+=a*smoothstep(.72,1.,max(max(a.r,a.g),a.b));
        }
        float rays=0.;
        if(sun.z>0.){
          vec2 dir=sun.xy-v;
          for(int i=1;i<=9;i++){
            float z=.09/max(.0002,1.-texture2D(zmap,v+dir*float(i)*.065).x);
            rays+=smoothstep(220.,370.,z);
          }
          rays*=exp(-dot(dir,dir)*5.)/9.;
        }
        gl_FragColor=vec4(light/9.,rays);
      }`}))),this.scene.add(new ve(t,new jn({uniforms:this.u,vertexShader:yd,depthTest:!1,depthWrite:!1,fragmentShader:`uniform sampler2D frame,zmap,glowMap;
      uniform float speed,pulse,time,blur,quality;uniform vec2 origin,stepUV;uniform vec3 sun;
      varying vec2 v;
      float depth(vec2 p){return .09/max(.0002,1.-texture2D(zmap,p).x);}
      float luma(vec3 x){return dot(x,vec3(.299,.587,.114));}
      void main(){
        vec2 d=v-origin;
        float r=length(d),rim=smoothstep(.28,.65,r);
        vec3 c=texture2D(frame,v).rgb;
        if(quality>.5){
          vec3 l=texture2D(frame,v-vec2(stepUV.x,0.)).rgb;
          vec3 h=texture2D(frame,v+vec2(stepUV.x,0.)).rgb;
          vec3 t=texture2D(frame,v+vec2(0.,stepUV.y)).rgb;
          vec3 b=texture2D(frame,v-vec2(0.,stepUV.y)).rgb;
          vec2 grad=abs(vec2(luma(l-h),luma(t-b)));
          vec3 aa=mix((l+h)*.5,(t+b)*.5,grad.x/(grad.x+grad.y+.001));
          c=mix(c,aa,smoothstep(.06,.34,length(grad))*.39);
        }
        if(blur>0.&&rim>.002&&speed>.03){
          // Keep the driver and the vanishing point sharp. Use bilinear
          // sampling in the periphery, where motion reads most strongly.
          vec2 stride=d*(.0125*speed*rim*blur);
          c=(c*1.35+texture2D(frame,v-stride).rgb+texture2D(frame,v-stride*2.).rgb+
             texture2D(frame,v-stride*3.).rgb+texture2D(frame,v-stride*4.).rgb*.65)*.2;
        }
        if(quality>1.5){
          float z=depth(v),ao=0.;
          vec3 glow=texture2D(glowMap,v).rgb*2.;
          for(int i=0;i<8;i++){
            float a=float(i)*2.39996; vec2 dir=vec2(cos(a),sin(a));
            float rad=3.+float(i)*1.5;
            if(z<94.){
              float diff=z-depth(v+dir*stepUV*rad);
              ao+=smoothstep(.06,.38,diff)*(1.-smoothstep(.46,2.4,diff));
            }
            glow+=texture2D(glowMap,v+dir*stepUV*rad).rgb;
          }
          c*=1.-.044*ao*(1.-smoothstep(66.,94.,z));
          c+=glow*.017;
          c+=vec3(1.,.79,.52)*texture2D(glowMap,v).a*.117;
        }
        if(rim>.001 && speed>.055){
          float spoke=atan(d.y,d.x)*27.;
          float seed=fract(sin(floor(spoke)*41.31)*917.75);
          float path=fract(time*(.94+seed*.87)+seed*4.);
          float thin=1.-smoothstep(.0,.036+.061*seed,abs(fract(spoke)-.5));
          float streak=thin*(1.-smoothstep(.0,.076+.099*speed,abs(r-.185-.61*path)));
          streak*=smoothstep(.0,.2,path)*(1.-smoothstep(.75,1.,path));
          c+=mix(vec3(.39,.75,.98),vec3(.86,.95,1.),seed)*rim*
            (speed*speed*streak*.67+pulse*.085);
        }
        c=mix(vec3(luma(c)),c,1.055);
        c=max(c,vec3(0.))*(1.-.15*rim);
        c=c*(1.08/(1.+c*.12));
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`})))}draw(t,e,i,s,r,o,a,c=0,l=1){if(l===0&&s<.015&&r<.01){t.render(e,i);return}const h=1-.06*this.step,f=Math.max(1,Math.round(t.domElement.width*h)),u=Math.max(1,Math.round(t.domElement.height*h));this.target.setSize(f,u);const m=this.u;m.quality.value=l,m.stepUV.value.set(1/f,1/u),m.origin.value.x=.5+.091*c,m.speed.value=s,m.pulse.value=r,m.time.value=o,m.blur.value=a;const v=m.sun.value.set(-.57,.46,-.84).normalize().transformDirection(i.matrixWorldInverse),x=v.z<-.4&&!e.userData.night;v.applyMatrix4(i.projectionMatrix),v.set(.5+.5*v.x,.5+.5*v.y,x?1:0),t.setRenderTarget(this.target),t.render(e,i),l>=2&&(this.glow.setSize(Math.ceil(f/4),Math.ceil(u/4)),t.setRenderTarget(this.glow),t.render(this.extract,this.camera)),t.setRenderTarget(null),t.render(this.scene,this.camera)}}class Y2{lines=new T0(new Ue,new b0({vertexColors:!0,transparent:!0,opacity:.88,depthTest:!1}));constructor(t){for(const e of["position","color"])this.lines.geometry.setAttribute(e,new Pe(new Float32Array(8192*3),3).setUsage($o));t.add(this.lines),this.lines.frustumCulled=!1,this.lines.renderOrder=999,this.lines.visible=!1}update(t,e,i,s,r,o){if(this.lines.visible=r,!r)return;const a=ks(t),c=this.lines.geometry,l=c.getAttribute("position"),h=c.getAttribute("color"),f=new Xt;let u=0;function m(g,p,d){u+2>l.count||(f.setHex(d),l.setXYZ(u,g.x,g.y,g.z),h.setXYZ(u++,f.r,f.g,f.b),l.setXYZ(u,p.x,p.y,p.z),h.setXYZ(u++,f.r,f.g,f.b))}const v=e[i];if(t!==10)for(let g=Math.floor(v.s)-14;g<v.s+96;g++){const p=Dt(g,a.L)/a.L;if(!pi(t,p))for(const d of[0,...p>=.115&&p<.22?[1]:p>=.705&&p<.815?[2]:[]]){const _=Hs(t,p,d,s),y=(M,b)=>a.pos(g,M+_.center,De(t,p,a.L,d)+b,d,s);if(m(y(-_.half,.08),y(_.half,.08),3735473),!_.open)for(const M of[-1,1])m(y(_.half*M,0),y(_.half*M,1.4),16747056)}}function x(g,p,d,_,y,M,b,T=2){const E=(w,S,A)=>a.pos(g+S*M,p+w*y,d+A*T,_,s);for(const w of[-1,1])for(const S of[-1,1])m(E(w,S,0),E(w,S,1),b),m(E(w,S,0),E(-w,S,0),b),m(E(w,S,1),E(w,-S,1),b)}for(const g of e)x(g.s,g.x,g.y,g.branch,1.225,1.61,5627903);if(!o){for(const g of a.features)if(g.kind==="hazard"||g.kind==="crate"){const p=g.kind==="hazard"?Gs(t,g,s):{...g,y:0,w:1.35,z:1.35,h:2.68};x(p.s,p.x,p.y,g.branch,p.w,p.z,16728182,p.h)}}c.setDrawRange(0,u),l.needsUpdate=h.needsUpdate=!0}}function Ro(n,t,e,i,s){const r=[],o=[],a=h=>Math.sign(h)*Math.abs(h)**i;for(const[h,[f,u,m,v,x=0]]of e.entries())for(let g=0;g<s;g++){const p=$t*g/s;if(r.push(x+m*a(Math.cos(p)),u+v*a(Math.sin(p)),f),!h)continue;const d=(h-1)*s+g,_=(h-1)*s+(g+1)%s;o.push(d,_,d+s,_,_+s,d+s)}const c=s*(e.length-1);for(let h=1;h<s-1;h++)o.push(0,h+1,h,c,c+h,c+h+1);const l=new Ue;return l.setAttribute("position",new Se(r,3)),l.setIndex(o),l.computeVertexNormals(),pn(n,l,t,0,0,0)}const K2=[.7,1.68,.5,1.45,.67,1.13,1.94,.3,1.02,.83,2.1,.26,1.3,1.97],sc=11192021;function Z2(n,t,e,i,s,r,o,a){const c=a?36:20,l=[[-.48,.61],[-.5,.82],[-.48,.94],[-.38,.995],[0,1],[.38,.995],[.48,.94],[.5,.82],[.48,.61]],h=new bu(l.map(([u,m])=>new Wt(m*e,u*i)),c);if(pn(n,h,1581367,0,0,0).rotation.z=Math.PI/2,dt(n,be,0,0,0,e*.7,i,18).rotation.z=Math.PI/2,re(n,sc,t*i*.5,0,0,e*.66,.034,c).rotation.y=Math.PI/2,re(n,o,t*i*.496,0,0,e*.83,.012,c).rotation.y=Math.PI/2,(s===4||s===9||s===10)&&(re(n,jt,t*i*.484,0,0,e*.79,.036,c).rotation.y=Math.PI/2,dt(n,s===9?o:sc,t*i*.49,0,0,e*.54,.043,c,.82).rotation.z=Math.PI/2,re(n,r,t*i*.51,0,0,e*.447,.021,c).rotation.y=Math.PI/2),s===5||s===8||s===11){const u=s===8?16:12;for(let m=0;m<u;m++){const v=St(n);v.rotation.x=m*$t/u,B(v,2437193,0,e*.99,0,i*.89,.052,e*.246).rotation.y=(m%2?1:-1)*.12}}(s===3||s===12||s===13)&&(dt(n,ot,t*i*.49,0,0,e*.62,.039,c).rotation.z=1.57,re(n,xt(o),t*i*.508,0,0,e*.52,.012,c).rotation.y=1.57);const f=[5,3,8,3,0,6,5,6,8,4,0,5,3,3][s];for(let u=0;u<f;u++){const m=St(n,t*i*.467,0,0);m.rotation.x=$t*u/f,B(m,s%2?r:sc,0,e*.395,0,.056,e*.524,e*(f<5?.205:.121)).rotation.x=.22*t,a&&(dt(m,jt,.053*t,e*.29,.029,.017,.024,6).rotation.z=Math.PI/2,B(m,o,.028*t,e*.472,.013*t,.014,.106,.014).rotation.x=.22*t)}if(dt(n,ot,t*i*.48,0,0,e*.31,.052,a?24:12).rotation.z=Math.PI/2,dt(n,r,t*(i*.5+.013),0,0,e*.21,.031,a?16:8).rotation.z=Math.PI/2,a&&![5,6,8,11].includes(s)){const u=[],m=[];for(let x=0;x<24;x++){const g=u.length/3;for(const p of[-.395,-.31,0,.31,.395]){const d=e*(Math.abs(p)>.38?.991:1-.012*Math.abs(p))+.004;for(const _ of[-.03,.03]){const y=$t*x/24+_+Math.abs(p)*.257;u.push(p*i,d*Math.cos(y),d*Math.sin(y))}}for(let p=g;p<g+8;p+=2)m.push(p,p+1,p+2,p+2,p+1,p+3)}const v=new Ue;v.setAttribute("position",new Se(u,3)),v.setIndex(m),v.computeVertexNormals(),pn(n,v,2437193,0,0,0)}}function J2(n,t,e,i){const s=K2[t],r=3.63+.15*(t%5);for(const o of[-1,1]){const a=St(n);a.rotation.y=o*Math.PI/2;const c=[];for(let l=0;l<=12;l++){const h=l/12,f=.32*Math.sin(Math.PI*h)-.51*h+.27*h**9,u=(1-.64*h*h)*(.91+.14*(t%3));c.push([r*h,f,u,.041+.05*(1-h),o*s*h*h])}Ro(a,e,c,.72,14);for(const l of[3,8,10]){const h=c.slice(l,l+2).map(([f,u,m,v,x])=>[f,u,m+.016,v+.009,x]);Ro(a,l===10?ot:i,h,.72,14)}for(let l=0;l<12;l++){const h=f=>[o*c[f][0],c[f][1],c[f][2]-o*c[f][4]];Rt(n,ot,h(l),h(l+1),.064)}Rt(n,sc,[o*.46,-1.81,-.32],[o*r*.61,.02,-s*.38],.038),Rt(n,ot,[o*.55,-1.78,-.31],[o*r*.28,.14,.26],.052),Vt(n,xt(Ie),o*r,-.25,-s,.115,.076,.25)}dt(n,ot,0,-.54,-.74,.092,1.21)}const ke=[-1,1],de=11192021,Vn=2701648,Qn=16773055,Dn=Math.PI;function Q2(n,t,e,i){const s=Fu[t],r=i?24:14,o=xt(16725284),a=xt(12582911),c=xt(16768077),[l,h,f]=Bc[t];function u(d,_,y=.58,M=n){Ro(M,d,_,y,r)}function m(d,_=.52,y=0){if(u(e,d,_),y)for(const M of ke){const b=d.map(([T,E,w,S])=>[T,E+S-.002,w*y,.013,w*M*(y+.036)]);Ro(n,s,b,.48,8)}}function v(d,_,y,M,b,T=de){const E=Math.sign(y);dt(n,T,d,_,y,M,.118,r).rotation.x=Dn/2,dt(n,be,d,_,y+E*.058,M*.841,.027,r).rotation.x=Dn/2,Vt(n,xt(b),d,_,y+E*.084,M*.693,M*.693,.04,i?18:10),i&&re(n,T,d,_,y+.08*E,M*.8,.012,20)}function x(d,_,y,M,b,T=.55){const E=St(n,d,M,_);u(y,[[-.666,-.262,b*.63,.085],[-.48,-.093,b*.89,.107],[-.23,0,b,.114],[.18,.006,b,.114],[.45,-.068,b*.87,.102],[.666,-.261,b*.62,.082]],T,E)}function g(d,_,y,M,b,T,E,w){const S=St(n,0,d,_);S.rotation.y=Dn/2;const A=[];for(const R of[-1,-.93,-.62,-.3,0,.3,.62,.93,1]){const I=Math.abs(R);A.push([y*R,I*I*E,M*(1-I**4*.42),b*(1-I**6*.51),T*I])}Ro(S,w,A,.62,i?16:10)}function p(d,_,y,M,b,T){B(n,de,0,d,_,y+.077,M+.08,.087,.042),B(n,be,0,d,_+.038,y,M,.066,.029);for(let E=0;E<b;E++){const w=(E+.5)/b-.5;B(n,de,T?y*w:0,d+(T?0:w*M),_+.083,T?.036:y*.93,T?M*.92:.031,.028)}}u(ot,[[-1.794,.577,.287,.24],[-1.52,.62,.72,.306],[-.7,.7,.802,.408],[.34,.686,.747,.364],[.82,.572,.52,.217],[1.365,.475,.308,.112]],.46),B(n,ot,0,1.09,-.5,1.093,.762,.544,.185),B(n,Vn,0,1.089,-.077,1.312,.13,1.181,.06),B(n,ot,0,.739,-1.744,.543,.359,.179,.064);for(const d of ke){for(const _ of[-1.081,1.081])Rt(n,de,[d*.39,.453,_-.353],[d*1.092,.483,_],.057),Rt(n,Vn,[d*.49,.56,_+.31],[d*1.089,.506,_],.054),i&&Rt(n,Vn,[d*.483,.67,_-.13],[d*1.067,.566,_],.041);B(n,e,d*.641,.892,-.063,.177,.419,1.166,.084)}for(const d of l?ke:[1]){const _=d*l,y=.212*f;dt(n,Vn,_,h,-1.491,y*1.15,.59,r).rotation.x=Dn/2,dt(n,de,_,h,-1.791,y*1.074,.146,r,.928).rotation.x=Dn/2,dt(n,be,_,h,-1.871,y*.891,.025,r).rotation.x=Dn/2,re(n,xt(t===1||t===13?Ie:16741924),_,h,-1.897,y*.648,.017*f,r),i&&(re(n,de,_,h,-1.873,y*.951,.016,r),re(n,de,_,h,-1.715,y*1.154,.019,r))}if([0,1,3,6,7,9,13].includes(t)){for(const d of ke)Rt(n,de,[d*.292,.555,-1.658],[d*.63,.827,-1.16],.041),Rt(n,ot,[d*.274,.432,-1.571],[d*.918,.466,-1.218],.052);for(let d=-2;d<=2;d++)B(n,Vn,.179*d,.345,-1.516,.044,.194,.405,.019)}switch(t){case 0:{m([[.41,.972,.52,.26],[.71,.951,.612,.405],[1.21,.919,.489,.38],[1.74,.854,.372,.315],[1.86,.836,.336,.292]],.66,.139);for(const d of ke){B(n,e,d*.762,.73,.02,.28,.46,1.022,.114);for(let _=0;_<3;_++)B(n,ot,d*.903,.811,-.22+_*.165,.023,.163,.053).rotation.x=.296}p(.804,1.871,.57,.53,7,!0),g(.399,1.718,1.007,.171,.089,.092,.057,e),B(n,e,0,.858,-1.192,1.714,.538,1.01,.176),g(1.45,-1.495,1.181,.266,.073,.131,.068,e);for(const d of ke){v(d*.615,.867,1.522,.154,16773283,xe),Rt(n,de,[d*.4,.65,1.46],[d*.63,.86,1.47],.05),Rt(n,ot,[d*.58,.832,-1.032],[d*.58,1.42,-1.56],.061),B(n,jt,d*1.16,1.53,-1.633,.072,.288,.421,.032),B(n,o,d*.523,1.086,-1.729,.391,.106,.08,.037);for(let _=0;_<4;_++){const y=d*(.37+_*.149);dt(n,de,y,1.214,-1.12,.071,.374,12,1.27).rotation.z=-d*.2,dt(n,be,y+d*.038,1.4,-1.12,.059,.009,12)}for(const _ of[.53,.677])Rt(n,de,[d*.865,_,.723],[d*1.015,_,-.643],.062)}break}case 1:{m([[.37,.966,.649,.303],[.669,1.003,.618,.376],[1.209,.91,.458,.362],[1.672,.784,.246,.222],[1.963,.695,.063,.078]],.93);for(const d of ke)Rt(n,de,[d*.28,.743,-1.713],[d*.82,1.244,-1.397],.088),B(n,ot,d*.428,.877,-1.604,.207,.116,.147,.041),B(n,o,d*.428,.877,-1.682,.173,.068,.036),Rt(n,de,[d*.481,.829,.66],[d*.698,.56,1.517],.036);u(ot,[[.68,1.292,.417,.083],[.869,1.237,.36,.105],[1.607,.95,.092,.056]],.72);for(const d of ke){const _=d*l;u(e,[[-1.812,h,.353,.36,_],[-1.54,h,.389,.395,_],[-.81,h,.357,.351,_],[-.445,h,.297,.3,_],[.104,1.192,.18,.18,_],[.419,1.133,.054,.06,_]],1);for(const M of[-1.55,-.77])re(n,ot,_,h,M,M<-1?.397:.354,.043,r);const y=St(n,_,h,-1.13);y.rotation.z=-d*.298,u(ot,[[-.672,.536,.053,.488],[-.482,.56,.056,.525],[.11,.328,.04,.235],[.444,.244,.034,.063]],.41,y),Rt(y,Ie,[0,1.075,-.48],[0,.512,.167],.036),u(e,[[.54,.663,.18,.105,d*.486],[.963,.55,.291,.097,d*.473],[1.688,.439,.184,.076,d*.753],[1.767,.427,.088,.054,d*.811]],.51),v(d*.8,.423,1.758,.095,Ie,be);for(let M=0;M<7;M++){const b=St(n,_,h,-1.889);b.rotation.z=M*Dn*2/7,B(b,de,.093,0,0,.114,.028,.021).rotation.z=.4}}break}case 2:{m([[.425,.951,.643,.295],[.616,.998,.898,.436],[1.51,.99,.928,.427],[1.824,.89,.788,.381]],.272,.135),p(.939,1.84,1.045,.662,9,!0),B(n,de,0,.455,1.785,2.273,.264,.316,.072),B(n,be,0,.442,1.942,1.026,.117,.046,.023),B(n,Vn,0,.836,-1.159,1.761,.654,1.141,.089);for(let d=-3;d<=3;d++)B(n,de,d*.185,1.185,-1.152,.138,.048,.848,.019);for(const d of ke){x(d*1.124,1.068,e,1.217,.407,.28),x(d*1.101,-1.069,e,1.242,.436,.282),B(n,ot,d*.883,.906,1.765,.521,.375,.235,.059);for(const _ of[-1,1])B(n,a,d*(.89+_*.113),.952,1.887,.184,.157,.046,.023);B(n,c,d*.883,.798,1.889,.401,.053,.066),dt(n,de,d*1.026,1.431,-.645,.135,1.613,18);for(const _ of[1.13,1.31,1.49])dt(n,ot,d*1.026,_,-.645,.151,.064);dt(n,Vn,d*1.026,2.245,-.645,.164,.224,18),dt(n,be,d*1.026,2.362,-.645,.11,.015),B(n,e,d*.967,.809,-.028,.721,.6,1.035,.112),B(n,de,d*1.29,.556,-.028,.202,.149,.929,.043),B(n,o,d*.632,1.033,-1.776,.559,.122,.092,.036),B(n,ot,d*1.085,.414,-1.704,.678,.619,.099,.042)}break}case 3:{m([[.389,.97,.72,.316],[.719,.86,.665,.294],[1.217,.671,.44,.177],[1.488,.567,.122,.071]],.318);for(const d of ke){u(e,[[.362,.766,.136,.138,d*.726],[.767,.707,.185,.245,d*.617],[1.441,.63,.227,.232,d*.57],[1.955,.505,.11,.095,d*.843]],.352),Rt(n,Ie,[d*.734,.894,1.39],[d*.867,.569,1.933],.034),Rt(n,ot,[d*.491,.659,1.021],[d*.946,.496,1.878],.066),u(e,[[-1.833,1.279,.123,.198,d*1.202],[-1.542,1.346,.273,.363,d*1.055],[-.693,1.112,.342,.206,d*.834],[.259,.84,.234,.18,d*.731]],.34);const _=St(n,d*1.036,1.314,-1.32);_.rotation.z=-d*.405,u(ot,[[-.47,.378,.037,.27],[-.272,.337,.056,.322],[.482,.073,.046,.107]],.31,_),Rt(_,Ie,[0,.662,-.462],[0,.1,.494],.038),B(n,xt(Ie),d*1.193,1.31,-1.853,.159,.304,.062,.03).rotation.z=-d*.4,B(n,be,d*.815,.797,-.18,.593,.39,1.171,.116);for(let y=0;y<3;y++)B(n,xt(Ie),d*1.097,.795,-.343+y*.205,.035,.231,.068).rotation.x=.417}for(const d of ke)Rt(n,xt(Ie),[d*.961,.679,-1.562],[d*.825,1.226,-1.453],.027),B(n,xt(Ie),d*.808,.508,1.962,.121,.071,.036);g(1.138,-1.385,.884,.158,.066,.194,.232,ot);break}case 4:{m([[.24,.791,.788,.232],[.53,.843,.919,.388],[.918,.876,.953,.46],[1.435,.828,.909,.443],[1.731,.745,.729,.283],[1.83,.703,.581,.197]],1),u(e,[[-1.765,.928,.588,.327],[-1.476,.982,.961,.442],[-.918,.95,.98,.464],[-.372,.79,.815,.26]],1),g(.57,1.836,1.15,.095,.102,.231,.083,Qn),g(.537,-1.7,1.167,.097,.097,-.185,.06,Qn),p(.753,1.826,.493,.152,4,!0),B(n,Qn,0,1.28,-1.488,1.09,.591,.566,.207);for(const d of ke){for(const _ of[-1.06,1.092])x(d*1.022,_,e,1.017,.374,.88);v(d*.704,.939,1.582,.224,16776131,Qn),v(d*.702,.949,-1.676,.174,16729398,Qn),B(n,8734005,d*.321,1.281,-1.472,.099,.621,.622,.045),B(n,xe,d*.321,1.391,-1.79,.139,.111,.022),B(n,Qn,d*.884,.696,.001,.301,.346,.983,.134),Vt(n,de,d*1.045,.837,.338,.103,.08,.096)}break}case 5:{m([[.428,.819,.568,.384],[.98,.792,.598,.286],[1.711,.714,.487,.189]],.43,.167),B(n,Vn,0,.595,1.612,1.551,.427,.212,.064);for(const d of ke){const _=d*.912;for(const y of[-1.069,1.047])x(_*1.205,y,e,1.274,.409,.478);Rt(n,ot,[d*1.102,.694,.777],[d*.966,1.989,-1.205],.088),Rt(n,ot,[d*.966,1.989,-1.205],[d*1.211,1.173,-1.537],.094),Rt(n,xe,[d*1.046,.58,-.664],[d*1.084,1.157,.521],.047),Rt(n,ot,[d*1.105,.513,.808],[d*1.097,.558,-.763],.103),Rt(n,de,[d*1.035,1.229,-.24],[d*.56,.555,-1.408],.058),Rt(n,de,[d*.825,.546,1.491],[d*.619,.989,1.761],.054),v(d*.439,1.107,1.653,.189,xe,ot),Rt(n,ot,[d*.439,.831,1.63],[d*.439,1.114,1.634],.058),B(n,e,d*.865,.838,0,.391,.377,.814,.11),B(n,ot,d*.96,1.163,-1.654,.418,.191,.228,.048),B(n,o,d*.96,1.168,-1.771,.346,.111,.038,.018)}Rt(n,ot,[-.966,1.989,-1.205],[.966,1.989,-1.205],.083),Rt(n,de,[-.643,.961,1.767],[.643,.961,1.767],.06),dt(n,be,0,1.473,-1.457,.646,.396,r).rotation.x=Dn/2,re(n,Vn,0,1.473,-1.626,.495,.14,r),dt(n,de,0,1.473,-1.707,.32,.107,r).rotation.x=Dn/2;for(let d=0;d<14;d++){const _=St(n,0,1.473,-1.461);_.rotation.z=d*Dn/7,B(_,Vn,0,.641,0,.183,.068,.361),d%2||B(_,ot,0,.215,-.312,.077,.102,.036)}break}case 6:{m([[.292,.96,.536,.296],[.693,.937,.465,.355],[1.347,.665,.294,.188],[1.955,.429,.186,.101]],.59,.138),g(.296,1.706,1.27,.232,.053,.064,.03,be),g(.416,1.604,1.26,.158,.046,.069,.118,e),g(1.569,-1.488,1.269,.263,.077,.125,.043,e),g(1.786,-1.502,1.238,.143,.05,.106,.019,jt),u(e,[[-1.49,1.127,.175,.11],[-1.18,1.289,.365,.182],[-.785,1.4,.419,.298],[-.518,1.319,.404,.258]],.609);for(const d of ke)B(n,ot,d*1.217,.467,1.673,.065,.352,.396,.028),B(n,ot,d*1.239,1.628,-1.608,.065,.451,.532,.03),B(n,ot,d*.061,.995,-1.601,.132,.231,.327,.023),B(n,o,d*.031,.997,-1.773,.07,.17,.037),Rt(n,ot,[d*.328,.715,-1.105],[d*.312,1.774,-1.582],.062),u(e,[[-.855,.58,.128,.116,d*.743],[-.303,.671,.342,.245,d*.914],[.292,.735,.418,.319,d*.942],[.533,.741,.392,.237,d*.933]],.387),B(n,ot,d*.959,.756,.525,.659,.341,.07,.032),Rt(n,jt,[d*.499,.824,.598],[d*1.144,.437,1.048],.043),Rt(n,jt,[d*.41,.747,1.48],[d*1.133,.466,1.101],.038);break}case 7:{m([[.316,.904,.545,.268],[.817,.895,.703,.417],[1.231,.787,.684,.408],[1.583,.721,.51,.294],[1.787,.669,.084,.085]],.925),u(xe,[[-1.858,1.076,.224,.168],[-1.586,1.152,.533,.411],[-1.271,1.204,.676,.55],[-.958,1.163,.678,.491],[-.477,.904,.503,.375]],1);for(const[d,_,y,M]of[[-1.566,1.156,.558,.439],[-1.213,1.201,.689,.561],[-.889,1.116,.669,.49]])u(be,[[d-.077,_,y-.017,M-.016],[d+.057,_,y+.024,M+.029]],1);v(0,1.093,-1.846,.122,16739617,be);for(const d of ke){Vt(n,be,d*.517,.957,1.305,.291,.275,.345);const _=St(n,d*.627,1.025,1.55);_.rotation.y=d*.45,_.rotation.x=-.19,dt(_,ot,0,0,.026,.186,.157,r).rotation.x=Dn/2,re(_,de,0,0,.107,.163,.019,r),Vt(_,c,0,0,.112,.147,.147,.062,i?18:12),Rt(n,be,[d*.589,1.022,.699],[d*.869,1.645,.806],.032),Vt(n,xe,d*.869,1.679,.806,.103);for(const y of[0,1]){const M=St(n,d*.597,1.06,-.564);M.rotation.z=-d*(.574+y*.603),M.rotation.x=-.565+y*.566;const b=y?.942:1.04;Vt(M,ot,0,b*.45,0,.064,b*.548,.333),Vt(M,11598322,0,b*.45,0,.077,b*.496,.298),Rt(M,jt,[.071*d,0,.036],[.071*d,b*.783,0],.017)}Vt(n,e,d*.899,.711,.074,.338,.286,.591)}break}case 8:{m([[.36,.891,.705,.379],[.841,.955,.861,.488],[1.619,.843,.809,.377],[1.89,.773,.636,.289]],.256),B(n,Vn,0,.548,1.822,2.426,.434,.275,.093),p(.869,1.89,1.079,.282,4,!1),B(n,ot,0,1.096,-1.196,1.613,.747,1.135,.121);for(let d=0;d<4;d++)B(n,de,0,.97+d*.127,-1.778,1.072,.061,.041);for(const d of ke){for(const _ of[-1.074,1.09]){x(d*1.078,_,Vn,1.24,.486,.293),B(n,e,d*1.071,1.342,_,.831,.271,1.16,.101);for(let y=0;y<3;y++)B(n,be,d*1.066,1.485,_-.296+y*.202,.568,.045,.112);B(n,ot,d*1.112,1.145,Math.sign(_)*1.697,.68,.39,.148,.061);for(let y=0;y<3;y++)B(n,_<0?o:c,d*1.093,1.022+y*.114,Math.sign(_)*1.778,.487,.059,.038)}B(n,Vn,d*1.116,.794,0,.733,.757,1.017,.119),B(n,e,d*1.379,.864,0,.234,.526,.892,.096);for(const _ of[-.235,0,.235])B(n,xe,d*1.496,.855,_,.027,.419,.105).rotation.x=.4;B(n,xe,d*.911,.581,1.969,.174,.31,.05)}break}case 9:{m([[.296,.764,.746,.271],[.69,.794,.899,.358],[1.127,.753,.745,.298],[1.672,.797,.376,.239],[1.979,.889,.049,.097]],.752),u(Qn,[[.556,.535,.76,.117],[1.211,.538,.686,.114],[1.939,.816,.061,.084]],.5);for(const _ of ke)Rt(n,de,[_*.545,.712,-1.23],[_*1.002,1.084,-1.023],.046);B(n,10903608,0,1.074,-1.132,1.681,.214,1.101,.102);for(let _=-3;_<=3;_++)B(n,Qn,_*.207,1.186,-1.114,.024,.021,.976);for(const _ of ke)u(e,[[-1.719,.867,.135,.119,_*.785],[-1.074,1.074,.34,.189,_*1.064],[-.25,.78,.32,.271,_*1.081],[.51,.817,.332,.253,_*1.063],[1.13,1.063,.339,.146,_*1.071],[1.737,.981,.095,.092,_*.891]],.821),Rt(n,de,[_*1.333,.925,-.787],[_*1.343,.962,.631],.041),Rt(n,Qn,[_*.63,1.083,1.014],[_*.083,.947,1.922],.039),v(_*.883,.954,1.739,.103,16775372),B(n,o,_*.571,.961,-1.693,.398,.071,.048),Rt(n,be,[_*.5,1.042,-1.185],[_*.554,1.355,-1.308],.048);const d=St(n,0,1.365,-1.336);d.rotation.x=.174,d.rotation.y=1.55,u(Qn,[[-1.36,.137,.018,.021],[-1.121,.054,.181,.052],[-.526,0,.324,.063],[.276,0,.366,.066],[1.147,.041,.217,.06],[1.332,.079,.13,.033]],.755,d);for(const _ of[-.701,-.51,.601])B(d,_===-.51?e:1162169,0,.013,_,.638,.126,.094,.035);u(2150342,[[.615,.066,.042,.026],[1.114,.21,.041,.128],[1.17,.212,.031,.137]],.48,d);break}case 10:{m([[.374,.84,.662,.295],[.804,.894,.847,.371],[1.477,.844,.88,.367],[1.781,.761,.855,.231]],.54),g(.512,1.832,1.231,.095,.075,.142,.054,de),g(.61,-1.774,1.217,.1,.086,-.132,.051,de),p(.803,1.819,.947,.221,8,!0),B(n,e,0,1.013,-1.144,1.847,.605,1.155,.206);for(const d of ke){x(d*1.04,1.058,e,1.114,.401,.783);for(const _ of[.716,1.012])v(_*d,.933,1.685,.151,16775615);u(e,[[-1.821,1.369,.118,.296,d*1.12],[-1.657,1.388,.187,.546,d*1.129],[-1.112,1.316,.28,.327,d*1.095],[-.773,1.127,.356,.261,d*1.012],[.142,.864,.256,.215,d*.872],[.727,.987,.274,.142,d*.978]],.632),Rt(n,Qn,[d*1.239,1.865,-1.618],[d*1.288,1.195,-.62],.06),Rt(n,de,[d*1.209,1.122,-.624],[d*.968,.856,.636],.044),v(d*1.073,1.469,-1.82,.152,16721206),v(d*.451,1.087,-1.727,.145,16729905)}break}case 11:{m([[.418,.884,.7,.271],[.68,.884,.787,.378],[1.63,.843,.732,.364],[1.773,.816,.67,.324]],.317),p(.872,1.758,.874,.372,6,!0),B(n,ot,0,.526,1.794,2.139,.249,.312,.08),dt(n,de,0,.615,1.854,.123,.446,14).rotation.z=Dn/2,B(n,xe,0,.631,1.957,.134,.155,.035,.017),B(n,e,0,.937,-1.225,1.814,.634,1.095,.118),B(n,ot,0,1.996,-1.401,2.222,.135,.502,.04);for(const d of ke){x(d*1.08,-1.087,ot,1.254,.441),x(d*1.098,1.083,ot,1.226,.432),v(d*.694,.947,1.69,.184,16774312,ot),Rt(n,ot,[d*.872,1.099,-.367],[d*1.007,2.015,-1.229],.058),Rt(n,ot,[d*.863,.876,-1.548],[d*1.012,2.032,-1.435],.068),B(n,13535559,d*.526,1.578,-1.411,.934,.594,.576,.1);for(const _ of[.31,.728])B(n,ot,d*_,1.561,-1.409,.085,.671,.608,.037);B(n,o,d*.631,.902,-1.775,.282,.192,.071,.032),B(n,e,d*.982,.803,.066,.401,.494,1.121,.081),Rt(n,de,[d*1.298,.469,-.489],[d*1.298,.469,.487],.081);for(const _ of[.55,.906])Rt(n,ot,[d*_,2.012,-1.231],[d*_,2.173,-1.147],.054),v(d*_,2.166,-1.127,.151,xe,be);Rt(n,Qn,[d*.641,1.242,.799],[d*.573,1.195,1.511],.019)}break}case 12:{m([[.382,.872,.743,.348],[.76,.849,1.163,.321],[1.293,.703,1.276,.276],[1.764,.63,1.111,.222],[1.882,.582,1.005,.148]],.351),u(e,[[-1.783,.818,1.146,.372],[-1.471,.833,1.315,.438],[-.717,.848,1.191,.323],[.193,.807,.843,.19]],.308),B(n,ot,0,.535,1.864,2.171,.143,.105,.037),B(n,xt(s),0,.543,1.923,1.912,.051,.041),B(n,be,0,.983,-1.797,2.254,.287,.089,.041);for(let d=0;d<3;d++)B(n,xt(d===0?16721511:s),0,.889+d*.087,-1.857,2.061-d*.08,.042,.032);for(const d of ke){for(const _ of[-1.091,1.044])x(d*1.038,_,e,1.107,.436,.33);B(n,ot,d*.755,1.032,1.471,.59,.293,.311,.049).rotation.x=.304,B(n,a,d*.751,1.042,1.647,.489,.137,.063,.029).rotation.x=.292,B(n,be,d*1.065,.697,.043,.461,.421,1.18,.091);for(let _=0;_<4;_++)B(n,s,d*1.285,.521+.094*_,.034,.061,.041,1.011)}for(let d=0;d<5;d++)B(n,ot,0,1.204+.038*d,-.818-.166*d,1.587,.071,.121,.023).rotation.x=-.26;break}case 13:{m([[.314,.918,.636,.373],[.755,.829,.556,.304],[1.301,.704,.369,.247],[1.969,.545,.057,.044]],.39),u(e,[[-1.846,1.297,.433,.429],[-1.586,1.267,.482,.48],[-.942,1.198,.534,.43],[-.501,1.09,.486,.222]],.876);for(const d of ke)Rt(n,ot,[d*.215,.49,1.806],[d*.969,.438,1.237],.069),Rt(n,de,[d*.628,1.163,-1.314],[d*.687,.7,-1.563],.079);re(n,ot,0,h,-1.804,.438,.041,r),re(n,xt(s),0,h,-1.922,.315,.024,r);for(const d of ke){u(ot,[[-1.643,1.039,.213,.141,d*1.183],[-1.301,1.136,.393,.171,d*.97],[-.711,1.033,.377,.263,d*.797],[.59,.763,.214,.137,d*.487]],.372);const _=St(n,d*.641,1.192,-1.118);_.rotation.z=-d*.68,u(e,[[-.55,.59,.044,.461],[-.216,.48,.054,.496],[.605,.062,.047,.164]],.46,_),Rt(_,s,[0,1.066,-.54],[0,.222,.586],.035),Rt(n,s,[d*.296,1.134,.656],[d*.04,.591,1.941],.034),Rt(n,xt(s),[d*.235,.451,1.791],[d*.938,.399,1.242],.046),Rt(n,de,[d*.847,.547,-.804],[d*.432,1.065,-1.593],.068),B(n,ot,d*.792,.716,-1.518,.381,.13,.153,.042),B(n,o,d*.792,.716,-1.608,.339,.062,.046)}break}}}function ty(n,t,e){const i=[2,5,8,11].includes(t);B(n,e,0,.706,0,i||t===4||t===12?2.45:1.55,i?1.046:.737,3.257);for(const o of ke){for(const a of[-1.08,1.08])dt(n,ot,o*1.064,.48,a,i?.566:.488,.66,8).rotation.z=Dn/2;B(n,jt,o*.677,.769,1.67,.392,.133,.097),B(n,16730673,o*.642,.841,-1.651,.424,.179,.104),[1,3,7,10,13].includes(t)&&(B(n,e,o*.971,1.507,-1.134,.283,.991,.791).rotation.z=-o*.391),t===2&&dt(n,de,o*1.025,1.652,-.744,.139,1.212,6)}(t===0||t===6||t===9)&&B(n,e,0,t===6?1.669:1.397,-1.476,2.445,.181,.433),t===5&&(dt(n,be,0,1.461,-1.295,.638,.444,10).rotation.x=Dn/2),t===11&&B(n,Fu[t],0,1.614,-1.077,1.981,.711,.919),(t===4||t===7||t===13)&&Vt(n,t===7?xe:e,0,1.152,-1.172,.751,.526,.652,8)}const ho=new N;function ti(n,t,e,i,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;ho.copy(t),ho[i]=0,ho.normalize();const l=.5*o/(o+a),h=1-ho.angleTo(n)/c;return Math.sign(ho[e])===1?h*l:a/(o+a)+l+l*(1-h)}class Bu extends ji{constructor(t=1,e=1,i=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new N,l=new N,h=new N(t,e,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,m=this.attributes.uv.array,v=f.length/6,x=new N,g=.5/o;for(let p=0,d=0;p<f.length;p+=3,d+=2)switch(c.fromArray(f,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),f[p+0]=h.x*Math.sign(c.x)+l.x*r,f[p+1]=h.y*Math.sign(c.y)+l.y*r,f[p+2]=h.z*Math.sign(c.z)+l.z*r,u[p+0]=l.x,u[p+1]=l.y,u[p+2]=l.z,Math.floor(p/v)){case 0:x.set(1,0,0),m[d+0]=ti(x,l,"z","y",r,i),m[d+1]=1-ti(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),m[d+0]=1-ti(x,l,"z","y",r,i),m[d+1]=1-ti(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),m[d+0]=1-ti(x,l,"x","z",r,t),m[d+1]=ti(x,l,"z","x",r,i);break;case 3:x.set(0,-1,0),m[d+0]=1-ti(x,l,"x","z",r,t),m[d+1]=1-ti(x,l,"z","x",r,i);break;case 4:x.set(0,0,1),m[d+0]=1-ti(x,l,"x","y",r,t),m[d+1]=1-ti(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),m[d+0]=ti(x,l,"x","y",r,t),m[d+1]=1-ti(x,l,"y","x",r,e);break}}static fromJSON(t){return new Bu(t.width,t.height,t.depth,t.segments,t.radius)}}const $s=Tr,Zt=N,ot=1319228,be=1054771,jt=16775657,xe=16766250,Wn=16729651,Ie=4587506;let Co=!1;const Os=new Map,Dl=new Map;function ey(n){return n instanceof Zi?n:(Os.has(n)||Os.set(n,new ko({color:n,shininess:22,specular:1974309})),Os.get(n))}function xt(n){const t="light"+String(n);return Os.has(t)||Os.set(t,new $i({color:n})),Os.get(t)}function js(n,t){if(!Dl.has(n)){let e=t();e.userData.keep=1,Dl.set(n,e)}return Dl.get(n)}function St(n,t=0,e=0,i=0){const s=new $s;return n.add(s),s.position.set(t,e,i),s}function pn(n,t,e,i,s,r,o=1,a=1,c=1){const l=new ve(t,ey(e));return l.position.set(i,s,r),l.scale.set(o,a,c),n.add(l),l.castShadow=!0,l.receiveShadow=!0,l}const B=(n,t,e,i,s,r,o,a,c=0)=>c?pn(n,js("r"+[r,o,a,c,Co],()=>new Bu(r,o,a,c>.3&&!Co?5:c>.12&&!Co?2:1,c)),t,e,i,s):pn(n,js("b",()=>new ji),t,e,i,s,r,o,a),Vt=(n,t,e,i,s,r,o=r,a=r,c=12)=>pn(n,js("s"+c,()=>new Yo(1,c,Math.max(4,c*.62))),t,e,i,s,r,o,a),He=(n,t,e,i,s,r,o=r,a=r)=>pn(n,js("i",()=>new wu(1,1)),t,e,i,s,r,o,a);function dt(n,t,e,i,s,r,o,a=12,c=1){return pn(n,js("c"+[a,c],()=>new yu(c,1,1,a)),t,e,i,s,r,o,r)}function re(n,t,e,i,s,r,o,a=24){return pn(n,js("t"+[r,o,a],()=>new Lc(r,o,6,a)),t,e,i,s)}function Rt(n,t,e,i,s,r=8){const o=new Zt(...e),a=new Zt(...i).sub(o),c=dt(n,t,0,0,0,s,a.length(),r);return c.position.copy(o.addScaledVector(a,.5)),c.quaternion.setFromUnitVectors(new Zt(0,1,0),a.normalize()),c}const ku=new ko({vertexColors:!0,shininess:34,specular:2633274}),zu=new Tu({vertexColors:!0,roughness:.36,metalness:.18});zu.userData.keep=!0;zu.onBeforeCompile=n=>{n.vertexShader=`attribute vec2 finish; varying vec2 coat;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
coat=finish;`),n.fragmentShader=`varying vec2 coat;
`+n.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor=coat.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor=coat.y;")};function $0(n){n.traverse(t=>{if(!(t instanceof ve)||t.material!==ku)return;const e=t.geometry.getAttribute("color"),i=new Uint8Array(e.count*2),s=new Xt;for(let r=0;r<e.count;r++){const o=s.fromBufferAttribute(e,r).getHex(),a=o===1581367||o===2437193,c=o===11192021||o===15069951||o===8755118,l=o===645615||o===288140;i[r*2]=a?231:c?49:l?23:85,i[r*2+1]=a?3:c?214:l?120:35}t.geometry.setAttribute("finish",new Pe(i,2,!0)),t.material=zu})}const j0=new $i({vertexColors:!0});function _e(n){n.updateWorldMatrix(!0,!0);const t=n.matrixWorld.clone().invert(),e=[[],[]];return n.traverse(i=>{i instanceof ve&&!i.material.map&&!i.material.transparent&&!i.material.vertexColors&&e[+!!i.material.isMeshBasicMaterial].push(i)}),e.forEach((i,s)=>{if(!i.length)return;let r=0,o=0;for(const p of i){let d=p.geometry.attributes.position.count;r+=d,o+=p.geometry.index?.count||d}const a=new Float32Array(r*3),c=new Float32Array(r*3),l=new Float32Array(r*3),h=r>65535?new Uint32Array(o):new Uint16Array(o),f=new Qt,u=new oe,m=new Zt;let v=0,x=0;for(const p of i){f.multiplyMatrices(t,p.matrixWorld),u.getNormalMatrix(f);const{position:d,normal:_}=p.geometry.attributes,y=p.geometry.index,M=p.material.color;for(let b=0;b<(y?.count||d.count);b++)h[x++]=v+(y?y.getX(b):b);for(let b=0;b<d.count;b++,v++)m.fromBufferAttribute(d,b).applyMatrix4(f).toArray(a,v*3),m.fromBufferAttribute(_,b).applyNormalMatrix(u).toArray(c,v*3),M.toArray(l,v*3);p.removeFromParent()}const g=new Ue;for(const[p,d]of[["position",a],["normal",c],["color",l]])g.setAttribute(p,new Pe(d,3));g.setIndex(new Pe(h,1)),pn(n,g,s?j0:ku,0,0,0)}),n}function Y0(n){const t=new Set(Os.values());n.traverse(e=>{if(!(e instanceof ve||e instanceof E0||e instanceof Pc))return;e instanceof _i&&e.dispose(),e.geometry.userData.keep||e.geometry.dispose();const i=e.material;i!==ku&&i!==j0&&!t.has(i)&&!i.userData.keep&&(i.map&&!i.map.userData.keep&&i.map.dispose(),i.dispose())}),n.clear()}function kc(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"));let s=new y1(i);return s.colorSpace=Un,s.anisotropy=4,s}function Ys(n,t,e,i,s,r,o,a=!1){return pn(n,js("plane",()=>new gs),new $i({map:t,transparent:!0,side:a?_n:vi,depthWrite:!1}),e,i,s,r,o,1)}function Sc(n,t="#ffffff",e="#122448",i=80){return kc(512,128,s=>{s.fillStyle=e,s.beginPath(),s.roundRect(2,2,508,124,20),s.fill(),s.textAlign="center",s.textBaseline="middle",s.fillStyle=t,s.font="italic 1000 "+i+"px Arial",s.fillText(n,256,69,470)})}let uo;function ny(){return uo||(uo=kc(128,128,n=>{const t=n.createRadialGradient(64,64,10,64,64,64);t.addColorStop(0,"#051134c9"),t.addColorStop(1,"#05113400"),n.fillStyle=t,n.fillRect(0,0,128,128)}),uo.userData.keep=!0,uo)}function K0(n,t=4.8,e=5.8){const i=Ys(n,ny(),0,.04,0,t,e);return i.rotation.x=-Math.PI/2,i.castShadow=!1,i}function iy(n,t,e){const[,i,s,r]=qr[t],o=16772557,a=St(n,0,.91,-.26),c=St(a);Vt(c,r,0,.21,0,.48,.59,.42),dt(c,ot,0,.54,0,.45,.16),dt(c,xe,0,.59,0,.46,.085);for(const p of[-1,1]){const d=St(c,p*.327,.386,0);Vt(d,ot,0,0,0,.159,.178,.225),Vt(d,r,p*.016,.02,.004,.161,.177,.221),Rt(c,jt,[p*.21,.585,-.29],[p*.33,.263,-.31],.021),Rt(c,ot,[p*.18,.55,.31],[p*.28,.14,.34],.064),Rt(c,jt,[p*.18,.55,.369],[p*.28,.14,.403],.014),B(c,11192021,p*.245,.235,.391,.107,.099,.042,.016)}Rt(c,11192021,[0,.1,.414],[0,.54,.36],.021),B(c,jt,0,.291,-.411,.32,.239,.04,.019);for(let p=0;p<3;p++)B(c,r,(p-1)*.08,.29,-.435,.046,.16,.022).rotation.z=.22;if(!e)for(let p of[-1,1])Rt(c,r,[p*.3,.4,.06],[p*.53,.18,.36],.148),Rt(c,r,[p*.53,.18,.36],[p*.43,.36,.63],.13),Vt(c,jt,p*.425,.37,.64,.165,.183,.16);_e(c);const l=St(a,0,1.19,0),h=St(l),f=St(l,0,.018,0),u=St(l,0,-.335,.79),m=s==="bot",v=["wolf","tiger","fox","cat","devil"].includes(s),x=["mouse","bear","panda","pig","tiger","dog"].includes(s);m?(B(h,i,0,.03,0,1.62,1.35,1.35,.35),B(h,ot,0,-.012,.631,1.42,.651,.248,.113)):Vt(h,i,0,0,0,.825,.757,.758,e?36:20),s==="shark"&&(dt(h,i,0,.78,-.19,.28,.59,4,0).rotation.x=-.44);for(let p of[-1,1]){if(v){const _=St(h,p*.565,.575,-.065);_.rotation.z=-p*.4,dt(_,s==="devil"?jt:ot,0,.16,0,.335,s==="devil"?.59:.915,5,.035),s!=="devil"&&(dt(_,i,0,.02,0,.374,.88,5,.08),dt(_,16755597,0,.125,.18,.19,.571,4,.02))}if(x){let _=s==="mouse"?.395:.268;Vt(h,s==="panda"?ot:i,p*.615,.59,0,_,_,.218),Vt(h,16755611,p*.63,.604,.12,_*.63,_*.66,.132)}if(s==="rabbit"&&(Vt(h,i,p*.38,.987,0,.252,.737,.21).rotation.z=-p*.16,Vt(h,16755641,p*.39,1.032,.12,.17,.55,.114).rotation.z=-p*.16),(s==="alien"||s==="bot")&&(Rt(h,ot,[p*.38,.54,0],[p*.56,1,0],.044),Vt(h,xe,p*.56,1,0,.127,.127,.127,e?28:12),m&&dt(h,ot,p*.44,.697,0,.085,.077,18,.87)),s==="dog"&&Vt(h,9982265,p*.795,.01,-.05,.2,.447,.23),(s==="owl"||s==="frog")&&Vt(h,s==="owl"?o:i,p*.375,.14,.42,.385,.39,.29),(s==="panda"||s==="wolf")&&(Vt(h,3357004,p*.349,.014,.61,.27,.273,.139).rotation.z=p*.33),s==="tiger")for(let _=0;_<3;_++)Vt(h,ot,p*(.58+_*.05),.27-_*.17,.35,.148,.046,.16);if(m)B(f,xt(Ie),p*.317,.025,.78,.127,.29,.03,.01);else{if(Vt(h,o,p*.28,-.282,.502,.45,.291,.253,16),v){let _=dt(h,o,p*.668,-.188,.38,.204,.43,5,0);_.rotation.z=-p*1.14}if(Vt(h,s==="pig"?16485275:o,p*.14,-.21,.716,.227,.173,.159),Vt(f,jt,p*.316,0,.687,.135,.175,.064,e?20:10),Vt(f,be,p*.314,.001,.717,.106,.157,.069,e?18:10),Vt(f,7754043,p*.314,-.048,.762,.084,.093,.027),Vt(f,be,p*.314,.009,.768,.071,.103,.029),Vt(f,jt,p*.312+.021,.055,.798,.033,.039,.018),Vt(f,jt,p*.312-.031,-.04,.797,.014),e)for(let _=0;_<3;_++)Vt(h,10315604,p*(.18+.055*_),-.232+.027*(_%2),.87-.022*_,.012);Vt(h,16746859,p*.519,-.138,.65,.082,.039,.037),Vt(h,ot,p*.329,.217,.659,.137,.04,.031).rotation.z=p*.25}const d=e?32:14;if(dt(h,ot,p*.814,.04,-.04,.253,.139,d).rotation.z=Math.PI/2,dt(h,r,p*.891,.04,-.04,.196,.059,d).rotation.z=Math.PI/2,e){re(h,11192021,p*.886,.04,-.04,.209,.015,d).rotation.y=Math.PI/2;for(let _=0;_<3;_++)B(h,ot,p*.921,.085-.045*_,-.04,.012,.017,.127+_%2*.064,.006)}}if(m||(Vt(h,s==="owl"?xe:be,0,-.125,.862,.135,.093,.076,16),Vt(h,jt,-.029,-.094,.926,.032,.011,.01),Rt(h,ot,[0,-.202,.86],[0,-.284,.849],.016)),!m){Vt(u,be,0,-.013,.002,.172,.095,.044,16),Vt(u,16741491,0,-.044,.023,.106,.044,.035,14);for(const p of[-1,1])Rt(u,be,[p*.113,-.038,.014],[p*.201,.039,-.04],.018)}for(const p of[-1,1])Rt(h,ot,[p*.744,-.046,-.104],[p*.55,-.36,-.415],.038),Vt(h,r,p*.539,-.34,-.42,.056);if(e){const p=kc(192,96,_=>{_.fillStyle="#fffbec",_.font="italic 900 78px Arial",_.textAlign="center",_.fillText(String(t+1).padStart(2,"0"),96,76)}),d=Ys(l,p,0,-.064,m?-.68:-.76,.56,.27);d.rotation.y=Math.PI,d.castShadow=!1}if(e?(_e(f),_e(u)):h.add(f,u),m){if(B(h,ot,0,.306,-.676,.69,.189,.085,.042),B(h,be,0,.306,-.715,.4,.132,.047,.02),B(h,xt(Ie),0,.306,-.742,.267,.037,.014,.006),e)for(const p of[-1,1]){dt(h,11192021,p*.268,.306,-.72,.035,.01,16).rotation.x=Math.PI/2;for(let d=0;d<3;d++)B(h,ot,p*(.33+d*.059),-.102,-.675,.029,.138,.016,.008)}}else{const p=dt(h,ot,0,.37,0,.762,.162,e?36:20,.94);p.scale.z*=1.005;for(const d of[-1,1])B(h,11192021,d*.222,.365,-.712,.082,.135,.044,.014);B(h,ot,0,.365,-.725,.36,.15,.051,.035),B(h,xt(Ie),0,.365,-.754,.19,.031,.018)}for(const p of[-1,1]){const d=St(h,p*.328,.481,.452);d.rotation.order="YXZ",d.rotation.y=p*.365,d.rotation.x=-.345,B(d,ot,0,0,0,.718,.474,.322,.15),B(d,xe,0,0,.068,.652,.412,.267,.12),B(d,288140,0,0,.128,.586,.361,.182,.087),B(d,645615,0,.029,.153,.553,.267,.16,.075),B(d,xt(12124159),-.098,.041,.235,.061,.215,.008).rotation.z=-.42,B(d,xt(jt),-.022,.061,.235,.028,.163,.008).rotation.z=-.42}B(h,ot,0,.46,.65,.178,.14,.089,.04),_e(h);function g(p,d=0,_=0){const y=p*(1+t%3*.076)+t*1.41,M=Math.exp(-((Math.sin(y*.97)*18)**2));f.scale.y=Math.max(.065,1-.94*M-d*.77-_*.21),f.position.x=Math.sin(y*.95)*.014,u.scale.y=.48+.105*Math.cos(y*3.1)+_*.9+d*.61,u.scale.x=1+.22*_-.43*d}return{head:l,body:a,suit:r,expression:g}}function rc(n,t,e,i=!1,s=!1){s=s||i,Co=!s;const r=new $s,o=St(r),a=St(o),c=Xo[e],l=Fu[t],h=11192021;Q2(a,t,c,s);const f=St(o,0,1.24,.427);f.rotation.x=-.355;const u=St(f);re(u,ot,0,0,0,.401,.061);for(const I of[-1,1])B(u,h,I*.18,0,0,.37,.07,.07);B(u,xe,0,.399,0,.08,.08,.09);for(const I of[-1,1])B(u,ot,I*.34,.02,.005,.117,.26,.117,.046),Vt(u,xt(I===1?Ie:Wn),I*.231,.035,-.054,.031);dt(u,ot,0,0,0,.139,.088,12).rotation.x=Math.PI/2,dt(u,c,0,0,-.061,.088,.034,12).rotation.x=Math.PI/2,_e(u),Rt(a,h,[0,.829,.689],[0,1.247,.427],.069),i&&(B(a,h,0,.739,-1.838,.486,.302,.044,.02),B(a,ot,0,.739,-1.86,.461,.269,.028,.013)),_e(a);const m=[];for(const I of[-1,1])for(const P of[-1,1]){const[D,z,q]=G2(t,P===-1),k=St(o,I*D,z+.005,P*1.081);Z2(k,I,z,q,t,c,l,s),_e(k),k.userData.radius=z+.005,k.position.y=z+.005,m.push(k)}if(i){const I=kc(256,160,D=>{D.fillStyle="#fff",D.textAlign="center",D.font="italic 1000 135px Arial",D.fillText(String(n+1).padStart(2,"0"),120,129)}),P=Ys(o,I,0,.739,-1.878,.42,.25);P.rotation.y=Math.PI,P.castShadow=!1}const{head:v,body:x,suit:g,expression:p}=iy(o,n,s),d=s?[-1,1].map(I=>({side:I,upper:dt(o,g,0,0,0,.142,1,10),lower:dt(o,g,0,0,0,.124,1,10),elbow:Vt(o,g,0,0,0,.145,.145,.145),glove:Vt(u,jt,I*.398,0,0,.158,.171,.16)})):[],_=new Zt(0,1,0),y=new Zt,M=new Zt,b=new Zt;function T(I,P,D){b.subVectors(D,P),I.position.lerpVectors(P,D,.5),I.scale.y=b.length(),I.quaternion.setFromUnitVectors(_,b.normalize())}function E(I=0,P=0){for(const{side:D,glove:z}of d){const q=n%2?-1:1,k=D===q||n%4===0?I:0;z.position.set(D*(.398+k*(.41+P*.17)),k*(.98+Math.abs(P)*.25),-k*.32)}for(const{side:D,upper:z,lower:q,elbow:k,glove:$}of d){y.set(D*.33,.41,.07).applyQuaternion(x.quaternion).add(x.position),M.copy($.position).applyQuaternion(u.quaternion).applyQuaternion(f.quaternion).add(f.position);const H=k.position.lerpVectors(y,M,.51),X=Math.sqrt(Math.max(.003,.43**2-y.distanceToSquared(M)*.25));H.x+=D*.62*X,H.y-=.78*X,T(z,y,H),T(q,H,M)}}E();function w(I,P,D=0){const z=3.45+n%4*.43,q=I*z+n*.81,k=Math.sin(q),$=Math.floor(n/4),H=D?.39:1,X=P?H:.12;x.position.y=.92+(P?($===0?.34:.17)*H*Math.abs(k):.024*Math.sin(I*2.7)),x.rotation.z=X*($===1?.29:.12)*k,x.rotation.x=X*Math.cos(q*.5)*($===2?.18:.08),v.rotation.set(Math.sin(q*.79)*(.032+X*.068),(P?0:.32)+Math.sin(q*.31)*(.15+X*.22),-.045+X*($===3?.26:.12)*Math.sin(q*.79)),u.rotation.z=.092*Math.cos(q*.73),E(P?H*(.84+.16*k):0,k),p(I,0,P?1:.22)}const S=s?m.map(I=>{const P=St(o,I.position.x*.743,.88,I.position.z);dt(P,8755118,0,-.5,0,.049,1,10);for(let D=0;D<5;D++)dt(P,xe,0,-.18-D*.14,0,.084,.062,10);return _e(P),P.scale.y=.97-I.position.y,P}):[],A=St(o,0,3.53,-.37);J2(A,t,c,l),_e(A),A.visible=!1,$0(r);function R(I){for(let P=I.children.length-1;P>=0;P--){const D=I.children[P];D instanceof Tr&&(R(D),D.children.length||I.remove(D))}}return R(r),Co=!1,{root:r,rig:o,hull:a,wheels:m,head:v,body:x,wing:A,steering:u,gripWheel:E,springs:S,expression:p,poseDriver:w}}function sy(n,t,e){const i=new $s;return ty(i,e,Xo[t]),Vt(i,qr[n][1],0,1.89,-.29,.83,.88,.87,8),_e(i)}function ry(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new Ue;let l=0;for(let h=0;h<n.length;++h){const f=n[h];let u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in f.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[m]===void 0&&(o[m]=[]),o[m].push(f.morphAttributes[m])}if(t){let m;if(e)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,h),l+=m}}if(e){let h=0;const f=[];for(let u=0;u<n.length;++u){const m=n[u].index;for(let v=0;v<m.count;++v)f.push(m.getX(v)+h);h+=n[u].attributes.position.count}c.setIndex(f)}for(const h in r){const f=Md(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(const h in o){const f=o[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<f;++u){const m=[];for(let x=0;x<o[h].length;++x)m.push(o[h][x][u]);const v=Md(m);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(v)}}return c}function Md(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){const h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new Pe(o,e,i);let c=0;for(let l=0;l<n.length;++l){const h=n[l];if(h.isInterleavedBufferAttribute){const f=c/e;for(let u=0,m=h.count;u<m;u++)for(let v=0;v<e;v++){const x=h.getComponent(u,v);a.setComponent(u+f,v,x)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function oy(){const t=new Float32Array(65536),e=new Uint8Array(256*256*4),i=new Uint8Array(256*256*4);let s=59431;for(let r=0;r<t.length;r++)s=Math.imul(s,1664525)+1013904223>>>0,t[r]=s/4294967296;for(let r=0;r<256;r++)for(let o=0;o<256;o++){const a=r*256+o,c=(h,f)=>t[(r+f&255)*256+(o+h&255)],l=new N((c(-1,0)-c(1,0))*.44,(c(0,-1)-c(0,1))*.44,1).normalize();e.set([128+126*l.x,128+126*l.y,128+126*l.z,255],a*4),i.set([255,170+84*t[a],255,255],a*4)}return[e,i].map(r=>{const o=new Lr(r,256,256);return o.wrapS=o.wrapT=dc,o.repeat.set(.21,.21),o.generateMipmaps=!0,o.minFilter=as,o.magFilter=mi,o.anisotropy=4,o.needsUpdate=!0,o.userData.keep=!0,o})}const[ay,cy]=oy();function ly(n,t,e,i,s,r,o,a,c){const l=Uc(n.id,t/n.L),h=l==="ice"||l==="water",f=new Tu({color:s,side:_n,normalMap:ay,roughnessMap:cy,normalScale:new Wt(.29,.29),roughness:h?.29:a?.74:.91,metalness:h?.24:.055}),u=t/n.L<.4?1:2,m=An.find(d=>t<d*n.L&&t>d*n.L-Ei),v=n.features.filter(d=>d.kind==="boost"&&d.branch===e&&Math.abs(t-d.s)<=c*.5+4.01);if(v.length>4)throw Error("Too many boost pads in one road section");const x=Array.from({length:4},(d,_)=>new Wt(v[_]?.x??0,v[_]?.s??-50)),g=t<c*.5+2||t>n.L-c*.5-25,p=new Me(v.length,+(l==="belt"),g?n.L:0,n.L/Math.round(n.L/9));return f.onBeforeCompile=d=>{Object.assign(d.uniforms,{pads:{value:x},options:{value:p},edgeA:{value:new Xt(r)},edgeB:{value:new Xt(o)},profile:{value:new Me(i,e,Number(a),m?m*n.L:0)},route:{value:new Me(Jr(u)*n.L,Ri(n.id,u),Dc(u)*n.L,u)}}),d.vertexShader=`attribute vec2 joins; varying vec4 road;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
road=vec4(uv,joins);`),d.fragmentShader=`
      varying vec4 road;
      uniform vec3 edgeA,edgeB;
      uniform vec4 profile,route,options;
      uniform vec2 pads[4];
      float ink(float d,float w){
        float a=max(.001,fwidth(d)*.62);
        return (1.-smoothstep(w-a,w+a,abs(d)))*(1.-smoothstep(2.*w,14.*w,a));
      }
    `+d.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float x=road.x,s=road.y,h=profile.x;
      float edge=h-abs(x),enabled=x<0.?road.z:road.w;
      float grain=texture2D(roughnessMap,road.xy*.21).g-.83;
      float lanes=abs(abs(x)-h*.44);
      float wear=exp(-pow(abs(lanes-1.09)*1.25,2.));
      diffuseColor.rgb*=1.+grain*.57-wear*.14+.026*sin(s*.63+x)+.034*sin(s*.105-x*1.63);
      if(profile.z>.5){
        float seam=ink(fract(s*.625+.5)-.5,.018);
        diffuseColor.rgb*=(1.-.52*seam)*(1.+.046*sin(8.*x+.8*sin(s*1.7)));
      }
      vec3 stripe=mix(edgeA,edgeB,step(.5,fract(s/options.w)));
      float gutter=ink(edge-.53,.47)*enabled;
      diffuseColor.rgb=mix(diffuseColor.rgb,stripe*1.36,gutter);
      float line=ink(edge-1.28,.074)*enabled;
      float dash=ink(abs(x)-h/3.,.067)*ink(fract(s/10.+.5)-.5,.155);
      float exitDist=route.z-s;
      if(profile.y<.5)line=max(line,dash*.76);
      if(options.y>.5){
        float arrow=ink(mod(s+sign(x)*abs(abs(x)-5.)*.58+2.5,5.)-2.5,.32);
        vec3 belt=x>0.?vec3(.11,.93,1.3):vec3(1.35,.17,.12);
        diffuseColor.rgb=mix(diffuseColor.rgb,belt,arrow*ink(abs(x)-5.,3.2));
      }
      if(profile.z<.5 && ${[4,7,9].includes(n.id)?"true":"false"}){
        diffuseColor.rgb*=1.-.33*ink(fract(s/5.+.5)-.5,.0085);
      }
      float approach=s-route.x;
      if(profile.y>.5 || (approach > -72. && approach < 0.)){
        float u=x*route.y-(profile.y>.5?0.:${Je});
        float pattern=approach+abs(u)*.57;
        float arrow=ink(mod(pattern+75.,12.)-6.,.41)*(1.-smoothstep(2.85,3.06,abs(u)));
        float rail=ink(u+${Je-2.1},.14)*step(.38,fract(approach/8.));
        vec3 signColor=route.w<1.5?vec3(.035,1.2,1.65):vec3(1.65,.83,.045);
        float guide=max(arrow,profile.y>.5?0.:rail);
        if(profile.y>.5){
          float fade=smoothstep(.0,28.,exitDist);
          float marking=enabled*fade;
          float rim=ink(edge-1.6,.104);
          guide=max(guide*fade,rim*marking);
          float join=ink(u+${Je-2.1},.14)*step(.38,fract(approach/8.));
          guide=max(guide,join*(1.-enabled)*fade);
          float lane=ink(u+${Je/3},.067)*ink(fract(s/10.+.5)-.5,.155);
          line=max(line,lane*.76*(1.-fade));
          diffuseColor.rgb*=1.-.53*ink(edge-1.51,.61)*marking;
        }
        diffuseColor.rgb=mix(diffuseColor.rgb,signColor,guide);
      }
      if(profile.w>0.) {
        float a=profile.w-s;
        float path=mod(a-abs(x)*.25+15.,4.7)-2.35;
        float mark=ink(path,.36);
        vec3 deck=mix(edgeA,edgeB,a/${Ei}.)*.36+vec3(.014,.02,.034);
        if(profile.w<${(n.L*.4).toFixed(2)})deck=mix(vec3(.012,.14,.53),vec3(.01,.39,.8),a/${Ei}.);
        deck=mix(deck,vec3(.018,.035,.075),ink(path,.60));
        vec3 paint=mix(deck,vec3(.87,.94,1.),mark);
        float mask=smoothstep(1.4,1.65,edge)*(1.-smoothstep(${Ei-1.6},${Ei}.,a));
        diffuseColor.rgb=mix(diffuseColor.rgb,paint,mask);
        line*=1.-mask;
      }
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.06,1.12,1.18),line);
      diffuseColor.rgb*=1.-enabled*.27*exp(-max(edge,0.)*2.7);
      if(options.z>0.){
        float ds=s<2.?s:s-options.z;
        if(abs(ds)<.88){
          float squares=step(.5,fract(.5*(floor(x/1.16)+floor((ds+.77)/.77))));
          vec3 tile=mix(vec3(.015,.026,.072),vec3(1.1),squares);
          diffuseColor.rgb=mix(diffuseColor.rgb,tile,ink(ds,.77)*ink(x,h-1.46));
        }else if(ds< -.88){
          float xx=mod(x,5.05)-2.525;
          float yy=mod(-ds-1.03+2.75,5.5)-2.75;
          float slot=max(ink(xx,1.66)*ink(yy,.072),ink(abs(xx)-1.66,.064)*ink(yy-.6,.6));
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.),slot*step(abs(x),10.1)*step(-ds,19.5));
        }
      }
      if(options.x>.5){
        for(int i=0;i<4;i++){
          if(float(i)>=options.x)break;
          vec2 pos=road.xy-pads[i];
          if(abs(pos.x)>3.7 || abs(pos.y)>4.1)continue;
          vec2 q=abs(pos)-vec2(3.27,3.67);
          float d=length(max(q,vec2(0.)))+min(max(q.x,q.y),0.)-.33;
          float aa=clamp(fwidth(d),.025,.34);
          float chevron=ink(mod(pos.y+abs(pos.x)*.5+3.4,2.2)-1.1,.335)*ink(pos.x,2.74)*ink(pos.y,3.28);
          vec3 pad=mix(vec3(.71,.064,.008),vec3(.91,.27,.012),smoothstep(.0,3.2,abs(pos.x)));
          pad=mix(pad,vec3(1.1,1.0,.62),max(chevron,ink(d+.29,.096)));
          diffuseColor.rgb=mix(diffuseColor.rgb,pad,1.-smoothstep(-aa,aa,d));
        }
      }
    `)},f.customProgramCacheKey=()=>"virage-track-19-"+n.id,f}const $e=[[1051463,9584544,2432336,2961496,4455162,16728759,1251638],[1405422,12647167,6798827,6852305,16774257,1441492,6654669],[6561626,16750946,16668193,4995657,16760376,16730657,3745342],[5607913,16768970,5611164,4800603,16751040,16727368,1995110],[263707,2626392,790577,3553641,11795199,10000639,1382197],[29160,12056831,1547469,5333885,16764711,16468287,1336459],[3702247,16054527,11259894,6656959,5105919,16536165,11656959],[4207277,16294348,6965402,5197957,16767785,5636025,3614293],[754334,16777151,5747081,6447187,16764470,3075738,1856839],[853328,4661657,1246514,2564702,16663541,3668223,1641289],[2695781,15494304,5387905,3424362,16763190,1441786,2168920],[2325452,16772285,4297620,4278358,16744748,15859710,1389642]],Wi=n=>new Xt(n);function hy(n,t,e){const r=new Uint16Array(131072),o=new Xt,a=Wi(n),c=Wi(t),l=Wi(e),h=new Zt(-.57,.46,-.84).normalize();for(let u=0;u<128;u++)for(let m=0;m<256;m++){const v=$t*(m/256-.5),x=Math.PI*(u/128-.5),g=Math.sin(x),p=Math.max(0,Math.cos(x)*(Math.cos(v)*h.x+Math.sin(v)*h.z)+g*h.y);o.copy(c).lerp(g>0?a:l,Math.min(1,Math.abs(g)*2)).multiplyScalar(g>0?.54:.22);const d=6*p**120+.42*Math.exp(-((g-.12)**2)*240);let _=4*(u*256+m);for(const y of[o.r+d,o.g+d*.9,o.b+d*.73,1])r[_++]=Ym.toHalfFloat(y)}const f=new Lr(r,256,128,Nn,$r);return f.mapping=fc,f.needsUpdate=!0,f}function Z0(n,t,e=!1){const[i,s,,r,o]=$e[t],a=[0,4,9,10].includes(t);n.userData.night=a,n.environment=hy(i,s,r),n.environmentIntensity=a?.66:.52,n.background=Wi(s),n.fog=new xu(s,e?17:60,e?136:a?390:340);const c=pn(n,new Yo(680,32,16),new jn({side:vn,depthWrite:!1,uniforms:{top:{value:Wi(i)},hz:{value:Wi(s)},dark:{value:+a}},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w;}",fragmentShader:`varying vec3 v;uniform vec3 top,hz;uniform float dark;
 float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.54);}
 float noise2(vec2 p){
   vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);
   return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+1.),u.x),u.y);
 }
 void main(){vec3 d=normalize(v);float a=clamp(d.y*1.35+.115,0.,1.);vec3 c=mix(hz,top,pow(a,.64));
 float sun=max(dot(d,normalize(vec3(-.57,.46,-.84))),0.);
 c+=vec3(1.,.82,.52)*(.5*pow(sun,36.)+.8*smoothstep(.991,.992,sun))*(1.-dark);
 vec3 cell=floor(d*370.);float rnd=fract(sin(dot(cell,vec3(39.2,62.1,19.5)))*4231.);
 vec2 p=d.xz*3./(.18+abs(d.y));
 float f=noise2(p)*.54+noise2(p*2.15)*.27+noise2(p*4.68)*.13+noise2(p*9.7)*.06;
 if(dark>.5){
   float belt=exp(-abs(d.y+.39*d.x-.25)*6.);
   c+=belt*vec3(.27,.105,.48)*f*f;
 }else{
   float fog=smoothstep(.48,.82,f)*smoothstep(.0,.17,d.y);
   c=mix(c,vec3(.98,.96,1.),fog*.77);
 }
 c+=dark*step(.998,rnd)*smoothstep(.0,.45,d.y)*vec3(.69,.86,1.);
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`}),0,0,0);c.castShadow=!1,c.receiveShadow=!1,c.renderOrder=100;const l=new T1(a?12766463:16775418,a?11568845:11123417,a?1.7:1.88),h=new Bh(a?10279935:16774365,a?1.6:2.08);h.position.set(-5,12,7),h.castShadow=!0,h.shadow.mapSize.set(1536,1536);const f=e?7:29;Object.assign(h.shadow.camera,{left:-f,right:f,top:f,bottom:-f,near:.1,far:96}),h.shadow.radius=2.1,h.shadow.normalBias=.027,h.shadow.bias=-3e-4,n.add(l,h,h.target);const u=new Bh(o,e?1.45:.73);return u.position.set(6,5,-12),n.add(u),{sky:c,sun:h}}function J0(n,t,e,i=!1){const s=pn(n,new gs(1900,1900),new jn({uniforms:{t:{value:0},tint:{value:Wi($e[t][2])},lava:{value:+(t===2)},top:{value:Wi($e[t][0])},hz:{value:Wi($e[t][1])},range:{value:i?160:365}},vertexShader:"varying vec3 v;void main(){vec4 w=modelMatrix*vec4(position,1.);v=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 v;uniform float t,lava,range;uniform vec3 tint,top,hz;
 // Suppress each wave before its own projected wavelength becomes subpixel.
 float wave(float phase){ return sin(phase)*(1.-smoothstep(.42,2.7,fwidth(phase))); }
 void main(){
   vec2 p=v.xz;
   vec2 bend=vec2(sin(dot(p,vec2(.33,-.18))+.57*t),sin(dot(p,vec2(.15,.43))-.74*t));
   vec2 q=p+bend*1.13;
   float a=wave(dot(q,vec2(.66,1.08))-.93*t);
   float b=wave(dot(q,vec2(-1.57,.79))+1.1*t);
   float c=wave(dot(q,vec2(2.18,3.98))-1.61*t+1.3*b);
   float e=wave(dot(q,vec2(-4.3,1.42))+.81*t+1.45*a);
   vec3 n=normalize(vec3(.042*a-.034*b+.045*e,1.,.04*b+.053*c+.022*a));
   vec3 d=normalize(v-cameraPosition);
   float dist=length(v-cameraPosition);
   float fresnel=pow(1.-clamp(dot(-d,n),0.,1.),3.);
   float sparkle=pow(max(0.,dot(reflect(d,n),normalize(vec3(-.38,.36,-.87)))),56.);
   float crest=smoothstep(1.34,2.21,.56*a+.46*b+.87*c+.77*e);
   vec3 horizon=mix(hz,top,pow(clamp(d.y*1.35+.115,0.,1.),.64));
   vec3 sea=mix(tint*vec3(.87,1.21,1.09),hz,.15+.069*a+.045*b);
   sea=mix(sea,mix(top,hz,.61),.65*fresnel);
   sea+=vec3(.63,.78,.85)*(.63*crest+.77*sparkle);
   sea=mix(sea,horizon,smoothstep(.22,1.,dist/range));
   vec3 magma=tint*(1.+.09*(b+c))+vec3(.89,.43,.01)*smoothstep(.1,1.2,a+b+.43*c);
   gl_FragColor=vec4(mix(sea,magma,lava),1.);
 #include <colorspace_fragment>
 }`}),230,e,0);return s.rotation.x=-Math.PI/2,s.castShadow=!1,s.receiveShadow=!1,s}function oc(n,t,e,i,s){const r=St(n,t,e,i);r.scale.setScalar(s);let o=[0,0,0];for(let a=1;a<=6;a++){const c=[.023*a*a,a*.784,.03*a];Rt(r,a%2?10705472:14452560,o,c,.267-a*.014,7),o=c}for(let a=0;a<9;a++){const c=St(r,.83,4.7,.18);c.rotation.y=$t*a/9;const l=[2212976,7986747,763497][a%3],h=a%2?.54:0,f=[],u=[];for(let v=0;v<=18;v++){const x=v/18,g=(.08+.54*Math.sin(Math.PI*x)**.7)*(v%3===2?.66:1),p=h+Math.sin(x*Math.PI*.92)*.94-x*x*1.03;for(const d of[-1,0,1])f.push(d*g,p-Math.abs(d)*g*.55,3.8*x-.28*Math.abs(d)*g);if(v)for(const d of[0,1]){const _=3*v+d;u.push(_-3,_,_-2,_-2,_,_+1,_-2,_,_-3,_+1,_,_-2)}}const m=new Ue;m.setAttribute("position",new Se(f,3)),m.setIndex(u.filter((v,x)=>x%12<6)),m.computeVertexNormals(),m.setIndex(u),pn(c,m,l,0,0,0)}for(let a of[-1,1])Vt(r,9785652,.82+a*.295,4.44,.43,.29)}function wc(n,t,e,i,s){for(let r=-2;r<=2;r++)Vt(n,16775935,t+r*s*.93,e,i+Math.cos(r*2)*s*.57,s*1.22,s*(r===0?1.3:.43+Math.cos(r)*.34),s,16)}function Q0(n,t,e=!1){const i=$e[t][4],s=Ee+.9;for(let r of[-1,1]){B(n,ot,r*s,6,0,1.21,12,1.8),B(n,xt(i),r*(s-.59),6,.8,.25,11,.42);for(let o=0;o<6;o++)B(n,o%2?jt:$e[t][5],r*s,o*1.54+.7,1,1.32,1.09,.31)}B(n,ot,0,11.86,0,2*s+1.2,3.54,1.94),B(n,i,0,13.61,0,2*s+1.4,.43,2),B(n,xt($e[t][5]),0,10.15,0,2*s+1.2,.24,2.1);for(const r of[-1,1])for(let o=0;o<6;o++)for(let a=0;a<3;a++)B(n,(o+a)%2?ot:jt,r*(12.84+o*.885),10.99+a*.887,1,.892,.891,.067);Ys(n,Sc(e?"ВИРАЖ":"TURBO",e?"#ffda24":"#ffffff","#18233b",114),0,11.88,1.03,14.4,3.25,!0)}function uy(n){const{sky:t,sun:e}=Z0(n,5,!0),i=n0(47),s=St(n),r=J0(n,5,-3.7,!0);B(s,5796492,0,-.55,0,82,1.08,13);for(const a of[-1,1]){B(s,jt,0,.003,5.65*a,82,.022,.12);for(let c=-21;c<=21;c++)B(s,c%2?16734536:jt,c*1.9,.026,6.21*a,1.9,.072,.69),a<0&&(B(s,ot,c*2,.441,-6.49,2,.809,.41),B(s,c%4===0?xe:1414874,c*2,.907,-6.49,2,.176,.54))}for(let a=-6;a<=6;a++)for(let c=0;c<3;c++)B(s,(a+c)%2?2702676:15333887,-3.9+c*.875,.009,a*.86,.875,.015,.86);for(let a=-8;a<9;a++){const c=a*4-1.22,l=a===-1?-4.63:a*4+1.22;B(s,16767561,(c+l)*.5,.004,3.62,l-c,.02,.094)}for(const[a,c,l]of[[-49,65,13],[-17,86,8],[24,63,9],[51,87,14],[68,27,9]]){He(s,9432031,a,-4.11,c,l*1.26,.62,l*1.07),He(s,16768927,a,-4.31,c,l*1.044,1.49,l*.79);for(const h of[-1,1]){const f=a+h*l*.32,u=l*(h<0?.45:.31);Vt(s,3770790,f,-2.81,c,l*.47,u,l*.56,22),Vt(s,7653474,f,u*.46-2.46,c,l*.43,u*.56,l*.49,22)}oc(s,a+l*.67,-3.3,c-l*.31,.92),oc(s,a+l*.46,-3.1,c-l*.45,1.26)}for(const[a,c,l]of[[-5,-10,1.7],[5,-11,2.15],[9,-14,2],[-25,-9,2.5],[14,-7,2.1]])oc(s,a,-3.6,c,l);for(let a=0;a<44;a++){const c=i()*160-106,l=-36-i()*60,h=i()*6+2;He(s,2329771,c,h*.5-5,l,12,h,12),He(s,7721805,c,h-5,l,9,h*.55,9),a%6===0&&wc(s,c,10+i()*11,l,4+i()*4)}for(let a=0;a<7;a++){const c=-19+a*5.7;dt(s,jt,c,2.36,-6.61,.043,5,8);const l=B(s,a%2?xe:Wn,c+.489,4.16,-6.61,.982,1.45,.055);l.rotation.z=-.055,B(s,jt,c+.474,4.26,-6.56,.792,.19,.04).rotation.z=.28}for(let a=0;a<6;a++){const c=St(s,-21-a*1.9,-3,-9-a*1.6);B(c,[16677968,16766517,16775137][a%3],0,1.6,0,3.9,9,4.4);for(let l=0;l<4;l++)B(c,1533844,0,l*1.448+.64,2.22,2.9,.62,.06)}const o=St(s,-18,-.4,0);return o.rotation.y=Math.PI/2,o.scale.setScalar(.49),Q0(o,5,!0),_e(s),{sun:e,sky:t,sea:r}}function Hn(n,t,e,i=0,s=0,r=0){const o=n.frame(e),a=St(t);return a.position.copy(n.pos(e,i,s,r)),a.quaternion.copy(o.q),a}function Sd(n,t,e){if(n.scale.x=Ee/17,t===1){for(const s of[-1,1])wc(n,s*23,8,0,4);return}const i=$e[t][6];if([3,5,6,8].includes(t)){const s=t===6?10802943:t===3?4537955:t===8?6776906:4736101;for(const r of[-1,1])He(n,s,r*29,4,0,7,13,10),He(n,t===6?6864884:s,r*10,21,0,13,5,12),dt(n,t===6?15007743:i,r*21.74,11.44,0,1.26,e%2?4:6,5,.02).rotation.z=Math.PI,e%2===0&&(dt(n,ot,r*19.23,3.8,0,.33,6.2),Vt(n,xt(t===6?Ie:16760142),r*19.23,7,0,.59,1.36,.59));return}for(let s of[-1,1])B(n,i,s*20,6,0,4,16,10),B(n,xt($e[t][4]),s*17.92,1,0,.16,.22,10);B(n,i,0,15,0,44,4,10);for(const s of[-1,1])Rt(n,6847900,[s*18,8,2],[s*13,13,2],.54),B(n,xt($e[t][5]),s*14,12.85,0,.31,.19,7);e%2===0&&B(n,xt(16772035),0,12.85,0,17,.22,1.41)}function fy(n){B(n,8340792,0,0,0,13,5,27);for(let t of[-1,1]){dt(n,8340792,0,0,t*13,5.9,5,8,1.18);for(let e=0;e<5;e++)B(n,ot,t*8.91,.91,e*4.76-9,1,1.44,1.43),dt(n,16765012,t*9.5,.91,e*4.76-9,.56,.52,8).rotation.z=Math.PI/2}B(n,14851401,0,2.67,0,14,.63,28);for(let t of[-1,1]){dt(n,6895686,0,11,t*6,.42,24),B(n,jt,0,15,t*6,12,9,.62),B(n,Wn,0,16,t*6,2.31,9.23,.7),B(n,ot,2.41,22,t*6,5,2,.17);for(const e of[-1,1]){Rt(n,6436640,[0,20,t*6],[e*6,2.9,t*8],.095),Rt(n,6436640,[e*6.4,19.5,t*6],[e*6.4,10.5,t*6],.11);for(let i=-4;i<=4;i++)B(n,16766359,e*6.65,3.5,i*2.67,.2,1.58,.2);B(n,6436640,e*6.65,4.22,0,.34,.23,22)}}}function wd(n,t,e){const i=10+t()*11;B(n,[1316668,2238548,3480400][Math.floor(t()*3)],0,e*.5-28,0,i,e,i);const s=xt(t()>.46?61439:16661436);for(let r=0;r<e-12;r+=6)B(n,r%4?s:4473478,0,r-17,0,i+.18,.93,i+.18);for(let r=0;r<9;r++)for(let o=0;o<4;o++)t()>.3&&B(n,s,(o-1.5)*i*.225,r*3.1+1,i*.504,i*.123,1.25,.04);B(n,s,0,e-27,0,i+.3,1,i+.3);for(const r of[-1,1])for(const o of[-1,1])B(n,5862809,r*i*.493,e*.5-28,o*i*.493,.56,e,.56),B(n,s,r*i*.5,e*.5-20,o*i*.5,.16,e*.64,.16);B(n,ot,0,e-24,0,i*.71,5,i*.71),dt(n,8885676,0,e-17,0,.26,16,10,.23),Vt(n,xt(Wn),0,e-9,0,.52);for(let r=0;r<4;r++){const o=St(n,0,0,0);o.rotation.y=r*Math.PI/2;for(let a=0;a<4;a++)B(o,5596567,(a-1.5)*i/5,e*.5-28,i*.505,.24,e,.21)}}function dy(n,t=!1){for(let e=0;e<(t?1:3);e++){B(n,t?8867909:14367799,0,e*5,0,10-e*2,6,10-e*2),B(n,16767873,0,e*5+.59,0,10.12-e*2,2,10.13-e*2);for(const i of[-1,1])for(let s=-3;s<=3;s++)B(n,6302785,s*(1.55-e*.3),e*5+.59,i*(5.1-e),.19,2.4,.15),B(n,6302785,i*(5.1-e),e*5+.59,s*(1.55-e*.3),.15,2.4,.19);dt(n,t?jt:2376283,0,e*5+4,0,12-e*2,4,4,.27).rotation.y=Math.PI*.25}}function bd(n,t){const e=$e[t][5];for(let i=0;i<5;i++)B(n,i%2?e:$e[t][4],0,3*i,0,8,2.92,8);dt(n,2704759,0,9,0,2.3,25,12);for(let i=0;i<4;i++)dt(n,e,0,17+i*1.3,0,4,.57,24);for(let i=0;i<8;i++){const s=St(n);s.rotation.y=$t*i/8,dt(s,11979489,5,7,0,.28,17,10),B(s,ot,5,9,0,.83,2,1.1),B(s,xt($e[t][4]),5.43,9,0,.1,1.3,.52)}}function py(n,t){dt(n,8406329,0,2,0,.63,7,12,.64);for(let e=0;e<6;e++){const i=e*2.4,s=Math.sin(i)*2.5,r=Math.cos(i)*2.5;Rt(n,7160635,[0,2+e*.32,0],[s,5+e*.37,r],.21),t!==6?He(n,t===3?16766432:7982953,s,6+e*.39,r,2.2,2,2.1):dt(n,13891327,0,4.7+e*1.09,0,4.1-e*.53,3.2,14,.12)}if(t===6)for(let e=0;e<3;e++)dt(n,e===2?jt:2458237,0,4+e*2.24,0,4-e*.86,6,8,0);else for(let e=0;e<5;e++)He(n,t===3?[16747949,16762831,16754636][e%3]:[1476949,8836158][e%2],Math.cos(e*4)*2,6+e%3,Math.sin(e*4)*2,3.8,3.4,3.2)}function my(n){for(let t=0;t<6;t++)B(n,t%2?9732446:11049834,0,t*2.6,0,19-t*2,2.6,19-t*2);B(n,4677708,0,15,0,9,4,9),B(n,15907915,0,17.4,0,11,.98,11)}function tp(n,t,e,i,s,r){const o=t.geometry,a=o.getAttribute("position");a.setUsage($o);const c=a.array.slice(),l=new Float32Array(c.length);let h=0;for(const f of r){for(let u=0;u<s;u++){const m=e+(i-e)*u/(s-1),v=m/n.L,x=v<.53?Ir(n.id,v,(Math.PI/2-n.id)/1.5):Lu(n.id,v,Math.PI/3),g=new Zt(x,0,0).applyQuaternion(n.frame(m).q);for(let p=0;p<f;p++)g.toArray(l,3*(h+u*f+p))}h+=s*f}o.computeBoundingSphere(),o.boundingSphere.radius+=7.001,t.userData.dynamic=!0,t.userData.move=f=>{for(let u=0;u<c.length;u++)a.array[u]=c[u]+l[u]*f;a.needsUpdate=!0}}function gy(n,t,e,i,s,r,o,a,c,l=!1,h=!1,f=!1){const u=s||En((e+i)*.5/n.L),m=s?6:12,v=m+1,x=An.some(I=>e>=I*n.L-Ei-.001&&i<=I*n.L+.001),g=Math.ceil((i-e)/(x?.32:.65)),p=(g+1)*v,d=new Uint8Array(p*2),_=new Float32Array(p*3),y=new Float32Array(p*2),M=new Float32Array(p*3),b=new Uint16Array(g*m*6),T=new Zt,E=new Zt,w=new Zt;for(let I=0;I<=g;I++){const P=e+(i-e)*I/g,D=P/n.L,z=u?Ri(n.id,u):0,q=u?Math.abs(rn(n.id,D,u)):0,k=q-Je,$=!s&&z<0?Math.max(r,-k):r,H=!s&&z>0?Math.min(o,k):o,X=u&&k<Ee+.001,nt=X?s?-z:z:0,et=I===0&&An.some(Lt=>Math.abs(Lt*n.L-P)<1e-6),ht=et?0:De(n.id,D,n.L,s),G=n.frame(P),U=new Zt(1,0,0).applyQuaternion(G.q),O=et?P:P-.14,j=!et&&An.some(Lt=>Math.abs(Lt*n.L-P)<1e-6)?P:P+.14,st=X?0:s,pt=n.pos(O,0,et?0:De(n.id,O/n.L,n.L,st),st),Nt=n.pos(j,0,et?0:De(n.id,j/n.L,n.L,st),st),fe=new Zt(1,0,0).applyQuaternion(n.frame(O).q),V=new Zt(1,0,0).applyQuaternion(n.frame(j).q),yt=new Zt(0,1,0).applyQuaternion(G.q);for(let Lt=0;Lt<=m;Lt++){const Pt=$+(H-$)*Lt/m,mt=I*v+Lt;y[mt*2]=Pt,y[mt*2+1]=P,d[mt*2]=nt===-1?0:1,d[mt*2+1]=nt===1?0:1,n.pos(P,Pt,a+ht,s,0,T).toArray(M,3*mt);const ae=X&&s?Pt+z*q:Pt;if(E.subVectors(Nt,pt).addScaledVector(V,ae).addScaledVector(fe,-ae),w.crossVectors(U,E).normalize(),w.dot(yt)<.2&&w.copy(yt),w.toArray(_,3*mt),I&&Lt<m){const ut=((I-1)*m+Lt)*6;b[ut]=mt-v,b[ut+1]=mt-v+1,b[ut+2]=mt,b[ut+3]=mt,b[ut+4]=mt-v+1,b[ut+5]=mt+1}}}const S=new Ue;S.setAttribute("position",new Pe(M,3)),S.setIndex(new Pe(b,1)),S.setAttribute("normal",new Pe(_,3)),S.setAttribute("joins",new Pe(d,2)),S.setAttribute("uv",new Pe(y,2));const A=$e[n.id],R=pn(t,S,ly(n,(e+i)*.5,s,o,c,A[4],A[5],f,i-e),0,0,0);return R.castShadow=!1,h&&tp(n,R,e,i,g+1,[v]),R}function xy(n,t){const{L:e,id:i}=t,[,,,s,r,o]=$e[i],a=[];for(let l=0;l<=2;l++){const h=l===1?.115*e:l===2?.705*e:0,f=l===1?.22*e:l===2?.815*e:e,u=l?Je:Ee,m=[h,...[...ud(i,1),...ud(i,2),...An,...An.map(v=>v-Ei/e),.392,.38+xi(i),.418+xi(i),...i===6?[.14,.78]:i===7?[.47,.65]:i===5?[.141,.244,.51,.62,.77,.84]:i===2||i===8?[.54,.615]:[],.26,.34,.535,.635,.655,.68].map(v=>v*e).filter(v=>v>h&&v<f),f].sort((v,x)=>v-x);for(let v=0;v<m.length-1;v++)for(let x=m[v];x<m[v+1]-.001;x+=56){const g=Math.min(m[v+1],x+56),p=(x+g)*.5,d=p/e;if(!l&&pi(i,d))continue;const _=!l&&d>.38+xi(i)&&d<.418+xi(i),y=_||i===9&&d>.535&&d<.635,M=_?Qa:u,b=Uc(i,d),T=i===5&&(_||d>.141&&d<.244||d>.77&&d<.84),E=T?11035968:_?4092300:l?new Xt(s).lerp(new Xt(l===1?2319253:8410412),.46).getHex():b==="ice"?8836849:b==="water"?2329790:b==="crumble"?8677723:b==="belt"?5126245:s,w=St(n),S=St(n),A=St(n),R=An.find(D=>d<D&&d>=D-Ei/e),I=gy(t,A,x,g,l,-M,M,0,E,!1,y,T);{const D=I.geometry.getAttribute("position"),z=l?7:13,q=D.count/z,k=[],$=[],H=I.geometry.getAttribute("joins");for(let nt=0;nt<q;nt++){const et=new Zt(0,-1,0).applyQuaternion(t.frame(x+(g-x)*nt/(q-1)).q),ht=new Zt().fromBufferAttribute(D,nt*z),G=new Zt().fromBufferAttribute(D,nt*z+z-1);if(k.push(...ht.toArray(),...ht.addScaledVector(et,1.9).toArray(),...G.clone().addScaledVector(et,1.9).toArray(),...G.toArray()),nt)for(let U=0;U<3;U++){if(U!==1&&H.getComponent(nt*z,U===0?0:1)===0&&H.getComponent((nt-1)*z,U===0?0:1)===0)continue;const O=nt*4+U;$.push(O-4,O-3,O,O,O-3,O+1)}}if(R){const nt=k.length/3,et=new Zt(0,-1,0).applyQuaternion(t.frame(g).q),ht=new Zt().fromBufferAttribute(D,(q-1)*z),G=new Zt().fromBufferAttribute(D,q*z-1),U=Dr(R,e);k.push(...ht.toArray(),...G.toArray(),...ht.addScaledVector(et,U).toArray(),...G.addScaledVector(et,U).toArray()),$.push(nt,nt+1,nt+2,nt+2,nt+1,nt+3)}const X=new Ue;X.setAttribute("position",new Se(k,3)),X.setIndex($),X.computeVertexNormals(),pn(S,X,new ko({color:ot,side:_n,vertexColors:!0}),0,0,0),X.setAttribute("color",new Se(new Float32Array(k.length).fill(1),3))}y&&(A.userData={p:d},a.push(A));const P=y&&i!==5?0:Math.ceil((g-x)/5);for(let D=0;D<P;D++){const z=(g-x)/P,q=x+z*(D+.5),k=Hn(t,w,q,0,De(i,q/e,e,l),l);if(y&&(k.userData={s:q,p:q/e,origin:k.position.clone(),axis:new Zt(1,0,0).applyQuaternion(t.frame(q).q)}),R&&k.rotateX(Math.atan((Dr((q+.4)/e,e)-Dr((q-.4)/e,e))/.8)),l&&k.rotateY(-Math.atan((rn(i,(q+1)/e,l)-rn(i,(q-1)/e,l))/2)),l&&k.rotateX(Math.atan((Oh(i,(q+1)/e,l)-Oh(i,(q-1)/e,l))/2)),!(l||En(q/e))&&!y&&!R)for(const H of[-1,1]){const X=H*(M-.26);Rt(k,6913945,[X,-.74,z*.5],[X,-2.14,-z*.5],.107,6),B(k,$e[i][6],X,-2.08,0,.37,.31,z*1.12),!Hs(i,q/e,l,0).open&&D%2===0&&(B(k,ot,X+H*.65,.58,0,.56,1.71,.56),B(k,xt(o),X+H*.65,1.49,0,.54,.15,.43))}if(_&&i===5){B(k,7943469,0,-3.46,0,2*Qa-.1,6,z*1.3);for(let H of[-1,1])B(k,16757573,H*(Qa+.16),-.45,0,.58,1,z*1.21),D===1&&(dt(k,7418149,H*18.7,7,0,.31,15),B(k,ot,H*20.83,13,0,4.22,2.4,.15),B(k,jt,H*20.83,13,0,1.2,1.1,.19))}}for(const D of[-1,1]){const z=[],q=[],k=[],$=I.geometry.attributes.position.count/(l?7:13)-1;for(let H=0;H<=$;H++){const X=x+(g-x)*H/$,nt=X/e,et=H===0&&An.some(st=>Math.abs(st-nt)<1e-8)?0:De(i,nt,e,l),ht=l||En((x+g)*.5/e),U=ht&&D===(l?-1:1)*Ri(i,ht)?Math.min(1,Math.max(0,Math.abs(rn(i,nt,ht))-Ee-Je)):1;for(const[st,pt]of[[0,-.34],[0,.16],[.09,.24],[.09,.77],[0,.84],[0,1.05],[.07,1.13],[.38,1.13],[.5,1.01],[.5,-.34]])z.push(...t.pos(X,D*(M+st*U),et+pt,l).toArray());if(!H)continue;const O=(X-(g-x)/$/2)/e,j=En(O);if(!(Hs(i,O,l,0).open||!l&&j&&D===Ri(i,j)&&Math.abs(rn(i,O,j))<Ee+Je||l&&Math.abs(rn(i,O,l))<Ee+Je&&D!==Ri(i,l)))for(let st=0;st<9;st++){const pt=H*10+st;q.push(pt-10,pt-9,pt,pt,pt-9,pt+1)}}if(q.length){const H=new Ue;H.setAttribute("position",new Se(z,3));for(let X=0;X<z.length/3;X++)k.push(...new Xt(X%10===4||X%10===5?r:X%10===6||X%10===7?12175838:X%10===1?o:$e[i][6]).toArray());H.setAttribute("color",new Se(k,3)),H.setIndex(q),H.computeVertexNormals(),pn(S,H,new ko({vertexColors:!0,side:_n}),0,0,0)}}{const D=S.children.filter(z=>z instanceof ve&&z.material.isMeshPhongMaterial&&z.material.vertexColors);if(D.length>1){for(const k of D){const $=k.geometry.getAttribute("color"),H=k.material.color;for(let X=0;X<$.count;X++)$.setXYZ(X,$.getX(X)*H.r,$.getY(X)*H.g,$.getZ(X)*H.b)}const z=ry(D.map(k=>k.geometry));if(!z)throw new Error("Incompatible rail geometry");const q=D[0];for(const k of D)k.geometry.dispose(),k!==q&&(S.remove(k),k.material.dispose());q.geometry=z,q.material.color.setHex(16777215)}if(y){const z=I.geometry.attributes.position.count/(l?7:13);tp(t,D[0],x,g,z,D.map((q,k)=>k?10:4)),S.userData={p:d},a.push(S)}}if(!y)_e(w);else for(const D of w.children)_e(D),a.push(D)}}const c=Hn(t,n,0);return Q0(c,i,!0),_e(c),a}function _y(n,t){const{id:e,L:i}=t,s=n0(548+e),[r,o,,a,c,l,h]=$e[e],{sky:f,sun:u}=Z0(n,e),m=[2,3,5,8].includes(e)?J0(n,e,e===5?-14:-47):null,v=St(n),x=St(v),g=e===10?[]:xy(v,t),p=[],d=[],_=[],y=[],M=[],b=t.frames.reduce((A,R)=>Math.max(A,R.o.y),0),T=e===10?null:new Fh(Array.from({length:24},(A,R)=>{const I=t.at(R*i/24).o.clone();return I.y=b+36,I}),!0),E=[];if(e===7)for(const A of U0(i)){const R=St(Hn(t,v,A,0,-.095));dt(R,2831697,0,0,0,11.68,.22,32),re(R,xt(c),0,.136,0,11,.17,36).rotation.x=Math.PI/2;for(let D=0;D<12;D++){const z=St(R);z.rotation.y=$t*D/12,B(z,D%2?l:Wn,8,.139,0,5.4,.05,1.18)}_e(R),R.userData.center=A;const I=R.parent,P=[];for(const D of R.children)if(D instanceof ve){const z=D.geometry.getAttribute("position");P.push({attr:z,base:new Float32Array(z.array)})}R.userData.spin=D=>{const z=Math.cos(D),q=Math.sin(D);for(const{attr:k,base:$}of P){for(let H=0;H<k.count;H++){const X=$[3*H]*z+$[3*H+2]*q,nt=$[3*H+2]*z-$[3*H]*q,et=t.pos(A-nt,X,Math.min(.048,$[3*H+1]-.095));et.sub(I.position).applyQuaternion(I.quaternion.clone().invert()),k.setXYZ(H,et.x,et.y,et.z)}k.needsUpdate=!0}},R.children.forEach(D=>D.userData.dynamic=!0),y.push(R)}if(e===4)for(let A=0;A<7;A++){const R=Hn(t,x,(.395+A*.009)*i,0,8);re(R,h,0,0,0,27,2.47,48),re(R,xt(A%2?Ie:12296703),0,0,.8,25.18,.5,48)}if(e===9)for(let A=0;A<12;A++){const R=Hn(t,x,(.236+A*.01)*i,0,3);for(let I of[-1,1])B(R,xt(A%2?c:l),I*21,5,0,.42,20,.4);B(R,xt(A%2?c:l),0,15,0,42,.42,.4)}if(e===10){dt(x,a,0,-1,0,65,2,84);for(const A of[10,23,47,63]){const R=re(x,xt(A===63?c:l),0,.014,0,A,.16,90);R.rotation.x=-Math.PI/2}for(let A=0;A<64;A++){const R=A/64*$t;let I=St(x,64*Math.sin(R),0,64*Math.cos(R));I.rotation.y=R,B(I,A%2?c:l,0,1,0,6.45,2,1.21),B(I,ot,0,1.8,3,7,8,3),B(I,c,0,6,3,7,.6,3),A%4===0&&bd(St(I,0,0,16),7),B(I,jt,0,.01,-5,.139,.04,6)}_e(x)}else{let A=function($,H){const X=new _i($.geometry,$.material,H.length);return H.forEach((nt,et)=>X.setMatrixAt(et,nt)),X.receiveShadow=!0,X.computeBoundingSphere(),v.add(X),X};const R=[];for(let $=0;$<i;$+=5){R.push(t.at($).o);const H=En($/i);H&&R.push(t.pos($,0,0,H))}const I=($,H)=>!R.some(X=>(X.x-$.x)**2+(X.z-$.z)**2<H*H),P=new $s;e===5?oc(P,0,0,0,1.7):[3,6,8].includes(e)?py(P,e):e===0?wd(P,s,72):e===7?bd(P,e):e===4||e===9?(dt(P,h,0,0,0,3,61,6),dt(P,c,0,31,0,3.4,3,6)):He(P,h,0,1,0,5,14,5),_e(P);for(let $=0;$<6;$++){const H=St(v);if([1,3,5,6,8].includes(e)){Vt(H,jt,0,0,0,4,4,10,26);for(let nt=-2;nt<=2;nt++)re(H,nt%2?c:l,0,0,nt*3,4*Math.sqrt(1-nt*nt*.09),.2,28);B(H,ot,0,-4,0,2.3,2.1,5,.36);for(const nt of[-1,1])B(H,xt(16768899),nt*1.16,-4,0,.07,.63,3.8);B(H,c,0,2.6,7,1,6,3,.24).rotation.x=.32}else{B(H,h,0,0,0,4,2,12,.7),B(H,6656946,0,1,-1,3.5,1.6,6,.45);for(const nt of[-1,1]){B(H,c,nt*4,0,0,6,.48,5,.2).rotation.y=-nt*.33,dt(H,h,nt*5,0,2,1,6,20).rotation.x=1.57,Vt(H,xt(l),nt*5,0,5,1,1,2.6);for(let et=0;et<5;et++)B(H,xt(c),nt*2.04,.1,et*1.25-2.5,.1,.54,.76)}}_e(H),M.push(H)}for(let $=24;$<i;$+=e===4?18:32){const H=$/i;if(pi(e,H)||En(H)||H>.37&&H<.54||H>.63&&H<.69||H>.86&&H<.96)continue;const X=Hn(t,x,$);X.scale.x=(Ee+2.35)/14;for(const et of[-1,1]){B(X,h,et*14,-.38,0,1.7,1.46,2.7);for(const ht of[-1,1])Rt(X,7963804,[et*14,2.9,0],[et*14,-.2,ht*2.86],.12);for(let ht=0;ht<4;ht++)B(X,xt(ht===3?l:jt),et*13.85,1+ht*.36,.51,.51,.17,.085)}const nt=e===4||e===9&&H<.12||e===1&&H>.2&&H<.36;for(const et of[-1,1])B(X,ot,et*14.2,2.1,0,.58,5.5,.9),B(X,xt(l),et*13.85,3.8,0,.14,1.9,.97),nt&&(B(X,$e[e][6],et*15.3,6.75,0,1.12,15.2,1.48),B(X,xt(c),et*14.64,8.52,0,.27,9.52,1.5),B(X,ot,et*12,15.1,0,8.6,1.3,1.7).rotation.z=et*-.36,B(X,xt(jt),et*11.7,14.4,0,7.5,.14,1.72).rotation.z=et*-.36)}const D=[];for(let $=0,H=0;$<i;$+=12,H++){const X=$/i,nt=t.at($);if((H%5===0||Math.abs(nt.turn)>.013&&H%2===0)&&!pi(e,X)&&!(X>.09&&X<.24||X>.675&&X<.84)){const et=Hn(t,x,$);et.scale.x=(Ee+2.35)/14;for(let ht of[-1,1]){const G=Math.sign(nt.turn);if(Math.abs(nt.turn)>.008&&ht===-G){B(et,ot,16.3*ht,3.01,0,3.9,3.3,.26);for(let U of[-1,1])B(et,xt(c),16.3*ht,3+U*.64,.22,2.18,.59,.19).rotation.z=U*-G*.69}else dt(et,ot,ht*14,.9,0,.179,9,6),B(et,xt(H%2?c:l),14*ht,5,0,.49,3.8,.54)}}if(!($<t.loopEnd+16||X>.81&&X<.89||X>.38&&X<.51||e===9&&(X<.12||X>.205&&X<.39)||e===1&&X>.2&&X<.365)){if(X>.294&&X<.36&&Math.abs(nt.turn)<.012&&[0,3,4,5,6,8].includes(e)&&(Sd(Hn(t,x,$),e,H),Sd(Hn(t,x,$+6),e,H)),e===0&&H%6===1&&!pi(e,X)&&!(X>.09&&X<.24||X>.675&&X<.84)){const et=H%4===1?-1:1,ht=Hn(t,x,$,et*27,10);ht.rotation.y=-et*.53,B(ht,2101557,0,0,0,12,4,.65);for(let G of[-1,1])B(ht,xt(G===et?c:l),0,G*2,.4,12.4,.3,.2);Ys(ht,Sc(["PULSE","NOVA","KART","ВИРАЖ"][Math.floor(H/6)%4],et===1?"#52fff6":"#ff70e7","#1b1234",105),0,0,.38,11.6,3.47)}if(e===3&&H%15===0&&!pi(e,X)&&X<.1){const et=Hn(t,x,$);for(const ht of[-1,1])dt(et,Wn,ht*(Ee+1.6),6,0,.69,15);B(et,15025202,0,11.1,0,2*Ee+5,.88,.92),B(et,ot,0,13.69,0,2*Ee+7,1.1,1.47),B(et,xe,0,12.3,0,1.78,2.18,1.06)}H%5===0&&!pi(e,X)&&!En(X)&&new Zt(0,1,0).applyQuaternion(nt.q).y>.86&&!R.some(et=>et.y<nt.o.y-12&&et.y>nt.o.y-94&&(et.x-nt.o.x)**2+(et.z-nt.o.z)**2<27**2)&&dt(x,h,nt.o.x,nt.o.y-35,nt.o.z,3.4,65,7,1.7);for(let et of[-1,1]){const ht=42+s()*10+(X>.09&&X<.24||X>.67&&X<.83?24:0)+(e===0?6:0)+(pi(e,X)?8:0),G=t.pos($,ht*et,-1);if(!I(G,39))continue;if(e===4&&H%5===0){const O=St(v,G.x,G.y+6,G.z);O.rotation.y=H;for(let j=0;j<10;j++){const st=St(O);st.rotation.z=j*$t/10,B(st,h,9,0,0,15,.67,.95),B(st,7570102,16,0,0,3.7,5.9,4.8,.41),B(st,xt(c),16,0,2.44,1.5,4.2,.09)}re(O,7969511,0,0,0,15,1.12,48),re(O,xt(l),0,0,1,14.4,.32,48),Vt(O,h,0,0,0,5,5,8,18),_e(O),p.push(O)}if([1,2,3,5,6,8].includes(e)&&H%2===0){const O=e===1?10:17;He(x,e===5?15644272:h,G.x,G.y-10,G.z,14,O*.73,15),He(x,e===6?jt:e===2?6764101:4503381,G.x,G.y-3,G.z,12,5,13)}const U=.77+s()*.84;if((H%2===0||e===0||e===8)&&D.push(new Qt().compose(G,new Xe().setFromAxisAngle(new Zt(0,1,0),s()*$t),new Zt(U,U,U))),H%6===1){const O=t.pos($,et*(ht+18),-4);if(!I(O,51))continue;const j=St(x,O.x,O.y,O.z);if(e===0&&wd(j,s,s()*58+55),e===1&&(wc(j,0,7,0,6),He(j,9295974,0,5,0,11,5,9)),e===2){dt(j,4398389,0,2,0,24,36,9,.23),dt(j,xt(16740384),0,19.5,0,6,2,9);let st=St(v,O.x,O.y+19,O.z);for(let pt=0;pt<9;pt++)He(st,xt(pt%2?16732440:xe),s()*8-4,s()*12,s()*8-4,1,2+s()*4,1);_e(st),_.push(st)}if((e===3||e===6)&&dy(j,e===6),e===8&&my(j),e===4||e===9){for(let st=0;st<4;st++)B(j,st%2?xt(l):h,0,6*st,0,13,5,13);re(j,xt(c),0,26,0,7,.46)}if(e===7){let st=St(v,O.x,O.y+7,O.z);dt(st,c,0,0,0,8,3,14).rotation.x=Math.PI/2,re(st,ot,0,0,1.5,4,.7);for(let pt=0;pt<10;pt++){let Nt=pt*$t/10;B(st,c,8*Math.cos(Nt),8*Math.sin(Nt),0,4,2.98,3).rotation.z=Nt}_e(st),p.push(st)}if(e===5){const st=St(v,O.x,-12,O.z);st.rotation.y=H,fy(st),_e(st),d.push(st)}}}if(H%13===0&&[3,8].includes(e)&&!(X>.09&&X<.24||X>.67&&X<.84)){const et=t.pos($,49,5);if(!I(et,44))continue;He(x,h,et.x,et.y,et.z,14,29,17);for(let ht=0;ht<4;ht++)B(x,ht%2?4318714:12255231,et.x-11+ht*2,et.y-8,et.z+12,2.7,42,3)}H%15===0&&e===9&&re(Hn(t,x,$,0,3),xt(l),0,0,0,24,.4)}}const z=new $s;[3,5,6,8].includes(e)?(dt(z,7620914,0,2,0,.5,7,6),He(z,e===3?16750274:e===6?jt:4438123,0,6.6,0,3.7,3.5,3.7)):[0,4,9].includes(e)?B(z,h,0,5,0,e===0?14:6,60,e===0?14:6):He(z,h,0,3,0,6,13,6),_e(z);const q=new Map;for(const $ of D){const H=Math.floor($.elements[12]/120)+","+Math.floor($.elements[14]/120);q.has(H)||q.set(H,[]),q.get(H).push($)}for(const $ of q.values()){const H=A(z.children[0],$);for(const X of P.children)if(X instanceof ve){const nt=A(X,$);E.push({high:nt,low:H,center:H.boundingSphere.center})}}for(const $ of[1,2]){const H=Jr($),X=Ri(e,$),nt=Hn(t,x,H*i,Je*X);B(nt,xt(l),X*(Je+1),3.87,0,.41,7.74,.44),B(nt,ot,X*(Je+.4),7.6,0,1.6,.6,.44),B(nt,ot,0,7.63,0,2*Je-.2,2,.58),Ys(nt,Sc($===1?"ЭКСПРЕСС":"?   ?   ?","#ffffff","#14213c"),0,7.64,.33,9.3,1.92)}for(let $=0;$<56;$++){let H=$*$t/56,X=250+440*Math.sin(H),nt=-70+433*Math.cos(H);I(new Zt(X,0,nt),78)&&([0,4,9].includes(e)||wc(x,X,44+s()*60,nt,17),!t.frames.some(et=>(et.o.x-X)**2+(et.o.z-nt)**2<(e===4||e===9?80:155)**2)&&(e===4||e===9?He(x,h,X,40+s()*53,nt,27,19,21):He(x,h,X,-38,nt,99,38+s()*91,88)))}e===4&&(Vt(x,12948735,150,119,-263,65,65,65,24),re(x,16773283,150,119,-263,91,5,42).rotation.x=1.36);const k=new Map;for(const $ of[...x.children]){const{x:H,z:X}=$.position,nt=Math.floor(H/128)+":"+Math.floor(X/128);k.has(nt)||k.set(nt,St(x)),k.get(nt).add($)}for(const $ of k.values())_e($)}const w=new Set([...g,...p,...d,...y,..._,...M]);v.updateWorldMatrix(!0,!0);function S(A){if(!(w.has(A)||A.userData.dynamic)){A.matrixAutoUpdate=!1,A.matrixWorldAutoUpdate=!1,A.userData.fixed=!0;for(const R of A.children)S(R)}}return S(v),{sky:f,sun:u,update(A,R,I=2){if(R)for(const P of E){const D=R.distanceTo(P.center),z=[125,171,213,263][I]+(P.high.visible?10:0);P.high.visible=D<z,P.low.visible=!P.high.visible&&D<480}M.forEach((P,D)=>{const z=Dt(D/6+A*(e===4?.009:.004),1),q=T.getPointAt(z),k=T.getTangentAt(z);P.position.copy(q),P.position.y+=D%3*12+Math.sin(7*z)*6,P.rotation.y=Math.atan2(-k.x,-k.z)}),m&&(m.material.uniforms.t.value=A);for(const P of g){const{p:D,axis:z,origin:q}=P.userData;if(z)P.position.copy(q).addScaledVector(z,Ir(e,D,A)+Lu(e,D,A));else for(const k of P.children)k.userData.move(Math.sin(A*1.5+(D<.53?e:0)))}p.forEach(P=>P.rotation.z=A*(e===4?.17:1)),y.forEach((P,D)=>P.userData.spin((D?1:-1)*A*1.52)),d.forEach((P,D)=>P.rotation.z=Math.sin(A+D)*.064),_.forEach((P,D)=>P.scale.y=.7+Math.sin(D+A*3)*.51)}}}const pr=11192021;function vy(n,t,e,i){const s=t.id,r=St(n),o=St(n),a=St(n);for(const x of[r,o,a])x.userData.pickup=!0;const c=(x,g,p,d,_)=>{t.pos(g,p,d,0,_,x.position);const y=Math.floor(g);x.quaternion.copy(t.at(y).q).slerp(t.at(y+1).q,g-y)},l=s===1||s===8,h=s===2,f=s===8?16755525:s===3?10481407:s===9?16731369:s===1?4123630:Wn,u=Gs(s,e,0),m=u.w,v=l?u.w+(s===1?13:14)+.2:s===7?14:0;if(c(r,e.s,e.x,0,0),c(a,e.s,u.x,.08,0),[1,2,3,4,7,8,9].includes(s)){re(a,xt(f),0,0,0,m,.067,32).rotation.x=Math.PI/2;for(let x=0;x<8;x++){const g=St(a);g.rotation.y=x*$t/8,B(g,xt(jt),0,0,m+.18,.11,.025,.32)}_e(a),a.children.forEach(x=>x.castShadow=!1)}if(l||s===7){const x=s===8?9729897:ot;c(r,e.s,0,0,0);for(const g of[-1,1]){Rt(r,x,[g*20,0,0],[g*20,v,0],.52,10),Rt(r,x,[g*20,v-4,0],[g*16,v,0],.35);for(let p=0;p<4;p++)dt(r,xt(f),g*20,1+p*3,0,.58,.21)}Rt(r,x,[-20,v,0],[20,v,0],.54),Rt(r,xt(f),[-16,v,.51],[16,v,.51],.055)}if(l){const x=u.w,g=s===8;Vt(i,g?6445153:ot,0,x,0,x,x,x,24);for(const p of[-1,1])re(i,g?14195281:pr,0,x+.39*x*p,0,.926*x,.13).rotation.x=Math.PI/2,re(i,xt(f),0,x+.28*x*p,0,.965*x,.05).rotation.x=Math.PI/2;for(let p=0;p<10;p++){const d=St(i,0,x,0);d.rotation.y=p*$t/10,B(d,g?14136452:pr,0,0,x,.63,1.3,.19,.09),B(d,xt(f),0,0,x+.12,.33,.33,.08).rotation.z=Math.PI/4}for(let p=0;p<13;p++){const d=re(o,g?14657112:pr,0,-.55-p*.94,0,.32,.115,12);d.rotation.y=p%2?Math.PI/2:0,d.scale.y=1.94}}else if(s===3){dt(r,be,0,.037,0,2.4,.15,28),re(r,xt(f),0,.14,0,2.25,.06).rotation.x=Math.PI/2;for(let x=-3;x<=3;x++)B(r,pr,x*.55,.14,0,.29,.12,Math.sqrt(4.5-(x*.55)**2)*2);for(let x=0;x<8;x++){const g=St(i);g.rotation.y=x*$t/8,dt(g,x%2?11132139:14548991,1,2.2,0,.18,4.4,8,2.26).rotation.z=-.13,Vt(g,jt,1.44,4.45,0,.78,1.2,.72)}}else if(s===4){for(const x of[-1,1]){const g=St(i,4.22*x,.73,0);B(g,ot,0,0,0,.84,1.6,1.2,.15);for(const p of[-.54,0,.54])B(g,xt(Wn),0,p,.622,.71,.18,.04);re(g,pr,0,0,0,.42,.09).rotation.y=Math.PI/2}for(let x=0;x<3;x++)B(i,xt(Wn),0,.25+.48*x,0,8.35,.2,.17),B(i,xt(jt),0,.25+.48*x,.09,7.92,.065,.044)}else if(s===7){B(i,ot,0,1.76,0,8.24,3.47,3.42,.25);for(const x of[-1,1]){B(i,xe,0,1.78,x*1.72,7.71,2.6,.16);for(let g=-4;g<=4;g++)B(i,be,g*.76,1.78,x*1.82,.38,2.72,.05).rotation.z=-.25;B(i,xt(Wn),0,.25,x*1.72,8,.18,.1),dt(o,pr,1.86*x,.5,0,.49,1,16)}}else if(s===9){for(let x=0;x<3;x++){const g=St(i,0,2.3,0);g.rotation.y=(x-1)*.34,re(g,x===1?xt(f):ot,0,0,0,2.1,.2,28)}for(let x=0;x<6;x++){const g=St(i,0,2.3,0);g.rotation.z=x*$t/6,B(g,xt(x%2?Ie:f),0,1.58,0,.42,1.05,.6,.1)}He(i,xt(jt),0,2.3,0,.59,.79,.59)}else if(h||s===6){const x=s===6,g=St(i,0,2.42,0);He(g,x?jt:16735770,0,0,0,2.47,2.41,2.47);for(let p=0;p<26;p++){const d=1-2*(p+.5)/26,_=Math.sqrt(1-d*d),y=He(g,x?p%2?12051967:jt:p%3?4665406:8208962,Math.cos(p*2.4)*_*1.83,d*1.83,Math.sin(p*2.4)*_*1.83,1,.91,1);y.rotation.y=p*.9}if(h)for(let p=0;p<9;p++){const d=p*$t/9;dt(o,xt(p%2?xe:Wn),Math.sin(d)*2.12,1.18,Math.cos(d)*2.12,.47,2.28,7,.05)}}_e(r),_e(o);for(const x of[o,r])x.children.forEach(g=>g.castShadow=!1);return(x,g,p)=>{if(r.visible=o.visible=a.visible=g,!!g){if(s===3)i.scale.y=Math.max(.001,p.h/5.65),i.rotateY(x*1.8);else if(l)c(o,e.s,0,v,x),o.rotateZ(p.tilt);else if(s===7)c(o,e.s,p.x,p.y+3.46,x),o.scale.y=Math.max(.1,v-p.y-3.46);else if(s===9||s===6){const d=s===6?-p.x/2.42:x*2,_=s===6?2.42:2.3;i.translateY(_),i.rotateZ(d),i.translateY(-_)}else h&&(i.rotateY(x*.83),c(o,e.s,p.x,0,x),o.scale.y=.25+Math.max(0,1-p.y/5)*(1+.23*Math.cos(23*x)));a.children.length&&(c(a,p.s,p.x,.079,x),a.scale.set(1+.055*Math.sin(x*9),1,Math.min(1,p.z/p.w)))}}}function yy(n,t,e,i,s=!1){const{id:r}=t,o=$e[r][4],a=[],c=St(n);c.userData.pickup=!0;const l=St(n);l.userData.pickup=!0;const h=[],f=t.features.filter(m=>m.kind==="item"||m.kind==="extra").length;for(const m of t.features){if(s&&r!==11&&m.kind!=="boost"&&m.kind!=="ring"||!i&&["item","extra"].includes(m.kind)||m.kind==="extra"&&e!==6||m.kind==="wing"||m.kind==="jump"||m.kind==="boost")continue;const v=St(n);let x;if(r!==10&&v.quaternion.copy(t.frame(m.s).q),t.pos(m.s,m.x,0,m.branch,0,v.position),m.kind==="ring"||m.kind==="portal"){v.removeFromParent(),c.add(v);const g=m.kind==="portal",p=g?3.7:4.7;v.position.copy(t.pos(m.s,m.x,g?2.16:g2(m.x))),re(v,xt(g?10706175:m.x>0?xe:Ie),0,0,0,p,.361),re(v,xt(jt),0,0,.03,p-.35,.11);for(let d=0;d<12;d++)B(v,g?16742379:o,Math.sin(d*$t/12)*p,Math.cos(d*$t/12)*p,0,.66,.72,.92);if(g)for(let d=1;d<=4;d++)re(v,xt(Ie),0,0,-d*1.41,p,.09)}else{if((m.kind==="item"||m.kind==="extra")&&!h.length){const g=St(v);g.rotation.z=.785,B(g,3432950,0,0,0,1.63,1.63,1.63,.244);for(const p of[-1,1])for(const d of[-1,1])B(g,xt(Ie),p*.79,d*.79,0,.126,.126,1.68),B(g,xt(jt),p*.79,0,d*.79,.106,1.68,.106),B(g,xt(Ie),0,d*.79,p*.79,1.68,.126,.126);for(let p=0;p<4;p++){const d=St(g);d.rotation.y=p*Math.PI/2;const _=St(d,0,0,.835);_.rotation.z=p%2?0:-.785;for(const[y,M,b,T]of[[0,.5,.7,.205],[.274,.268,.206,.47],[.103,.086,.455,.198],[0,-.071,.211,.342],[0,-.431,.236,.231]])B(_,xt(xe),y,M,0,b,T,.063)}}else if(m.kind==="crate"){B(v,14051881,0,1.34,0,2.55,2.65,2.56);for(let g of[-1,1])B(v,16763760,0,1.31,1.31,.27,3.37,.11).rotation.z=g*.785,B(v,16755276,g*1.21,1.34,0,.25,2.68,2.69),B(v,16755276,0,g*1.2+1.36,0,2.72,.23,2.72)}else if(m.kind==="hazard")if(r===11){B(v,ot,0,.12,0,1.96,.24,1.96,.09),dt(v,16733204,0,1.27,0,.88,2.1,16,.17);for(const g of[.94,1.66])dt(v,xt(jt),0,g,0,.97-(g-.35)*.35,.27,16,.88)}else if(r===0){B(v,xe,0,.95,0,3.66,1.61,5.51,.36),B(v,ot,0,2.01,-.25,2.98,1.11,3.13,.221);for(let g of[-1,1]){B(v,xt(Wn),g*1.17,1.11,2.79,1,.43,.09);for(let p of[-1,1])dt(v,ot,g*1.84,.6,p*1.72,.67,.3).rotation.z=Math.PI/2}B(v,jt,0,2.69,0,1.24,.38,.54,.11);for(const g of[-1,1]){B(v,xt(jt),g*1.12,1.26,-2.77,.91,.26,.08);for(let p=0;p<7;p++)B(v,p%2?jt:be,g*1.84,1.25,1.5-p*.5,.06,.36,.5);for(const p of[-1.72,1.72])dt(v,11192021,1.99*g,.6,p,.43,.09,14).rotation.z=Math.PI/2}}else if(r===5){const g=St(v,0,.92,0);g.rotation.y=-Math.PI/2,ep(g,1.08,16746805);const p=St(n);t.pos(m.s,-21,2,0,0,p.position),p.quaternion.copy(t.at(m.s).q),dt(p,ot,0,0,0,1.86,5,16).rotation.z=Math.PI/2;for(const d of[-2,1.9])dt(p,xe,d,0,0,2,.37,16).rotation.z=Math.PI/2;_e(p)}else x=vy(n,t,m,v);if(_e(v),v.userData.pickup=m.kind==="item"||m.kind==="extra",v.userData.pickup){if(!h.length)for(const g of v.children){if(!(g instanceof ve))continue;const p=new _i(g.geometry,g.material,f);p.frustumCulled=!1,p.instanceMatrix.setUsage($o),p.castShadow=!1,p.receiveShadow=!0,h.push(p),l.add(p)}v.removeFromParent(),v.clear()}if(m.kind==="hazard")for(const g of v.children)g instanceof ve&&(g.material=g.material.clone(),g.material.transparent=!0,g.userData.obstacle=!0);a.push({obj:v,f:m,hardware:x})}}_e(c);const u=(m,v)=>{const x=Math.floor(v);m.quaternion.copy(t.at(x).q).slerp(t.at(x+1).q,v-x)};return(m,v,x)=>{let g=0;for(const{obj:p,f:d,hardware:_}of a){if(p.visible=!v.includes(d.id)&&p.position.distanceToSquared(x)<62e3,!p.visible){_&&!p.userData.off&&(_(m,!1,Gs(r,d,0)),p.userData.off=!0);continue}if(d.kind==="hazard"){const y=Gs(r,d,m);t.pos(y.s,y.x,y.y,0,m,p.position),u(p,y.s),_?.(m,!0,y),p.userData.off=!1}else if(d.kind!=="crate"){t.pos(d.s,d.x,1.67+.27*Math.sin(3*m+d.id),d.branch,m,p.position),r===10?p.rotation.y=m*1.58+d.id:(u(p,d.s),p.rotateY(m*1.58+d.id)),p.updateMatrix();for(const y of h)y.setMatrixAt(g,p.matrix);g++}else r===9&&t.pos(d.s,d.x,0,d.branch,m,p.position)}for(const p of h)p.count=g,p.visible=g>0,p.instanceMatrix.needsUpdate=!!g}}function ep(n,t,e){n.scale.setScalar(t);const i=St(n);i.rotation.x=-Math.PI/2,dt(i,15069951,0,0,0,.59,2.08,24),dt(i,2372688,0,-.96,0,.64,.53,24),dt(i,xt(e),0,.62,0,.608,.25,24),dt(i,16734263,0,1.48,0,.59,.94,14,.04),dt(i,xt(xe),0,-1.47,0,.39,.91,12,.025),dt(i,xt(jt),0,-1.36,0,.26,.71,12,.04);for(const s of[-.78,-.42,.42,.86])re(i,11192021,0,s,0,.596,.039,24).rotation.x=Math.PI/2;Vt(i,xt(e),0,1.905,0,.117,.134,.117);for(let s=0;s<4;s++){const r=St(i);r.rotation.y=s*Math.PI/2,B(r,16006182,.66,-.75,0,.65,.82,.109,.04).rotation.z=.38,B(r,xt(e),.59,0,0,.064,.74,.1)}}function My(n){const t=new $s,e=xt(br[n]);if(n===1){ep(t,.79,6355711);for(let i=0;i<3;i++)re(t,e,0,0,i*.53,.76+i*.072,.046);dt(t,e,0,0,2.8,.091,3.5,8,.014).rotation.x=Math.PI/2}if(n===13||n===17){const i=n===13?7:4;dt(t,ot,0,0,0,.88,.29,i,.83);for(const s of[-1,1])re(t,e,0,s*.14,0,.78,.062,24).rotation.x=Math.PI/2;for(let s=0;s<i;s++){const r=St(t);r.rotation.y=s*$t/i,B(r,n===13?15069951:e,.31,0,1.02,.87,.15,.37,.056).rotation.y=-.55,B(r,n===13?e:ot,.56,0,1.28,.6,.11,.14).rotation.y=-.55}n===17&&(t.rotation.z=1.57)}if(n===16||n===18){const i=n===16?3.9:14;B(t,e,0,0,i*.31,.18,.18,i),B(t,xt(jt),0,0,i*.31,.24,.06,i*.87);for(let s=0;s<3;s++){const r=St(t);r.rotation.z=s*$t/3,B(r,e,.23,0,0,.16,.12,1.8).rotation.y=.23,re(t,e,0,0,s*.61,.34+.06*s,.035,16)}}if(n===26||n===27){for(let i=0;i<3;i++)re(t,e,0,-.89+i*.07,0,5.84-.5*i,.045,48).rotation.x=Math.PI/2;for(let i=0;i<10;i++){const s=St(t);s.rotation.y=$t*i/10;for(const r of[-1,1])B(s,e,r*.28,-.45,5.32,.81,.11,.11).rotation.z=r*(n===26?.76:-.76)}dt(t,ot,0,-.77,0,1.23,.32,10),He(t,e,0,0,0,.49,.8,.49);for(let i=0;i<2;i++)re(t,e,0,0,0,.98,.06,18).rotation.y=i*Math.PI/2}if(n===4){dt(t,1447478,0,0,0,2.25,.1,24);for(let i=0;i<3;i++)re(t,i===2?e:xt(6641053),0,.066,0,.72+i*.65,.044).rotation.x=Math.PI/2}if(n===9){const i=new ko({transparent:!0,opacity:.43,depthWrite:!1}),s=new _i(new Yo(1,12,7),i,10),r=new We,o=new Xt;for(let a=0;a<10;a++)r.position.set(Math.sin(5*a)*2,a*.39,Math.cos(5*a)*2),r.scale.setScalar(2.4),r.updateMatrix(),s.setMatrixAt(a,r.matrix),s.setColorAt(a,o.setHex(a%2?5264247:7963289));s.castShadow=!1,t.add(s)}if(n===11){dt(t,ot,0,-.49,0,1.32,.81,10,.91),dt(t,e,0,.02,0,.68,.39,10,.36);for(let i=0;i<8;i++){const s=St(t);s.rotation.y=$t*i/8,B(s,16732198,1.02,-.1,0,.53,.31,.36,.065),B(s,xt(xe),1.09,.11,0,.29,.12,.19)}}return _e(t),$0(t),t.traverse(i=>i.castShadow=!1),t}const fo=48;class Sy{layers=[];scene;temp=new Qt;count=0;constructor(t,e){this.scene=t;const i=My(e);i.updateWorldMatrix(!0,!0);const s=i.matrixWorld.clone().invert();i.traverse(r=>{if(!(r instanceof ve))return;const o=[],a=new Qt().multiplyMatrices(s,r.matrixWorld);if(r instanceof _i)for(let l=0;l<r.count;l++)r.getMatrixAt(l,this.temp),o.push(new Qt().multiplyMatrices(a,this.temp));else o.push(a);const c={mesh:r,transforms:o,batches:[]};this.layers.push(c),this.allocate(c)})}allocate(t){const{mesh:e,transforms:i}=t,s=new _i(e.geometry,e.material,fo*i.length);if(s.instanceMatrix.setUsage($o),s.visible=!1,s.matrixAutoUpdate=!1,s.frustumCulled=!1,e instanceof _i&&e.instanceColor){const r=new Xt;for(let o=0;o<s.count;o++)e.getColorAt(o%i.length,r),s.setColorAt(o,r)}return this.scene.add(s),t.batches.push(s),s}write(t){const e=Math.floor(this.count/fo),i=this.count%fo;this.count++;for(const s of this.layers){const r=s.batches[e]??this.allocate(s),o=s.transforms;for(let a=0;a<o.length;a++)r.setMatrixAt(i*o.length+a,this.temp.multiplyMatrices(t,o[a]))}}flush(){for(const t of this.layers)for(let e=0;e<t.batches.length;e++){const i=t.batches[e];i.count=Math.max(0,Math.min(fo,this.count-e*fo))*t.transforms.length,i.visible=i.count>0,i.visible&&(i.instanceMatrix.clearUpdateRanges(),i.instanceMatrix.addUpdateRange(0,16*i.count),i.instanceMatrix.needsUpdate=!0)}}}const np=0,wy=1,by=2,Td=2,Ul=1.25,Ed=1,Rn=32,on=Rn/4,ip=65535,Ty=Math.pow(2,-24),Ou=Symbol("SKIP_GENERATION"),sp={strategy:np,maxDepth:40,maxLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[Ou]:!1};function Ge(n,t,e){return e.min.x=t[n],e.min.y=t[n+1],e.min.z=t[n+2],e.max.x=t[n+3],e.max.y=t[n+4],e.max.z=t[n+5],e}function Ad(n){let t=-1,e=-1/0;for(let i=0;i<3;i++){const s=n[i+3]-n[i];s>e&&(e=s,t=i)}return t}function Rd(n,t){t.set(n)}function Cd(n,t,e){let i,s;for(let r=0;r<3;r++){const o=r+3;i=n[r],s=t[r],e[r]=i<s?i:s,i=n[o],s=t[o],e[o]=i>s?i:s}}function Ia(n,t,e){for(let i=0;i<3;i++){const s=t[n+2*i],r=t[n+2*i+1],o=s-r,a=s+r;o<e[i]&&(e[i]=o),a>e[i+3]&&(e[i+3]=a)}}function po(n){const t=n[3]-n[0],e=n[4]-n[1],i=n[5]-n[2];return 2*(t*e+e*i+i*t)}function an(n,t){return t[n+15]===ip}function Xn(n,t){return t[n+6]}function ai(n,t){return t[n+14]}function fn(n){return n+on}function dn(n,t){const e=t[n+6];return n+e*on}function Vu(n,t){return t[n+7]}function Nl(n,t,e,i,s){let r=1/0,o=1/0,a=1/0,c=-1/0,l=-1/0,h=-1/0,f=1/0,u=1/0,m=1/0,v=-1/0,x=-1/0,g=-1/0;const p=n.offset||0;for(let d=(t-p)*6,_=(t+e-p)*6;d<_;d+=6){const y=n[d+0],M=n[d+1],b=y-M,T=y+M;b<r&&(r=b),T>c&&(c=T),y<f&&(f=y),y>v&&(v=y);const E=n[d+2],w=n[d+3],S=E-w,A=E+w;S<o&&(o=S),A>l&&(l=A),E<u&&(u=E),E>x&&(x=E);const R=n[d+4],I=n[d+5],P=R-I,D=R+I;P<a&&(a=P),D>h&&(h=D),R<m&&(m=R),R>g&&(g=R)}i[0]=r,i[1]=o,i[2]=a,i[3]=c,i[4]=l,i[5]=h,s[0]=f,s[1]=u,s[2]=m,s[3]=v,s[4]=x,s[5]=g}const Bi=32,Ey=(n,t)=>n.candidate-t.candidate,ss=new Array(Bi).fill().map(()=>({count:0,bounds:new Float32Array(6),rightCacheBounds:new Float32Array(6),leftCacheBounds:new Float32Array(6),candidate:0})),Da=new Float32Array(6);function Ay(n,t,e,i,s,r){let o=-1,a=0;if(r===np)o=Ad(t),o!==-1&&(a=(t[o]+t[o+3])/2);else if(r===wy)o=Ad(n),o!==-1&&(a=Ry(e,i,s,o));else if(r===by){const c=po(n);let l=Ul*s;const h=e.offset||0,f=(i-h)*6,u=(i+s-h)*6;for(let m=0;m<3;m++){const v=t[m],p=(t[m+3]-v)/Bi;if(s<Bi/4){const d=[...ss];d.length=s;let _=0;for(let M=f;M<u;M+=6,_++){const b=d[_];b.candidate=e[M+2*m],b.count=0;const{bounds:T,leftCacheBounds:E,rightCacheBounds:w}=b;for(let S=0;S<3;S++)w[S]=1/0,w[S+3]=-1/0,E[S]=1/0,E[S+3]=-1/0,T[S]=1/0,T[S+3]=-1/0;Ia(M,e,T)}d.sort(Ey);let y=s;for(let M=0;M<y;M++){const b=d[M];for(;M+1<y&&d[M+1].candidate===b.candidate;)d.splice(M+1,1),y--}for(let M=f;M<u;M+=6){const b=e[M+2*m];for(let T=0;T<y;T++){const E=d[T];b>=E.candidate?Ia(M,e,E.rightCacheBounds):(Ia(M,e,E.leftCacheBounds),E.count++)}}for(let M=0;M<y;M++){const b=d[M],T=b.count,E=s-b.count,w=b.leftCacheBounds,S=b.rightCacheBounds;let A=0;T!==0&&(A=po(w)/c);let R=0;E!==0&&(R=po(S)/c);const I=Ed+Ul*(A*T+R*E);I<l&&(o=m,l=I,a=b.candidate)}}else{for(let y=0;y<Bi;y++){const M=ss[y];M.count=0,M.candidate=v+p+y*p;const b=M.bounds;for(let T=0;T<3;T++)b[T]=1/0,b[T+3]=-1/0}for(let y=f;y<u;y+=6){let T=~~((e[y+2*m]-v)/p);T>=Bi&&(T=Bi-1);const E=ss[T];E.count++,Ia(y,e,E.bounds)}const d=ss[Bi-1];Rd(d.bounds,d.rightCacheBounds);for(let y=Bi-2;y>=0;y--){const M=ss[y],b=ss[y+1];Cd(M.bounds,b.rightCacheBounds,M.rightCacheBounds)}let _=0;for(let y=0;y<Bi-1;y++){const M=ss[y],b=M.count,T=M.bounds,w=ss[y+1].rightCacheBounds;b!==0&&(_===0?Rd(T,Da):Cd(T,Da,Da)),_+=b;let S=0,A=0;_!==0&&(S=po(Da)/c);const R=s-_;R!==0&&(A=po(w)/c);const I=Ed+Ul*(S*_+A*R);I<l&&(o=m,l=I,a=M.candidate)}}}}else console.warn(`BVH: Invalid build strategy value ${r} used.`);return{axis:o,pos:a}}function Ry(n,t,e,i){let s=0;const r=n.offset;for(let o=t,a=t+e;o<a;o++)s+=n[(o-r)*6+i*2];return s/e}class Fl{constructor(){this.boundingData=new Float32Array(6)}}function Cy(n,t,e,i,s,r){let o=i,a=i+s-1;const c=r.pos,l=r.axis*2,h=e.offset||0;for(;;){for(;o<=a&&e[(o-h)*6+l]<c;)o++;for(;o<=a&&e[(a-h)*6+l]>=c;)a--;if(o<a){for(let f=0;f<t;f++){let u=n[o*t+f];n[o*t+f]=n[a*t+f],n[a*t+f]=u}for(let f=0;f<6;f++){const u=o-h,m=a-h,v=e[u*6+f];e[u*6+f]=e[m*6+f],e[m*6+f]=v}o++,a--}else return o}}let rp,ac,$h,op;const Py=Math.pow(2,32);function jh(n){return"count"in n?1:1+jh(n.left)+jh(n.right)}function Ly(n,t,e){return rp=new Float32Array(e),ac=new Uint32Array(e),$h=new Uint16Array(e),op=new Uint8Array(e),Yh(n,t)}function Yh(n,t){const e=n/4,i=n/2,s="count"in t,r=t.boundingData;for(let o=0;o<6;o++)rp[e+o]=r[o];if(s)return t.buffer?(op.set(new Uint8Array(t.buffer),n),n+t.buffer.byteLength):(ac[e+6]=t.offset,$h[i+14]=t.count,$h[i+15]=ip,n+Rn);{const{left:o,right:a,splitAxis:c}=t,l=n+Rn;let h=Yh(l,o);const f=n/Rn,m=h/Rn-f;if(m>Py)throw new Error("MeshBVH: Cannot store relative child node offset greater than 32 bits.");return ac[e+6]=m,ac[e+7]=c,Yh(h,a)}}function Iy(n,t,e,i,s){const{maxDepth:r,verbose:o,maxLeafSize:a,strategy:c,onProgress:l}=s,h=n.primitiveBuffer,f=n.primitiveBufferStride,u=new Float32Array(6);let m=!1;const v=new Fl;return Nl(t,e,i,v.boundingData,u),g(v,e,i,u),v;function x(p){l&&l(p/i)}function g(p,d,_,y=null,M=0){if(!m&&M>=r&&(m=!0,o&&console.warn(`BVH: Max depth of ${r} reached when generating BVH. Consider increasing maxDepth.`)),_<=a||M>=r)return x(d+_),p.offset=d,p.count=_,p;const b=Ay(p.boundingData,y,t,d,_,c);if(b.axis===-1)return x(d+_),p.offset=d,p.count=_,p;const T=Cy(h,f,t,d,_,b);if(T===d||T===d+_)x(d+_),p.offset=d,p.count=_;else{p.splitAxis=b.axis;const E=new Fl,w=d,S=T-d;p.left=E,Nl(t,w,S,E.boundingData,u),g(E,w,S,u,M+1);const A=new Fl,R=T,I=_-S;p.right=A,Nl(t,R,I,A.boundingData,u),g(A,R,I,u,M+1)}return p}}function Dy(n,t){const e=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,i=n.getRootRanges(t.range),s=i[0],r=i[i.length-1],o={offset:s.offset,count:r.offset+r.count-s.offset},a=new Float32Array(6*o.count);a.offset=o.offset,n.computePrimitiveBounds(o.offset,o.count,a),n._roots=i.map(c=>{const l=Iy(n,a,c.offset,c.count,t),h=jh(l),f=new e(Rn*h);return Ly(0,l,f),f})}class Hu{constructor(t){this._getNewPrimitive=t,this._primitives=[]}getPrimitive(){const t=this._primitives;return t.length===0?this._getNewPrimitive():t.pop()}releasePrimitive(t){this._primitives.push(t)}}class Uy{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;const t=[];let e=null;this.setBuffer=i=>{e&&t.push(e),e=i,this.float32Array=new Float32Array(i),this.uint16Array=new Uint16Array(i),this.uint32Array=new Uint32Array(i)},this.clearBuffer=()=>{e=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,t.length!==0&&this.setBuffer(t.pop())}}}const Be=new Uy;let cs,Rr;const mr=[],Ua=new Hu(()=>new qe);function Ny(n,t,e,i,s,r){cs=Ua.getPrimitive(),Rr=Ua.getPrimitive(),mr.push(cs,Rr),Be.setBuffer(n._roots[t]);const o=Kh(0,n.geometry,e,i,s,r);Be.clearBuffer(),Ua.releasePrimitive(cs),Ua.releasePrimitive(Rr),mr.pop(),mr.pop();const a=mr.length;return a>0&&(Rr=mr[a-1],cs=mr[a-2]),o}function Kh(n,t,e,i,s=null,r=0,o=0){const{float32Array:a,uint16Array:c,uint32Array:l}=Be;let h=n*2;if(an(h,c)){const v=Xn(n,l),x=ai(h,c);return Ge(n,a,cs),i(v,x,!1,o,r+n/on,cs)}else{let R=function(P){const{uint16Array:D,uint32Array:z}=Be;let q=P*2;for(;!an(q,D);)P=fn(P),q=P*2;return Xn(P,z)},I=function(P){const{uint16Array:D,uint32Array:z}=Be;let q=P*2;for(;!an(q,D);)P=dn(P,z),q=P*2;return Xn(P,z)+ai(q,D)};var u=R,m=I;const v=fn(n),x=dn(n,l);let g=v,p=x,d,_,y,M;if(s&&(y=cs,M=Rr,Ge(g,a,y),Ge(p,a,M),d=s(y),_=s(M),_<d)){g=x,p=v;const P=d;d=_,_=P,y=M}y||(y=cs,Ge(g,a,y));const b=an(g*2,c),T=e(y,b,d,o+1,r+g/on);let E;if(T===Td){const P=R(g),z=I(g)-P;E=i(P,z,!0,o+1,r+g/on,y)}else E=T&&Kh(g,t,e,i,s,r,o+1);if(E)return!0;M=Rr,Ge(p,a,M);const w=an(p*2,c),S=e(M,w,_,o+1,r+p/on);let A;if(S===Td){const P=R(p),z=I(p)-P;A=i(P,z,!0,o+1,r+p/on,M)}else A=S&&Kh(p,t,e,i,s,r,o+1);return!!A}}function Gu(n){return n.index?n.index.count:n.attributes.position.count}function zc(n){return Gu(n)/3}function Fy(n,t=ArrayBuffer){return n>65535?new Uint32Array(new t(4*n)):new Uint16Array(new t(2*n))}function By(n,t){if(!n.index){const e=n.attributes.position.count,i=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=Fy(e,i);n.setIndex(new Pe(s,1));for(let r=0;r<e;r++)s[r]=r}}function ky(n,t,e){const i=Gu(n)/e,s=t||n.drawRange,r=s.start/e,o=(s.start+s.count)/e,a=Math.max(0,r),c=Math.min(i,o)-a;return{offset:Math.floor(a),count:Math.floor(c)}}function zy(n,t){return n.groups.map(e=>({offset:e.start/t,count:e.count/t}))}function Zh(n,t,e){const i=ky(n,t,e),s=zy(n,e);if(!s.length)return[i];const r=[],o=i.offset,a=i.offset+i.count,c=Gu(n)/e,l=[];for(const u of s){const{offset:m,count:v}=u,x=m,g=isFinite(v)?v:c-m,p=m+g;x<a&&p>o&&(l.push({pos:Math.max(o,x),isStart:!0}),l.push({pos:Math.min(a,p),isStart:!1}))}l.sort((u,m)=>u.pos!==m.pos?u.pos-m.pos:u.type==="end"?-1:1);let h=0,f=null;for(const u of l){const m=u.pos;h!==0&&m!==f&&r.push({offset:f,count:m-f}),h+=u.isStart?1:-1,f=m}return r}const Pd=new qe;class Oy{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(t){t={...sp,...t},Dy(this,t)}getRootRanges(t){return Zh(this.geometry,t,this.primitiveStride)}raycastObject3D(){throw new Error("BVH: raycastObject3D() not implemented")}shiftPrimitiveOffsets(t){const e=this._indirectBuffer;if(e)for(let i=0,s=e.length;i<s;i++)e[i]+=t;else{const i=this._roots;for(let s=0;s<i.length;s++){const r=i[s],o=new Uint32Array(r),a=new Uint16Array(r),c=r.byteLength/Rn;for(let l=0;l<c;l++){const h=on*l,f=2*h;an(f,a)&&(o[h+6]+=t)}}}}traverse(t,e=0){const i=this._roots[e],s=new Uint32Array(i),r=new Uint16Array(i);o(0);function o(a,c=0){const l=a*2,h=an(l,r);if(h){const f=s[a+6],u=r[l+14];t(c,h,new Float32Array(i,a*4,6),f,u)}else{const f=fn(a),u=dn(a,s),m=Vu(a,s);t(c,h,new Float32Array(i,a*4,6),m)||(o(f,c+1),o(u,c+1))}}}getBoundingBox(t){return t.makeEmpty(),this._roots.forEach(i=>{Ge(0,new Float32Array(i),Pd),t.union(Pd)}),t}shapecast(t){let{boundsTraverseOrder:e,intersectsBounds:i,intersectsRange:s,intersectsPrimitive:r,scratchPrimitive:o,iterate:a}=t;if(s&&r){const f=s;s=(u,m,v,x,g)=>f(u,m,v,x,g)?!0:a(u,m,this,r,v,x,o)}else s||(r?s=(f,u,m,v)=>a(f,u,this,r,m,v,o):s=(f,u,m)=>m);let c=!1,l=0;const h=this._roots;for(let f=0,u=h.length;f<u;f++){const m=h[f];if(c=Ny(this,f,i,s,e,l),c)break;l+=m.byteLength/Rn}return c}}class Ki{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(t,e){let i=1/0,s=-1/0;for(let r=0,o=t.length;r<o;r++){const c=t[r][e];i=c<i?c:i,s=c>s?c:s}this.min=i,this.max=s}setFromPoints(t,e){let i=1/0,s=-1/0;for(let r=0,o=e.length;r<o;r++){const a=e[r],c=t.dot(a);i=c<i?c:i,s=c>s?c:s}this.min=i,this.max=s}isSeparated(t){return this.min>t.max||t.min>this.max}}Ki.prototype.setFromBox=(function(){const n=new N;return function(e,i){const s=i.min,r=i.max;let o=1/0,a=-1/0;for(let c=0;c<=1;c++)for(let l=0;l<=1;l++)for(let h=0;h<=1;h++){n.x=s.x*c+r.x*(1-c),n.y=s.y*l+r.y*(1-l),n.z=s.z*h+r.z*(1-h);const f=e.dot(n);o=Math.min(f,o),a=Math.max(f,a)}this.min=o,this.max=a}})();const Vy=(function(){const n=new N,t=new N,e=new N;return function(s,r,o){const a=s.start,c=n,l=r.start,h=t;e.subVectors(a,l),n.subVectors(s.end,s.start),t.subVectors(r.end,r.start);const f=e.dot(h),u=h.dot(c),m=h.dot(h),v=e.dot(c),g=c.dot(c)*m-u*u;let p,d;g!==0?p=(f*u-v*m)/g:p=0,d=(f+p*u)/m,o.x=p,o.y=d}})(),Wu=(function(){const n=new Wt,t=new N,e=new N;return function(s,r,o,a){Vy(s,r,n);let c=n.x,l=n.y;if(c>=0&&c<=1&&l>=0&&l<=1){s.at(c,o),r.at(l,a);return}else if(c>=0&&c<=1){l<0?r.at(0,a):r.at(1,a),s.closestPointToPoint(a,!0,o);return}else if(l>=0&&l<=1){c<0?s.at(0,o):s.at(1,o),r.closestPointToPoint(o,!0,a);return}else{let h;c<0?h=s.start:h=s.end;let f;l<0?f=r.start:f=r.end;const u=t,m=e;if(s.closestPointToPoint(f,!0,t),r.closestPointToPoint(h,!0,e),u.distanceToSquared(f)<=m.distanceToSquared(h)){o.copy(u),a.copy(f);return}else{o.copy(h),a.copy(m);return}}}})(),Hy=(function(){const n=new N,t=new N,e=new zi,i=new Yi;return function(r,o){const{radius:a,center:c}=r,{a:l,b:h,c:f}=o;if(i.start=l,i.end=h,i.closestPointToPoint(c,!0,n).distanceTo(c)<=a||(i.start=l,i.end=f,i.closestPointToPoint(c,!0,n).distanceTo(c)<=a)||(i.start=h,i.end=f,i.closestPointToPoint(c,!0,n).distanceTo(c)<=a))return!0;const x=o.getPlane(e);if(Math.abs(x.distanceToPoint(c))<=a){const p=x.projectPoint(c,t);if(o.containsPoint(p))return!0}return!1}})(),Gy=["x","y","z"],Oi=1e-15,Ld=Oi*Oi;function ei(n){return Math.abs(n)<Oi}class Mi extends un{constructor(...t){super(...t),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new N),this.satBounds=new Array(4).fill().map(()=>new Ki),this.points=[this.a,this.b,this.c],this.plane=new zi,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new Yi,this.needsUpdate=!0}intersectsSphere(t){return Hy(t,this)}update(){const t=this.a,e=this.b,i=this.c,s=this.points,r=this.satAxes,o=this.satBounds,a=r[0],c=o[0];this.getNormal(a),c.setFromPoints(a,s);const l=r[1],h=o[1];l.subVectors(t,e),h.setFromPoints(l,s);const f=r[2],u=o[2];f.subVectors(e,i),u.setFromPoints(f,s);const m=r[3],v=o[3];m.subVectors(i,t),v.setFromPoints(m,s);const x=l.length(),g=f.length(),p=m.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,x<Oi?g<Oi||p<Oi?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(i)):g<Oi?p<Oi?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(t)):p<Oi&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(i),this.degenerateSegment.end.copy(e)),this.plane.setFromNormalAndCoplanarPoint(a,t),this.needsUpdate=!1}}Mi.prototype.closestPointToSegment=(function(){const n=new N,t=new N,e=new Yi;return function(s,r=null,o=null){const{start:a,end:c}=s,l=this.points;let h,f=1/0;for(let u=0;u<3;u++){const m=(u+1)%3;e.start.copy(l[u]),e.end.copy(l[m]),Wu(e,s,n,t),h=n.distanceToSquared(t),h<f&&(f=h,r&&r.copy(n),o&&o.copy(t))}return this.closestPointToPoint(a,n),h=a.distanceToSquared(n),h<f&&(f=h,r&&r.copy(n),o&&o.copy(a)),this.closestPointToPoint(c,n),h=c.distanceToSquared(n),h<f&&(f=h,r&&r.copy(n),o&&o.copy(c)),Math.sqrt(f)}})();Mi.prototype.intersectsTriangle=(function(){const n=new Mi,t=new Ki,e=new Ki,i=new N,s=new N,r=new N,o=new N,a=new Yi,c=new Yi,l=new N,h=new Wt,f=new Wt;function u(_,y,M,b){const T=i;!_.isDegenerateIntoPoint&&!_.isDegenerateIntoSegment?T.copy(_.plane.normal):T.copy(y.plane.normal);const E=_.satBounds,w=_.satAxes;for(let R=1;R<4;R++){const I=E[R],P=w[R];if(t.setFromPoints(P,y.points),I.isSeparated(t)||(o.copy(T).cross(P),t.setFromPoints(o,_.points),e.setFromPoints(o,y.points),t.isSeparated(e)))return!1}const S=y.satBounds,A=y.satAxes;for(let R=1;R<4;R++){const I=S[R],P=A[R];if(t.setFromPoints(P,_.points),I.isSeparated(t)||(o.crossVectors(T,P),t.setFromPoints(o,_.points),e.setFromPoints(o,y.points),t.isSeparated(e)))return!1}return M&&(b||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),M.start.set(0,0,0),M.end.set(0,0,0)),!0}function m(_,y,M,b,T,E,w,S,A,R,I){let P=w/(w-S);R.x=b+(T-b)*P,I.start.subVectors(y,_).multiplyScalar(P).add(_),P=w/(w-A),R.y=b+(E-b)*P,I.end.subVectors(M,_).multiplyScalar(P).add(_)}function v(_,y,M,b,T,E,w,S,A,R,I){if(T>0)m(_.c,_.a,_.b,b,y,M,A,w,S,R,I);else if(E>0)m(_.b,_.a,_.c,M,y,b,S,w,A,R,I);else if(S*A>0||w!=0)m(_.a,_.b,_.c,y,M,b,w,S,A,R,I);else if(S!=0)m(_.b,_.a,_.c,M,y,b,S,w,A,R,I);else if(A!=0)m(_.c,_.a,_.b,b,y,M,A,w,S,R,I);else return!0;return!1}function x(_,y,M,b){const T=y.degenerateSegment,E=_.plane.distanceToPoint(T.start),w=_.plane.distanceToPoint(T.end);return ei(E)?ei(w)?u(_,y,M,b):(M&&(M.start.copy(T.start),M.end.copy(T.start)),_.containsPoint(T.start)):ei(w)?(M&&(M.start.copy(T.end),M.end.copy(T.end)),_.containsPoint(T.end)):_.plane.intersectLine(T,i)!=null?(M&&(M.start.copy(i),M.end.copy(i)),_.containsPoint(i)):!1}function g(_,y,M){const b=y.a;return ei(_.plane.distanceToPoint(b))&&_.containsPoint(b)?(M&&(M.start.copy(b),M.end.copy(b)),!0):!1}function p(_,y,M){const b=_.degenerateSegment,T=y.a;return b.closestPointToPoint(T,!0,i),T.distanceToSquared(i)<Ld?(M&&(M.start.copy(T),M.end.copy(T)),!0):!1}function d(_,y,M,b){if(_.isDegenerateIntoSegment)if(y.isDegenerateIntoSegment){const T=_.degenerateSegment,E=y.degenerateSegment,w=s,S=r;T.delta(w),E.delta(S);const A=i.subVectors(E.start,T.start),R=w.x*S.y-w.y*S.x;if(ei(R))return!1;const I=(A.x*S.y-A.y*S.x)/R,P=-(w.x*A.y-w.y*A.x)/R;if(I<0||I>1||P<0||P>1)return!1;const D=T.start.z+w.z*I,z=E.start.z+S.z*P;return ei(D-z)?(M&&(M.start.copy(T.start).addScaledVector(w,I),M.end.copy(T.start).addScaledVector(w,I)),!0):!1}else return y.isDegenerateIntoPoint?p(_,y,M):x(y,_,M,b);else{if(_.isDegenerateIntoPoint)return y.isDegenerateIntoPoint?y.a.distanceToSquared(_.a)<Ld?(M&&(M.start.copy(_.a),M.end.copy(_.a)),!0):!1:y.isDegenerateIntoSegment?p(y,_,M):g(y,_,M);if(y.isDegenerateIntoPoint)return g(_,y,M);if(y.isDegenerateIntoSegment)return x(_,y,M,b)}}return function(y,M=null,b=!1){this.needsUpdate&&this.update(),y.isExtendedTriangle?y.needsUpdate&&y.update():(n.copy(y),n.update(),y=n);const T=d(this,y,M,b);if(T!==void 0)return T;const E=this.plane,w=y.plane;let S=w.distanceToPoint(this.a),A=w.distanceToPoint(this.b),R=w.distanceToPoint(this.c);ei(S)&&(S=0),ei(A)&&(A=0),ei(R)&&(R=0);const I=S*A,P=S*R;if(I>0&&P>0)return!1;let D=E.distanceToPoint(y.a),z=E.distanceToPoint(y.b),q=E.distanceToPoint(y.c);ei(D)&&(D=0),ei(z)&&(z=0),ei(q)&&(q=0);const k=D*z,$=D*q;if(k>0&&$>0)return!1;s.copy(E.normal),r.copy(w.normal);const H=s.cross(r);let X=0,nt=Math.abs(H.x);const et=Math.abs(H.y);et>nt&&(nt=et,X=1),Math.abs(H.z)>nt&&(X=2);const G=Gy[X],U=this.a[G],O=this.b[G],j=this.c[G],st=y.a[G],pt=y.b[G],Nt=y.c[G];if(v(this,U,O,j,I,P,S,A,R,h,a))return u(this,y,M,b);if(v(y,st,pt,Nt,k,$,D,z,q,f,c))return u(this,y,M,b);if(h.y<h.x){const fe=h.y;h.y=h.x,h.x=fe,l.copy(a.start),a.start.copy(a.end),a.end.copy(l)}if(f.y<f.x){const fe=f.y;f.y=f.x,f.x=fe,l.copy(c.start),c.start.copy(c.end),c.end.copy(l)}return h.y<f.x||f.y<h.x?!1:(M&&(f.x>h.x?M.start.copy(c.start):M.start.copy(a.start),f.y<h.y?M.end.copy(c.end):M.end.copy(a.end)),!0)}})();Mi.prototype.distanceToPoint=(function(){const n=new N;return function(e){return this.closestPointToPoint(e,n),e.distanceTo(n)}})();Mi.prototype.distanceToTriangle=(function(){const n=new N,t=new N,e=["a","b","c"],i=new Yi,s=new Yi;return function(o,a=null,c=null){const l=a||c?i:null;if(this.intersectsTriangle(o,l))return(a||c)&&(a&&l.getCenter(a),c&&l.getCenter(c)),0;let h=1/0;for(let f=0;f<3;f++){let u;const m=e[f],v=o[m];this.closestPointToPoint(v,n),u=v.distanceToSquared(n),u<h&&(h=u,a&&a.copy(n),c&&c.copy(v));const x=this[m];o.closestPointToPoint(x,n),u=x.distanceToSquared(n),u<h&&(h=u,a&&a.copy(x),c&&c.copy(n))}for(let f=0;f<3;f++){const u=e[f],m=e[(f+1)%3];i.set(this[u],this[m]);for(let v=0;v<3;v++){const x=e[v],g=e[(v+1)%3];s.set(o[x],o[g]),Wu(i,s,n,t);const p=n.distanceToSquared(t);p<h&&(h=p,a&&a.copy(n),c&&c.copy(t))}}return Math.sqrt(h)}})();class Cn{constructor(t,e,i){this.isOrientedBox=!0,this.min=new N,this.max=new N,this.matrix=new Qt,this.invMatrix=new Qt,this.points=new Array(8).fill().map(()=>new N),this.satAxes=new Array(3).fill().map(()=>new N),this.satBounds=new Array(3).fill().map(()=>new Ki),this.alignedSatBounds=new Array(3).fill().map(()=>new Ki),this.needsUpdate=!1,t&&this.min.copy(t),e&&this.max.copy(e),i&&this.matrix.copy(i)}set(t,e,i){this.min.copy(t),this.max.copy(e),this.matrix.copy(i),this.needsUpdate=!0}copy(t){this.min.copy(t.min),this.max.copy(t.max),this.matrix.copy(t.matrix),this.needsUpdate=!0}}Cn.prototype.update=(function(){return function(){const t=this.matrix,e=this.min,i=this.max,s=this.points;for(let l=0;l<=1;l++)for(let h=0;h<=1;h++)for(let f=0;f<=1;f++){const u=1*l|2*h|4*f,m=s[u];m.x=l?i.x:e.x,m.y=h?i.y:e.y,m.z=f?i.z:e.z,m.applyMatrix4(t)}const r=this.satBounds,o=this.satAxes,a=s[0];for(let l=0;l<3;l++){const h=o[l],f=r[l],u=1<<l,m=s[u];h.subVectors(a,m),f.setFromPoints(h,s)}const c=this.alignedSatBounds;c[0].setFromPointsField(s,"x"),c[1].setFromPointsField(s,"y"),c[2].setFromPointsField(s,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();Cn.prototype.intersectsBox=(function(){const n=new Ki;return function(e){this.needsUpdate&&this.update();const i=e.min,s=e.max,r=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(n.min=i.x,n.max=s.x,a[0].isSeparated(n)||(n.min=i.y,n.max=s.y,a[1].isSeparated(n))||(n.min=i.z,n.max=s.z,a[2].isSeparated(n)))return!1;for(let c=0;c<3;c++){const l=o[c],h=r[c];if(n.setFromBox(l,e),h.isSeparated(n))return!1}return!0}})();Cn.prototype.intersectsTriangle=(function(){const n=new Mi,t=new Array(3),e=new Ki,i=new Ki,s=new N;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(n.copy(o),n.update(),o=n);const a=this.satBounds,c=this.satAxes;t[0]=o.a,t[1]=o.b,t[2]=o.c;for(let u=0;u<3;u++){const m=a[u],v=c[u];if(e.setFromPoints(v,t),m.isSeparated(e))return!1}const l=o.satBounds,h=o.satAxes,f=this.points;for(let u=0;u<3;u++){const m=l[u],v=h[u];if(e.setFromPoints(v,f),m.isSeparated(e))return!1}for(let u=0;u<3;u++){const m=c[u];for(let v=0;v<4;v++){const x=h[v];if(s.crossVectors(m,x),e.setFromPoints(s,t),i.setFromPoints(s,f),e.isSeparated(i))return!1}}return!0}})();Cn.prototype.closestPointToPoint=(function(){return function(t,e){return this.needsUpdate&&this.update(),e.copy(t).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),e}})();Cn.prototype.distanceToPoint=(function(){const n=new N;return function(e){return this.closestPointToPoint(e,n),e.distanceTo(n)}})();Cn.prototype.distanceToBox=(function(){const n=["x","y","z"],t=new Array(12).fill().map(()=>new Yi),e=new Array(12).fill().map(()=>new Yi),i=new N,s=new N;return function(o,a=0,c=null,l=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(c||l)&&(o.getCenter(s),this.closestPointToPoint(s,i),o.closestPointToPoint(i,s),c&&c.copy(i),l&&l.copy(s)),0;const h=a*a,f=o.min,u=o.max,m=this.points;let v=1/0;for(let g=0;g<8;g++){const p=m[g];s.copy(p).clamp(f,u);const d=p.distanceToSquared(s);if(d<v&&(v=d,c&&c.copy(p),l&&l.copy(s),d<h))return Math.sqrt(d)}let x=0;for(let g=0;g<3;g++)for(let p=0;p<=1;p++)for(let d=0;d<=1;d++){const _=(g+1)%3,y=(g+2)%3,M=p<<_|d<<y,b=1<<g|p<<_|d<<y,T=m[M],E=m[b];t[x].set(T,E);const S=n[g],A=n[_],R=n[y],I=e[x],P=I.start,D=I.end;P[S]=f[S],P[A]=p?f[A]:u[A],P[R]=d?f[R]:u[A],D[S]=u[S],D[A]=p?f[A]:u[A],D[R]=d?f[R]:u[A],x++}for(let g=0;g<=1;g++)for(let p=0;p<=1;p++)for(let d=0;d<=1;d++){s.x=g?u.x:f.x,s.y=p?u.y:f.y,s.z=d?u.z:f.z,this.closestPointToPoint(s,i);const _=s.distanceToSquared(i);if(_<v&&(v=_,c&&c.copy(i),l&&l.copy(s),_<h))return Math.sqrt(_)}for(let g=0;g<12;g++){const p=t[g];for(let d=0;d<12;d++){const _=e[d];Wu(p,_,i,s);const y=i.distanceToSquared(s);if(y<v&&(v=y,c&&c.copy(i),l&&l.copy(s),y<h))return Math.sqrt(y)}}return Math.sqrt(v)}})();class Wy extends Hu{constructor(){super(()=>new Mi)}}const ci=new Wy,mo=new N,Bl=new N;function Xy(n,t,e={},i=0,s=1/0){const r=i*i,o=s*s;let a=1/0,c=null;if(n.shapecast({boundsTraverseOrder:h=>(mo.copy(t).clamp(h.min,h.max),mo.distanceToSquared(t)),intersectsBounds:(h,f,u)=>u<a&&u<o,intersectsTriangle:(h,f)=>{h.closestPointToPoint(t,mo);const u=t.distanceToSquared(mo);return u<a&&(Bl.copy(mo),a=u,c=f),u<r}}),a===1/0)return null;const l=Math.sqrt(a);return e.point?e.point.copy(Bl):e.point=Bl.clone(),e.distance=l,e.faceIndex=c,e}const Na=parseInt(qo)>=169,qy=parseInt(qo)<=161,Rs=new N,Cs=new N,Ps=new N,Fa=new Wt,Ba=new Wt,ka=new Wt,Id=new N,Dd=new N,Ud=new N,go=new N;function $y(n,t,e,i,s,r,o,a){let c;if(r===vn?c=n.intersectTriangle(i,e,t,!0,s):c=n.intersectTriangle(t,e,i,r!==_n,s),c===null)return null;const l=n.origin.distanceTo(s);return l<o||l>a?null:{distance:l,point:s.clone()}}function Nd(n,t,e,i,s,r,o,a,c,l,h){Rs.fromBufferAttribute(t,r),Cs.fromBufferAttribute(t,o),Ps.fromBufferAttribute(t,a);const f=$y(n,Rs,Cs,Ps,go,c,l,h);if(f){if(i){Fa.fromBufferAttribute(i,r),Ba.fromBufferAttribute(i,o),ka.fromBufferAttribute(i,a),f.uv=new Wt;const m=un.getInterpolation(go,Rs,Cs,Ps,Fa,Ba,ka,f.uv);Na||(f.uv=m)}if(s){Fa.fromBufferAttribute(s,r),Ba.fromBufferAttribute(s,o),ka.fromBufferAttribute(s,a),f.uv1=new Wt;const m=un.getInterpolation(go,Rs,Cs,Ps,Fa,Ba,ka,f.uv1);Na||(f.uv1=m),qy&&(f.uv2=f.uv1)}if(e){Id.fromBufferAttribute(e,r),Dd.fromBufferAttribute(e,o),Ud.fromBufferAttribute(e,a),f.normal=new N;const m=un.getInterpolation(go,Rs,Cs,Ps,Id,Dd,Ud,f.normal);f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1),Na||(f.normal=m)}const u={a:r,b:o,c:a,normal:new N,materialIndex:0};if(un.getNormal(Rs,Cs,Ps,u.normal),f.face=u,f.faceIndex=r,Na){const m=new N;un.getBarycoord(go,Rs,Cs,Ps,m),f.barycoord=m}}return f}function Fd(n){return n&&n.isMaterial?n.side:n}function Oc(n,t,e,i,s,r,o){const a=i*3;let c=a+0,l=a+1,h=a+2;const{index:f,groups:u}=n;n.index&&(c=f.getX(c),l=f.getX(l),h=f.getX(h));const{position:m,normal:v,uv:x,uv1:g}=n.attributes;if(Array.isArray(t)){const p=i*3;for(let d=0,_=u.length;d<_;d++){const{start:y,count:M,materialIndex:b}=u[d];if(p>=y&&p<y+M){const T=Fd(t[b]),E=Nd(e,m,v,x,g,c,l,h,T,r,o);if(E)if(E.faceIndex=i,E.face.materialIndex=b,s)s.push(E);else return E}}}else{const p=Fd(t),d=Nd(e,m,v,x,g,c,l,h,p,r,o);if(d)if(d.faceIndex=i,d.face.materialIndex=0,s)s.push(d);else return d}return null}function Qe(n,t,e,i){const s=n.a,r=n.b,o=n.c;let a=t,c=t+1,l=t+2;e&&(a=e.getX(a),c=e.getX(c),l=e.getX(l)),s.x=i.getX(a),s.y=i.getY(a),s.z=i.getZ(a),r.x=i.getX(c),r.y=i.getY(c),r.z=i.getZ(c),o.x=i.getX(l),o.y=i.getY(l),o.z=i.getZ(l)}function jy(n,t,e,i,s,r,o,a){const{geometry:c,_indirectBuffer:l}=n;for(let h=i,f=i+s;h<f;h++)Oc(c,t,e,h,r,o,a)}function Yy(n,t,e,i,s,r,o){const{geometry:a,_indirectBuffer:c}=n;let l=1/0,h=null;for(let f=i,u=i+s;f<u;f++){let m;m=Oc(a,t,e,f,null,r,o),m&&m.distance<l&&(h=m,l=m.distance)}return h}function Ky(n,t,e,i,s,r,o){const{geometry:a}=e,{index:c}=a,l=a.attributes.position;for(let h=n,f=t+n;h<f;h++){let u;if(u=h,Qe(o,u*3,c,l),o.needsUpdate=!0,i(o,u,s,r))return!0}return!1}function Zy(n,t=null){t&&Array.isArray(t)&&(t=new Set(t));const e=n.geometry,i=e.index?e.index.array:null,s=e.attributes.position;let r,o,a,c,l=0;const h=n._roots;for(let u=0,m=h.length;u<m;u++)r=h[u],o=new Uint32Array(r),a=new Uint16Array(r),c=new Float32Array(r),f(0,l),l+=r.byteLength;function f(u,m,v=!1){const x=u*2;if(an(x,a)){const g=o[u+6],p=a[x+14];let d=1/0,_=1/0,y=1/0,M=-1/0,b=-1/0,T=-1/0;for(let E=3*g,w=3*(g+p);E<w;E++){let S=i[E];const A=s.getX(S),R=s.getY(S),I=s.getZ(S);A<d&&(d=A),A>M&&(M=A),R<_&&(_=R),R>b&&(b=R),I<y&&(y=I),I>T&&(T=I)}return c[u+0]!==d||c[u+1]!==_||c[u+2]!==y||c[u+3]!==M||c[u+4]!==b||c[u+5]!==T?(c[u+0]=d,c[u+1]=_,c[u+2]=y,c[u+3]=M,c[u+4]=b,c[u+5]=T,!0):!1}else{const g=fn(u),p=dn(u,o);let d=v,_=!1,y=!1;if(t){if(!d){const S=g/on+m/Rn,A=p/on+m/Rn;_=t.has(S),y=t.has(A),d=!_&&!y}}else _=!0,y=!0;const M=d||_,b=d||y;let T=!1;M&&(T=f(g,m,d));let E=!1;b&&(E=f(p,m,d));const w=T||E;if(w)for(let S=0;S<3;S++){const A=g+S,R=p+S,I=c[A],P=c[A+3],D=c[R],z=c[R+3];c[u+S]=I<D?I:D,c[u+S+3]=P>z?P:z}return w}}}function ps(n,t,e,i,s){let r,o,a,c,l,h;const f=1/e.direction.x,u=1/e.direction.y,m=1/e.direction.z,v=e.origin.x,x=e.origin.y,g=e.origin.z;let p=t[n],d=t[n+3],_=t[n+1],y=t[n+3+1],M=t[n+2],b=t[n+3+2];return f>=0?(r=(p-v)*f,o=(d-v)*f):(r=(d-v)*f,o=(p-v)*f),u>=0?(a=(_-x)*u,c=(y-x)*u):(a=(y-x)*u,c=(_-x)*u),r>c||a>o||((a>r||isNaN(r))&&(r=a),(c<o||isNaN(o))&&(o=c),m>=0?(l=(M-g)*m,h=(b-g)*m):(l=(b-g)*m,h=(M-g)*m),r>h||l>o)?!1:((l>r||r!==r)&&(r=l),(h<o||o!==o)&&(o=h),r<=s&&o>=i)}function Jy(n,t,e,i,s,r,o,a){const{geometry:c,_indirectBuffer:l}=n;for(let h=i,f=i+s;h<f;h++){let u=l?l[h]:h;Oc(c,t,e,u,r,o,a)}}function Qy(n,t,e,i,s,r,o){const{geometry:a,_indirectBuffer:c}=n;let l=1/0,h=null;for(let f=i,u=i+s;f<u;f++){let m;m=Oc(a,t,e,c?c[f]:f,null,r,o),m&&m.distance<l&&(h=m,l=m.distance)}return h}function tM(n,t,e,i,s,r,o){const{geometry:a}=e,{index:c}=a,l=a.attributes.position;for(let h=n,f=t+n;h<f;h++){let u;if(u=e.resolveTriangleIndex(h),Qe(o,u*3,c,l),o.needsUpdate=!0,i(o,u,s,r))return!0}return!1}function eM(n,t,e,i,s,r,o){Be.setBuffer(n._roots[t]),Jh(0,n,e,i,s,r,o),Be.clearBuffer()}function Jh(n,t,e,i,s,r,o){const{float32Array:a,uint16Array:c,uint32Array:l}=Be,h=n*2;if(an(h,c)){const u=Xn(n,l),m=ai(h,c);jy(t,e,i,u,m,s,r,o)}else{const u=fn(n);ps(u,a,i,r,o)&&Jh(u,t,e,i,s,r,o);const m=dn(n,l);ps(m,a,i,r,o)&&Jh(m,t,e,i,s,r,o)}}const nM=["x","y","z"];function iM(n,t,e,i,s,r){Be.setBuffer(n._roots[t]);const o=Qh(0,n,e,i,s,r);return Be.clearBuffer(),o}function Qh(n,t,e,i,s,r){const{float32Array:o,uint16Array:a,uint32Array:c}=Be;let l=n*2;if(an(l,a)){const f=Xn(n,c),u=ai(l,a);return Yy(t,e,i,f,u,s,r)}else{const f=Vu(n,c),u=nM[f],v=i.direction[u]>=0;let x,g;v?(x=fn(n),g=dn(n,c)):(x=dn(n,c),g=fn(n));const d=ps(x,o,i,s,r)?Qh(x,t,e,i,s,r):null;if(d){const M=d.point[u];if(v?M<=o[g+f]:M>=o[g+f+3])return d}const y=ps(g,o,i,s,r)?Qh(g,t,e,i,s,r):null;return d&&y?d.distance<=y.distance?d:y:d||y||null}}const za=new qe,gr=new Mi,xr=new Mi,xo=new Qt,Bd=new Cn,Oa=new Cn;function sM(n,t,e,i){Be.setBuffer(n._roots[t]);const s=tu(0,n,e,i);return Be.clearBuffer(),s}function tu(n,t,e,i,s=null){const{float32Array:r,uint16Array:o,uint32Array:a}=Be;let c=n*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),Bd.set(e.boundingBox.min,e.boundingBox.max,i),s=Bd),an(c,o)){const h=t.geometry,f=h.index,u=h.attributes.position,m=e.index,v=e.attributes.position,x=Xn(n,a),g=ai(c,o);if(xo.copy(i).invert(),e.boundsTree)return Ge(n,r,Oa),Oa.matrix.copy(xo),Oa.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:d=>Oa.intersectsBox(d),intersectsTriangle:d=>{d.a.applyMatrix4(i),d.b.applyMatrix4(i),d.c.applyMatrix4(i),d.needsUpdate=!0;for(let _=x*3,y=(g+x)*3;_<y;_+=3)if(Qe(xr,_,f,u),xr.needsUpdate=!0,d.intersectsTriangle(xr))return!0;return!1}});{const p=zc(e);for(let d=x*3,_=(g+x)*3;d<_;d+=3){Qe(gr,d,f,u),gr.a.applyMatrix4(xo),gr.b.applyMatrix4(xo),gr.c.applyMatrix4(xo),gr.needsUpdate=!0;for(let y=0,M=p*3;y<M;y+=3)if(Qe(xr,y,m,v),xr.needsUpdate=!0,gr.intersectsTriangle(xr))return!0}}}else{const h=fn(n),f=dn(n,a);return Ge(h,r,za),!!(s.intersectsBox(za)&&tu(h,t,e,i,s)||(Ge(f,r,za),s.intersectsBox(za)&&tu(f,t,e,i,s)))}}const Va=new Qt,kl=new Cn,_o=new Cn,rM=new N,oM=new N,aM=new N,cM=new N;function lM(n,t,e,i={},s={},r=0,o=1/0){t.boundingBox||t.computeBoundingBox(),kl.set(t.boundingBox.min,t.boundingBox.max,e),kl.needsUpdate=!0;const a=n.geometry,c=a.attributes.position,l=a.index,h=t.attributes.position,f=t.index,u=ci.getPrimitive(),m=ci.getPrimitive();let v=rM,x=oM,g=null,p=null;s&&(g=aM,p=cM);let d=1/0,_=null,y=null;return Va.copy(e).invert(),_o.matrix.copy(Va),n.shapecast({boundsTraverseOrder:M=>kl.distanceToBox(M),intersectsBounds:(M,b,T)=>T<d&&T<o?(b&&(_o.min.copy(M.min),_o.max.copy(M.max),_o.needsUpdate=!0),!0):!1,intersectsRange:(M,b)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:E=>_o.distanceToBox(E),intersectsBounds:(E,w,S)=>S<d&&S<o,intersectsRange:(E,w)=>{for(let S=E,A=E+w;S<A;S++){Qe(m,3*S,f,h),m.a.applyMatrix4(e),m.b.applyMatrix4(e),m.c.applyMatrix4(e),m.needsUpdate=!0;for(let R=M,I=M+b;R<I;R++){Qe(u,3*R,l,c),u.needsUpdate=!0;const P=u.distanceToTriangle(m,v,g);if(P<d&&(x.copy(v),p&&p.copy(g),d=P,_=R,y=S),P<r)return!0}}}});{const T=zc(t);for(let E=0,w=T;E<w;E++){Qe(m,3*E,f,h),m.a.applyMatrix4(e),m.b.applyMatrix4(e),m.c.applyMatrix4(e),m.needsUpdate=!0;for(let S=M,A=M+b;S<A;S++){Qe(u,3*S,l,c),u.needsUpdate=!0;const R=u.distanceToTriangle(m,v,g);if(R<d&&(x.copy(v),p&&p.copy(g),d=R,_=S,y=E),R<r)return!0}}}}}),ci.releasePrimitive(u),ci.releasePrimitive(m),d===1/0?null:(i.point?i.point.copy(x):i.point=x.clone(),i.distance=d,i.faceIndex=_,s&&(s.point?s.point.copy(p):s.point=p.clone(),s.point.applyMatrix4(Va),x.applyMatrix4(Va),s.distance=x.sub(s.point).length(),s.faceIndex=y),i)}function hM(n,t=null){t&&Array.isArray(t)&&(t=new Set(t));const e=n.geometry,i=e.index?e.index.array:null,s=e.attributes.position;let r,o,a,c,l=0;const h=n._roots;for(let u=0,m=h.length;u<m;u++)r=h[u],o=new Uint32Array(r),a=new Uint16Array(r),c=new Float32Array(r),f(0,l),l+=r.byteLength;function f(u,m,v=!1){const x=u*2;if(an(x,a)){const g=o[u+6],p=a[x+14];let d=1/0,_=1/0,y=1/0,M=-1/0,b=-1/0,T=-1/0;for(let E=g,w=g+p;E<w;E++){const S=3*n.resolveTriangleIndex(E);for(let A=0;A<3;A++){let R=S+A;R=i?i[R]:R;const I=s.getX(R),P=s.getY(R),D=s.getZ(R);I<d&&(d=I),I>M&&(M=I),P<_&&(_=P),P>b&&(b=P),D<y&&(y=D),D>T&&(T=D)}}return c[u+0]!==d||c[u+1]!==_||c[u+2]!==y||c[u+3]!==M||c[u+4]!==b||c[u+5]!==T?(c[u+0]=d,c[u+1]=_,c[u+2]=y,c[u+3]=M,c[u+4]=b,c[u+5]=T,!0):!1}else{const g=fn(u),p=dn(u,o);let d=v,_=!1,y=!1;if(t){if(!d){const S=g/on+m/Rn,A=p/on+m/Rn;_=t.has(S),y=t.has(A),d=!_&&!y}}else _=!0,y=!0;const M=d||_,b=d||y;let T=!1;M&&(T=f(g,m,d));let E=!1;b&&(E=f(p,m,d));const w=T||E;if(w)for(let S=0;S<3;S++){const A=g+S,R=p+S,I=c[A],P=c[A+3],D=c[R],z=c[R+3];c[u+S]=I<D?I:D,c[u+S+3]=P>z?P:z}return w}}}function uM(n,t,e,i,s,r,o){Be.setBuffer(n._roots[t]),eu(0,n,e,i,s,r,o),Be.clearBuffer()}function eu(n,t,e,i,s,r,o){const{float32Array:a,uint16Array:c,uint32Array:l}=Be,h=n*2;if(an(h,c)){const u=Xn(n,l),m=ai(h,c);Jy(t,e,i,u,m,s,r,o)}else{const u=fn(n);ps(u,a,i,r,o)&&eu(u,t,e,i,s,r,o);const m=dn(n,l);ps(m,a,i,r,o)&&eu(m,t,e,i,s,r,o)}}const fM=["x","y","z"];function dM(n,t,e,i,s,r){Be.setBuffer(n._roots[t]);const o=nu(0,n,e,i,s,r);return Be.clearBuffer(),o}function nu(n,t,e,i,s,r){const{float32Array:o,uint16Array:a,uint32Array:c}=Be;let l=n*2;if(an(l,a)){const f=Xn(n,c),u=ai(l,a);return Qy(t,e,i,f,u,s,r)}else{const f=Vu(n,c),u=fM[f],v=i.direction[u]>=0;let x,g;v?(x=fn(n),g=dn(n,c)):(x=dn(n,c),g=fn(n));const d=ps(x,o,i,s,r)?nu(x,t,e,i,s,r):null;if(d){const M=d.point[u];if(v?M<=o[g+f]:M>=o[g+f+3])return d}const y=ps(g,o,i,s,r)?nu(g,t,e,i,s,r):null;return d&&y?d.distance<=y.distance?d:y:d||y||null}}const Ha=new qe,_r=new Mi,vr=new Mi,vo=new Qt,kd=new Cn,Ga=new Cn;function pM(n,t,e,i){Be.setBuffer(n._roots[t]);const s=iu(0,n,e,i);return Be.clearBuffer(),s}function iu(n,t,e,i,s=null){const{float32Array:r,uint16Array:o,uint32Array:a}=Be;let c=n*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),kd.set(e.boundingBox.min,e.boundingBox.max,i),s=kd),an(c,o)){const h=t.geometry,f=h.index,u=h.attributes.position,m=e.index,v=e.attributes.position,x=Xn(n,a),g=ai(c,o);if(vo.copy(i).invert(),e.boundsTree)return Ge(n,r,Ga),Ga.matrix.copy(vo),Ga.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:d=>Ga.intersectsBox(d),intersectsTriangle:d=>{d.a.applyMatrix4(i),d.b.applyMatrix4(i),d.c.applyMatrix4(i),d.needsUpdate=!0;for(let _=x,y=g+x;_<y;_++)if(Qe(vr,3*t.resolveTriangleIndex(_),f,u),vr.needsUpdate=!0,d.intersectsTriangle(vr))return!0;return!1}});{const p=zc(e);for(let d=x,_=g+x;d<_;d++){const y=t.resolveTriangleIndex(d);Qe(_r,3*y,f,u),_r.a.applyMatrix4(vo),_r.b.applyMatrix4(vo),_r.c.applyMatrix4(vo),_r.needsUpdate=!0;for(let M=0,b=p*3;M<b;M+=3)if(Qe(vr,M,m,v),vr.needsUpdate=!0,_r.intersectsTriangle(vr))return!0}}}else{const h=fn(n),f=dn(n,a);return Ge(h,r,Ha),!!(s.intersectsBox(Ha)&&iu(h,t,e,i,s)||(Ge(f,r,Ha),s.intersectsBox(Ha)&&iu(f,t,e,i,s)))}}const Wa=new Qt,zl=new Cn,yo=new Cn,mM=new N,gM=new N,xM=new N,_M=new N;function vM(n,t,e,i={},s={},r=0,o=1/0){t.boundingBox||t.computeBoundingBox(),zl.set(t.boundingBox.min,t.boundingBox.max,e),zl.needsUpdate=!0;const a=n.geometry,c=a.attributes.position,l=a.index,h=t.attributes.position,f=t.index,u=ci.getPrimitive(),m=ci.getPrimitive();let v=mM,x=gM,g=null,p=null;s&&(g=xM,p=_M);let d=1/0,_=null,y=null;return Wa.copy(e).invert(),yo.matrix.copy(Wa),n.shapecast({boundsTraverseOrder:M=>zl.distanceToBox(M),intersectsBounds:(M,b,T)=>T<d&&T<o?(b&&(yo.min.copy(M.min),yo.max.copy(M.max),yo.needsUpdate=!0),!0):!1,intersectsRange:(M,b)=>{if(t.boundsTree){const T=t.boundsTree;return T.shapecast({boundsTraverseOrder:E=>yo.distanceToBox(E),intersectsBounds:(E,w,S)=>S<d&&S<o,intersectsRange:(E,w)=>{for(let S=E,A=E+w;S<A;S++){const R=T.resolveTriangleIndex(S);Qe(m,3*R,f,h),m.a.applyMatrix4(e),m.b.applyMatrix4(e),m.c.applyMatrix4(e),m.needsUpdate=!0;for(let I=M,P=M+b;I<P;I++){const D=n.resolveTriangleIndex(I);Qe(u,3*D,l,c),u.needsUpdate=!0;const z=u.distanceToTriangle(m,v,g);if(z<d&&(x.copy(v),p&&p.copy(g),d=z,_=I,y=S),z<r)return!0}}}})}else{const T=zc(t);for(let E=0,w=T;E<w;E++){Qe(m,3*E,f,h),m.a.applyMatrix4(e),m.b.applyMatrix4(e),m.c.applyMatrix4(e),m.needsUpdate=!0;for(let S=M,A=M+b;S<A;S++){const R=n.resolveTriangleIndex(S);Qe(u,3*R,l,c),u.needsUpdate=!0;const I=u.distanceToTriangle(m,v,g);if(I<d&&(x.copy(v),p&&p.copy(g),d=I,_=S,y=E),I<r)return!0}}}}}),ci.releasePrimitive(u),ci.releasePrimitive(m),d===1/0?null:(i.point?i.point.copy(x):i.point=x.clone(),i.distance=d,i.faceIndex=_,s&&(s.point?s.point.copy(p):s.point=p.clone(),s.point.applyMatrix4(Wa),x.applyMatrix4(Wa),s.distance=x.sub(s.point).length(),s.faceIndex=y),i)}const Po=new Be.constructor,bc=new Be.constructor,rs=new Hu(()=>new qe),yr=new qe,Mr=new qe,Ol=new qe,Vl=new qe;let Hl=!1;function yM(n,t,e,i){if(Hl)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");Hl=!0;const s=n._roots,r=t._roots;let o,a=0,c=0;const l=new Qt().copy(e).invert();for(let h=0,f=s.length;h<f;h++){Po.setBuffer(s[h]),c=0;const u=rs.getPrimitive();Ge(0,Po.float32Array,u),u.applyMatrix4(l);for(let m=0,v=r.length;m<v&&(bc.setBuffer(r[m]),o=di(0,0,e,l,i,a,c,0,0,u),bc.clearBuffer(),c+=r[m].byteLength/Rn,!o);m++);if(rs.releasePrimitive(u),Po.clearBuffer(),a+=s[h].byteLength/Rn,o)break}return Hl=!1,o}function di(n,t,e,i,s,r=0,o=0,a=0,c=0,l=null,h=!1){let f,u;h?(f=bc,u=Po):(f=Po,u=bc);const m=f.float32Array,v=f.uint32Array,x=f.uint16Array,g=u.float32Array,p=u.uint32Array,d=u.uint16Array,_=n*2,y=t*2,M=an(_,x),b=an(y,d);let T=!1;if(b&&M)h?T=s(Xn(t,p),ai(t*2,d),Xn(n,v),ai(n*2,x),c,o+t/on,a,r+n/on):T=s(Xn(n,v),ai(n*2,x),Xn(t,p),ai(t*2,d),a,r+n/on,c,o+t/on);else if(b){const E=rs.getPrimitive();Ge(t,g,E),E.applyMatrix4(e);const w=fn(n),S=dn(n,v);Ge(w,m,yr),Ge(S,m,Mr);const A=E.intersectsBox(yr),R=E.intersectsBox(Mr);T=A&&di(t,w,i,e,s,o,r,c,a+1,E,!h)||R&&di(t,S,i,e,s,o,r,c,a+1,E,!h),rs.releasePrimitive(E)}else{const E=fn(t),w=dn(t,p);Ge(E,g,Ol),Ge(w,g,Vl);const S=l.intersectsBox(Ol),A=l.intersectsBox(Vl);if(S&&A)T=di(n,E,e,i,s,r,o,a,c+1,l,h)||di(n,w,e,i,s,r,o,a,c+1,l,h);else if(S)if(M)T=di(n,E,e,i,s,r,o,a,c+1,l,h);else{const R=rs.getPrimitive();R.copy(Ol).applyMatrix4(e);const I=fn(n),P=dn(n,v);Ge(I,m,yr),Ge(P,m,Mr);const D=R.intersectsBox(yr),z=R.intersectsBox(Mr);T=D&&di(E,I,i,e,s,o,r,c,a+1,R,!h)||z&&di(E,P,i,e,s,o,r,c,a+1,R,!h),rs.releasePrimitive(R)}else if(A)if(M)T=di(n,w,e,i,s,r,o,a,c+1,l,h);else{const R=rs.getPrimitive();R.copy(Vl).applyMatrix4(e);const I=fn(n),P=dn(n,v);Ge(I,m,yr),Ge(P,m,Mr);const D=R.intersectsBox(yr),z=R.intersectsBox(Mr);T=D&&di(w,I,i,e,s,o,r,c,a+1,R,!h)||z&&di(w,P,i,e,s,o,r,c,a+1,R,!h),rs.releasePrimitive(R)}}return T}function zd(n,t,e){return n===null?null:(n.point.applyMatrix4(t.matrixWorld),n.distance=n.point.distanceTo(e.ray.origin),n.object=t,n)}function MM(){return typeof SharedArrayBuffer<"u"}function SM(n,t){const e=n[n.length-1],i=e.offset+e.count>2**16,s=n.reduce((l,h)=>l+h.count,0),r=i?4:2,o=t?new SharedArrayBuffer(s*r):new ArrayBuffer(s*r),a=i?new Uint32Array(o):new Uint16Array(o);let c=0;for(let l=0;l<n.length;l++){const{offset:h,count:f}=n[l];for(let u=0;u<f;u++)a[c+u]=h+u;c+=f}return a}class wM extends Oy{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(t){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(t){}constructor(t,e={}){if(t.isBufferGeometry){if(t.index&&t.index.isInterleavedBufferAttribute)throw new Error("BVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("BVH: Only BufferGeometries are supported.");if(e.useSharedArrayBuffer&&!MM())throw new Error("BVH: SharedArrayBuffer is not available.");super(),this.geometry=t,this.resolvePrimitiveIndex=e.indirect?i=>this._indirectBuffer[i]:i=>i,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,e={...sp,...e},e[Ou]||this.init(e)}init(t){const{geometry:e,primitiveStride:i}=this;if(t.indirect){const s=Zh(e,t.range,i),r=SM(s,t.useSharedArrayBuffer);this._indirectBuffer=r}else By(e,t);super.init(t),!e.boundingBox&&t.setBoundingBox&&(e.boundingBox=this.getBoundingBox(new qe))}computePrimitiveBounds(){throw new Error("BVH: computePrimitiveBounds() not implemented")}getRootRanges(t){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:Zh(this.geometry,t,this.primitiveStride)}raycastObject3D(){throw new Error("BVH: raycastObject3D() not implemented")}shapecast(t){let{iterateDirect:e,iterateIndirect:i,...s}=t;const r=this.indirect?i:e;return super.shapecast({...s,iterate:r})}}const Xa=new Cn,qa=new jo,Od=new N,Vd=new Qt,Hd=new N;class Xu extends wM{static serialize(t,e={}){e={cloneBuffers:!0,...e};const i=t.geometry,s=t._roots,r=t._indirectBuffer,o=i.getIndex(),a={version:1,roots:null,index:null,indirectBuffer:null};return e.cloneBuffers?(a.roots=s.map(c=>c.slice()),a.index=o?o.array.slice():null,a.indirectBuffer=r?r.slice():null):(a.roots=s,a.index=o?o.array:null,a.indirectBuffer=r),a}static deserialize(t,e,i={}){i={setIndex:!0,indirect:!!t.indirectBuffer,...i};const{index:s,roots:r,indirectBuffer:o}=t;t.version||(console.warn("MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data."),c(r));const a=new Xu(e,{...i,[Ou]:!0});if(a._roots=r,a._indirectBuffer=o||null,i.setIndex){const l=e.getIndex();if(l===null){const h=new Pe(t.index,1,!1);e.setIndex(h)}else l.array!==s&&(l.array.set(s),l.needsUpdate=!0)}return a;function c(l){for(let h=0;h<l.length;h++){const f=l[h],u=new Uint32Array(f),m=new Uint16Array(f);for(let v=0,x=f.byteLength/Rn;v<x;v++){const g=on*v,p=2*g;an(p,m)||(u[g+6]=u[g+6]/on-v)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}constructor(t,e={}){e.maxLeafTris&&(e={...e,maxLeafSize:e.maxLeafTris}),super(t,e)}shiftTriangleOffsets(t){return super.shiftPrimitiveOffsets(t)}computePrimitiveBounds(t,e,i){const s=this.geometry,r=this._indirectBuffer,o=s.attributes.position,a=s.index?s.index.array:null,c=o.normalized;if(t<0||e+t-i.offset>i.length/6)throw new Error("MeshBVH: compute triangle bounds range is invalid.");const l=o.array,h=o.offset||0;let f=3;o.isInterleavedBufferAttribute&&(f=o.data.stride);const u=["getX","getY","getZ"],m=i.offset;for(let v=t,x=t+e;v<x;v++){const p=(r?r[v]:v)*3,d=(v-m)*6;let _=p+0,y=p+1,M=p+2;a&&(_=a[_],y=a[y],M=a[M]),c||(_=_*f+h,y=y*f+h,M=M*f+h);for(let b=0;b<3;b++){let T,E,w;c?(T=o[u[b]](_),E=o[u[b]](y),w=o[u[b]](M)):(T=l[_+b],E=l[y+b],w=l[M+b]);let S=T;E<S&&(S=E),w<S&&(S=w);let A=T;E>A&&(A=E),w>A&&(A=w);const R=(A-S)/2,I=b*2;i[d+I+0]=S+R,i[d+I+1]=R+(Math.abs(S)+R)*Ty}}return i}raycastObject3D(t,e,i=[]){const{material:s}=t;if(s===void 0)return;Vd.copy(t.matrixWorld).invert(),qa.copy(e.ray).applyMatrix4(Vd),Hd.setFromMatrixScale(t.matrixWorld),Od.copy(qa.direction).multiply(Hd);const r=Od.length(),o=e.near/r,a=e.far/r;if(e.firstHitOnly===!0){let c=this.raycastFirst(qa,s,o,a);c=zd(c,t,e),c&&i.push(c)}else{const c=this.raycast(qa,s,o,a);for(let l=0,h=c.length;l<h;l++){const f=zd(c[l],t,e);f&&i.push(f)}}return i}refit(t=null){return(this.indirect?hM:Zy)(this,t)}raycast(t,e=vi,i=0,s=1/0){const r=this._roots,o=[],a=this.indirect?uM:eM;for(let c=0,l=r.length;c<l;c++)a(this,c,e,t,o,i,s);return o}raycastFirst(t,e=vi,i=0,s=1/0){const r=this._roots;let o=null;const a=this.indirect?dM:iM;for(let c=0,l=r.length;c<l;c++){const h=a(this,c,e,t,i,s);h!=null&&(o==null||h.distance<o.distance)&&(o=h)}return o}intersectsGeometry(t,e){let i=!1;const s=this._roots,r=this.indirect?pM:sM;for(let o=0,a=s.length;o<a&&(i=r(this,o,t,e),!i);o++);return i}shapecast(t){const e=ci.getPrimitive(),i=super.shapecast({...t,intersectsPrimitive:t.intersectsTriangle,scratchPrimitive:e,iterateDirect:Ky,iterateIndirect:tM});return ci.releasePrimitive(e),i}bvhcast(t,e,i){let{intersectsRanges:s,intersectsTriangles:r}=i;const o=ci.getPrimitive(),a=this.geometry.index,c=this.geometry.attributes.position,l=this.indirect?v=>{const x=this.resolveTriangleIndex(v);Qe(o,x*3,a,c)}:v=>{Qe(o,v*3,a,c)},h=ci.getPrimitive(),f=t.geometry.index,u=t.geometry.attributes.position,m=t.indirect?v=>{const x=t.resolveTriangleIndex(v);Qe(h,x*3,f,u)}:v=>{Qe(h,v*3,f,u)};if(r){const v=(x,g,p,d,_,y,M,b)=>{for(let T=p,E=p+d;T<E;T++){m(T),h.a.applyMatrix4(e),h.b.applyMatrix4(e),h.c.applyMatrix4(e),h.needsUpdate=!0;for(let w=x,S=x+g;w<S;w++)if(l(w),o.needsUpdate=!0,r(o,h,w,T,_,y,M,b))return!0}return!1};if(s){const x=s;s=function(g,p,d,_,y,M,b,T){return x(g,p,d,_,y,M,b,T)?!0:v(g,p,d,_,y,M,b,T)}}else s=v}return yM(this,t,e,s)}intersectsBox(t,e){return Xa.set(t.min,t.max,e),Xa.needsUpdate=!0,this.shapecast({intersectsBounds:i=>Xa.intersectsBox(i),intersectsTriangle:i=>Xa.intersectsTriangle(i)})}intersectsSphere(t){return this.shapecast({intersectsBounds:e=>t.intersectsBox(e),intersectsTriangle:e=>e.intersectsSphere(t)})}closestPointToGeometry(t,e,i={},s={},r=0,o=1/0){return(this.indirect?vM:lM)(this,t,e,i,s,r,o)}closestPointToPoint(t,e={},i=0,s=1/0){return Xy(this,t,e,i,s)}}const ap={Mesh:ve.prototype.raycast,Line:Pc.prototype.raycast,LineSegments:T0.prototype.raycast,LineLoop:_1.prototype.raycast,Points:E0.prototype.raycast,BatchedMesh:x1.prototype.raycast},cn=new ve,$a=[];function bM(n,t){if(this.isBatchedMesh)TM.call(this,n,t);else{const{geometry:e}=this;e.boundsTree?e.boundsTree.raycastObject3D(this,n,t):ap[this.type].call(this,n,t)}}function TM(n,t){if(this.boundsTrees){const e=this.boundsTrees,i=this._drawInfo||this._instanceInfo,s=this._drawRanges||this._geometryInfo,r=this.matrixWorld;cn.material=this.material,cn.geometry=this.geometry;const o=cn.geometry.boundsTree,a=cn.geometry.drawRange;cn.geometry.boundingSphere===null&&(cn.geometry.boundingSphere=new Fn);for(let c=0,l=i.length;c<l;c++){if(!this.getVisibleAt(c))continue;const h=i[c].geometryIndex;if(cn.geometry.boundsTree=e[h],this.getMatrixAt(c,cn.matrixWorld).premultiply(r),!cn.geometry.boundsTree){this.getBoundingBoxAt(h,cn.geometry.boundingBox),this.getBoundingSphereAt(h,cn.geometry.boundingSphere);const f=s[h];cn.geometry.setDrawRange(f.start,f.count)}cn.raycast(n,$a);for(let f=0,u=$a.length;f<u;f++){const m=$a[f];m.object=this,m.batchId=c,t.push(m)}$a.length=0}cn.geometry.boundsTree=o,cn.geometry.drawRange=a,cn.material=null,cn.geometry=null}else ap.BatchedMesh.call(this,n,t)}function EM(n={}){const{type:t=Xu}=n;return this.boundsTree=new t(this,n),this.boundsTree}function AM(n,t,e,i,s=0){let r=t;for(let o=0;o<3;o++){const{o:a,q:c}=n.frame(r),l=e.clone().sub(a).applyQuaternion(c.clone().invert());if(o<2)r-=ln.clamp(l.z,-18,18);else{const h=De(n.id,Dt(r,n.L)/n.L,n.L,i),f=ln.clamp(3.6+h-l.y,s,9);return e.addScaledVector(new N(0,1,0).applyQuaternion(c),f),f}}return 0}class RM{solids=[];cells=new Map;moving=[];roots=new Set;ray=new P1;length=1/0;lift=0;obstacles=[];constructor(t){const e=new $i({side:_n});t.traverse(i=>{if(!(i instanceof ve)||i.material.isShaderMaterial||i.material.transparent&&!i.userData.obstacle||i.parent?.userData.pickup)return;i.userData.obstacle&&this.obstacles.push(i);const s=i.geometry;!i.userData.dynamic&&!s.boundsTree&&s.attributes.position.count>320&&EM.call(s,{indirect:!0});const r=new ve(s,e);if(r.raycast=bM,i instanceof _i)for(let o=0;o<i.count;o++){const a=new Qt;i.getMatrixAt(o,a),this.solids.push({source:i,proxy:r,instance:a})}else this.solids.push({source:i,proxy:r})});for(const i of this.solids){const s=i.source;if(!s.userData.fixed){this.roots.add(s),this.moving.push(i);continue}s.geometry.boundingSphere||s.geometry.computeBoundingSphere();const r=s.matrixWorld.clone();i.instance&&r.multiply(i.instance);const{center:o,radius:a}=s.geometry.boundingSphere.clone().applyMatrix4(r);if(a>160){this.moving.push(i);continue}const c=a+25;for(let l=Math.floor((o.x-c)/64);l<=Math.floor((o.x+c)/64);l++)for(let h=Math.floor((o.z-c)/64);h<=Math.floor((o.z+c)/64);h++){const f=l*65536+h;this.cells.has(f)||this.cells.set(f,[]),this.cells.get(f).push(i)}}this.ray.firstHitOnly=!0}limit(t,e,i,s){for(const g of this.roots)g.updateWorldMatrix(!0,!1);let r=0;const o=e.clone().sub(t).projectOnPlane(i);for(const g of this.obstacles){if(!g.parent?.visible||Array.isArray(g.material))continue;const p=g.geometry;p.boundingSphere||p.computeBoundingSphere();const d=p.boundingSphere.clone().applyMatrix4(g.matrixWorld),_=d.center.sub(t),y=ln.clamp(_.dot(o)/Math.max(o.lengthSq(),.001),0,1),M=_.dot(i),b=_.projectOnPlane(i).addScaledVector(o,-y).length(),T=1-ln.smoothstep(b,d.radius+.32,d.radius+6),E=M+d.radius+.53;M<d.radius+3.4&&(r=Math.max(r,E*T));const w=(1-ln.smoothstep(b,d.radius*.6,d.radius+1.6))*(1-ln.smoothstep(Math.abs(M),d.radius,d.radius+2.2));g.material.opacity=1-.82*w,g.material.depthWrite=w<.25}this.lift=Math.max(r,this.lift-s*7),t.addScaledVector(i,this.lift),e.addScaledVector(i,this.lift);const a=e.clone().sub(t),c=a.length();if(c<.1)return;a.normalize();const l=a.clone().cross(i).normalize().multiplyScalar(.23),h=[new N,l,l.clone().negate(),i.clone().multiplyScalar(-.2)],f=[],u=new Fn;this.ray.set(t,a);let m=c;const v=Math.floor(t.x/64)*65536+Math.floor(t.z/64),x=c>24?[this.solids]:[this.moving,this.cells.get(v)??[]];for(const g of x)for(const{source:p,proxy:d,instance:_}of g){if(!p.visible||!p.parent?.visible)continue;const y=p.geometry;if(y.boundingSphere||y.computeBoundingSphere(),d.matrixWorld.copy(p.matrixWorld),_&&d.matrixWorld.multiply(_),u.copy(y.boundingSphere).applyMatrix4(d.matrixWorld),u.radius+=.28,!(u.center.distanceToSquared(t)>(m+u.radius)**2||!this.ray.ray.intersectsSphere(u))){for(const M of h){this.ray.ray.origin.copy(t).add(M),this.ray.far=m+.42,f.length=0,d.raycast(this.ray,f);for(const b of f)m=Math.min(m,Math.max(.15,b.distance-.42))}this.ray.ray.origin.copy(t)}}this.length=Math.min(m,this.length+s*10),e.copy(t).addScaledVector(a,this.length)}}const ki=new Zt(0,1,0),Gd=new Zt(0,0,-1),CM=new Zt(1,0,0),Wd=new Xe;new Zt;class PM{renderer;camera=new Gn(54,1,.09,1e3);scene=new xc;quality=1;w=0;h=0;near=!1;fps=0;cam=0;debug=!1;blur=1;pass=new j2;constructor(t){this.renderer=new m2({canvas:t,antialias:!0,powerPreference:"high-performance",alpha:!1}),this.renderer.shadowMap.type=ru,this.renderer.outputColorSpace=Un,this.resize()}resize(t=this.quality){this.quality=t,this.w=innerWidth,this.h=innerHeight,this.camera.aspect=this.w/this.h,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio*[.67,.88,1,1.3][t],[.85,1.1,1.55,2][t])),this.renderer.setSize(this.w,this.h,!1),this.renderer.shadowMap.enabled=t>1}reset(){this.scene.traverse(t=>{t instanceof Bh&&t.shadow.dispose()}),this.scene.environment?.dispose(),Y0(this.scene),this.scene=new xc,this.camera.near=.09,this.camera.far=1e3,this.camera.clearViewOffset(),this.camera.up.copy(ki),this.renderer.renderLists.dispose()}show(){this.renderer.render(this.scene,this.camera)}}class Xd{d;world;car;id="";podium=[];angle=0;tilt=0;azimuth=0;elevation=0;lastFrame=0;resetOrbit(){this.angle=this.tilt=this.azimuth=this.elevation=0}constructor(t,e){this.d=t,t.reset(),this.world=uy(t.scene),this.car=rc(e.pilot,e.car,e.color,!0),this.id=[e.pilot,e.car,e.color].join(),t.scene.add(this.car.root),K0(t.scene,5.21,6.42)}select(t){const e=[t.pilot,t.car,t.color].join();this.id!==e&&(this.id=e,this.car.root.removeFromParent(),Y0(this.car.root),this.car=rc(t.pilot,t.car,t.color,!0),this.d.scene.add(this.car.root))}podiumFor(t){this.car.root.visible=!1;for(const[e,i]of t.slice(0,3).entries()){const s=rc(i.pilot,i.car,i.color,!0),r=[0,-4,4][e],o=[1.9,1,.5][e];s.root.position.set(r,o,0),s.root.rotation.y=[-.22,.39,-.44][e],this.d.scene.add(s.root),this.podium.push(s),B(this.d.scene,[xe,13757183,16746574][e],r,o*.5,0,3.98,o,4.2,.094),Ys(this.d.scene,Sc(String(e+1),"#162443","#ffffff00",128),r,o*.5,2.13,o*3.6,o)}}render(t,e=1){const{d:i,world:s,car:r}=this,{camera:o,w:a,h:c}=i,l=a/c,h=this.podium.length>0,f=l<1.05,u=h?Math.max(15.8,31/l):7.7,m=1-Math.exp(-22*rt(t-this.lastFrame,0,.2));this.lastFrame=t,this.azimuth=le(this.azimuth,this.angle,m),this.elevation=le(this.elevation,this.tilt,m);const v=.76+Math.sin(t*.38)*.06+this.azimuth,x=u*Math.cos(this.elevation),g=Math.max(1,11.4/(l*u));o.fov=h?41:2*ln.radToDeg(Math.atan(Math.tan(ln.degToRad(19.5))*g)),o.near=h?.09:1.32,o.position.set(h?0:Math.sin(v)*x,h?6.2:1.32+u*(.146+Math.sin(this.elevation)),h?u:Math.cos(v)*x),o.lookAt(0,h?1.95:1.36,0),o.setViewOffset(a,c,f?0:-a*(h?-.21:.193*e),f?c*(h?.26:.182):c*.025,a,c),s.sky.position.copy(o.position),s.sea.material.uniforms.t.value=t,s.sun.position.set(-5+Math.cos(t*.32),11,7),r.poseDriver(t,!1),r.rig.rotation.z=.012*Math.sin(t*2.67);for(let p=1;p<4;p+=2)r.wheels[p].rotation.y=-.23;this.podium.forEach((p,d)=>p.poseDriver(t,!0,d)),i.show()}}function LM(n,t,e){const i=rc(t.pilot,t.car,t.color,!1,e),s=sy(t.pilot,t.color,t.car),r=St(n);r.add(i.root,s);const o=Vt(r,new S1({transparent:!0,opacity:.18,color:3799807,roughness:.13,metalness:.18,clearcoat:1,depthWrite:!1}),0,1.24,0,2.26,2.24,2.56,32),a=K0(n);o.castShadow=!1;const[c,l,h]=Bc[t.car],f=St(i.rig,0,l,-1.88);for(const m of c?[-1,1]:[1])for(const[v,x,g]of[[1343231,.19,2.1],[Ie,.21,1.52],[jt,.22,.85]]){const p=dt(f,xt(v),m*c,0,-g*.5-(v===jt?.42:v===Ie?.18:0),x*h,g,12,0);p.rotation.x=-Math.PI*.5}_e(f),f.children.forEach(m=>m.castShadow=!1);const u=[];for(const m of i.wheels)m.traverse(v=>{v instanceof ve&&u.push(v)});return i.root.traverse(m=>{m instanceof ve&&(m.material.isMeshBasicMaterial||m.geometry.attributes.position.count<210)&&(m.castShadow=!1)}),{node:r,car:i,simple:s,shield:o,shade:a,flame:f,plume:q2(),detail:u,recoil:new W2,lightWheels:!0,slope:0,airtime:0,lastStation:1/0}}class IM{d;tr;world;dynamic;racers;effects=[];spare=[];tint=new Xt;weatherOffset=new Zt;lamps=[];flash=0;tyres;wake;ammo=new Map;shotFrame=new $s;shotBounds=new Fn;shotFrustum=new Kr;viewProjection=new Qt;exhaust=new Zt;contactOffset=new Zt;sparkPoint=new Zt;clashes=Array.from({length:6},()=>({age:1,a:0,b:0,power:0}));nextClash=0;painted=new q0;bodyAngle=new Float64Array(14);bodyLean=new Float64Array(14);holes=[];fx;weather;boom;chaseFrame=new Xe;cameraReady=!1;aim=new Zt;arm=new Zt;clearHeight=0;crowd=0;descent=0;impact=0;wheelHub=new Zt;basis=new Xe;rollAxis=new Xe;pitchAxis=new Xe;groundPose=new Xe;load=0;windPhase=0;followY=0;followX=0;orbit=0;lastEvent=0;combo=0;rushView=0;pulse=0;turbo=!1;bank=0;landing=0;airborne=!1;wire;focus=-1;ringIndex=0;pulses=[];icons=[];temp=new We;constructor(t,e,i){this.d=t,t.reset();const s=this.tr=ks(e.cfg.mode===3?10:e.cfg.track),r=t.scene;if(this.tyres=new $2(r),t.quality>0)for(let a=0;a<(t.quality>=2?3:1);a++){const c=new A1(4844287,0,a===1?19:10,1.65);this.lamps.push(c),r.add(c)}this.wake=new X2(r),this.world=_y(r,s),this.dynamic=yy(r,s,e.cfg.mode,e.cfg.weapons,Bs(e.cfg.mode,e.people.length)),this.boom=new RM(r);const o=new Lc(1,.026,6,40);for(let a=0;a<12;a++){const c=new ve(o,new $i({transparent:!0,opacity:.85,depthWrite:!1,blending:uc}));c.visible=!1,r.add(c),this.pulses.push({o:c,age:1,radius:0})}if(e.cfg.weapons||e.cfg.mode===3)for(const a of[1,4,9,11,13,16,17,18,26,27])this.ammo.set(a,new Sy(r,a));this.wire=new Y2(r),this.racers=e.people.map((a,c)=>LM(r,a,c===i)),this.fx=new _i(new ji,new $i({color:16777215}),420),this.fx.frustumCulled=!1,this.fx.instanceMatrix.setUsage($o),this.fx.setColorAt(0,this.tint),r.add(this.fx),[0,3,6,8].includes(s.id)&&(this.weather=new _i(new ji,xt(s.id===3?16755920:s.id===6?jt:8900331),360),this.weather.frustumCulled=!1,r.add(this.weather))}add(t,e,i,s,r=.53,o=!1,a){if(this.effects.length>=[80,166,286,415][this.d.quality])return;const c=this.spare.pop();c?(c.p=t,c.v=e,c.c=i,c.size=s,c.t=c.max=r,c.trail=o,c.alignment=a,this.effects.push(c)):this.effects.push({p:t,v:e,c:i,size:s,t:r,max:r,trail:o,alignment:a})}burst(t,e){const i=t.k>=100?t.k-100:t.k<=12?t.k:0,s=i?this.tint.set(br[i]).getHex():t.k===35?Ie:t.k===34?16746200:xe,r=this.tr.pos(t.s,t.x,t.y+1,t.branch),o=this.tr.id===10?Wd:this.tr.frame(t.s).q;if(t.k===32){const c=e[t.a],l=this.tr.pos(c.s,c.x,c.y+1.35,c.branch),h=new Zt(0,0,1);let f=l;for(let u=1;u<=9;u++){const m=l.clone().lerp(r,u/9);u<9&&m.add(new Zt(.33*Math.sin(u*3),u%2?.37:-.37,.28*Math.cos(u)));const v=m.clone().sub(f);this.add(f.clone().lerp(m,.5),new Zt(0,0,0),u%2?11141119:16774228,v.length()+.085,.18,!0,new Xe().setFromUnitVectors(h,v.normalize())),f=m}}const a=t.k===1||t.k===20||t.k===15;if(a&&this.lamps[1]&&(this.lamps[1].position.copy(r),this.lamps[1].color.setHex(16746027),this.flash=58),this.tyres.burst(r,o,a?1:0,a?31:8,a?16757304:s),i||[20,24,30,31,32,34,35,36,37].includes(t.k)){const c=this.pulses[this.ringIndex++%this.pulses.length],l=c.o;c.age=0,c.radius=t.k===6?40:t.k===5?24:t.k===7?18:i===15?26:5.7,l.userData.kind=i,l.material.color.setHex(s),l.visible=!0,l.quaternion.identity(),l.position.copy(r),this.tr.id!==10&&l.quaternion.copy(this.tr.at(t.s).q),l.rotateX(Math.PI*.5)}}particles(t,e){const i=this.temp,s=this.fx;for(const a of this.pulses){if(!a.o.visible)continue;if(a.age+=e*1.63,a.age>=1){a.o.visible=!1;continue}const c=a.o.userData.kind;a.o.scale.setScalar(.6+a.radius*Math.sqrt(c===15?1-a.age:a.age)),c>12&&(a.o.rotateX(e*(c%5)*1.6),a.o.rotateY(e*(c%3)*1.45),a.o.scale.y*=.82+.17*Math.sin(a.age*(c+2))),a.o.material.opacity=1-a.age}let r=0;for(const a of this.effects)a.t>0?this.effects[r++]=a:this.spare.push(a);this.effects.length=r;let o=0;for(const a of this.effects)a.t-=e,a.trail||(a.p.addScaledVector(a.v,e),a.v.y-=e*16),i.position.copy(a.p),i.quaternion.identity(),a.trail?(a.alignment?i.quaternion.copy(a.alignment):i.rotation.y=a.v.x,a.c===4540250?i.scale.set(.225*rt(a.t*7,0,1),.012,a.size):i.scale.set(.14*rt(a.t*9,0,1),.14*rt(a.t*9,0,1),a.size)):(i.quaternion.identity(),i.scale.setScalar(Math.max(.01,a.t/a.max)*a.size)),i.updateMatrix(),s.setMatrixAt(o,i.matrix),s.setColorAt(o++,this.tint.setHex(a.c));if(s.count=o,o&&(s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0)),this.weather){const a=[0,8].includes(this.tr.id),c=[56,130,220,360][this.d.quality];this.weather.count=c;for(let l=0;l<c;l++){const h=a?.023:.126;i.position.copy(this.d.camera.position).add(this.weatherOffset.set(Math.sin(l*42)*27,Dt(l*1.82-t*(a?24:4),24)-10,Math.cos(l*99)*27)),i.scale.set(h,a?.96:h*.63,h),i.rotation.set(0,l+t,.15),i.updateMatrix(),this.weather.setMatrixAt(l,i.matrix)}this.weather.instanceMatrix.needsUpdate=!0}}render(t,e,i,s,r,o){const{d:a,tr:c,world:l}=this,{camera:h}=a,f=c.id===10,u=e[i];if(!u)return;let m=i;if((u.out||u.finished)&&t.phase==="race"&&r-(u.out||u.finished)>2){let G=e.findIndex(U=>!U.finished&&!U.out&&U.place===e.filter(O=>O.finished).length+1);G>=0&&(m=G)}const v=!this.cameraReady||m!==this.focus;if(v){for(const G of this.racers)G.recoil.reset();for(const G of this.clashes)G.age=1}for(const G of s.events)G.id>this.lastEvent&&G.k===25&&(this.racers[G.a]?.recoil.load(G,G.a),this.racers[G.b]?.recoil.load(G,G.b));for(let G=0;G<e.length;G++){const U=this.racers[G];e[G].fall||e[G].out||e[G].finished||Math.abs(U.lastStation-e[G].s)>Math.max(8,o*165)?U.recoil.reset():U.recoil.advance(o);const O=e[G],j=U.recoil,st=j.x*Math.cos(O.heading)-j.z*Math.sin(O.heading),pt=j.z*Math.cos(O.heading)+j.x*Math.sin(O.heading);this.bodyAngle[G]=rt(st*.139,-.159,.159);const Nt=Math.abs(O.roll-O.camber-rt(st*.115,-.135,.135)),fe=Math.abs(O.pitch-O.axle+pt*.104);this.bodyLean[G]=.019+Math.min(.178,1.02*Math.max(fe,Nt))}e=this.painted.display(e,c,r,m,this.bodyAngle,this.bodyLean);const x=e[m],g=G=>v?1:1-Math.exp(-G*o),p=x.heading+x.beta*.68,d=gd(c,x,r,p),_=rt(x.v/Tn,0,1),y=De(c.id,Dt(x.s,c.L)/c.L,c.L,x.branch);if(y>0&&!x.air){const G=this.basis.copy(c.frame(x.s).q).multiply(this.rollAxis.setFromAxisAngle(ki,-p));d.slerp(G,.74)}this.chaseFrame.slerp(d,g(14+_*11));const M=this.chaseFrame;this.followY=Math.max(y,le(this.followY,Math.max(y,x.y),g(x.air?15:21))),this.followX=x.x;const b=c.pos(x.s,x.x,this.followY,x.branch,r),T=!!(x.boost||x.engine||x.towLock);T&&(!this.turbo||x.chain>this.combo)&&(this.pulse=1),this.combo=x.chain,this.turbo=T,this.pulse*=Math.exp(-o*4.4),this.rushView=le(this.rushView,T?1:0,g(T?11:5)),v&&(this.descent=this.landing=this.impact=this.clearHeight=0),!x.air&&this.airborne&&!x.fall&&(this.impact=.22*rt((this.descent-2)/18,0,1)),this.descent=x.air?Math.max(0,-x.vy):0,this.airborne=!!x.air,this.landing=le(this.landing,this.impact,g(24)),this.impact*=Math.exp(-o*12),this.load=le(this.load,rt(x.ax/51,-1,1),g(10)),this.windPhase+=o*(.24+_*.98+this.rushView*.25),this.bank=le(this.bank,x.slip*.087+x.roll*.12,g(6));const E=ki.clone().applyAxisAngle(Gd,this.bank).applyQuaternion(M),w=_,S=ln.smoothstep(w,.68,1),A=a.cam===1,R=a.cam===2,I=ln.smoothstep(-r,1.35,6.95),P=R?Math.PI:I*Math.PI*1.17;this.orbit=le(this.orbit,P,g(8));let D=0,z=0;if(!f&&!A&&!R&&!x.air&&!x.fall&&e.length>=5){const G=Math.cos(p),U=Math.sin(p);for(const O of e){if(O===x||O.out||O.finished||O.fall||Math.abs(O.y-x.y)>2)continue;const j=Dt(O.s-x.s+c.L/2,c.L)-c.L/2;if(Math.abs(j)>15||!zo(c,x,O))continue;const st=Oo(c,O,x),pt=1-ln.smoothstep(st*st+j*j,72,196);D+=pt;const Nt=-j*G-st*U;Nt>0&&(z=Math.max(z,pt*ln.smoothstep(Nt,0,2.7)*(1-ln.smoothstep(Math.abs(st*G-j*U),1.5,5))))}}const q=ln.smoothstep(D,2.6,6.3)*z;this.crowd=le(this.crowd,q,g(q>this.crowd?5.4:1.5));const k=this.crowd*(1-I),$=new Zt(-x.slip*1.18,(A?3.65:5.65+w*.65+S*.34-this.rushView*.2+x.wingOpen*1.14)+I*5.2+3.25*k,(R?10:A?6.18:8.75+w*2.32+S*.34)+I*4.8);if(!f&&!R&&!x.air&&!x.fall){const G=ki.clone().applyQuaternion(d),U=28+w*24,O=st=>c.pos(x.s+st*Math.cos(x.heading),this.followX,0,x.branch,r).sub(b).dot(G),j=2*O(U*.5)-O(U)-O(0);$.y+=(A?1.7:3.85)*ln.smoothstep(j,.35,5.5)}$.y-=this.landing,$.z+=this.pulse*.83+this.load*.43,this.arm.lerp($,g(9));const H=b.clone().add(this.arm.clone().applyAxisAngle(ki,this.orbit).applyQuaternion(M)),X=rt(x.omega*(.66+.36*w),-1.85,1.85),nt=new Zt(R?0:X,1.52-.76*k,R?0:-6.6-w*3.1-S*.56+2.45*k).applyQuaternion(M);nt.lerp(E.clone().multiplyScalar(1.38),ln.smoothstep(this.orbit,0,1.3)),this.aim.lerp(nt,g(14+_*12));const et=b.clone().add(this.aim),ht=this.racers[m].recoil;if(ht.x||ht.z||ht.compression){const G=this.contactOffset.set(-ht.x*(A?1.06:1.55),-.155*ht.compression,ht.z*.98);G.addScaledVector(Gd,-.23*ht.compression),f||G.applyQuaternion(c.frame(x.s).q),H.add(G),et.add(G)}l.update(r,H,a.quality),this.dynamic(r,s.cd,H);{v&&(this.boom.length=1/0,this.boom.lift=0);const G=c.pos(x.s,x.x,Math.max(x.y,y)+3.65,x.branch,r);!f&&!x.branch&&!x.fall&&(this.clearHeight=AM(c,x.s,H,0,this.clearHeight*Math.exp(-o*8))),this.boom.limit(G,H,E,o)}h.far=a.quality<2?375:525,l.sky.scale.setScalar(.49),h.position.copy(H),h.up.copy(E),h.lookAt(et),h.fov=le(h.fov,56+w*20+S*2.25+this.rushView*3.4+this.pulse*3.2+this.load*1.65,g(7)),h.updateProjectionMatrix(),h.updateMatrixWorld(),this.cameraReady=!0,this.focus=m,l.sky.position.copy(h.position),l.sun.target.position.copy(b),l.sun.position.copy(b).add(new Zt(-19,32,14)),this.lamps[0]&&(this.lamps[0].position.copy(b).add(new Zt(0,1.35,2.4).applyQuaternion(d)),this.lamps[0].intensity=12*this.rushView+this.pulse*8),this.lamps[1]&&(this.lamps[1].intensity=this.flash*=Math.exp(-o*8)),this.lamps[2]&&(this.lamps[2].intensity=0),this.icons.length=0;for(const[G,U]of e.entries()){const O=this.racers[G],{car:j,node:st,simple:pt,shield:Nt,shade:fe,flame:V,plume:yt}=O,Lt=f?Math.hypot(x.x-U.x,x.s-U.s):Math.abs(Dt(x.s-U.s+c.L/2,c.L)-c.L/2),Pt=Lt<205&&(!U.out||G===m)&&(!U.finished||G===m);if(st.visible=Pt,fe.visible=Pt&&!U.fall&&(f||!pi(c.id,Dt(U.s,c.L)/c.L)),!Pt)continue;const mt=gd(c,U,r),ae=De(c.id,Dt(U.s,c.L)/c.L,c.L,U.branch);if((Math.abs(O.lastStation-U.s)>Math.max(8,o*165)||U.fall)&&(O.slope=0),O.lastStation=U.s,U.air){if(O.slope!==0){O.airtime+=o;const J=O.slope*Math.exp(-O.airtime*10);Math.abs(J)<.001?O.slope=0:(this.rollAxis.setFromAxisAngle(ki,U.heading),mt.multiply(this.rollAxis).multiply(this.pitchAxis.setFromAxisAngle(CM,J)).multiply(this.rollAxis.invert()))}}else if(O.airtime=0,ae>.001){const J=this.basis.copy(c.frame(U.s).q).invert().multiply(mt).multiply(this.rollAxis.setFromAxisAngle(ki,U.heading));O.slope=rt(2*Math.atan(J.x/J.w),-.5,.5)}else O.slope=0;const ut=c.pos(U.s,U.x,(U.fall?U.y:Math.max(ae,U.y))+.035+U.support,U.branch,r);st.position.copy(ut),st.quaternion.copy(mt),st.rotateY(Math.PI),fe.position.copy(c.pos(U.s,U.x,ae+.069,U.branch,r)),fe.quaternion.copy(U.air&&!f?c.frame(U.s).q:mt);const Ht=Math.max(0,U.y-ae);fe.material.opacity=1-.78*ln.smoothstep(Ht,.05,12),fe.rotateX(-Math.PI/2);const me=H.distanceToSquared(ut),we=[23,42,66,106][a.quality]+(j.root.visible?4:0),F=G!==m&&me>we*we,C=G===m||me<([0,0,21,34][a.quality]+(O.lightWheels?3:0))**2;if(O.lightWheels!==C){O.lightWheels=C;for(const J of O.detail)J.castShadow=C}j.root.visible=!F,pt.visible=F,F&&pt.rotation.set(U.pitch-U.axle,U.spinAngle+U.stunt*$t,U.roll-U.camber,"YXZ"),Nt.visible=!!(U.shield||U.inv||U.freeze||U.phase||U.mirror||U.guardShot);const Z=U.mirror?19:U.guardShot?20:U.phase?21:0;if(Nt.scale.y=2.24*(1+(Z?.06*Math.sin(r*(Z-12)):0)),Nt.material.opacity=Z?.14+.08*Math.sin(r*5+G):.18,Nt.material.color.set(U.freeze?11329279:U.inv?xe:Z?br[Z]:Ie),!F){const J=U.stunt*U.stunt*(3-2*U.stunt),lt=U.spinAngle+J*$t,it=O.recoil,zt=it.x*Math.cos(U.heading)-it.z*Math.sin(U.heading),Mt=it.z*Math.cos(U.heading)+it.x*Math.sin(U.heading);j.rig.rotation.set(U.pitch-U.axle+Mt*.104,lt-this.bodyAngle[G],U.roll-U.camber-rt(zt*.115,-.135,.135),"YXZ");const Bt=this.contactOffset.set(0,.84,0).applyQuaternion(j.rig.quaternion);j.rig.position.set(-Bt.x,.84-Bt.y+U.compression-.123*it.compression,-Bt.z);const It=1-Math.exp(-o*13);j.steering.rotation.z=le(j.steering.rotation.z,rt(U.wheel*3.2,-1.12,1.12),It),j.body.rotation.x=le(j.body.rotation.x,rt(-U.ax*.002,-.1,.11)+U.compression*.4+it.compression*.165+(U.hit?.1:0),It),j.body.rotation.z=le(j.body.rotation.z,rt(U.slip*.135+U.steer*.062+U.roll*.31-zt*.31,-.39,.39),It),j.body.position.y=le(j.body.position.y,.92+(U.finished&&U.place===1?Math.abs(Math.sin(r*5))*.5:rt(Ht*.036+U.compression*.52-it.compression*.052,-.09,.16)),It);const gt=Math.max(Math.sin(J*Math.PI),U.celebration,U.perfect),Tt=rt(U.hit*4+it.compression*.83,0,1);j.expression(r,Tt,gt),j.gripWheel(Math.sin(J*Math.PI)*.82,Math.sin(r*9)),j.head.rotation.x=le(j.head.rotation.x,U.out||U.finished&&U.place>3?.47:Math.sin(r*6)*.025-U.pitch*.6+Tt*.35+it.compression*.19-gt*.14,It),j.head.rotation.y=le(j.head.rotation.y,-U.steer*.19-U.omega*.09+Math.sin(U.celebration*Math.PI)*(G%2?.54:-.54),It),j.head.rotation.z=le(j.head.rotation.z,-U.roll*.5+zt*.253+Math.sin(r*5)*.032,It);const Gt=U.wingOpen*U.wingOpen*(3-2*U.wingOpen);j.wing.visible=Gt>.001,j.wing.scale.set(Math.max(.01,Gt),.35+.65*Gt,.12+.88*Gt),j.wing.rotation.x=(1-Gt)*1.13+Gt*(U.pitch*.23+.018*Math.sin(r*7)),j.wing.rotation.z=le(j.wing.rotation.z,Gt*U.steer*.16,It);for(const[W,ct]of j.wheels.entries()){const _t=ct.userData.radius,Et=this.wheelHub.set(ct.position.x,0,ct.position.z).applyQuaternion(j.rig.quaternion),ft=ct.position.z*Math.tan(U.axle)-ct.position.x*Math.tan(U.camber)-Math.sign(ct.position.x*ct.position.z)*U.twist,at=rt(1-(U.y-ae)*4,0,1),Ft=(_t+ft-Et.y-j.rig.position.y)/Math.max(.8,Math.cos(j.rig.rotation.x)*Math.cos(j.rig.rotation.z)),ie=le(_t-.095,rt(Ft,_t-.32,_t+.33),at);ct.position.y=le(ct.position.y,ie,1-Math.exp(-o*38)),j.springs[W]&&(j.springs[W].scale.y=rt(.97-ct.position.y,.13,.77)),ct.rotation.order="YXZ";const Te=ct.position.x,pe=W%2?Math.atan2(Vh*Math.sin(U.wheel),Vh*Math.cos(U.wheel)+Te*Math.sin(U.wheel)):0;ct.rotation.y=-pe;const li=U.v*Math.cos(U.beta)+Te*U.omega,Yn=U.v*Math.sin(U.beta)+ct.position.z*U.omega,Ko=li*Math.cos(pe)+Yn*Math.sin(pe);ct.rotation.x=Dt(ct.rotation.x+o*Ko/_t,$t)}const Ot=!U.fall&&!U.finished&&(U.boost||U.engine||U.towLock);yt.thrust=le(yt.thrust,Ot?1:0,1-Math.exp(-o*(Ot?22:14))),V.visible=yt.thrust>.035,V.scale.z=yt.thrust*(.8+rt(U.v/Tn,0,1)*.52+.08*U.chain+.055*Math.sin(r*35+G)),V.scale.y=.5+.5*yt.thrust;const wt=!U.air&&!U.fall&&!U.wing&&U.y<=ae+.08&&!U.finished,ne=this.groundPose.copy(st.quaternion).multiply(j.rig.quaternion);if(G===m&&this.wake.update(U,ut,ne,yt.thrust,o,v),r>0&&this.tyres.emit(yt,U,o,(G===m?1:.32)*[.52,.74,.9,1][a.quality],ut,mt,ne,wt,Uc(c.id,Dt(U.s,c.L)/c.L)==="water"||c.id===0),wt&&U.drift&&Math.abs(U.slip)>.37&&U.v>12&&!f&&r>0)for(let W=0;W<2;W++){const ct=j.wheels[W*2].position.clone();ct.y-=j.wheels[W*2].userData.radius;const _t=ct.applyQuaternion(ne).add(ut).add(this.contactOffset.copy(j.rig.position).applyQuaternion(st.quaternion)).addScaledVector(ki.clone().applyQuaternion(mt),.065+U.compression),Et=yt.last[W],ft=Et?Et.distanceTo(_t):0;if(!(Et&&ft<.45)){if(Et&&ft<5){const at=Et.clone().sub(_t).applyQuaternion(mt.clone().invert()),Ft=mt.clone().multiply(new Xe().setFromUnitVectors(new Zt(0,0,1),at.normalize()));this.add(Et.clone().lerp(_t,.5),new Zt,4540250,ft+.025,.44,!0,Ft)}yt.last[W]=_t}}else yt.last.fill(null)}if(G!==m&&Lt<62&&!U.fall){const J=ut.clone().addScaledVector(ki.clone().applyQuaternion(mt),3.7).project(h);J.z<1&&J.z>0&&Math.abs(J.x)<1&&this.icons.push({id:G,x:(J.x+1)*.5,y:(1-J.y)*.5})}}for(const G of s.events)if(G.id>this.lastEvent)if(this.lastEvent=G.id,G.k!==25)this.burst(G,e);else{const U=this.racers[G.a]?.node,O=this.racers[G.b]?.node;if(!U?.visible||!O?.visible||U.position.distanceToSquared(H)>55**2)continue;const j=m===G.a||m===G.b,st=this.clashes[j?this.nextClash++%2:2+G.id%4];st.age=0,st.a=G.a,st.b=G.b,st.power=(G.kick?rt(Math.hypot(...G.kick)/285,.15,1):.55)*(j?1:.56)}for(const G of this.clashes){if(G.age>=.21)continue;const U=this.racers[G.a].node,O=this.racers[G.b].node;if(!U.visible||!O.visible||U.position.distanceToSquared(O.position)>15**2){G.age=1;continue}const j=G.a===m||G.b===m,st=G.b===m?O:U,pt=st===U?O:U,Nt=this.sparkPoint.copy(pt.position).sub(st.position);j&&Nt.clampLength(0,3.8),Nt.multiplyScalar(.5).add(st.position),Nt.addScaledVector(E,1.04+G.age*5.45),this.tyres.clash(Nt,h,G.age/.21,G.power,G.a===m||G.b===m),G.age+=o}for(const G of this.ammo.values())G.count=0;s.shots.length&&this.shotFrustum.setFromProjectionMatrix(this.viewProjection.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse));for(const G of s.shots){const U=this.ammo.get(G.k);if(!U)continue;const O=this.shotFrame;if(c.pos(G.s,G.x,G.y+(G.k===4?.07:1),G.branch,r,O.position),this.shotBounds.center.copy(O.position),this.shotBounds.radius=G.k===18?G.windup?40:12:G.k===26||G.k===27||G.k===9?7:5,!!this.shotFrustum.intersectsSphere(this.shotBounds)){if(O.scale.set(1,1,1),O.quaternion.copy(f?Wd:c.frame(G.s).q),G.k===16||G.k===18)O.rotateY(-(G.heading||0)),G.windup&&(O.scale.set(.55,.55,2.65),O.translateZ(-30.4)),this.tyres.stamp(O.position,this.tint.set(br[G.k]).getHex(),1.45,1.45,0,.85);else if(G.k===1){O.rotateY(-(G.heading||0));const j=this.exhaust.set(0,0,1.35).applyQuaternion(O.quaternion).add(O.position);this.tyres.stamp(j,3923967,2.8,2.8,0,.94),Math.random()<o*45&&this.tyres.burst(j,O.quaternion,0,2,Ie),this.lamps[2]&&!this.lamps[2].intensity&&(this.lamps[2].position.copy(j),this.lamps[2].intensity=18)}else{if(!f&&G.y>0){const j=De(c.id,Dt(G.s,c.L)/c.L,c.L,G.branch);if(j>0&&G.y<=j+.1){const st=De(c.id,Dt(G.s-.1,c.L)/c.L,c.L,G.branch);O.rotateX(Math.atan((j-st)*10))}}G.k===17&&O.rotateZ(1.57),O.rotateY(r*(G.k===9?.47:G.k===17?19:G.k===13?-24:G.k===26?-1.35:G.k===27?1.92:2.5)),G.k===9&&O.scale.setScalar(.9+.12*Math.cos(r*2.7)),(G.k===11||G.k===26||G.k===27)&&(O.scale.y=1+.088*Math.sin(r*(G.k-4))),G.k===4&&(O.scale.x=1+.16*Math.cos(r*2.15)),(G.k===13||G.k===17)&&this.tyres.stamp(O.position,this.tint.set(br[G.k]).getHex(),2,2,0,.78)}O.updateMatrix(),U.write(O.matrix)}}for(const G of this.ammo.values())G.flush();for(const G of this.holes)G.visible=!1;for(const[G,U]of s.holes.entries()){if(!this.holes[G]){const j=St(a.scene);B(j,2299954,0,.082,0,5.95,.072,7.99);for(let st of[-1,1])B(j,xt(Wn),0,.136,0,.187,.041,8).rotation.y=st*.514;this.holes[G]=_e(j)}const O=this.holes[G];O.visible=!0,O.position.copy(c.pos(U.s,U.x)),O.quaternion.copy(c.at(U.s).q),O.scale.x=U.until-r>3.1?.86:1}if(c.id===5&&!Bs(t.cfg.mode,t.people.length))for(const G of c.features){if(G.kind!=="hazard")continue;const U=Gs(5,G,r);Math.abs(Dt(x.s,c.L)-U.s)>80||(U.x<-11&&this.add(c.pos(U.s,-18,2),new Zt(2,.3,0),xe,1.33,.12),this.add(c.pos(U.s,U.x-2,U.y+.92),new Zt(0,.9,0),12108758,.56,.45))}this.particles(r,o),this.tyres.airflow(h,this.windPhase,S,a.quality),this.tyres.draw(o),this.wire.update(c.id,e,m,r,a.debug,Bs(t.cfg.mode,t.people.length)),a.pass.draw(a.renderer,a.scene,h,rt((x.v-21)/(Tn-21)+this.rushView*.17,0,1),this.pulse,this.windPhase,a.blur*.61,R?0:x.yaw,a.quality)}}function DM(n,t,e,i){return i?n-t:Dt(n-t+e/2,e)-e/2}Array.from({length:Vs.length-1},(n,t)=>t+1);const cp=n=>n===1||n===13||n===16||n===17||n===18,lp=(n,t=!1)=>n===18?392:n===17?149:n===13?171:n===16?198:t?108:184,UM=["s","x","y","v","dx","ds","wheel","omega","beta","kickX","kickS","steer","vy","charge","ax","slip","yaw","pitch","roll","compression","wingOpen","spinAngle","axle","camber","support","twist"];function Ls(n,t){return n.finished||n.out||n.fall?0:t.id===10?n.kickS+n.v*Math.cos(n.heading):D2(n)}function qd(n,t,e){n.fall||t.id===10||(Wh(n,t,e),n.y=Math.max(n.y,De(t.id,Dt(n.s,t.L)/t.L,t.L,n.branch)))}function $d(n,t,e,i){if(n.fallCount!==t.fallCount||n.fall&&!t.fall||n.warp!==t.warp)return{...t};const s={...t};for(const r of UM)s[r]=le(n[r],t[r],e);if(s.heading=n.heading+(Dt(t.heading-n.heading+Math.PI,$t)-Math.PI)*e,n.branch!==t.branch){const r=En(Dt(s.s,i.L)/i.L),o=e<.5?n.branch:t.branch;s.branch=o===r?o:0,s.x=le(ni(i,n),ni(i,t),e)-(s.branch?rn(i.id,Dt(s.s,i.L)/i.L,s.branch):0)}return s.stunt=le(n.stunt,t.stunt||+(n.stunt>.5),e)%1,s.fall||(s.y=Math.max(s.y,De(i.id,Dt(s.s,i.L)/i.L,i.L,s.branch))),s}class NM{ws;token=sessionStorage.virageToken||"";id="";ping=0;skew=0;online=!1;retry=0;room;links=[];change;frames=[];history=[];pendingSignals=[];separation;bumpPreview;signalId=0;shotPoses=[];previousShots=new Map;seq=0;me=-1;own;headingError=0;preview;previewKey=-1;previewTurn=0;clock=0;rendered;remote=[];fixed=0;acc=0;lastPing=0;constructor(t){this.change=t,this.open(),setInterval(()=>{if(this.online){if(performance.now()-this.lastPing>9500){this.ws&&(this.ws.onclose=null,this.ws.onmessage=null,this.ws.close()),this.online=!1,this.change("net"),this.open();return}this.send({type:"ping",t:performance.now()})}},2e3)}open(){const t=this.ws=new WebSocket((location.protocol==="https:"?"wss://":"ws://")+location.host+"/play");t.onopen=()=>{this.online=!0,this.retry=0,this.lastPing=performance.now(),this.token&&this.send({type:"resume",token:this.token}),this.send({type:"ping",t:performance.now()}),this.change("net")},t.onclose=()=>{this.online=!1,this.change("net"),setTimeout(()=>this.open(),Math.min(4500,500*1.52**this.retry++))},t.onmessage=e=>{const i=JSON.parse(e.data);switch(this.lastPing=performance.now(),i.type){case"local":this.links=i.links;break;case"pong":this.ping=Math.round(performance.now()-i.t),this.skew=i.now-Date.now()+this.ping/2,this.change("net");break;case"welcome":this.token=sessionStorage.virageToken=i.token,this.id=i.id,this.reset();break;case"bye":this.forget(),this.change("left",i.reason);break;case"error":this.change("error",i.message);break;case"room":{const s=this.room;this.room=i.data,this.me=i.data.people.findIndex(r=>r.id===this.id),(!s||s.serial!==i.data.serial||s.code!==i.data.code)&&this.reset(),this.change("room");break}case"state":i.serial===this.room?.serial&&this.me>=0&&this.receive(i);break}}}reset(){this.pendingSignals=[],this.signalId=0,this.shotPoses=[],this.previousShots=new Map,this.headingError=0,this.frames=[],this.history=[],this.seq=0,this.own=this.preview=this.rendered=void 0,this.clock=0,this.remote=[],this.acc=0}forget(){this.room=void 0,this.id="",this.token="",delete sessionStorage.virageToken,this.reset()}send(t){return this.ws?.readyState===WebSocket.OPEN?(this.ws.send(JSON.stringify(t)),!0):!1}get recent(){return this.frames[this.frames.length-1]}receive(t){const e=this.room,i=this.me;if(this.recent&&t.tick<=this.recent.tick)return;if(t.events)for(const l of t.events)l.id>this.signalId&&(this.pendingSignals.push(l),this.signalId=l.id);if(this.pendingSignals.length>128&&this.pendingSignals.splice(0,this.pendingSignals.length-128),this.previousShots.clear(),this.recent?.shots)for(const l of this.recent.shots)l.uid!==void 0&&this.previousShots.set(l.uid,l);t.recv=performance.now(),t.all=t.c.map(L2),this.frames.push(t),this.frames.length>10&&this.frames.shift();const s={...t.all[i]},r=t.acks[i];this.history=this.history.filter(l=>l.n>r).slice(-24);const o=ks(e.cfg.mode===3?10:e.cfg.track);let a=t.tick;this.previewKey=-1;for(const l of this.history)++a>=420&&nc(s,l.u,o,(a-420)*bn,e.cfg.mode);(this.frames.length===1||Math.abs(t.tick-this.clock)>30)&&(this.clock=t.tick);const c=this.own;if(c&&c.warp===s.warp&&c.fallCount===s.fallCount&&c.branch===s.branch){const l=Dt(c.heading-s.heading+Math.PI,$t)-Math.PI;this.headingError=rt(this.headingError+l,-.22,.22)}else this.headingError=0;this.own=s,this.fixed=a}advance(t,e,i){const s=this.room,r=this.own;if(!this.recent||!s||!r)return;const o=ks(s.cfg.mode===3?10:s.cfg.track);this.acc+=rt(t,0,.25);const a=this.seq;for(;this.acc+1e-10>=bn;){this.acc=Math.max(0,this.acc-bn);const l=e(i-(this.acc+bn)*1e3);this.fixed++,this.fixed>=420&&nc(r,l,o,(this.fixed-420)*bn,s.cfg.mode),this.history.push({u:l,n:++this.seq,tick:this.fixed}),this.history.length>36&&this.history.shift()}const c=this.seq-a;if(c&&(this.previewKey=-1,this.online)){const l=this.history[this.history.length-1].u;this.send({type:"input",serial:s.serial,seq:this.seq,...l,each:!0,steps:c>1?this.history.slice(-c).map(h=>h.u):void 0})}}simulate(t,e){return this.advance(t,()=>e,performance.now()),this.view(t,e)}present(t,e,i,s){if(!this.pendingSignals.length&&!t.shots?.length&&!t.events?.length)return t;const r=this.pendingSignals;if(r.length)for(this.pendingSignals=[];r.length&&(r[0].tick??t.tick)<t.tick-21;)r.shift();if(!t.shots?.length)return{...t,events:r};const o=this.shotPoses,a=this.frames[this.frames.length-2],c=rt((s-t.tick)*bn,0,.066),l=e.id===10;for(let h=0;h<t.shots.length;h++){const f=t.shots[h],u=o[h]??(o[h]={...f});if(u.heading=u.windup=u.bounced=u.hitMask=void 0,Object.assign(u,f),u.windup){const x=i[u.owner];x&&(u.s=x.s,u.x=x.x,u.y=x.y,u.branch=x.branch);continue}if(!cp(u.k))continue;const m=u.uid===void 0?void 0:this.previousShots.get(u.uid),v=m&&!m.windup&&m.owner===u.owner&&m.k===u.k&&m.branch===u.branch&&m.bounced===u.bounced;if(s<t.tick&&v&&a){const x=rt((s-a.tick)/(t.tick-a.tick),0,1);u.s=le(m.s,u.s,x),u.x=le(m.x,u.x,x),u.y=le(m.y,u.y,x);const g=m.heading??0;u.heading=g+(Dt((u.heading??0)-g+Math.PI,$t)-Math.PI)*x}else if(c>0){const x=lp(u.k,l)*Math.min(u.life,c),g=u.heading??0;if(u.s+=Math.cos(g)*x,u.x+=Math.sin(g)*x,v&&a&&(u.y+=(f.y-m.y)*c/((t.tick-a.tick)*bn)),l){const p=Math.hypot(u.x,u.s);p>62&&(u.s*=62/p,u.x*=62/p)}else{const p=Dt(u.s,e.L)/e.L;if(u.branch&&En(p)!==u.branch&&(u.x=ni(e,u),u.branch=0),u.k!==1){const d=Hs(e.id,p,u.branch,(s-420)*bn);u.x=rt(u.x,d.center-d.half,d.center+d.half)}}}l||(u.y=Math.max(u.y,De(e.id,Dt(u.s,e.L)/e.L,e.L,u.branch)))}return o.length=t.shots.length,{...t,shots:o,events:r}}view(t,e){const i=this.recent,s=this.room,r=this.own;if(!i||!s||!r)return;const o=ks(s.cfg.mode===3?10:s.cfg.track);let a=r;this.acc>1e-8&&this.fixed>=420&&((!this.preview||this.previewKey!==e.key||this.previewTurn!==e.turn)&&(this.preview=Object.assign(this.preview??{},r),nc(this.preview,e,o,(this.fixed+1-420)*bn,s.cfg.mode),this.previewKey=e.key,this.previewTurn=e.turn),a=this.preview);const c=$d(r,a,this.acc/bn,o);this.headingError*=Math.exp(-t*16),c.heading+=this.headingError;const l=this.rendered;if(l&&l.fallCount===c.fallCount&&!(l.fall&&!c.fall)&&l.warp===c.warp){const A=1-Math.exp(-t*12),R=(Ls(l,o)+Ls(c,o))*.5,I=l.s+R*t,P=c.branch===l.branch,D=(P?l.x:ni(o,l))+((l.dx+c.dx)*.5+(o.id===10?l.kickX:0))*t;{for(const[q,k]of[["roll",1.8],["pitch",3.3],["steer",23],["slip",13],["yaw",5],["wingOpen",10],["spinAngle",10]])c[q]=l[q]+rt(c[q]-l[q],-k*t,k*t);c.heading=l.heading+rt(Dt(c.heading-l.heading+Math.PI,$t)-Math.PI,-t*6,t*6),c.s=I+rt((c.s-I)*A,-t*11,t*11);const z=P?c.x:ni(o,c);if(c.branch!==l.branch){const q=En(Dt(c.s,o.L)/o.L);c.branch!==q&&(c.branch=0)}if(c.x=D+rt((z-D)*A,-t*12,t*12)-(!P&&c.branch?rn(o.id,Dt(c.s,o.L)/o.L,c.branch):0),!c.fall){const q=De(o.id,Dt(c.s,o.L)/o.L,o.L,c.branch),k=c.air?c.y:q;c.y=Math.max(q,l.y+rt(k-l.y,-t*38,t*29))}}}this.rendered=c;const h=i.tick+rt((performance.now()-i.recv)*.06,0,9),f=this.clock;this.clock=Math.min(i.tick+6,this.clock+t*60*rt(1+(h-this.clock-t*60)*.035,.85,1.15));const u=this.clock,m=u-6,v=(u-420)*bn;qd(c,o,v);const x=rt((u-f)*bn,0,t*1.15);let g=this.frames[0],p=i;for(const A of this.frames)if(A.tick<=m)g=A;else{p=A;break}const d=rt((m-g.tick)/Math.max(1,p.tick-g.tick),0,1),_=i.all[this.me],y=Ls(_,o),M=_.dx+(o.id===10?_.kickX:0),b=y*y+M*M,T=b>144&&_.warp===c.warp?rt(((c.s-_.s)*y+Oo(o,c,_)*M)/b,0,.2):rt((u-i.tick)*bn,0,.066),E=l,w=p.all.map((A,R)=>{if(R===this.me)return c;const I=g.all[R],P=I?$d(I,A,d,o):{...A},D=i.all[R],z=o.id===10?D.s-_.s:Dt(D.s-_.s+o.L/2,o.L)-o.L/2;let q=0;if(Math.abs(z)<56&&!D.fall&&!D.finished&&!D.out&&D.fallCount===P.fallCount&&D.warp===P.warp){const $=Math.hypot(z,Oo(o,D,_)),H=rt((56-$)/39,0,1),X=H*H*(3-2*H),nt=T,et=Ls(D,o);if(c.warp===_.warp&&!c.fall&&!c.finished&&!c.out&&zo(o,D,_)&&Math.abs(D.y-_.y)<1.9&&Math.abs(c.s-_.s)<24&&o.id!==10){const yt=rt((10-$)/6,0,1);q=yt*yt*(3-2*yt)*rt((24-Math.abs(c.s-_.s))/6,0,1)*rt((62-Math.abs(et-y))/24,0,1)}const ht=et-y,G=c.s-_.s,U=D.s+G+ht*Math.min(nt,z*ht<0?0:.04),O=le(D.s+et*nt,U,q);let j=D.x+(D.dx+(o.id===10?D.kickX:0))*nt,st=D.dx;if(o.id!==10&&D.bump&&nt>0&&(D.kickX||D.scrubX)){const yt=this.bumpPreview??(this.bumpPreview={x:0,dx:0});E2(D,nt,yt),j=yt.x,st=yt.dx}const pt=le(P.s,O,X),Nt=X>.5?D.branch:P.branch,fe=Dt(pt,o.L)/o.L,V=Nt&&En(fe)===Nt?Nt:0;if(!D.branch&&!P.branch)P.x=le(P.x,j,X);else{const yt=j+(D.branch?rn(o.id,Dt(O,o.L)/o.L,D.branch):0);P.x=le(ni(o,P),yt,X)-(V?rn(o.id,fe,V):0)}P.branch=V,P.s=pt,P.y=le(P.y,D.y+D.vy*nt,X),P.dx=le(P.dx,st,X),P.ds=le(P.ds,D.ds,X),P.kickX=le(P.kickX,D.kickX,X),P.kickS=le(P.kickS,D.kickS,X)}const k=this.remote[R];if(k&&zo(o,k,P)&&k.fallCount===P.fallCount&&!P.fall&&!k.fall&&k.warp===P.warp){let $=k.s+Ls(k,o)*x;if(q&&E&&!E.fall&&E.warp===c.warp){const O=Ls(k,o)-Ls(E,o),j=O*z>0;$=le($,k.s+(c.s-E.s)+(j?O*t:0),q)}const H=1-Math.exp(-t*17);Math.abs(P.s-k.s)<12&&o.id!==10&&(P.s=k.s+rt(P.s-k.s,-117*t,117*t));const X=k.branch,nt=P.branch,et=ni(o,P);P.s=$+rt((P.s-$)*H,-t*12,t*12);const ht=Dt(P.s,o.L)/o.L,G=nt&&En(ht)===nt?rn(o.id,ht,nt):0;G||(P.branch=0);const U=k.x+x*(k.dx+(o.id===10?k.kickX:0));if(X===P.branch&&nt===P.branch)P.x=U+rt((P.x-U)*H,-t*12,t*12);else{const O=U+(X?rn(o.id,ht,X):0);P.x=O+rt((et-O)*H,-t*12,t*12)-G}P.y=k.y+rt(P.y-k.y,-t*38,t*29),P.y=Math.max(P.y,De(o.id,Dt(P.s,o.L)/o.L,o.L,P.branch))}return qd(P,o,v),this.remote[R]=P,P}),S=(this.separation??=new q0).display(w,o,v,this.me);this.rendered=S[this.me];for(let A=0;A<S.length;A++)A!==this.me&&(this.remote[A]=S[A]);return{all:S,own:S[this.me],t:v,snap:this.present(i,o,S,u)}}}const Vc=(n,t,e=!1)=>`<section class="panel stack ${e?"wide":""}"><div class="row heading between"><h1>${n}</h1>${Ze("close","Закрыть","close")}</div>${t}</section>`,Lo=(n,t,e)=>`<button class="toggle fill ${e?"yes":""}" data-a="${n}" aria-pressed="${e}">${t}</button>`,Tc=(n,t,e,i)=>`<label>${t}<select data-option="${n}">${e.map((s,r)=>`<option value="${r}" ${i===r?"selected":""}>${s}</option>`).join("")}</select></label>`;function jd(n,t,e){return`<div class="row fill between"><span>${t}</span>${Ze(n+"-","Уменьшить","minus","small")}<b>${e}</b>${Ze(n+"+","Увеличить","plus","small")}</div>`}const hp=(n,t,e="back")=>`<div class="page"><div class="wrap"><div class="heading row">${Ze(e,"Назад","back")}<h1>${n}</h1></div>${t}</div></div>`,up=n=>'<div class="number">'+String(n+1).padStart(2,"0")+"</div>";function FM(n){return`<div class="wash"></div><div class="front">${z2}<div class="stack menu">
 ${ue("create","Создать комнату","primary","play","right")}
 ${ue("join","Войти по коду","white","users","right")}
 <div class="row">${ue("garage","Гараж","glass","garage")}${ue("settings","Настройки","glass","gear")}</div>
 </div></div><div class="row homebar">${ue("help","Как играть","","help")}<i class="sep"></i>${ue("keys","Управление","","pad")}</div>
 <div class="selectcar row">${Ze("pilot-","Предыдущий пилот","left")}<button class="nameplate" data-a="garage">${up(n.pilot)}<div><strong>${qr[n.pilot][0]}</strong><small>${fs[n.car][0]}</small></div>${qs("edit")}</button>${Ze("pilot+","Следующий пилот","right")}</div>`}function BM(n){const[t,e,i]=fs[n.car];return`<div class="wash"></div><div class="garage panel stack">
 <div class="row heading">${Ze("back","Назад","back")}<h1>Гараж</h1></div>
 ${["pilot","car"].map((s,r)=>`<div class="row choice between">${Ze(s+"-","Назад","left")}<div><small>${r?["Лёгкий","Сбалансированный","Тяжёлый"][e]+" карт":"Пилот"} · ${r?n.car+1:n.pilot+1} / ${r?14:16}</small><h2>${r?t:qr[n.pilot][0]}</h2></div>${Ze(s+"+","Дальше","right")}</div>`).join("")}
 <div class="row between">${Xo.map((s,r)=>`<button title="${["Апельсин","Солнце","Мята","Лазурь","Лаванда","Фуксия","Лайм","Жемчуг","Графит","Вишня"][r]}" class="swatch ${r===n.color?"picked":""}" style="--color:${s}" data-a="color:${r}"></button>`).join("")}</div>
 <div class="line"></div><div class="statGrid">${["Скорость","Разгон","Управляемость","Сцепление","Масса","Дрифт"].map((s,r)=>`<div class="stat">${s}<b><i style="width:${i[r]*10}%"></i></b></div>`).join("")}</div>
 <div class="line"></div><div class="row">${Ze("rotate","Повернуть карт","left")}${ue("back","Готово","primary fill","check")}${Ze("rotate2","Повернуть карт","right")}</div>
 </div>`}function fp(n,t=!1,e=0,i=!1){const s=ks(n),r=s.frames.filter((f,u)=>!(u%12)).map(f=>[Math.round(f.o.x),Math.round(f.o.z)]),[o,a]=[0,1].map(f=>Math.min(...r.map(u=>u[f]))-30),[c,l]=[0,1].map(f=>Math.max(...r.map(u=>u[f]))-(f?a:o)+30),h=$e[n].map(f=>"#"+f.toString(16).padStart(6,"0"));return`<${t?'button data-a="pick:'+n+'"':"div"} style="--photo:url(/tracks/${n}.webp);--c1:${h[0]};--c2:${h[1]}" class="track ${e?"active":""}">${!t&&!i?Ze("track-","Предыдущая трасса","left"):""}<div><span class="eyebrow">${e?"✓ "+e+" · ":""}${n===10?"Арена":(s.L/1e3).toFixed(2).replace(".",",")+" км"}</span><strong>${Fr[n]}</strong>${t?"":"<p>"+i0[n]+"</p>"}</div>
 <svg class="map" viewBox="${o} ${a} ${c} ${l}">${n===10?'<circle cx="200" cy="0" r="151" stroke="#fff" stroke-width="21" fill="none"/>':`<polygon points="${r.join(" ")}" fill="none" stroke="${h[4]}" stroke-width="23" stroke-linejoin="round"/><circle cx="0" cy="0" r="23" fill="white"/>`}</svg>${!t&&!i?Ze("track+","Следующая трасса","right","next"):""}</${t?"button":"div"}>`}function kM(n){return Vc(n.mode===2?"Этапы Гран-при":"Выбор трассы",`
 ${n.mode===2?"<p>Нажимайте на трассы в порядке заездов. Повторное нажатие убирает этап. Выберите от 2 до 10 трасс.</p>":""}
 <div class="tracks">${Fr.map((t,e)=>e).filter(t=>t<10||t===11&&n.mode!==2).map(t=>fp(t,!0,n.mode===2?n.cup.indexOf(t)+1:+(n.track===t))).join("")}</div>
 ${ue("close","Готово","primary","check")}`,!0)}function dp(n,t=!0){const{mode:e,track:i,weapons:s,limit:r,level:o,bots:a,laps:c,cup:l}=n;return`<div class="panel stack">
 ${t?Tc("mode","Режим",cc,e):"<h2>"+cc[e]+"</h2>"}
 <p>${s0[e]}</p>
 ${fp(e===3?10:e===2?l[0]:i,!1,0,!t||e===3||e===2)}
 ${e===2?'<div class="cup">'+l.map((h,f)=>'<span class="badge">'+(f+1)+" · "+Fr[h]+"</span>").join("")+"</div>":""}
 ${t&&e!==3?ue("tracks",e===2?"Изменить этапы":"Все трассы","small","flag"):""}
 ${t?`<div class="row" style="font-size:.87rem">${jd("limit","Мест",r)}${e!==3&&e!==4?jd("laps","Кругов",c):""}</div>
 <div class="row">${Lo("bots","Боты",a)}${[1,3].includes(e)?"":Lo("weapons","Бонусы",s)}</div>
 ${a?Tc("level","Сложность ботов",Zu,o):""}`:`<div class="row">${e!==3&&e!==4?"<span>Кругов · "+c+"</span>":""}<span>Боты · ${a?Zu[o]:"Выкл"}</span><span>Бонусы · ${s?"Да":"Нет"}</span></div>`}
 </div>`}function zM(n,t,e,i,s){const r=`<div class="panel stack">
 <h2>Ваш пилот</h2>
 <label>Имя в игре<input id="name" autocomplete="off" placeholder="Введите имя" maxlength="18" value="${oi(n.name)}"></label>
 <div class="profile row">${up(n.pilot)}<div class="fill">${qr[n.pilot][0]}<br><small>${fs[n.car][0]}</small></div><i style="background:${Xo[n.color]};width:1.4rem;height:1.4rem;border-radius:50%"></i>${ue("garage","Гараж","small","garage")}</div>
 <div class="line"></div>
 ${e?`<label>Код комнаты<input id="code" class="codebox" maxlength="6" placeholder="ABC123" autocomplete="off" value="${oi(s)}"></label>`:""}
 <label>Пароль комнаты<input id="pass" type="password" maxlength="48" autocomplete="new-password" value="${oi(i)}" placeholder="Необязательно"></label>
 <p>${e?"Код и пароль можно узнать у организатора.":"В лобби вы получите код и ссылку для участников. Если зададите пароль, сообщите его игрокам отдельно."}</p>
 ${ue(e?"enter":"host",e?"Войти в комнату":"Создать комнату","primary","play","arrow")}</div>`;return hp(e?"Войти по коду":"Создание комнаты",e?`<div style="width:min(100%,36rem);margin:auto">${r}</div>`:`<div class="duo"><div>${r}</div>${dp(t)}</div>`)}function OM(n,t,e=!1){const i=t===n.host,s=n.cfg;return hp("Лобби",`<div class="duo"><div class="panel stack">
 <div class="row between"><div><div class="eyebrow">Код комнаты ${n.locked?qs("lock"):""}</div><div class="code">${n.code}</div></div>${ue("copy","Ссылка","glass small","copy")}</div>
 <div class="row between"><h3>В сети · ${n.people.filter(r=>r.online).length} / ${s.limit}</h3>${ue("garage","Гараж","small","garage")}</div>
 <div>${n.people.map((r,o)=>`<div class="person"><i class="dot ${r.online?"":"off"}"></i><b style="color:${Xo[r.color]}">${o+1}</b><span class="fill">${oi(r.name)}${r.id===t?" (вы)":""}</span>${s.mode===5?'<span class="badge '+(o%2?"red":"blue")+'">'+(o%2?"К":"С")+"</span>":""}${r.id===n.host?'<span class="badge gold">Организатор</span>':"<small>"+qr[r.pilot][0]+" · "+fs[r.car][0]+"</small>"}${i&&t!==r.id?Ze("kick:"+r.id,"Исключить","close"):""}</div>`).join("")}</div>
 ${s.mode===1&&!s.bots&&n.people.length===1?"<p>Одиночная тренировка без соперников и оружия</p>":s.bots&&n.people.length<s.limit?"<p>Боты займут свободные места · "+(s.limit-n.people.length)+"</p>":""}
 <div class="row">${Ze("leave","Покинуть комнату","back")}${i?ue("start",s.mode===2?"Начать Гран-при":"Начать заезд","primary fill","play"):"<p>Ждём старта от организатора</p>"}</div>
 ${e?ue("history","Последние результаты","glass small","trophy"):""}
 <div class="line"></div><div class="row">${ue("keys","Управление","small fill","pad")}${ue("settings","Настройки","small fill","gear")}</div>
 </div>
 <div>${dp(s,i)}</div></div>`,"leave")}function VM(n,t){const e=n==="keys";return Vc("Настройки",`<div class="pill">${ue("settings","Игра",e?"":"active")}${ue("keys","Управление",e?"active":"")}</div>`+(e?`<p>Нажмите на действие, затем на новую клавишу. Стрелки работают дополнительно.</p><div class="keys">${N2.map((i,s)=>`<button data-a="bind:${s}">${i}<kbd>${t===s?"Нажмите…":Mc(Ct.keys[s])+(yc[s]?" / "+Mc(yc[s]):"")}</kbd></button>`).join("")}</div>
 <p>Геймпад · RT / LT — газ и тормоз, левый стик — поворот, A — дрифт, RB — прыжок, X — бонус, B — трюк, Y — камера, Start — меню.</p>${ue("reset","Сбросить клавиши","small")}`:`${Tc("quality","Качество графики",["Низкое","Среднее","Высокое","Ультра"],Ct.quality)}
 <div class="row">${Lo("audio","Мотор и эффекты",Ct.audio)}${Lo("music","Музыка",Ct.music)}</div>
 <div class="row soundLevels"><label>Общая громкость<input id="volume" type="range" min="0" max="1" step=".01" value="${Ct.volume}"></label>
 <label>Уровень музыки<input id="musicLevel" type="range" min="0" max="1" step=".01" value="${Ct.musicLevel}"></label></div>
 ${ue("checkAudio",Ct.audio&&Ct.volume?"Проверить эффекты":"Включить и проверить звук","small","on")}
 ${Tc("blur","Размытие в движении",["Выкл","Лёгкое","Сильное"],Ct.blur)}
 ${Lo("fps","Частота кадров",Ct.fps)}`)+ue("close","Готово","primary","check"),e)}function HM(){return Vc("Как играть",`
 <p>Создайте комнату и отправьте друзьям ссылку из лобби. Для одиночной тренировки выберите «Чистая гонка» и отключите ботов.</p>
 <h3>Управление</h3><p>Газ разгоняет карт по текущему курсу. Чтобы перестроиться, поверните к свободной полосе, затем коротко поверните обратно. После отпускания руля карт сохраняет курс. Зажмите пробел и поверните для дрифта. Можно нажать пробел заранее. Дождитесь искр и отпустите пробел для рывка. Для короткого прыжка нажмите X. При заносе подруливайте в обратную сторону, чтобы уменьшить угол. Повторите ускорение за 3,35 с, чтобы продлить серию до ×5.</p>
 <h3>Полёт и развилки</h3><p>На синем трамплине планер откроется сам. Направляйте его в кольца. Газ удерживает среднюю высоту, тормоз снижает планер, отпущенный газ поднимает. Нажмите Shift в воздухе для трюка. Следите за стрелкой. Поворачивайте к цветной полосе перед воротами или сразу за ними. На посадке вернитесь к центру.</p>
 <p>Нижние бирюзовые кольца слева дают ускорение и щит. Верхние золотые справа дополнительно усиливают двигатель.</p>
 <h3>Капсулы · Q / E</h3><div class="keys">${lc.slice(1).map((n,t)=>`<p><b class="accent">${hc(t+1)} ${n}</b><br>${bp[t+1]}</p>`).join("")}</div>
 ${ue("keys","Настроить управление","primary","pad")}`,!0)}function GM(n){return Vc("Меню заезда",`<p>Гонка продолжается для всех участников.</p>${ue("close","Вернуться","primary","play")}${ue("settings","Настройки","","gear")}${ue("keys","Управление","","pad")}${n?ue("restart","Перезапустить заезд")+ue("lobby","Завершить и в лобби"):""}${ue("leave","Выйти из комнаты","danger")}`)}function pp(n,t,e){const i=n.cfg.mode===2,s=t===n.host,r=n.cfg.mode===3,o=n.cfg.mode===5,a=n.round<n.rounds,c=n.results.map(f=>({...n.people.find(u=>u.id===f.id),...f}));e&&c.sort((f,u)=>u.points-f.points||f.place-u.place);const l=[0,1].map(f=>c.reduce((u,m)=>u+(m.team===f?m.gain:0),0));return`<div class="wash"></div><div class="winners">${o?l[0]===l[1]?"Ничья":l[0]>l[1]?"Синие победили":"Красные победили":oi(c[0].name)}<small>${o?"Синие "+l[0]+" • "+l[1]+" Красные":e?"Итоги серии":r?"Победитель битвы":"Победитель заезда"}</small></div>
 <div class="winner-names">${[1,0,2].filter(f=>c[f]).map(f=>"<span><b>"+(f+1)+"</b> "+oi(c[f].name)+"</span>").join("")}</div>
 <div class="result panel stack"><h2>${i?"Этап "+n.round+" из "+n.rounds:"Результаты"}</h2>
 ${i?'<div class="pill">'+ue("raceTable","Заезд",e?"":"active")+ue("cupTable","Турнир",e?"active":"")+"</div>":""}
 ${!r&&!e&&n.cfg.weapons&&c.some(f=>f.score)?'<small class="ace">Лучший стрелок · '+oi(c.reduce((f,u)=>f.score>=u.score?f:u).name)+" · "+Math.max(...c.map(f=>f.score))+"</small>":""}
 <table><thead><tr><th>№</th><th>Пилот</th><th>${r?"Попадания":e?"Заезд":n.cfg.mode===4?"Выбыл":"Время"}</th><th>${r?"Место":"Очки"}</th></tr></thead><tbody>
 ${c.map((f,u)=>`<tr class="${f.id===t?"me":u===0?"first":""}"><td>${u+1}</td><td>${o?'<span class="badge '+(f.team?"red":"blue")+'">'+(f.team?"К":"С")+"</span> ":""}${oi(f.name)}${f.bot?" · ИИ":""}</td><td>${r?f.score:e?"+"+f.gain:n.cfg.mode===4?f.out?"Да":"Победа":f.time?jl(f.time):"Не финиш."}</td><td>${r?f.place:e?f.points:f.gain}</td></tr>`).join("")}</tbody></table>
 ${H2(n)}
 <div class="row between"><p>${a?"Следующий этап":"Возврат в лобби"} · <b id="timer"></b></p>${s?ue("restart","Повтор","small"):""}</div>
 ${s?ue(a?"start":"lobby",a?"Следующий этап":"В лобби","primary","arrow"):""}</div>`}function WM(){return`<div class="hud">
 <div class="hud-top row"><div class="place"><b id="rank"></b><span id="of"></span></div><div class="hud-stats"><strong id="lap"></strong><small id="clock"></small></div></div>
 <div class="hud-right row"><div class="status" id="latency"></div>${Ze("pause","Меню","pause")}</div>
 <div id="lane" hidden><div id="direction"></div><div class="strip"><i></i><b id="marker"></b></div></div>
 <div id="split" hidden></div>
 <div id="cue"></div><div id="threat"></div><div id="buff"></div><div id="intro"></div><div id="danger"></div>
 <div id="labels"></div><div id="item"></div>
 <div id="bend" hidden><b id="turn-arrow"></b><span id="turn-distance"></span></div>
 <div class="speed" id="cluster"><div class="dial"><i id="velocity"></i></div><div class="readout"><b id="speed"></b><span>км/ч</span></div><div class="meter"><i id="charge"></i></div><small id="action"></small></div>
 <canvas id="map" width="374" height="304"></canvas>
 <div id="smoke"></div><div id="rush"></div></div>`}const Ye=n=>document.getElementById(n),Yd=new WeakMap;function Gl(n,t){const e=Ye(n);Yd.get(e)!==t&&(e.innerHTML=t,Yd.set(e,t))}function In(n,t){const e=Ye(n);e.textContent!==t&&(e.textContent=t)}let Wl;function XM(n){if(Wl?.tr===n)return Wl.image;const t=document.createElement("canvas");t.width=374,t.height=304;const e=t.getContext("2d"),i=n.id===10,s=n.L,r=(o,a)=>[(o-n.mapX)*n.mapScale,(a-n.mapZ)*n.mapScale];if(e.translate(187,151),e.beginPath(),i)e.arc(0,0,126,0,$t);else for(let o=0;o<s;o+=12){const{x:a,z:c}=n.at(o).o,[l,h]=r(a,c);e.lineTo(l,h)}if(e.closePath(),e.lineJoin="round",e.lineWidth=n.id===4?14:23,e.strokeStyle="#071b3fd9",e.stroke(),e.lineWidth=n.id===4?6:10,e.strokeStyle="#f9ffffcb",e.stroke(),!i){for(const[c,l,h]of[[.115,.22,1],[.705,.815,2]]){e.beginPath();for(let f=c;f<l;f+=.002){const u=n.pos(f*s,0,0,h),[m,v]=r(u.x,u.z);e.lineTo(m,v)}e.strokeStyle=h===1?"#52f5ff":"#ffce44",e.lineWidth=4,e.stroke()}const[o,a]=r(n.at(0).o.x,n.at(0).o.z);e.fillStyle="#ff5948",e.fillRect(o-13,a-4,26,8)}return Wl={tr:n,image:t},t}function qM(n,t){const e=rt(t.ds*1.65,60,165),i=Dt(t.s,n.L);if(t.branch||t.ds<27||t.air||t.out||t.fall||t.finished||n.id===10||i<n.loopEnd&&(n.id!==11||i>460)||Math.abs(n.at(i).turn)>.008)return 0;for(let s=12;s<e;s+=4){const r=n.at(i+s);if(Math.abs(r.turn)<.008)continue;const o=1-2*(r.q.x**2+r.q.z**2);if(Math.abs(o)<.64||Math.abs(r.slope)>.52)return 0;const a=r.turn+n.at(i+s+12).turn+n.at(i+s+24).turn+n.at(i+s+36).turn;if(Math.abs(a)>.033&&a*r.turn>0)return Math.sign(a*o)*10*Math.ceil(s/10)}return 0}const Sr=new Float32Array(42);function $M(n,t){const e=Ye("labels");let i=0;const s=rt(Math.min(innerWidth*.0111,innerHeight*.0198),12,20);n.icons.sort((r,o)=>o.y-r.y);for(const r of n.icons){const o=r.x*innerWidth,a=r.y*innerHeight,c=Math.min(4.6,.6+t.people[r.id].name.length*.27)*s;if(a<innerHeight*.17||o<c||o>innerWidth-c||i>=6)continue;let l=!1;for(let u=0;u<i;u++)if(Math.abs(a-Sr[u*3+1])<2.65*s&&Math.abs(o-Sr[u*3])<c+Sr[u*3+2]+s*.39){l=!0;break}if(l)continue;Sr[i*3]=o,Sr[i*3+1]=a,Sr[i*3+2]=c;let h=e.children[i++];h||(h=document.createElement("span"),e.appendChild(h));const f=t.people[r.id];h.textContent!==f.name&&(h.textContent=f.name,h.style.background=t.cfg.mode===5?f.team?"#a21d3c":"#0750ba":"#071638bb"),h.hidden=!1,h.style.transform="translate3d("+(r.x*100).toFixed(2)+"vw,"+(r.y*100).toFixed(2)+"vh,0)"}for(let r=i;r<e.children.length;r++)e.children[r].hidden=!0}function jM(n,t,e,i,s){let r=1/0,o="";if(i.finished||i.fall||i.out)return"";for(const a of e.shots){if(a.owner===s||!cp(a.k)||!zo(t,a,i)||n.cfg.mode===5&&n.people[s].team===n.people[a.owner].team)continue;const c=DM(a.s,i.s,t.L,t.id===10),l=Oo(t,a,i),h=lp(a.k,t.id===10),f=a.heading||0,u=h*Math.cos(f)-i.ds,m=h*Math.sin(f)-i.dx,v=-(c*u+l*m)/Math.max(1,u*u+m*m),x=a.k===1&&a.target===s;if(!x&&(v<0||v>1.55||Math.hypot(c+u*v,l+m*v)>5.5))continue;const g=x?Math.hypot(c,l)/h:v;if(g>=r||g>1.85)continue;r=g;const p=Dt(Math.round((Math.atan2(l,c)-i.heading)*8/$t),8);o=["↑","↗","→","↘","↓","↙","←","↖"][p]+"  "+(a.k===1?"Ракета":lc[a.k])}return o}function YM(n,t,e,i){if(e.ds<4)return"";const s=Dt(e.s,n.L),r=rt(2*e.ds,48,210);let o=1/0,a=1/0;for(const h of n.features){if(h.branch!==e.branch||!(h.kind==="hazard"||h.kind==="crate")||t.cd.includes(h.id))continue;let f=h.s-s;if(f<-30||f>225)continue;let u=h.x,m=1.5;if(h.kind==="hazard"){let v=Gs(n.id,h,i+Math.max(0,f/e.ds));if(n.id===0&&(v=Gs(n.id,h,i+Math.max(0,(v.s-s)/e.ds))),!v.active)continue;u=v.x,m=v.w,f=v.s-s}f<=0||f>r||Math.abs(e.x-u)>m+4.4||(h.kind==="crate"?o=Math.min(o,f):a=Math.min(a,f))}const c=o<1/0?"Барьер · "+Math.ceil(o/10)*10+" м":"",l=a<1/0?r0[n.id][0]+" · "+Math.ceil(a/10)*10+" м":"";return!c||!l?c||l:o<a?c+"  ›  "+l:l+"  ›  "+c}function KM(n,t,e,i,s,r,o,a,c,l){const h=e[i],f=n.tr,u=f.id===10,m=t.cfg.mode,v=f.L,x=Dt(h.s,v)/v,g=jl(Math.max(r,0));In("rank",String(h.place)),In("of"," / "+e.length),In("clock",u?jl(Math.max(0,s.end-Math.max(0,r))):g);let p=u?"Удары · "+h.score:m===4?"Вылет · "+Math.ceil(Math.max(0,s.cut-Math.max(r,0)))+" с":"Круг "+Math.min(h.lap+1,t.cfg.laps)+" / "+t.cfg.laps;m===5&&(p+=" · "+(t.people[i].team?"Красные":"Синие")),In("lap",p),In("latency",(a?o+" мс":"Переподключение…")+(Ct.fps?" · "+c+" FPS":"")),Ye("latency").classList.toggle("bad",!a);const d=Math.round(Math.abs(h.v)*3.6);In("speed",String(d));const _=Ye("cluster");_.classList.toggle("boosting",!!(h.boost||h.engine||h.towLock)),_.classList.toggle("redline",d>=300),Ye("velocity").style.transform="scaleX("+rt(Math.abs(h.v)/Tn,0,1).toFixed(3)+")";const y=Fc(h.charge),M=Ye("charge");M.parentElement.classList.toggle("drifting",!!h.drift);const b=h.drift?h.charge/2.2:h.boost?h.boost/2.8:h.draft>.1?h.draft:h.clean/7;M.style.transform="scaleX("+rt(b,0,1).toFixed(3)+")",M.style.backgroundColor=h.drift?["#fff","#18ebff","#ffdb25","#fb6bfa"][y]:h.boost?"#ffbf35":h.draft>.1?"#52fff6":"#73edbc",In("action",h.wing?"Планер":h.drift?(l<0?"← Дрифт ":l>0?"Дрифт → ":"Дрифт ")+(y?y+" / 3":""):h.prev&Nc&&!h.air&&!h.spin?h.v>6?"Выберите сторону":"Наберите скорость":h.air&&h.hop?"Прыжок":h.boost?h.chain>1?"Турбо ×"+h.chain:"Турбо":h.shield?"Щит":h.inv?"Неуязвимость":h.magnet?"Магнит":h.engine?"Форсаж":h.draft>.1?"В потоке":"Чистая езда");const T=h.item,E=h.mirror?19:h.phase?21:h.guardShot?20:h.rubber?25:h.apex?24:h.dash?23:h.salvo?22:h.shield?3:h.magnet?8:h.engine?12:h.inv?10:0,w=h.mirror||h.phase||h.guardShot||h.rubber||h.apex||h.dash||h.salvo||h.shield||h.magnet||h.engine||h.inv;Gl("buff",E&&r>0?hc(E)+lc[E]+" · "+Math.ceil(w)+" с":"");const S=jM(t,f,s,h,i);S?(In("threat",S),Ye("threat").hidden=!1):Ye("threat").hidden=!0,Ye("item").style.display=t.cfg.weapons&&f.id!==11?"":"none",t.cfg.weapons&&Gl("item",T?'<b style="color:'+br[T]+'">'+hc(T)+lc[T]+"</b><kbd>"+oi(Mc(Ct.keys[5]))+" / E</kbd>":'<b class="mute">? &nbsp; Капсула</b>');const A=r<-3.1?`<small>${cc[m]}${m===2?" · "+t.round+"/"+t.rounds:""}</small>${Fr[f.id]}`:r<0?String(Math.min(3,Math.ceil(-r))):r<.84?"СТАРТ!":h.out?"Вы выбыли":h.finished?"Финиш · "+h.place:"";Gl("intro",A),Ye("intro").classList.toggle("wide",r<-3.1||!!h.finished||!!h.out);let R="",I="#ffda32";const P=!u&&f.id!==11&&!Bs(m,e.length)&&!h.phase?YM(f,s,h,r):"";if(h.fall)R="Возвращение на трассу";else if(h.freeze)R="Заморозка";else if(h.emp)R="ЭМИ · бонус отключён";else if(h.spin)R="Попадание!";else if(!u&&h.ds<-5&&!h.finished&&r>0)R="Против хода гонки";else if(h.slow)R="Поле замедления";else if(h.oil)R="Скользко!";else if(h.discharge)R="Разряд";else if(P)R=P,I="#ffad68";else if(h.pass)R="Обгон в воздухе!";else if(h.perfect)R="Идеальная посадка!";else if(h.trick)R="Трюк!";else if(f.id===11&&h.rough)R="Конус сбит";else if(f.id===11&&x*v>=192&&x*v<556){const et=Math.max(0,Math.ceil((x*v-280)/69));R="Слалом "+(et+1)+"/5 "+(et%2?"←":"→")}else h.wing?R=f.id===11?"Посадка по центру":"Летите в кольца":h.branch?R=h.branch===1?"Экспресс":"Секретный путь":s.end-r<35&&r>0&&!u&&m!==4?R="До финиша · "+Math.ceil(s.end-r)+" с":m===6&&(R=["","Турбо для всех","Гололёд","Низкая гравитация","Туман"][Gh(r,m)]);const D=Ye("lane");let z=!1;if(!u&&r>0&&!h.out&&!h.finished&&!h.fall&&h.ds>0)for(const et of[1,2]){const ht=(Jr(et)-x)*v;if(ht>rt(h.v*1.65,75,200)||ht<-Cu(f.id,et)*v)continue;z=!0;const G=Ri(f.id,et)>0;D.classList.toggle("right",G);const U=H0;D.style.setProperty("--gate",50+U*50/Ee+"%"),D.classList.toggle("selected",!!h.branch),D.style.setProperty("--lane",et===1?"#52f5ff":"#ffce44");const O=et===1?"Экспресс":"Секретный путь",j=ht>0?" · "+5*Math.ceil(ht/5)+" м":" · въезд";In("direction",h.branch?"✓ "+O:G?O+j+" →":"← "+O+j),Ye("marker").style.left=rt(50+ni(f,h)*50/Ee,2,98)+"%",h.branch&&R===O&&(R="")}D.hidden=!z;const q=s.sector&&Bs(m,e.length)&&r>=s.sector.at&&r<s.sector.at+3.4&&!z;Ye("split").hidden=!q,q&&s.sector&&In("split",X0(f.id,h.car,s.sector,t.code+t.serial)),(r<0||h.finished||h.out)&&(R="");let k="";r>0&&!h.finished&&!h.out&&(h.confirm?k="Есть попадание!":P&&R===P&&h.perfect?k="Идеальная посадка!":P&&R===P&&h.pass?k="Обгон в воздухе!":P&&R===P&&h.trick?k="Трюк!":h.drift&&y===3?k="Идеальный дрифт":h.celebration&&!h.pass&&(k="Обгон!")),In("cue",k),Ye("danger").classList.toggle("paired",R.includes("›")),In("danger",R),Ye("danger").style.color=I,Ye("smoke").style.opacity=h.blind?".88":Gh(r,m)===4?".51":"0",Ye("rush").style.opacity=h.boost?".44":"0";const $=!z&&!R&&r>1&&!q?qM(f,h):0;Ye("bend").hidden=!$,$&&(In("turn-arrow",$<0?"↰":"↱"),In("turn-distance",Math.abs($)+" м")),$M(n,t);const H=Ye("map").getContext("2d");H.clearRect(0,0,374,304),H.drawImage(XM(f),0,0),H.save(),H.translate(187,151);const X=(et,ht)=>u?[et*2,ht*2]:[(et-f.mapX)*f.mapScale,(ht-f.mapZ)*f.mapScale],nt=et=>{const ht=e[et];if(ht.out)return;const G=f.pos(ht.s,ht.x,0,ht.branch),[U,O]=X(G.x,G.z);H.beginPath();const j=et===i&&!u?F0(f,ht,r):void 0;j&&Math.hypot(j.x,j.z)>.1?(H.save(),H.translate(U,O),H.rotate(Math.atan2(j.z,j.x)),H.moveTo(20,0),H.lineTo(-12,13),H.lineTo(-7,0),H.lineTo(-12,-13),H.closePath(),H.restore()):H.arc(U,O,et===i?13:7,0,$t),H.fillStyle=et===i?"#ffe213":m===5?t.people[et].team?"#ff5256":"#2591ff":"#40f8ef",H.fill(),H.lineWidth=4,H.strokeStyle="#102745",H.stroke()};for(let et=0;et<e.length;et++)i!==et&&nt(et);nt(i),H.restore()}const qn=n=>document.getElementById(n),bo=qn("ui"),Vo=qn("modal"),Kd=qn("net");let Zd=0;function ls(n){clearTimeout(Zd),qn("toast").textContent=n,Zd=window.setTimeout(()=>qn("toast").textContent="",3500)}let hn={pilot:0,car:0,color:0,name:""},Le=structuredClone(o0);try{Object.assign(hn,JSON.parse(localStorage.virageProfile||"{}"))}catch{}const Xl=()=>localStorage.virageProfile=JSON.stringify(hn);let Ho="",Hr=new URLSearchParams(location.search).get("room")?.slice(0,6).toUpperCase()||"",Kt=Hr?"join":"home",su="home",Fe="",Ci=!1,Ur;const Xi=new B2,ms=qn("view");if(!ms.getContext("webgl2",{antialias:!0,powerPreference:"high-performance"}))throw bo.innerHTML='<div class="page"><div class="panel stack"><h2>Нужен WebGL 2</h2><p>Откройте игру в Chrome или Edge с включённым аппаратным ускорением.</p></div></div>',Error("WebGL 2 unavailable");const sn=new PM(ms);sn.resize(Ct.quality);let Ke,Ai,Nr=-1,Mo="",Vi;ms.addEventListener("pointerdown",n=>{Kt!=="garage"||Fe||!Ke||!n.isPrimary||n.button!==0||(ms.setPointerCapture(n.pointerId),Vi={id:n.pointerId,x:n.clientX,y:n.clientY,angle:Ke.angle,tilt:Ke.tilt})});ms.addEventListener("pointermove",n=>{!Vi||n.pointerId!==Vi.id||Kt!=="garage"||!Ke||(Ke.angle=Vi.angle+(Vi.x-n.clientX)*Math.PI*2/Math.max(300,sn.w*.61),Ke.tilt=rt(Vi.tilt+(n.clientY-Vi.y)*1.6/sn.h,-.089,.59))});ms.addEventListener("lostpointercapture",()=>{Vi=void 0});ms.addEventListener("dblclick",()=>{Kt==="garage"&&Ke&&(Ke.angle=0,Ke.tilt=0)});const Gr=new F2(Wr),se=new NM((n,t)=>{if(n==="net"){Ec();return}if(n==="error"){ls(t);return}if(n==="left")Kt="home",Fe="",Hr=Ho="",Nr=-1,Ur=void 0,history.replaceState(null,"",location.pathname),t&&ls(t);else if(se.room){const e=se.room;if(Le=structuredClone(e.cfg),e.phase==="brief"){if(Kt==="brief"&&Nr===e.serial){Nu(e,se.id,se.skew);return}Kt="brief",Fe="",Ci=!1}else if(e.phase==="race"){if(Kt==="race"&&Nr===e.serial)return;Kt="race",Fe="",Ci=!1}else if(e.phase==="result"){if(e.results[0]?.sectors&&e.people.length===1&&Kt!=="result")for(const i of e.results[0].sectors)X0(e.cfg.track,e.people[0].car,i,e.code+e.serial);Ur=structuredClone(e),Kt!=="result"&&(Ci=e.cfg.mode===2&&e.round===e.rounds),Kt="result",Fe=""}else(Kt!=="garage"||su!=="lobby")&&(Kt="lobby",Fe="")}Go()});function Ec(){Kd.className=["home","garage","lobby","create","join"].includes(Kt)?"":"hidden",Kd.innerHTML=`<div class="status ${se.online?"":"bad"}">${se.online?"В сети<i></i>"+qs("bars")+" "+se.ping+" мс":"Подключение…"}</div>${Ct.music&&!Ct.audio?'<button data-a="checkAudio" class="small">Включить эффекты</button>':""}${Ze("mute",Ct.audio||Ct.music?"Выключить звук":"Включить звук",Ct.audio||Ct.music?"on":"off")}${Ze("full","Полный экран","full")}`}function Go(){const n=se.room;if(ms.classList.toggle("inspect",Kt==="garage"),Kt!=="garage"&&(Vi=void 0),Ec(),(Kt==="race"||Kt==="brief")&&n){if(Kt==="brief"?(bo.innerHTML=O2(n),Nu(n,se.id,se.skew)):(bo.innerHTML=WM(),Xr.clear(),Wo=performance.now()),!Ai||Nr!==n.serial){Ke=void 0,Mo="",Nr=n.serial,Ai=new IM(sn,n,se.me);const t=sn.renderer;t.setRenderTarget(sn.pass.target);try{t.compile(sn.scene,sn.camera)}finally{t.setRenderTarget(null)}Xr.clear(),Wo=performance.now(),Xi.stop()}}else if(Xi.stop(),Kt==="result"&&n){const t=n.code+n.serial+Ci;if(t!==Mo){Ai=void 0,Ke=new Xd(sn,hn);const e=n.results.map(i=>n.people.find(s=>s.id===i.id));Ci&&e.sort((i,s)=>s.points-i.points),Ke.podiumFor(e),Mo=t}bo.innerHTML=pp(n,se.id,Ci)}else(!Ke||Mo)&&(Ai=void 0,Ke=new Xd(sn,hn),Mo=""),Ke.select(hn),Kt!=="garage"&&Ke.resetOrbit(),bo.innerHTML=Kt==="lobby"&&n?OM(n,se.id,!!Ur):Kt==="create"||Kt==="join"?zM(hn,Le,Kt==="join",Ho,Hr):Kt==="garage"?BM(hn):FM(hn);bi()}function bi(){if(Fe==="history"&&Ur){const n=document.createElement("div");n.innerHTML=pp(Ur,"",Ci);const t=n.querySelector("table");Vo.innerHTML='<section class="panel stack"><div class="row between"><h2>Последние результаты</h2>'+Ze("close","Закрыть","close")+"</div>"+(Ur.cfg.mode===2?'<div class="pill">'+ue("raceTable","Этап",Ci?"":"active")+ue("cupTable","Турнир",Ci?"active":"")+"</div>":"")+t.outerHTML+"</section>";return}Vo.innerHTML=Fe==="settings"||Fe==="keys"?VM(Fe,Gr.capture):Fe==="pause"?GM(se.id===se.room?.host):Fe==="tracks"?kM(Le):Fe==="help"?HM():""}function Ds(n){se.send(n)||ls("Соединение с сервером восстанавливается")}function To(){Kt==="lobby"?Ds({type:"cfg",cfg:Le}):Go()}async function Jd(n){const t=["localhost","127.0.0.1","[::1]"].includes(location.hostname);if(n===void 0&&t&&se.links.length>1){Fe="invite",Vo.innerHTML='<section class="panel stack"><div class="row between"><h2>Ссылка для игроков</h2>'+Ze("close","Закрыть","close")+"</div><p>Выберите адрес сети, в которой находятся участники. Ссылка скопируется без пароля.</p>"+se.links.map((i,s)=>ue("invite:"+s,oi(i),"glass","copy")).join("")+"</section>";return}const e=(t&&se.links.length?se.links[n||0]:location.origin)+"/?room="+se.room.code;Fe="",bi();try{if(navigator.clipboard)await navigator.clipboard.writeText(e);else{const i=document.createElement("textarea");i.value=e,document.body.append(i),i.select();const s=document.execCommand("copy");if(i.remove(),!s)throw Error()}ls(t&&!se.links.length?"Ссылка локальная. Для коллег откройте игру по IP из окна сервера.":"Скопировано · "+e)}catch{window.prompt("Ссылка на комнату",e)}}let Qd=[!0,!0];function Wr(n){const[t,e]=n.split(":"),i=Number(e);if(Kt==="brief"){if(n==="skip"&&Ds({type:"ready",serial:Nr}),n==="briefKeys"||n==="briefGear"){const s=n==="briefGear";qn("brief").classList.toggle("gear",s);for(const r of["briefGear","briefKeys"])qn(r)?.setAttribute("aria-pressed",String(r===n))}return}if(n==="camera"){sn.cam=(sn.cam+1)%3;return}if(n==="esc"&&(n=Fe?"close":Kt==="race"?"pause":"back"),n==="close"){if(Fe==="tracks"&&Le.mode===2&&Le.cup.length<2){ls("Выберите минимум две трассы");return}Fe==="tracks"&&To(),Fe=Kt==="race"&&Fe!=="pause"?"pause":"",Gr.capture=-1,bi();return}if(["settings","keys","pause","help","tracks","history"].includes(n)){Fe=n,bi();return}if(n==="back")if(Kt==="garage")se.room&&Ds({type:"profile",profile:hn}),Kt=su;else if(Kt==="lobby"){Wr("leave");return}else{if(Kt==="result")return;Kt="home"}else if(n==="create"||n==="join")Kt=n,Ho="",n==="create"&&(Le=structuredClone(o0));else if(n==="garage")su=Kt,Kt="garage";else if(n==="host"||n==="enter"){if(hn.name=hn.name.trim(),!hn.name){ls("Введите имя пилота"),qn("name")?.focus();return}if(n==="enter"&&Hr.trim().length!==6){ls("Введите шестизначный код комнаты");return}Xl(),Ds({type:n==="host"?"create":"join",pass:Ho,profile:hn,cfg:Le,code:Hr});return}else if(n==="leave"){se.online?Ds({type:"leave"}):(se.forget(),Kt="home",Fe="",Go());return}else if(["start","restart","lobby"].includes(n)){Fe="",Ds({type:n});return}else if(t==="kick"){Ds({type:"kick",id:e});return}else if(n==="copy"){Jd();return}else if(t==="invite"){Jd(i);return}else if(t==="bind"){Gr.capture=i,bi();return}else if(n==="reset"){Ct.keys=G0.slice(),zs(),bi();return}else if(t==="pick")if(Le.mode===2){Le.cup.includes(i)?Le.cup=Le.cup.filter(s=>s!==i):Le.cup.push(i),bi();return}else{Le.track=i,Fe="",bi(),To();return}else if(n==="raceTable"||n==="cupTable")Ci=n==="cupTable";else if(n==="full"){document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen().catch(()=>ls("Используйте F11 для полного экрана"));return}else if(n==="checkAudio"){Ct.audio=!0,Ct.volume||(Ct.volume=.42),zs(),Xi.preview(),bi(),Ec();return}else if(n==="mute"||n==="audio"||n==="music"||n==="fps"){n==="mute"?Ct.audio||Ct.music?(Qd=[Ct.audio,Ct.music],Ct.audio=Ct.music=!1):[Ct.audio,Ct.music]=Qd:Ct[n]=!Ct[n],n==="audio"&&Ct.audio&&Ct.volume&&Xi.preview(),Xi.apply(),zs(),bi(),Ec();return}else if(n==="bots"||n==="weapons"){Le[n]=!Le[n],To();return}else if(t==="color")hn.color=i,Xl();else if(n==="rotate"||n==="rotate2"){Ke&&(Ke.angle+=n==="rotate"?.6:-.6);return}else if(n.endsWith("+")||n.endsWith("-")){const s=n.slice(0,-1),r=n.endsWith("+")?1:-1;if(s==="pilot"||s==="car")hn[s]=Dt(hn[s]+r,s==="car"?14:16),Xl();else{if(s==="limit"&&(Le.limit=rt(Le.limit+r,Math.max(2,se.room?.people.length||2),14)),s==="laps"&&(Le.laps=rt(Le.laps+r,1,9)),s==="track"){const o=Dt((Le.track===11?10:Le.track)+r,11);Le.track=o===10?11:o}To();return}}Go()}document.addEventListener("click",n=>{const t=n.target.closest("button")?.dataset.a;t?(t!=="checkAudio"&&Xi.click(),Wr(t)):n.target===Vo&&Wr("close")});document.addEventListener("input",n=>{const t=n.target;if(t.id==="volume"||t.id==="musicLevel"){Ct[t.id]=Number(t.value);const e=Vo.querySelector('button[data-a="checkAudio"]');e?.lastChild&&(e.lastChild.textContent=Ct.audio&&Ct.volume?"Проверить эффекты":"Включить и проверить звук"),zs(),Xi.apply()}t.id==="name"&&(hn.name=t.value),t.id==="code"&&(Hr=t.value.toUpperCase()),t.id==="pass"&&(Ho=t.value)});document.addEventListener("change",n=>{const t=n.target,e=t.dataset.option;if(e==="blur"){Ct.blur=+t.value,zs();return}if(e==="quality"){Ct.quality=+t.value,zs(),sn.resize(Ct.quality);return}(e==="mode"||e==="level")&&(Le[e]=+t.value,e==="mode"&&(Le.weapons=Le.mode!==1),To())});document.addEventListener("keydown",n=>{Kt==="brief"&&n.code==="Enter"&&!(n.target instanceof HTMLButtonElement)&&!n.repeat&&Wr("skip"),n.code==="F3"&&Ai&&!n.repeat&&(n.preventDefault(),sn.debug=!sn.debug),n.code==="Enter"&&(Kt==="create"||Kt==="join")&&n.target instanceof HTMLInputElement&&Wr(Kt==="join"?"enter":"host")});const Xr=new V2;let Wo=performance.now();function mp(n){Kt==="race"&&Ai&&Xr.push(n,Fe||document.hidden?ec:Gr.get())}Gr.changed=mp;function gp(n){Kt!=="race"||!Ai||!se.room||document.hidden||(mp(n),se.advance((n-Wo)/1e3,Xr.at,n),Wo=n)}window.setInterval(()=>gp(performance.now()),8);document.addEventListener("visibilitychange",()=>{Xr.clear(),Ac=Wo=performance.now()});window.addEventListener("resize",()=>sn.resize());Go();let Ac=performance.now(),ql=Ac,$l=0,t0=0,e0=0;function xp(n){if(requestAnimationFrame(xp),document.hidden)return;const t=rt((n-Ac)/1e3,0,.25);if(Ac=n,$l++,n-ql>740&&(t0=Math.round($l*1e3/(n-ql)),$l=0,ql=n),Kt==="brief"&&se.room)Nu(se.room,se.id,se.skew);else if(Kt==="race"&&Ai&&se.room){gp(performance.now());const e=se.view(t,Xr.latest);e&&(sn.pass.adapt(t),sn.blur=Ct.blur,Ai.render(se.room,e.all,se.me,e.snap,e.t,t),KM(Ai,se.room,e.all,se.me,e.snap,e.t,se.ping,se.online,t0,e.snap.all[se.me].drift),Xi.warning(qn("threat").hidden?qn("danger").textContent?.endsWith(" м")?"road":"":"attack"),Xi.update(e.own,e.t,e.snap.events,se.me))}else Ke&&(Gr.get(),n-e0>=(Kt==="home"||Kt==="garage"||Kt==="result"?15:66)&&(Ke.render(n*.001),e0=n),se.room&&Kt==="result"&&qn("timer")&&(qn("timer").textContent=Math.max(0,Math.ceil((se.room.next-Date.now()-se.skew)/1e3))+" с"))}requestAnimationFrame(xp);
