const data = {


NASDAQ:{
bias:"Daily",
structure:"H1",
entry:"M15",
session:"New York 🔥",
timeRange:"2:30 PM - 5:30 PM WAT",
move:"50 - 150 points",

asia:"Liquidity building / consolidation",

london:"Inducement + liquidity preparation",

ny:"Main expansion move"
},


GBPJPY:{
bias:"H4",
structure:"H1",
entry:"M15",
session:"London 🔥",
timeRange:"8:00 AM - 11:00 AM WAT",
move:"50 - 120 pips",

asia:"Range creation",

london:"Liquidity sweep + entry",

ny:"Continuation or reversal"
},


GBPUSD:{
bias:"Daily",
structure:"H1",
entry:"M15",
session:"London 🔥",
timeRange:"8:00 AM - 12:00 PM WAT",
move:"40 - 100 pips",

asia:"Inducement",

london:"Main liquidity move",

ny:"Continuation / reversal"
},


EURUSD:{
bias:"Daily",
structure:"H1",
entry:"M15",
session:"London 🔥",
timeRange:"8:00 AM - 11:00 AM WAT",
move:"25 - 70 pips",

asia:"Consolidation",

london:"Sweep + displacement",

ny:"Continuation"
},


USDJPY:{
bias:"H4",
structure:"H1",
entry:"M15",
session:"London + New York 🔥",
timeRange:"8:00 AM - 10:00 AM & 2:30 PM - 4:30 PM WAT",
move:"40 - 100 pips",

asia:"JPY liquidity creation",

london:"Break of structure",

ny:"Continuation"
},


BTCUSD:{
bias:"Daily",
structure:"H4 / H1",
entry:"M15",
session:"New York 🔥",
timeRange:"2:00 PM - 6:00 PM WAT",
move:"$500 - $2000",

asia:"Accumulation",

london:"Liquidity creation",

ny:"Expansion"
}


};



function updatePair(){

let pair=document.getElementById("pairSelect").value;

let d=data[pair];


document.getElementById("pairName").innerHTML=pair;


document.getElementById("bias").innerHTML=d.bias;

document.getElementById("structure").innerHTML=d.structure;

document.getElementById("entry").innerHTML=d.entry;

document.getElementById("session").innerHTML=d.session;

document.getElementById("timeRange").innerHTML=d.timeRange;

document.getElementById("move").innerHTML=d.move;


document.getElementById("asia").innerHTML=d.asia;

document.getElementById("london").innerHTML=d.london;

document.getElementById("ny").innerHTML=d.ny;


}



document.getElementById("pairSelect")
.addEventListener("change",updatePair);



function clock(){

let now=new Date();


let options={

timeZone:"Africa/Lagos",

hour:"2-digit",

minute:"2-digit",

second:"2-digit"

};


document.getElementById("time").innerHTML=

now.toLocaleTimeString("en-US",options);

}


setInterval(clock,1000);


clock();

updatePair();





setInterval(sessionDetector,1000);

sessionDetector();




function saveTrade(){


let pair=document.getElementById("tradePair").value;


let result=document.getElementById("result").value;


let pips=Number(document.getElementById("pips").value);



let trades=

JSON.parse(localStorage.getItem("trades")) || [];



trades.push({

pair,

result,

pips

});



localStorage.setItem(

"trades",

JSON.stringify(trades)

);



alert("Trade Saved ✅");


loadStats();


}






function loadStats(){


let trades=

JSON.parse(localStorage.getItem("trades")) || [];



let html="";



let pairs=[

"NASDAQ",

"GBPJPY",

"GBPUSD",

"EURUSD",

"USDJPY",

"BTCUSD"

];



pairs.forEach(pair=>{


let data=

trades.filter(t=>t.pair===pair);



let wins=

data.filter(t=>t.result==="win").length;



let losses=

data.filter(t=>t.result==="loss").length;



let total=

wins+losses;



let rate=

total===0 ? 0 :

Math.round((wins/total)*100);



let avg=

data.length===0 ? 0 :

Math.round(

data.reduce((a,b)=>a+b.pips,0)

/

data.length

);



html += `

<hr>

<h4>${pair}</h4>

Trades: ${total}

<br>

Wins: ${wins}

<br>

Losses: ${losses}

<br>

Win Rate: ${rate}%

<br>

Average Move: ${avg}

`;



});



document.getElementById("stats")

.innerHTML=html;


}

function sessionDetector(){


let now=new Date();


let nigeriaTime=new Date(

now.toLocaleString("en-US",{

timeZone:"Africa/Lagos"

})

);


let hour=nigeriaTime.getHours();

let minute=nigeriaTime.getMinutes();



let session="";
let message="";
let next="";
let endHour;



if(hour>=0 && hour<8){

session="🌏 ASIA SESSION ACTIVE";

message=
"Liquidity Building • Consolidation • Avoid forcing entries";

endHour=8;

next="London Session 8:00 AM WAT";


}


else if(hour>=8 && hour<12){


session="🇬🇧 LONDON SESSION ACTIVE 🔥";

message=
"Liquidity Sweep • Inducement • Best Forex Entry Window";


endHour=12;

next="New York Session 2:30 PM WAT";


}



else if(hour>=12 && hour<14){


session="⏳ TRANSITION PERIOD";

message=
"Waiting • Liquidity Formation • No Rush";


endHour=14;

next="New York Session 2:30 PM WAT";


}



else if(hour>=14 && hour<18){


session="🇺🇸 NEW YORK SESSION ACTIVE 🔥";

message=
"Expansion • Strong Movement • NASDAQ/BTC Focus";


endHour=18;

next="Late New York";


}



else{


session="🌙 LATE NEW YORK SESSION";


message=
"Low Liquidity • Manage Trades • Prepare Tomorrow";


endHour=24;

next="Asia Session Midnight";


}




document.getElementById("activeSession")
.innerHTML=session;



document.getElementById("sessionMessage")
.innerHTML=message;



document.getElementById("nextSession")
.innerHTML=next;




// COUNTDOWN


let end=new Date(nigeriaTime);


end.setHours(endHour,0,0,0);



let difference=end-nigeriaTime;



let hours=Math.floor(difference/(1000*60*60));


let minutes=Math.floor(

(difference%(1000*60*60))/(1000*60)

);


let seconds=Math.floor(

(difference%(1000*60))/1000

);



document.getElementById("sessionCountdown")

.innerHTML=

`${hours}h ${minutes}m ${seconds}s`;




// progress bar


let totalHours=8;


let elapsed=

hour-(endHour-totalHours);


let progress=

(elapsed/totalHours)*100;


if(progress<0) progress=0;

if(progress>100) progress=100;


document.getElementById("sessionProgress")

.style.width=

progress+"%";


}




document.getElementById("dashboardBtn").onclick = function(){

document.getElementById("dashboardPage").style.display="block";

document.getElementById("trackerPage").style.display="none";

};



document.getElementById("trackerBtn").onclick = function(){

document.getElementById("dashboardPage").style.display="none";

document.getElementById("trackerPage").style.display="block";

loadStats();

};