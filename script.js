// ============================
// ACCESS CODE LOCK
// Change the code below to whatever you want:
// ============================
const ACCESS_CODE = "gpips2026";   // <-- EDIT THIS LINE TO CHANGE YOUR CODE
const LOCK_DURATION_MS = 5 * 60 * 1000; // 5 minutes

function checkLock(){
    let unlockedAt = localStorage.getItem("unlockedAt");
    let now = Date.now();

    if(unlockedAt && (now - Number(unlockedAt)) < LOCK_DURATION_MS){
        document.getElementById("lockScreen").style.display = "none";
    } else {
        document.getElementById("lockScreen").style.display = "flex";
        localStorage.removeItem("unlockedAt");
    }
}

document.getElementById("unlockBtn").addEventListener("click", function(){
    let entered = document.getElementById("accessCodeInput").value;

    if(entered === ACCESS_CODE){
        localStorage.setItem("unlockedAt", Date.now());
        document.getElementById("lockScreen").style.display = "none";
        document.getElementById("lockError").style.display = "none";
    } else {
        document.getElementById("lockError").style.display = "block";
    }
});

document.getElementById("accessCodeInput").addEventListener("keypress", function(e){
    if(e.key === "Enter"){
        document.getElementById("unlockBtn").click();
    }
});

checkLock();
setInterval(checkLock, 10000);


// ============================
// PAGE NAVIGATION (fixed - single source of truth)
// ============================
function showPage(pageId){
    document.getElementById("dashboardPage").style.display = "none";
    document.getElementById("trackerPage").style.display = "none";
    document.getElementById("markupPage").style.display = "none";

    document.getElementById(pageId).style.display = "block";

    if(pageId === "trackerPage") loadStats();
}

document.getElementById("dashboardBtn").addEventListener("click", ()=> showPage("dashboardPage"));
document.getElementById("trackerBtn").addEventListener("click", ()=> showPage("trackerPage"));
document.getElementById("markupBtn").addEventListener("click", ()=> showPage("markupPage"));


// ============================
// DASHBOARD DATA
// ============================
const data = {
    NASDAQ:{ bias:"Daily", structure:"H1", entry:"M15", session:"New York 🔥",
        timeRange:"2:30 PM - 5:30 PM WAT", move:"50 - 150 points",
        asia:"Liquidity building / consolidation", london:"Inducement + liquidity preparation", ny:"Main expansion move" },
    GBPJPY:{ bias:"H4", structure:"H1", entry:"M15", session:"London 🔥",
        timeRange:"8:00 AM - 11:00 AM WAT", move:"50 - 120 pips",
        asia:"Range creation", london:"Liquidity sweep + entry", ny:"Continuation or reversal" },
    GBPUSD:{ bias:"Daily", structure:"H1", entry:"M15", session:"London 🔥",
        timeRange:"8:00 AM - 12:00 PM WAT", move:"40 - 100 pips",
        asia:"Inducement", london:"Main liquidity move", ny:"Continuation / reversal" },
    EURUSD:{ bias:"Daily", structure:"H1", entry:"M15", session:"London 🔥",
        timeRange:"8:00 AM - 11:00 AM WAT", move:"25 - 70 pips",
        asia:"Consolidation", london:"Sweep + displacement", ny:"Continuation" },
    USDJPY:{ bias:"H4", structure:"H1", entry:"M15", session:"London + New York 🔥",
        timeRange:"8:00 AM - 10:00 AM & 2:30 PM - 4:30 PM WAT", move:"40 - 100 pips",
        asia:"JPY liquidity creation", london:"Break of structure", ny:"Continuation" },
    BTCUSD:{ bias:"Daily", structure:"H4 / H1", entry:"M15", session:"New York 🔥",
        timeRange:"2:00 PM - 6:00 PM WAT", move:"$500 - $2000",
        asia:"Accumulation", london:"Liquidity creation", ny:"Expansion" }
};

function updatePair(){
    let pair = document.getElementById("pairSelect").value;
    let d = data[pair];

    document.getElementById("pairName").innerHTML = pair;
    document.getElementById("bias").innerHTML = d.bias;
    document.getElementById("structure").innerHTML = d.structure;
    document.getElementById("entry").innerHTML = d.entry;
    document.getElementById("session").innerHTML = d.session;
    document.getElementById("timeRange").innerHTML = d.timeRange;
    document.getElementById("move").innerHTML = d.move;
    document.getElementById("asia").innerHTML = d.asia;
    document.getElementById("london").innerHTML = d.london;
    document.getElementById("ny").innerHTML = d.ny;
}

document.getElementById("pairSelect").addEventListener("change", updatePair);


// ============================
// CLOCK
// ============================
function clock(){
    let now = new Date();
    let options = { timeZone:"Africa/Lagos", hour:"2-digit", minute:"2-digit", second:"2-digit" };
    document.getElementById("time").innerHTML = now.toLocaleTimeString("en-US", options);
}
setInterval(clock, 1000);


// ============================
// SESSION DETECTOR
// ============================
function sessionDetector(){
    let now = new Date();
    let nigeriaTime = new Date(now.toLocaleString("en-US", { timeZone:"Africa/Lagos" }));
    let hour = nigeriaTime.getHours();

    let session="", message="", next="", endHour;

    if(hour>=0 && hour<8){
        session="🌏 ASIA SESSION ACTIVE";
        message="Liquidity Building • Consolidation • Avoid forcing entries";
        endHour=8; next="London Session 8:00 AM WAT";
    } else if(hour>=8 && hour<12){
        session="🇬🇧 LONDON SESSION ACTIVE 🔥";
        message="Liquidity Sweep • Inducement • Best Forex Entry Window";
        endHour=12; next="New York Session 2:30 PM WAT";
    } else if(hour>=12 && hour<14){
        session="⏳ TRANSITION PERIOD";
        message="Waiting • Liquidity Formation • No Rush";
        endHour=14; next="New York Session 2:30 PM WAT";
    } else if(hour>=14 && hour<18){
        session="🇺🇸 NEW YORK SESSION ACTIVE 🔥";
        message="Expansion • Strong Movement • NASDAQ/BTC Focus";
        endHour=18; next="Late New York";
    } else {
        session="🌙 LATE NEW YORK SESSION";
        message="Low Liquidity • Manage Trades • Prepare Tomorrow";
        endHour=24; next="Asia Session Midnight";
    }

    document.getElementById("activeSession").innerHTML = session;
    document.getElementById("sessionMessage").innerHTML = message;
    document.getElementById("nextSession").innerHTML = next;

    let end = new Date(nigeriaTime);
    end.setHours(endHour,0,0,0);
    let difference = end - nigeriaTime;

    let hours = Math.floor(difference/(1000*60*60));
    let minutes = Math.floor((difference%(1000*60*60))/(1000*60));
    let seconds = Math.floor((difference%(1000*60))/1000);

    document.getElementById("sessionCountdown").innerHTML = `${hours}h ${minutes}m ${seconds}s`;

    let totalHours=8;
    let elapsed = hour-(endHour-totalHours);
    let progress = (elapsed/totalHours)*100;
    if(progress<0) progress=0;
    if(progress>100) progress=100;
    document.getElementById("sessionProgress").style.width = progress+"%";
}
setInterval(sessionDetector, 1000);


// ============================
// WIN RATE TRACKER
// ============================
function saveTrade(){
    let pair = document.getElementById("tradePair").value;
    let result = document.getElementById("result").value;
    let pips = Number(document.getElementById("pips").value);

    let trades = JSON.parse(localStorage.getItem("trades")) || [];
    trades.push({ pair, result, pips });
    localStorage.setItem("trades", JSON.stringify(trades));

    alert("Trade Saved ✅");
    loadStats();
}

function loadStats(){
    let trades = JSON.parse(localStorage.getItem("trades")) || [];
    let html = "";
    let pairs = ["NASDAQ","GBPJPY","GBPUSD","EURUSD","USDJPY","BTCUSD"];

    pairs.forEach(pair=>{
        let pairData = trades.filter(t=>t.pair===pair);
        let wins = pairData.filter(t=>t.result==="win").length;
        let losses = pairData.filter(t=>t.result==="loss").length;
        let total = wins+losses;
        let rate = total===0 ? 0 : Math.round((wins/total)*100);
        let avg = pairData.length===0 ? 0 : Math.round(pairData.reduce((a,b)=>a+b.pips,0)/pairData.length);

        html += `
            <hr>
            <h4>${pair}</h4>
            Trades: ${total}<br>
            Wins: ${wins}<br>
            Losses: ${losses}<br>
            Win Rate: ${rate}%<br>
            Average Move: ${avg}
        `;
    });

    document.getElementById("stats").innerHTML = html;
}


// ============================
// CHART MARKUP TOOL (dual panel, auto-persist)
// ============================
const labelColors = {
    BOS:"#ff4444", CHoCH:"#ffaa00", OB:"#00ff88",
    LIQ:"#00aaff", HH:"#ffffff", HL:"#ffffff",
    LH:"#ffffff", LL:"#ffffff", line:"#ffd700", box:"#ffd700"
};

function initPanel(panelEl){
    const panelId = panelEl.dataset.panel;
    const storageKey = "markupPanel_" + panelId;

    const canvas = panelEl.querySelector(".markupCanvas");
    const ctx = canvas.getContext("2d");
    const upload = panelEl.querySelector(".imgUpload");
    const toolBtns = panelEl.querySelectorAll(".toolBtn");
    const activeLabel = panelEl.querySelector(".activeToolLabel span");

    let bgImage = null;
    let scale = 1;
    let currentTool = "line";
    let drawing = false;
    let startX, startY;
    let history = [];

    function saveState(){
        if(!bgImage) return;
        localStorage.setItem(storageKey, JSON.stringify({
            imgSrc: bgImage.src, scale: scale, history: history
        }));
    }

    function loadState(){
        let saved = localStorage.getItem(storageKey);
        if(!saved) return;
        let data = JSON.parse(saved);

        bgImage = new Image();
        bgImage.onload = function(){
            scale = data.scale || 1;
            history = data.history || [];
            resizeCanvasToImage();
            redraw();
        };
        bgImage.src = data.imgSrc;
    }

    function resizeCanvasToImage(){
        canvas.width = bgImage.naturalWidth * scale;
        canvas.height = bgImage.naturalHeight * scale;
    }

    function redraw(){
        if(!bgImage) return;
        ctx.clearRect(0,0,canvas.width,canvas.height);
        ctx.drawImage(bgImage, 0, 0, canvas.width, canvas.height);

        history.forEach(item=>{
            ctx.strokeStyle = labelColors[item.type] || "#ffd700";
            ctx.fillStyle = labelColors[item.type] || "#ffd700";
            ctx.lineWidth = 2;
            ctx.font = "bold 16px Arial";

            if(item.type === "box"){
                ctx.strokeRect(item.x1, item.y1, item.x2-item.x1, item.y2-item.y1);
            } else {
                ctx.beginPath();
                ctx.moveTo(item.x1, item.y1);
                ctx.lineTo(item.x2, item.y2);
                ctx.stroke();
                if(item.type !== "line"){
                    ctx.fillText(item.type, item.x2 + 6, item.y2);
                }
            }
        });
    }

    upload.addEventListener("change", function(e){
        let file = e.target.files[0];
        if(!file) return;

        let reader = new FileReader();
        reader.onload = function(evt){
            bgImage = new Image();
            bgImage.onload = function(){
                scale = 1;
                history = [];
                resizeCanvasToImage();
                redraw();
                saveState();
            };
            bgImage.src = evt.target.result;
        };
        reader.readAsDataURL(file);
    });

    toolBtns.forEach(btn=>{
        btn.addEventListener("click", function(){
            toolBtns.forEach(b=>b.classList.remove("active"));
            btn.classList.add("active");
            currentTool = btn.dataset.tool;
            activeLabel.textContent = currentTool;
        });
    });

    canvas.addEventListener("mousedown", function(e){
        if(!bgImage) return;
        let rect = canvas.getBoundingClientRect();
        startX = e.clientX - rect.left;
        startY = e.clientY - rect.top;
        drawing = true;
    });

    canvas.addEventListener("mousemove", function(e){
        if(!drawing || !bgImage) return;
        let rect = canvas.getBoundingClientRect();
        let x = e.clientX - rect.left;
        let y = e.clientY - rect.top;

        redraw();
        ctx.strokeStyle = labelColors[currentTool] || "#ffd700";
        ctx.lineWidth = 2;

        if(currentTool === "box"){
            ctx.strokeRect(startX, startY, x-startX, y-startY);
        } else {
            ctx.beginPath();
            ctx.moveTo(startX, startY);
            ctx.lineTo(x, y);
            ctx.stroke();
        }
    });

    canvas.addEventListener("mouseup", function(e){
        if(!drawing || !bgImage) return;
        let rect = canvas.getBoundingClientRect();
        let x = e.clientX - rect.left;
        let y = e.clientY - rect.top;

        history.push({type:currentTool, x1:startX, y1:startY, x2:x, y2:y});
        drawing = false;
        redraw();
        saveState();
    });

    panelEl.querySelector(".undoBtn").addEventListener("click", function(){
        history.pop();
        redraw();
        saveState();
    });

    panelEl.querySelector(".clearBtn").addEventListener("click", function(){
        history = [];
        bgImage = null;
        ctx.clearRect(0,0,canvas.width,canvas.height);
        canvas.width = 0;
        canvas.height = 0;
        localStorage.removeItem(storageKey);
    });

    panelEl.querySelector(".zoomInBtn").addEventListener("click", function(){
        if(!bgImage) return;
        scale += 0.2;
        resizeCanvasToImage();
        redraw();
        saveState();
    });

    panelEl.querySelector(".zoomOutBtn").addEventListener("click", function(){
        if(!bgImage || scale <= 0.4) return;
        scale -= 0.2;
        resizeCanvasToImage();
        redraw();
        saveState();
    });

    panelEl.querySelector(".saveImgBtn").addEventListener("click", function(){
        if(!bgImage) return;
        let link = document.createElement("a");
        link.download = "chart-markup-panel" + panelId + ".png";
        link.href = canvas.toDataURL();
        link.click();
    });

    loadState();
}

document.querySelectorAll(".markupPanel").forEach(initPanel);


// ============================
// INIT ON LOAD
// ============================
clock();
updatePair();
sessionDetector();
showPage("dashboardPage");