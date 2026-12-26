/* KLEE 2027 practice bank: adapted from the supplied compilation. */
const BANK=[];
function add(topic,q,a,wrong,e,year=0,mental=false){
a=String(a);const opts=[a,...wrong.map(String)].filter((v,i,x)=>x.indexOf(v)===i);
if(opts.length!==4)throw Error("Invalid options: "+q);
BANK.push({id:BANK.length+1,topic,q,a,opts,e,year,mental});
}
const names={P:"Percentage",L:"Profit & Loss",W:"Time & Work",A:"Average",M:"Mensuration",S:"Simple Interest",C:"Compound Interest",R:"Ratio",N:"Number System",F:"Fractions",D:"Coding-Decoding",G:"Analogy",U:"Number Puzzle",B:"Blood Relations",T:"Letter Series",V:"Word Formation",X:"Direction & Distance",Y:"Syllogism",H:"Speed & Distance",J:"Number Series",O:"Ordering",K:"Calendar",Z:"Clock",I:"Trigonometry",E:"Permutations"};
const mentalTopics="DGUBTVXYJOK";
function past(year,rows,mentalStart){
rows.trim().split("\n").forEach((line,i)=>{
const [t,q,a,w,e]=line.split("|");add(names[t],q,a,w.split(";"),e,year,i>=mentalStart);
});
}
past(2026,`
P|A number becomes 320 after increasing by 25%. Find the original.|256|240;250;400|320 / 1.25 = 256.
L|An article sells for ₹540 at 10% loss. Find cost price.|₹600|₹486;₹594;₹650|540 / 0.9 = 600.
W|A takes 15 days and B 45 days. How many days together?|11.25|30;10;12|1/15 + 1/45 = 4/45; invert.
A|Ten values average 65. Replacing one with 25 makes the mean 60. Find the removed value.|75|50;85;65|650 + 25 - 600 = 75.
M|A square covers 3600 sq ft. Its sides double. Find new area in sq ft.|14400|7200;36000;10800|3600 × 4.
S|A sum earns ₹2400 simple interest in 2 years at 12%. Find principal.|₹10000|₹12000;₹20000;₹6000|2400 × 100 / 24.
C|At 10% annual compound interest, a deposit becomes ₹24200 in two years. Find original.|₹20000|₹19800;₹22000;₹21000|24200 / 1.21.
R|Four numbers sum to 7200 in ratio 3:4:5:6. Find largest.|2400|2000;3000;1800|7200 × 6/18.
N|Choose the prime number.|101|129;175;161|The others are divisible by 3, 5 and 7.
R|If a:b=4:5, b:c=5:4, c:d=6:5, find a:b:c:d.|12:15:12:10|12:15:10:12;4:5:6:5;12:15:15:10|Scale 4:5:4 by 3, then d=10. Corrected provisional-key discrepancy.
D|WUXWK becomes TRUTH. Decode FIGHT using the same rule.|CFDEQ|DEGHS;ILJKW;CFDFQ|Shift backward by three.
G|Bird : wings :: fish : ?|Fins|Feathers;Beak;Claws|Fins are used in swimming.
U|If 2+4 gives 20 and 3+5 gives 34, what does 6+9 give?|117|90;225;81|6²+9²=117.
B|A is B's sister, C is B's father, D is C's mother. What is D to A?|Grandmother|Sister;Mother;Aunt|D is A's father's mother.
T|Complete D, G, K, P, ...|V|T;U;W|Increments +3,+4,+5,+6.
`,10);
past(2025,`
N|Find the distinct prime factors of 210.|2, 3, 5, 7|2, 5, 7, 9;2, 3, 7, 10;3, 5, 7, 11|210=2×3×5×7.
N|Which number divides 454545 exactly?|9|11;14;8|Digit sum 27.
L|Cost ₹250, selling price ₹280. Find profit percentage.|12%|8%;15%;10%|30/250×100.
A|Ten objects average 45 kg. Add a 56 kg object. Find new mean.|46 kg|47 kg;45 kg;50 kg|(450+56)/11.
M|A 15 by 12 room gains one unit in each dimension. Find new area.|208|192;210;180|16×13.
W|A alone takes 15 days; together A and B take 6. Find B alone in days.|10|9;12;21|1/6−1/15=1/10.
R|₹18000 is shared 5:4. Find first share.|₹10000|₹12000;₹8000;₹9000|18000×5/9.
S|₹1000 earns 7% simple interest for five years. Find maturity value.|₹1350|₹1070;₹1400;₹350|1000+350.
F|Choose the largest fraction.|1/4|1/13;1/5;1/11|Same numerator; smaller denominator means larger value.
L|An article costing ₹1200 sells at 15% gain. Find selling price.|₹1380|₹1350;₹1020;₹1400|1200×1.15.
N|Find the positive square root of 1024.|32|64;34;16|32²=1024.
D|DIRECT becomes FKTGEV. Encode ORDER.|QTFGT|PSEFS;QTFHT;NQCDQ|Shift forward two.
G|Sheep : lamb :: frog : ?|Tadpole|Calf;Chick;Cub|Young form of frog.
V|Which word cannot be built from CLASSIFICATION?|CASTE|COAST;FACTS;FICTION|E is absent; options adapted for clarity.
X|A person goes 8 km north and then east. Direct distance is 17 km. Find eastward distance.|15 km|12 km;25 km;9 km|√(17²−8²)=15.
`,11);
past(2024,`
N|Three consecutive positive integers multiply to 120. Find their sum.|15|20;12;18|4+5+6.
N|Find the remainder of 1003 divided by 5.|3|0;2;4|1003=5×200+3.
L|An item costs ₹1350 plus ₹150 delivery, and sells for ₹1800. Find profit percentage.|20%|30%;16.67%;25%|300/1500×100.
A|Fifteen students average 65. A new student scores 97. Find new average.|67|66;68;70|(975+97)/16.
M|A square field has area 36100 m². Find side length.|190 m|180 m;200 m;361 m|√36100=190.
N|Find the least positive integer divisible by each integer from 2 through 7.|420|210;840;360|LCM=420.
W|A alone takes 10 days and B 15 days. Find combined time.|6 days|25 days;12 days;5 days|1/10+1/15=1/6.
R|₹21600 is divided between A and B in ratio 2:7. Find B's share.|₹16800|₹15120;₹4800;₹14400|21600×7/9.
N|Which number is not divisible by 9?|98967|94896;84996;68949|Digit sum of 98967 is 39; others 36.
F|Choose the smallest fraction.|5/9|3/5;9/13;7/11|5/9 ≈ 0.556.
D|HKNQ becomes LORU. Encode BEHK.|FILO|GJMP;DGJM;EHKN|Shift forward four.
V|Which word cannot be made from MAINTENANCE?|TAIL|TEAM;MEAN;NEAT|L is absent.
X|A person travels 5 km west then 12 km north. Find direct distance.|13 km|15 km;17 km;7 km|√(5²+12²)=13.
Y|All snakes are reptiles. Some tigers eat grass. I: No snake is a reptile. II: All tigers eat grass. Which follows?|Neither|Only I;Only II;Both|I contradicts the premise, II overgeneralizes.
Y|Some balls are red. All boxes are empty. I: Some balls are red. II: Some boxes are not empty. Which follows?|Only I|Neither;Only II;Both|I repeats a premise; II contradicts one.
`,10);
past(2023,`
N|Ropes 18 m and 15 m are cut into equal longest possible pieces. How many pieces?|11|15;9;6|HCF 3; 6+5=11.
N|Arrange 36562 plants in the largest square grid. How many remain?|81|62;121;190|191²=36481.
A|A batter averages 25.5 after 30 matches and 28.7 after 40. Find mean of last ten.|38.3|32;28.7;35.5|(40×28.7−30×25.5)/10.
R|A class of 48 has boys:girls 5:3. How many girls join to make 6:5?|7|5;10;8|30 boys, 18 girls; need 25 girls.
P|Fuel price rises 20%. What consumption reduction keeps cost constant?|16⅔%|25%;20%;15%|1−1/1.2=1/6.
L|Selling at ₹475 incurs 5% loss. What price gives 5% profit?|₹525|₹498.75;₹500;₹550|CP 500; ×1.05.
S|A sum becomes eight times itself at simple interest in 15 years. Find annual rate.|46⅔%|53⅓%;40%;50%|700/15%.
R|A invests ₹8000 for 12 months and B ₹40000 for six. Find profit ratio A:B.|2:5|5:2;4:5;1:5|8000×12 : 40000×6.
R|Milk:water=4:3. Add 6 L water and ratio becomes 8:7. Find initial milk.|48 L|24 L;56 L;42 L|4x/(3x+6)=8/7, x=12.
W|A takes x days, B 3x days. Together 12 days. Find x.|16|18;9;12|4/(3x)=1/12.
H|A car goes 360 km at 40 km/h and returns at 60 km/h. Find average speed.|48 km/h|45 km/h;50 km/h;52 km/h|720/(9+6).
W|Taps together fill in 40 min, A alone in 60. Find B alone.|120 min|20 min;100 min;90 min|1/40−1/60=1/120.
J|Next term: 6,3,3,6,24,...|192|120;144;96|Multiply by 1/2,1,2,4,8.
T|Complete BMRG, DLTF, FKVE, HJXD,...|JIZC|JIZD;IJZC;JHYB|Columns shift +2,−1,+2,−1.
G|Pilot : cockpit :: surgeon : ?|Operating room|Classroom;Courtroom;Garage|Typical workplaces.
O|Order: 1 Seed, 2 Flower, 3 Fruit, 4 Tree.|1,4,2,3|1,2,4,3;2,1,4,3;4,1,3,2|Seed, tree, flower, fruit.
V|Which cannot be formed from CHARACTERISTIC?|SKATE|CAR;EARTH;RACE|K is absent.
X|A driver goes east, turns north, then left twice. Which direction now?|South|West;East;North|North, west, south.
O|A right of B; E left of B and right of C; A left of D. Who is second from left?|E|B;C;A|Order C,E,B,A,D.
Y|No tap is a nozzle. Some valves are taps. I: All nozzles are valves. II: All valves are nozzles. Which follows?|Neither|Only I;Only II;Both|I not established; II contradicted.
Y|All dogs are cats. Some monkeys are cats. I: Some monkeys are cats. II: No dog is a cat.|Only I|Only II;Both;Neither|I given; II contradicts premise.
Y|City residents travel in crowded buses and cross busy streets. I: Every city must have jams. II: City travel can be difficult.|Only II|Only I;Neither;Both|Only II is supported.
K|25 February 2008 was Monday. Which day was 2 March 2008?|Sunday|Monday;Tuesday;Saturday|Leap year; six days later.
Z|An upright analogue clock in a vertical mirror shows 9:50. Actual time?|2:10|8:40;9:10;3:50|12:00 minus 9:50; adapted from ambiguous source.
B|A girl's father is a man's mother's only son. What is the girl to him?|Daughter|Sister;Mother;Niece|The man himself is the father.
`,12);
past(2022,`
R|Ten identical machines produce 1000 plates/min. How many do 25 make in 5 min?|12500|5000;10000;2500|100×25×5.
M|A park has sides in ratio 3:2. Walking around at 6 km/h takes 20 min. Find area.|240000 m²|120000 m²;400000 m²;24000 m²|Perimeter 2000m; sides 600,400. Corrected key.
H|In a 100 m race X runs at 6 km/h, gives Y a 4m start and wins by 4s. Find Y's speed.|5.4 km/h|6.4 km/h;5.6 km/h;5 km/h|Y covers 96m in 64s.
Z|Between five and seven o'clock when are clock hands exactly opposite?|6:00|5:30;5:55;6:30|At 6:00 the angle is 180°.
Z|How far does hour hand rotate from 9am to 4pm?|210°|240°;270°;180°|7×30°.
W|X and Y together take 20 days, X alone 40. Find Y alone.|40 days|30 days;60 days;20 days|1/20−1/40=1/40.
M|A rectangle has perimeter 200m and side difference 20m. Find area.|2400 m²|1600 m²;2500 m²;2000 m²|Sides 60 and 40.
R|A hotel uses 700kg rice weekly. How many tonnes for 100 days?|10|14;100;7|100kg/day ×100 = 10 tonnes.
R|12 fans and 21 tables cost ₹30000. Find price of 8 fans and 14 tables.|₹20000|₹22500;₹15000;₹24000|Both quantities scaled by 2/3.
W|Food for 2000 people lasts 200 days. After 30 days, 1000 leave. How many more days does food last?|340|400;370;170|2000×170/1000. Corrected key.
P|A 100×25 plot becomes 50×75. Find area increase percentage.|50%|100%;33.33%;25%|1250/2500×100.
R|X takes 4h and Y 8h over equal distances. Find speed ratio X:Y.|2:1|1:2;1:1;4:1|Inverse of time ratio.
W|X alone needs 4 days, Y 5 days. Find combined time.|20/9 days|2 days;9/20 days;9 days|Rate 9/20.
H|X runs 1km in 250s and Y in 260s. By how many metres does X win?|38.46 m|25 m;50 m;40 m|1000−1000×250/260.
Z|Smaller angle between clock hands at 6:30?|15°|45°;0°;30°|195°−180°.
N|Calculate 976548×9999.|9764503452|9765480000;9765489999;9764503542|976548×10000−976548.
A|40 students average 100. A score of 100 was recorded as 50. Find correct average.|101.25|98.75;100.5;102.5|Add 50/40 to average.
L|Furniture sells for ₹110000 at 10% gain. What is loss percentage if sold at ₹80000?|20%|25%;10%;30%|CP 100000; loss 20000.
N|Calculate 9×99×999.|890109|899109;891000;900109|891×999.
L|A shop charges cost price for 1kg but supplies 900g. Find gain percentage.|11⅑%|12½%;10%;9%|100/900×100.
I|A tree is 6√3 m high with shadow 6m. Find elevation of sun.|60°|45°;30°;90°|tan θ=√3.
E|How many arrangements are possible with the five distinct letters MUSIC?|120|24;25;60|5!=120.
I|Two boats are on opposite sides of a 200m tower; elevation angles 30° and 45°. Find separation approximately.|546.41 m|346.41 m;200 m;400 m|200√3+200.
I|A plane at altitude 100m changes depression angle from 60° to 45° in 20s. Find speed approximately.|7.61 km/h|15.21 km/h;10 km/h;13.18 km/h|Distance change=100−100/√3; divide by 20, multiply 3.6. Adapted.
J|Find the wrong term: 3,31,131,351,739,1343,2211,3291,4931.|3291|739;2211;131|Odd cubes + consecutive even numbers; 15³+16=3391.
`,24);
const fmt=n=>String(Math.round(n*10000)/10000);
function num(t,q,a,wrong,e,unit="",mental=false){
const aa=fmt(a)+unit;const opts=[];
for(const x of [...wrong,a+1,a+2,a+3,a+4]){const v=fmt(x)+unit;if(v!==aa&&!opts.includes(v))opts.push(v);if(opts.length===3)break;}
add(names[t],q,aa,opts,e,0,mental);
}
const gcd=(a,b)=>b?gcd(b,a%b):a;
const shift=(s,k)=>[...s].map(c=>String.fromCharCode(65+(c.charCodeAt(0)-65+k+26)%26)).join("");
for(let i=0;i<16;i++){
 const p=200+40*i,r=[10,15,20,25][i%4],s=p*(1+r/100),l=p*(1-r/100);
 num("P",i%2?"A number decreases by "+r+"% to "+fmt(l)+". Find the original.":"A number increases by "+r+"% to "+fmt(s)+". Find the original.",p,[p-40,p+40,i%2?l:s],"Original = new value / (1 "+(i%2?"−":"+")+" "+r+"/100).");
 const cp=500+100*i;
 if(i%3===0)num("L","An article costs ₹"+cp+" and sells at "+r+"% profit. Find selling price.",cp*(1+r/100),[cp,cp*(1-r/100),cp+10],"SP = CP × (1 + "+r+"/100)."," rupees");
 else if(i%3===1)num("L","An article sells for ₹"+fmt(cp*(1-r/100))+" at "+r+"% loss. Find cost price.",cp,[cp-100,cp+100,cp*(1-r/100)],"CP = SP / (1 − "+r+"/100)."," rupees");
 else num("L","An item costs ₹"+cp+" and sells for ₹"+fmt(cp*(1+r/100))+". Find profit percentage.",r,[r+5,r-5,r*2],"Profit percentage = profit / CP × 100.","%");
 const d=2+i;
 if(i%2===0)num("W","A takes "+(2*d)+" days and B "+(6*d)+" days. How long together?",1.5*d,[d,2*d,3*d],"Combined rate 1/"+(2*d)+" + 1/"+(6*d)+"; invert."," days");
 else num("W","A alone takes "+(3*d)+" days; A and B together take "+(2*d)+" days. Find B alone.",6*d,[d,3*d,5*d],"B rate = 1/"+(2*d)+" − 1/"+(3*d)+"."," days");
 const n=5+i,m=35+i*2,delta=2+i%4;
 if(i%2===0)num("A",n+" values average "+m+". A new value of "+(m+(n+1)*delta)+" is added. Find new average.",m+delta,[m,m+delta+1,m-delta],"New total = old total + added value; divide by "+(n+1)+".");
 else num("A",n+" values average "+m+". A value of "+(m-3)+" is added in place of an old value, and average drops by "+delta+". Find removed value.",m-3+n*delta,[m-3,m+delta,m-3+n],"Removed = old total + replacement − new total.");
 const a=8+i,b=5+i;
 if(i%3===0)num("M","A square has area "+a*a+" m². Its sides triple. Find new area.",9*a*a,[3*a*a,6*a*a,a*a],"Area scales by 3²."," m²");
 else if(i%3===1)num("M","A rectangle is "+a+" by "+b+" metres. Both dimensions increase by 2m. Find new area.",(a+2)*(b+2),[a*b,(a+1)*(b+1),a*b+4],"New area = ("+a+"+2)×("+b+"+2)."," m²");
 else num("M","A square has area "+a*a+" m². Find side length.",a,[a+1,a-1,a*2],"Side = square root of area."," m");
 const x=2+i%4,y=5+i%3,k=300+100*i,total=(x+y)*k;
 num("R","₹"+total+" is shared in ratio "+x+":"+y+". Find "+(i%2?"first":"second")+" share.",(i%2?x:y)*k,[total,k,(i%2?y:x)*k],"Share = total × required parts / total parts."," rupees");
 const rr=[5,8,10,12][i%4],tt=2+i%3,principal=1000+500*i,si=principal*rr*tt/100;
 num("S",i%2?"A sum earns ₹"+si+" SI at "+rr+"% for "+tt+" years. Find principal.":"₹"+principal+" at "+rr+"% SI for "+tt+" years: find final amount.",i%2?principal:principal+si,[si,principal-si,principal+2*si],"SI = P×R×T/100; amount = P+SI."," rupees");
 const cr=[5,10,15,20][i%4],base=4000+400*i,amount=base*(1+cr/100)**2;
 num("C","A deposit becomes ₹"+fmt(amount)+" in 2 years at "+cr+"% annual compound interest. Find original.",base,[base+100,base-100,amount],"Principal = amount / (1 + rate/100)²."," rupees");
 if(i%4===0){const primes=[31,37,41,43];const a=primes[i/4];add(names.N,"Which number is prime?",a,[a*3,a*5,a*7],"The other three are composite.");}
 else if(i%4===1)num("N","Find the remainder of "+(123+i*11)+" divided by 7.",(123+i*11)%7,[0,2,4,6],"Divide by 7; the remainder is what is left.");
 else if(i%4===2)num("N","Find the positive square root of "+(20+i)**2+".",20+i,[10+i,22+i,40+i],"Find the number that squares to the given value.");
 else {const aa=6+i,bb=8+i;num("N","Find the LCM of "+aa+" and "+bb+".",aa*bb/gcd(aa,bb),[aa*bb,aa+bb,Math.max(aa,bb)],"LCM = product / HCF.");}
 const den=3+i;
 const fractions=[1,2,4,6].map(j=>"1/"+(den+j));
 add(names.F,"Which fraction is "+(i%2?"smallest":"greatest")+"?",fractions[i%2?3:0],fractions.filter((_,j)=>j!==(i%2?3:0)),"For equal positive numerators, a smaller denominator gives a larger fraction.");
 const words=["LAW","COURT","JUDGE","RIGHT","BOOK","TRIAL","ORDER","APPLE","MUSIC","CLOUD","LIGHT","GREEN","SCORE","BRAIN","PAPER","WORLD"];
 const kshift=i%7+1,word=words[i],reference="CODE",ks=i%2?kshift:-kshift;
 add(names.D,reference+" becomes "+shift(reference,ks)+". Encode "+word+".",shift(word,ks),[shift(word,ks+1),shift(word,ks+2),shift(word,ks+3)],"Shift every letter "+Math.abs(ks)+" place(s) "+(ks>0?"forward":"backward")+", wrapping at A/Z.",0,true);
 const trip=[[3,4,5],[5,12,13],[8,15,17],[7,24,25]][i%4].map(v=>v*(1+Math.floor(i/4)));
 num("X",i%2?"A person walks "+trip[0]+" km north and then east. The straight-line distance is "+trip[2]+" km. How far east?":"A person walks "+trip[0]+" km west then "+trip[1]+" km north. Find straight-line distance.",i%2?trip[1]:trip[2],[trip[0],trip[0]+trip[1],trip[2]+2],"Use Pythagoras: hypotenuse² = leg₁² + leg₂²."," km",true);
 const st=i%4,steps=i%3+1,seq=[st];for(let j=0;j<4;j++)seq.push(seq.at(-1)+steps+j);
 const letters=seq.map(v=>String.fromCharCode(65+v));
 add(names.T,"Complete the series "+letters.slice(0,4).join(", ")+", ...",letters[4],[String.fromCharCode(65+seq[4]-1),String.fromCharCode(65+seq[4]-2),String.fromCharCode(65+seq[4]+1)],"Letter gaps increase by one each step.",0,true);
 const u=2+i,v=4+i;
 num("U","If 2+3 gives 13 and 3+4 gives 25, what does "+u+"+"+v+" give?",u*u+v*v,[(u+v)**2,u*v,u+v],"Square each input and add.", "",true);
 const mrows=[
 ["G","Cat : kitten :: dog : ?","Puppy","Calf;Cub;Chick","Young animal."],
 ["G","Doctor : hospital :: teacher : ?","School","Court;Garage;Bank","Workplace."],
 ["G","Pen : writing :: brush : ?","Painting","Reading;Cooking;Running","Typical use."],
 ["G","Eye : sight :: ear : ?","Hearing","Touch;Taste;Smell","Sense organ and sense."],
 ["G","Cow : calf :: horse : ?","Foal","Lamb;Cub;Puppy","Young animal."],
 ["G","Book : pages :: tree : ?","Leaves","Roots;Fruit;Seeds","Comparable constituent parts."],
 ["V","Which cannot be formed from EDUCATION?","ZINC","COIN;DATE;TONE","Z is missing."],
 ["V","Which cannot be formed from INFORMATION?","FORMAL","TRAIN;RAIN;MAIN","L is missing."],
 ["V","Which cannot be formed from GOVERNMENT?","ZONE","TONE;MOVE;VOTE","Z is missing."],
 ["V","Which cannot be formed from HOSPITAL?","STYLE","TAIL;SHIP;POST","Y and E are missing."],
 ["B","P is Q's mother, Q is R's father. What is P to R?","Grandmother","Sister;Aunt;Mother","Mother of father."],
 ["B","M is N's brother; N is O's mother. M is O's what?","Uncle","Father;Brother;Grandfather","Mother's brother."],
 ["Y","All pens are tools. Some tools are red. I: All pens are tools. II: All pens are red.","Only I","Only II;Both;Neither","II cannot be inferred."],
 ["Y","No cats are dogs. Some pets are cats. I: Some pets are not dogs. II: All pets are cats.","Only I","Only II;Both;Neither","I follows from both premises."],
 ["G","Finger : hand :: toe : ?","Foot","Arm;Head;Leg","Part of a body region."],
 ["B","A is B's daughter, B is C's son. What is A to C?","Granddaughter","Mother;Sister;Aunt","Child of C's child."]
 ];
 const [t,q,a1,w,e]=mrows[i];add(names[t],q,a1,w.split(";"),e,0,true);
}
if(BANK.length!==335)throw Error("Unexpected bank size: "+BANK.length);
