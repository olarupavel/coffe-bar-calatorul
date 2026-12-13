// [name, weight/volume, price, description]
const M={
"Pizza":[
["Margherita","390g",120,"sos de roșii, mozzarella, parmezan, ulei de măsline"],
["Mortadella","540g",130,"mozzarella, salam mortadella, parmezan"],
["Quattro formaggi","480g",130,"pecorino, mozzarella, gorgonzola, parmezan"],
["Diavola","540g",130,"mozzarella, salam picant, roșii cherry, parmezan"],
["Patatosa","540g",130,"mozzarella, cartofi, crenvurști"],
["Peperoni","540g",130,"mozzarella, cârnăciori, ardei dulce, parmezan"],
["Gorgonzola","480g",130,"mozzarella, gorgonzola, pară, parmezan"],
["Siciliana","540g",140,"mozzarella, salam picant, măsline, anchois, oregano"],
["Tonno","540g",140,"mozzarella, ton, ceapă roșie"],
["Pesto","540g",140,"pesto, mozzarella, mortadella, parmezan"],
["Prosciutto Funghi","540g",130,"mozzarella, șuncă fiartă, ciuperci champignon"],
["Prosciutto Crudo","540g",140,"mozzarella, prosciutto crud, rucola, parmezan"],
["Călătorul","540g",145,"mozzarella, legume la grătar, carne de porc la cuptor, parmezan"],
["Ortolana","480g",130,"mozzarella, legume la grătar, parmezan"],
["Nutella","390g",120,"Nutella, zahăr pudră, nuci"]],
"Supe & aperitive":[
["__","Supe"],
["Zeamă cu tăiței de casă","300g",65,"pui, supă de pui, tăiței, legume"],
["Soleancă","300g",85,"murături, lămâie, măsline, smântână, salam"],
["__","Aperitive"],
["Bruschetta cu ciuperci și cașcaval","120g",65,"ciabatta, usturoi, ciuperci, cașcaval"],
["Bruschetta","100g",45,"ciabatta, usturoi, roșii, oregano"]],
"Salate":[
["Salată cesar","360g",95,"piept de pui, cherry, ouă, parmezan, crutoane"],
["Salată cesar cu crevete","360g",135,"crevete, cherry, ouă, parmezan, crutoane"],
["Salată grecească","360g",85,"legume proaspete, telemea, măsline, oregano"],
["Salată mozzarella","360g",145,"mozzarella, cherry, pesto, nuci"],
["Salată cu ton","360g",145,"ton, ouă de prepeliță, cherry, mazăre"]],
"Carne":[
["Costiță de porc","920g",285,"lipie la cuptor, cartofi, sos de usturoi, adjika, murături"],
["Ciolan de porc","920g",335,"cartofi la cuptor, sos de usturoi, murături"],
["Pulpă de rață la cuptor","970g",295,"legume la grătar, piure, sos roșu, lipie"],
["Carne de miel la cuptor","860g",325,"legume, lipie, sos alb de usturoi, murături"]],
"Garnituri":[
["Cartofi pai","180g",55,"ketchup"],
["Bile de cartofi","180g",65,"sos de usturoi"],
["Asorti de cartofi","300g",95,"pai, bile, sos de usturoi, ketchup"],
["Cartofi copți la cuptor","300g",95,"sos de usturoi"],
["Naghets din file de pui","280g",85,"sos de usturoi"],
["Aripioare de pui pane","320g",125,""],
["Legume coapte la grătar","250g",105,""]],
"Plăcinte & sandvișuri":[
["__","Plăcinte"],
["Plăcinte cu brânză de vaci și verdeață","250g",30,""],
["Plăcinte cu carne","250g",30,""],
["Plăcinte cu cartofi","250g",25,""],
["Plăcintă cu varză","250g",25,""],
["__","Sandvișuri"],
["Săndvici cu cârnăcior de porc","380g",95,"legume la grătar, cartofi, sos de usturoi"],
["Săndvici cu salam mix","380g",95,"cașcaval, legume la grătar, cartofi"],
["Săndvici cu carne de porc","380g",105,"legume la grătar, cartofi, sos de usturoi"]],
"Gustări":[
["Assorti","450g",185,"salamuri, brânzeturi, pâine neagră, murături · la comandă"],
["Assorti de murături","",95,"la comandă"],
["Asorti de legume","350g",85,"roșii, castraveți, ardei, țelină, telemea · la comandă"]],
"Cafea & ceai":[
["Espresso","",25,""],["Espresso macchiato","",25,""],["Americano","",25,""],["Cappuccino","",30,""],["Latte","",30,""],["Ciocolată caldă","",30,""],["Ceai la plic","",25,""],["Ceai infuzie","",30,""]],
"Cocktailuri":[
["Aperol spritz","",85,""],["Martini spritz","",85,""],["Campari orange","",95,""],["Blue Lagoon","",105,""],["Mojito Lime","",105,""],["Mojito Lime fără alcool","",65,""]],
"Răcoritoare":[
["Coca-Cola / Sprite / Fanta","250ml",20,""],["Schweppes Pink Tonic / Bitter Lemon","250ml",20,""],["Cappy","330ml",25,""],["Fuze Tea","500ml",25,""],["Dorna (sticlă)","330ml",25,""],["Dorna (sticlă)","750ml",35,""],["Dorna plastic, carbogazată / plată","500ml",20,""],["Suc Naturalis","200ml",15,""],["Suc Vita","200ml",25,""],["Burn energizant","200ml",45,""],["Cvas la halbă","500ml",20,""],["Mojito la halbă","500ml",20,""]],
"Bere":[
["__","La sticlă"],
["Timișoreana blondă","500ml",45,""],["Efes blondă / zero","500ml",45,""],["Kozel blondă / brună","500ml",45,""],["Weissbier","500ml",65,""],["Corona Extra","335ml",55,""],
["__","La halbă"],
["Aga Kvartals","500ml",25,""],["Timișoreana","500ml",25,""],["Hopfenbräu Vollbier","500ml",25,""]],
"Vin":[
["__","Spumante · 750ml"],
["Mionetto Prosecco Valdobbiadene DOCG","",295,""],["Mionetto Prosecco Treviso Brut","",255,""],["Mionetto Prosecco Rosé DOC","",255,""],["Martini dulce alb","",335,""],["Cricova Cuvée Brut alb","",335,""],["Cricova Crisecco Brut / Brut Rosé / Lacrima dulce","",195,""],
["__","Purcari · 750ml"],
["Rosé / Chardonnay / Viorica / Pinot Grigio / Cabernet Sauvignon","",235,""],["Rară Neagră","",245,""],["Negru de Purcari","",795,""],
["__","Crama Tătaru · 750ml"],
["Cabernet Merlot medaliat","",295,""],["Cabernet Sauvignon · Fetească regală · Fetească neagră · Chardonnay · Rosé demidulce","",195,""],["Cabernet Merlot sec roșu","",175,""],["Aligote · Muscat alb sec","",185,""],["Muscat Ottonel desert dulce","",225,""],
["__","Crama Tudor · 750ml"],
["Fetească regală · Chardonnay · Pinot Noir · Merlot","",185,""],
["__","Crama Vulpe · 750ml"],
["Cabernet Sauvignon (roșu / rosé) · Chardonnay · Sauvignon Blanc · Viorica","",195,""],
["__","Vin de casă roșu"],
["200ml","",25,""],["500ml","",45,""],["1 litru","",65,""]],
"Vodcă & divin":[
["__","Preț 50ml / sticlă 500ml"],
["Călărași 5 ani","",'35 / 330',""],["Călărași 7 ani","",'45 / 480',""],["Călărași 10 ani","",'65 / 630',""],["Călărași XO 10 ani","",'65 / 630',""],
["Bardar 5 ani","",'35 / 350',""],["Bardar 7 ani","",'45 / 430',""],["Bardar 10 ani","",'55 / 530',""],["Finlandia","",'65 / 640',""],
["Jameson (50ml)","",85,""],["Jack Daniels (50ml)","",85,""]]
};
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");
const tabs=document.getElementById("tabs"),panels=document.getElementById("panels");
Object.keys(M).forEach((k,i)=>{
 const b=document.createElement("button");b.textContent=k;b.onclick=()=>show(i);tabs.append(b);
 const p=document.createElement("div");p.className="panel";
 p.innerHTML='<div class="items">'+M[k].map(x=>x[0]==="__"?`<h3 class="sub">${esc(x[1])}</h3>`:
 `<div class="it"><div class="r"><span class="n">${esc(x[0])}</span><span class="f"></span><span class="p">${x[2]} lei</span></div>${(x[1]||x[3])?`<div class="d">${[x[1],x[3]].filter(Boolean).map(esc).join(" · ")}</div>`:""}</div>`).join("")+'</div>';
 panels.append(p);
});
function show(i){[...tabs.children].forEach((b,j)=>b.classList.toggle("on",i===j));[...panels.children].forEach((p,j)=>p.classList.toggle("on",i===j))}
show(0);

// hours: Mon 8-16, Tue-Sun 8-24
const days=["Duminică","Luni","Marți","Miercuri","Joi","Vineri","Sâmbătă"];
const H={1:[8,16]};for(const d of [0,2,3,4,5,6])H[d]=[8,24];
const now=new Date(),td=now.getDay();
document.getElementById("hours").innerHTML=[1,2,3,4,5,6,0].map(d=>`<tr class="${d===td?"today":""}"><td>${days[d]}</td><td>${H[d][0]}:00 – ${H[d][1]===24?"00":H[d][1]}:00</td></tr>`).join("");
const h=now.getHours()+now.getMinutes()/60,[a,b]=H[td],open=h>=a&&h<b;
document.getElementById("dot").classList.toggle("on",open);
document.getElementById("status").textContent=open?`Deschis acum · până la ${b===24?"00":b}:00`:"Închis acum · program: vezi mai jos";
document.getElementById("y").textContent=now.getFullYear();
