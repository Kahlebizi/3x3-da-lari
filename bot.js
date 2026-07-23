let touchHistory = [];
let lastBallSpeed = 0;

const goalMessages = [
    "🔥 {player} meteu um balaço!",
    "🚀 QUE GOLAÇO! {player} acertou um chute absurdo!",
    "⚡ {player} mandou uma pancada!",
    "🎯 Frieza total de {player}!",
    "💥 {player} não perdoou!"
];

let lastActivity = {};
let afkWarning = {};

function getBallSpeed(room){
    let ball = room.getBallPosition();
    if(!ball) return 0;
    let speed = Math.sqrt(ball.x * ball.x + ball.y * ball.y);
    return (speed * 3.6).toFixed(2);
}

function playerJoin(room, player){
    createProfile(player);
    lastActivity[player.id] = Date.now();
    room.sendAnnouncement("👋 Bem-vindo ao 3x3 Da Lari🖤, " + player.name + "!", player.id, 0xFFFFFF, "bold");
}

function playerLeave(player){
    delete lastActivity[player.id];
    delete afkWarning[player.id];
    touchHistory = touchHistory.filter(id => id != player.id);
}

function playerActivity(player){
    lastActivity[player.id] = Date.now();
    afkWarning[player.id] = false;
}

function playerBallKick(room, player){
    touchHistory.push(player.id);
    if(touchHistory.length > 5){
        touchHistory.shift();
    }
    lastActivity[player.id] = Date.now();
    lastBallSpeed = getBallSpeed(room);
}

function teamGoal(room){
    if(touchHistory.length == 0) return;

    let players = room.getPlayerList();
    let scorerId = touchHistory[touchHistory.length - 1];
    let scorer = players.find(p => p.id == scorerId);

    if(!scorer) return;

    addGoal(scorer.name);

    let message = goalMessages[Math.floor(Math.random() * goalMessages.length)];
    message = message.replace("{player}", scorer.name);

    let assistId = touchHistory[touchHistory.length - 2];
    let assist = players.find(p => p.id == assistId);

    if(assist && assist.team == scorer.team && assist.id != scorer.id){
        addAssist(assist.name);
        message += "\n🎯 Assistência: " + assist.name;
    }

    message += "\n⚽ Velocidade da bola: " + lastBallSpeed + " km/h";

    room.sendAnnouncement(message, null, 0xFFD700, "bold");

    touchHistory = [];
    lastBallSpeed = 0;
}

function startAFK(room){
    setInterval(function(){
        let players = room.getPlayerList();
        if(!players) return;

        players.forEach(function(player){
            if(player.team == 0) return;

            let inactive = Date.now() - (lastActivity[player.id] || Date.now());

            if(inactive >= 10000 && !afkWarning[player.id]){
                afkWarning[player.id] = true;
                room.sendAnnouncement("⚠️ " + player.name + ", você está parado! Se não se mexer nos próximos 10 segundos será kickado.", player.id, 0xFFAA00, "bold");
            }

            if(inactive >= 20000 && afkWarning[player.id]){
                room.kickPlayer(player.id, "AFK", false);
                delete lastActivity[player.id];
                delete afkWarning[player.id];
            }
        });
    }, 1000);
}