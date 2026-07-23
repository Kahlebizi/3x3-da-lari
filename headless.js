
// =====================================
// 3x3 Da Lari🖤
// Headless Build
// =====================================




// =====================================
// database.js
// =====================================

let database = {};

const DATABASE_KEY = "3x3DaLari_players";

// Carregar banco
function loadDatabase(){
    let saved = localStorage.getItem(DATABASE_KEY);
    if(saved){
        database = JSON.parse(saved);
    }
    return database;
}

// Salvar banco
function saveDatabase(){
    localStorage.setItem(DATABASE_KEY, JSON.stringify(database));
}

// Criar perfil
function createProfile(player){
    loadDatabase();

    if(!database[player.name]){
        database[player.name] = {
            name: player.name,
            goals: 0,
            assists: 0,
            wins: 0,
            losses: 0,
            games: 0,
            uniform: "Nenhum"
        };

        saveDatabase();
    }
}

// Buscar perfil
function getProfile(name){
    loadDatabase();
    return database[name];
}

// Todos jogadores
function getAllPlayers(){
    loadDatabase();
    return database;
}

// Adicionar gol
function addGoal(name){
    loadDatabase();
    if(!database[name]) return;
    database[name].goals++;
    saveDatabase();
}

// Adicionar assistência
function addAssist(name){
    loadDatabase();
    if(!database[name]) return;
    database[name].assists++;
    saveDatabase();
}

// Vitória
function addWin(name){
    loadDatabase();
    if(!database[name]) return;
    database[name].wins++;
    saveDatabase();
}

// Derrota
function addLoss(name){
    loadDatabase();
    if(!database[name]) return;
    database[name].losses++;
    saveDatabase();
}

// Partida jogada
function addGame(name){
    loadDatabase();
    if(!database[name]) return;
    database[name].games++;
    saveDatabase();
}

// Definir Uniforme
function setPlayerUniform(name, uniform){
    loadDatabase();
    if(!database[name]) return;
    database[name].uniform = uniform;
    saveDatabase();
}

// Mantido como alias para compatibilidade
function setUniform(name, uniform){
    setPlayerUniform(name, uniform);
}






// =====================================
// ranks.js
// =====================================

function getRank(data){
    if(!data) return { emoji: "🤖", name: "Iniciantes" };

    let total = (data.goals || 0) + (data.assists || 0);

    if(total < 150){
        return { emoji: "🤖", name: "Iniciantes" };
    }
    if(total < 300){
        return { emoji: "🥉", name: "Bronze" };
    }
    if(total < 500){
        return { emoji: "🥈", name: "Prata" };
    }
    if(total < 1000){
        return { emoji: "🥇", name: "Ouro" };
    }

    return { emoji: "🌟", name: "Estrela" };
}

function getRankTag(data){
    let rank = getRank(data);
    return "[" + rank.emoji + "]";
}

function getProgress(data){
    if(!data) return 0;
    return (data.goals || 0) + (data.assists || 0);
}

function getGlobalRank(players){
    let ranking = Object.values(players || {});

    ranking.sort(function(a, b){
        let totalA = (a.goals || 0) + (a.assists || 0);
        let totalB = (b.goals || 0) + (b.assists || 0);
        return totalB - totalA;
    });

    return ranking;
}




// =====================================
// teams.js
// =====================================

let queue = [];
let captain = null;
let picking = false;
let pickedPlayers = [];

function addToQueue(player){
    if(!queue.includes(player.id)){
        queue.push(player.id);
        return true;
    }
    return false;
}

function removeFromQueue(player){
    queue = queue.filter(id => id != player.id);
}

function getQueue(){
    return queue;
}

function isInQueue(player){
    return queue.includes(player.id);
}

function clearQueue(){
    queue = [];
}

function getGameMode(room){
    let players = room.getPlayerList().filter(p => p.team != 0);
    let total = players.length;

    if(total >= 6){
        return { mode: "3x3", players: 3 };
    }
    if(total >= 4){
        return { mode: "2x2", players: 2 };
    }
    if(total >= 2){
        return { mode: "1x1", players: 1 };
    }

    return { mode: "Aguardando jogadores", players: 0 };
}

function balanceTeams(room){
    let players = room.getPlayerList().filter(p => p.team != 0);
    let mode = getGameMode(room);

    if(mode.players == 0){
        room.sendAnnouncement("⏳ Esperando jogadores...", null);
        return;
    }

    let red = [];
    let blue = [];

    players.forEach(function(player, index){
        if(index % 2 == 0){
            red.push(player);
        } else {
            blue.push(player);
        }
    });

    red.forEach(function(player){
        room.setPlayerTeam(player.id, 1);
    });

    blue.forEach(function(player){
        room.setPlayerTeam(player.id, 2);
    });

    room.sendAnnouncement("⚽ Partida iniciada: " + mode.mode, null, 0x00FF00, "bold");
}

function startPick(room, losingTeam){
    if(queue.length == 0){
        return false;
    }

    captain = queue.shift();
    picking = true;
    pickedPlayers = [];

    room.setPlayerTeam(captain, losingTeam);
    pickedPlayers.push(captain);

    let player = room.getPlayerList().find(p => p.id == captain);

    if(player){
        room.sendAnnouncement("👑 " + player.name + " é o capitão do novo time!", null, 0xFFFF00, "bold");
        room.sendAnnouncement("🎯 Escolha 2 jogadores usando: !pick nome", captain);
    }

    return true;
}

function pickPlayer(room, captainId, name){
    if(!picking || captainId != captain){
        return false;
    }

    let target = room.getPlayerList().find(p => p.name.toLowerCase().includes(name.toLowerCase()));

    if(!target || target.id == captain || target.team != 0 || pickedPlayers.includes(target.id)){
        return false;
    }

    room.setPlayerTeam(target.id, 2);
    pickedPlayers.push(target.id);

    room.sendAnnouncement("✅ " + target.name + " entrou no time!", null);

    if(pickedPlayers.length >= 3){
        picking = false;
        captain = null;
        pickedPlayers = [];
        room.sendAnnouncement("🔥 Novo time formado!", null, 0x00FF00, "bold");
    }

    return true;
}

function getCaptain(){
    return captain;
}

function isPicking(){
    return picking;
}




// =====================================
// uniforms.js
// =====================================

const uniforms = {
    "Brasil 🇧🇷": {
        angle: 0,
        textColor: 0xFFFFFF,
        colors: [0x009C3B, 0xFFDF00, 0x009C3B]
    },
    "Argentina 🇦🇷": {
        angle: 0,
        textColor: 0x000000,
        colors: [0x75AADB, 0xFFFFFF, 0x75AADB]
    },
    "Espanha 🇪🇸": {
        angle: 0,
        textColor: 0xFFFFFF,
        colors: [0xAA151B, 0xF1BF00, 0xAA151B]
    },
    "França 🇫🇷": {
        angle: 0,
        textColor: 0xFFFFFF,
        colors: [0x0055A4, 0xFFFFFF, 0xEF4135]
    },
    "Holanda 🇳🇱": {
        angle: 0,
        textColor: 0xFFFFFF,
        colors: [0xAE1C28, 0xFFFFFF, 0x21468B]
    }
};

function getRandomUniform(){
    let list = Object.keys(uniforms);
    return list[Math.floor(Math.random() * list.length)];
}

function setUniform(room, player, uniform){
    if(!uniforms[uniform]){
        return false;
    }

    let kit = uniforms[uniform];

    room.setPlayerDiscProperties(player.id, {
        color: kit.colors[0]
    });

    setPlayerUniform(player.name, uniform);
    return true;
}




// =====================================
// bot.js
// =====================================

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




// =====================================
// commands.js
// =====================================

function setupCommands(room){

    room.onPlayerChat = function(player, message){

        let args = message.split(" ");
        let command = args[0].toLowerCase();

        // AJUDA
        if(command == "!help"){
            room.sendAnnouncement(
                "📌 Comandos: !profile | !rank | !entrar | !sair | !fila | !pick nome | !uni",
                player.id
            );
            return false;
        }

        // PERFIL
        if(command == "!profile"){
            let data = getProfile(player.name);

            if(!data){
                createProfile(player);
                data = getProfile(player.name);
            }

            let rank = getRank(data);

            room.sendAnnouncement(
                "👤 Perfil de " + player.name +
                "\n\n" + rank.emoji + " Rank: " + rank.name +
                "\n⚽ Gols: " + (data.goals || 0) +
                "\n🎯 Assistências: " + (data.assists || 0) +
                "\n🏆 Vitórias: " + (data.wins || 0) +
                "\n❌ Derrotas: " + (data.losses || 0),
                player.id
            );
            return false;
        }

        // RANKING
        if(command == "!rank"){
            let allPlayers = getAllPlayers();
            let ranking = getGlobalRank(allPlayers);

            let text = "🏆 TOP 5 JOGADORES:\n\n";

            ranking.slice(0, 5).forEach(function(data, index){
                let rank = getRank(data);
                text += (index + 1) + ". " + rank.emoji + " " + data.name + " - " + ((data.goals || 0) + (data.assists || 0)) + " pts\n";
            });

            room.sendAnnouncement(text, player.id);
            return false;
        }

        // ENTRAR
        if(command == "!entrar"){
            if(addToQueue(player)){
                room.sendAnnouncement("📋 " + player.name + " entrou na fila!", null);
            } else {
                room.sendAnnouncement("❌ Você já está na fila.", player.id);
            }
            return false;
        }

        // SAIR
        if(command == "!sair"){
            removeFromQueue(player);
            room.sendAnnouncement("❌ " + player.name + " saiu da fila.", player.id);
            return false;
        }

        // FILA
        if(command == "!fila"){
            let queue = getQueue();
            if(queue.length == 0){
                room.sendAnnouncement("📋 A fila está vazia.", player.id);
                return false;
            }
            let players = room.getPlayerList();
            let text = "📋 Fila atual:\n\n";
            queue.forEach(function(id, index){
                let p = players.find(x => x.id == id);
                if(p) text += (index + 1) + ". " + p.name + "\n";
            });
            room.sendAnnouncement(text, player.id);
            return false;
        }

        // PICK
        if(command == "!pick"){
            let name = args.slice(1).join(" ");
            if(!name){
                room.sendAnnouncement("🎯 Use: !pick nome", player.id);
                return false;
            }
            let result = pickPlayer(room, player.id, name);
            if(!result){
                room.sendAnnouncement("❌ Você não pode escolher esse jogador.", player.id);
            }
            return false;
        }

        // UNIFORME
        if(command == "!uni"){
            let uniName = args.slice(1).join(" ");
            if(!uniName){
                room.sendAnnouncement("👕 Use: !uni NomeDoPaís (Ex: Brasil 🇧🇷)", player.id);
                return false;
            }
            let success = setUniform(room, player, uniName);
            if(success){
                room.sendAnnouncement("👕 Uniforme alterado com sucesso!", player.id);
            } else {
                room.sendAnnouncement("❌ Uniforme não encontrado.", player.id);
            }
            return false;
        }
    };
}




// =====================================
// index.js
// =====================================

var room = HBInit({
    roomName: "3x3 Da Lari🖤",
    maxPlayers: 20,
    noPlayer: true
});

var mapa = {
    "name":"Futsal x3  by Bazinga from HaxMaps","width":620,"height":270,"spawnDistance":350,"bg":{"type":"hockey","width":550,"height":240,"kickOffRadius":80,"cornerRadius":0},"vertexes":[{"x":550,"y":240,"trait":"ballArea"},{"x":550,"y":-240,"trait":"ballArea"},{"x":0,"y":270,"trait":"kickOffBarrier"},{"x":0,"y":80,"bCoef":0.15,"trait":"kickOffBarrier","color":"F8F8F8","vis":true,"curve":180},{"x":0,"y":-80,"bCoef":0.15,"trait":"kickOffBarrier","color":"F8F8F8","vis":true,"curve":180},{"x":0,"y":-270,"trait":"kickOffBarrier"},{"x":-550,"y":-80,"cMask":["red","blue","ball"],"trait":"goalNet","curve":0,"color":"F8F8F8","pos":[-700,-80]},{"x":-590,"y":-80,"cMask":["red","blue","ball"],"trait":"goalNet","curve":0,"color":"F8F8F8","pos":[-700,-80]},{"x":-590,"y":80,"cMask":["red","blue","ball"],"trait":"goalNet","curve":0,"color":"F8F8F8","pos":[-700,80]},{"x":-550,"y":80,"cMask":["red","blue","ball"],"trait":"goalNet","curve":0,"color":"F8F8F8","pos":[-700,80]},{"x":550,"y":-80,"cMask":["red","blue","ball"],"trait":"goalNet","curve":0,"color":"F8F8F8","pos":[700,-80]},{"x":590,"y":-80,"cMask":["red","blue","ball"],"trait":"goalNet","curve":0,"color":"F8F8F8","pos":[700,-80]},{"x":590,"y":80,"cMask":["red","blue","ball"],"trait":"goalNet","curve":0,"color":"F8F8F8","pos":[700,80]},{"x":550,"y":80,"cMask":["red","blue","ball"],"trait":"goalNet","curve":0,"color":"F8F8F8","pos":[700,80]},{"x":-550,"y":-240,"trait":"ballArea"},{"x":-550,"y":240,"trait":"ballArea"}],"segments":[{"v0":0,"v1":1,"bCoef":1,"trait":"ballArea"},{"v0":2,"v1":3,"trait":"kickOffBarrier"},{"v0":3,"v1":4,"trait":"kickOffBarrier","curve":180},{"v0":4,"v1":5,"trait":"kickOffBarrier"},{"v0":6,"v1":7,"trait":"goalNet"},{"v0":7,"v1":8,"trait":"goalNet"},{"v0":8,"v1":9,"trait":"goalNet"},{"v0":10,"v1":11,"trait":"goalNet"},{"v0":11,"v1":12,"trait":"goalNet"},{"v0":12,"v1":13,"trait":"goalNet"},{"v0":14,"v1":15,"bCoef":1,"trait":"ballArea"},{"v0":14,"v1":6,"bCoef":1,"trait":"ballArea"},{"v0":9,"v1":15,"bCoef":1,"trait":"ballArea"},{"v0":1,"v1":10,"bCoef":1,"trait":"ballArea"},{"v0":13,"v1":0,"bCoef":1,"trait":"ballArea"}],"goals":[{"p0":[-550,80],"p1":[-550,-80],"team":"red"},{"p0":[550,-80],"p1":[550,80],"team":"blue"}],"discProperties":[{"pos":[-550,-80],"color":"FF6666","trait":"goalPost"},{"pos":[-550,80],"color":"FF6666","trait":"goalPost","y":-80,"x":-560},{"radius":5,"pos":[550,80],"color":"6666FF","trait":"goalPost","y":80},{"radius":5,"pos":[550,-80],"color":"6666FF","trait":"goalPost","y":-80},{"radius":3,"invMass":0,"pos":[-550,240],"color":"FFCC00","bCoef":0.1,"trait":"line"},{"radius":3,"invMass":0,"pos":[-550,-240],"color":"FFCC00","bCoef":0.1,"trait":"line"},{"radius":3,"invMass":0,"pos":[550,-240],"color":"FFCC00","bCoef":0.1,"trait":"line"},{"radius":3,"invMass":0,"pos":[550,240],"color":"FFCC00","bCoef":0.1,"trait":"line"}],"planes":[{"normal":[0,1],"dist":-240,"bCoef":1,"trait":"ballArea","vis":false,"curve":0},{"normal":[0,-1],"dist":-240,"bCoef":1,"trait":"ballArea"},{"normal":[0,1],"dist":-270,"bCoef":0.1},{"normal":[0,-1],"dist":-270,"bCoef":0.1},{"normal":[1,0],"dist":-620,"bCoef":0.1},{"normal":[-1,0],"dist":-620,"bCoef":0.1},{"normal":[1,0],"dist":-590,"bCoef":0.1,"trait":"goalNet"},{"normal":[-1,0],"dist":-590,"bCoef":0.1,"trait":"goalNet"}],"traits":{"ballArea":{"vis":false,"bCoef":1,"cMask":["ball"]},"goalPost":{"radius":8,"invMass":0,"bCoef":0.5},"goalNet":{"vis":true,"bCoef":0.1,"cMask":["ball"]},"line":{"vis":true,"bCoef":0.1,"cMask":[""]},"kickOffBarrier":{"vis":false,"bCoef":0.1,"cGroup":["redKO","blueKO"],"cMask":["red","blue"]}},"playerPhysics":{"bCoef":0,"acceleration":0.11,"kickingAcceleration":0.083,"kickStrength":5},"ballPhysics":{"radius":6.25,"bCoef":0.4,"invMass":1.5,"damping":0.99,"color":"FFCC00"}
};

room.setCustomStadium(JSON.stringify(mapa));
room.setScoreLimit(5);
room.setTimeLimit(0);

// Executa comandos e sistema AFK
setupCommands(room);
if(typeof startAFK === "function"){
    startAFK(room);
}

function updateAdmins(){
    let players = room.getPlayerList();
    if(!players || players.length == 0) return;
    if(players.find(p => p.admin)) return;
    room.setPlayerAdmin(players[0].id, true);
}

room.onPlayerJoin = function(player){
    updateAdmins();
    playerJoin(room, player);
};

room.onPlayerLeave = function(player){
    playerLeave(player);
    updateAdmins();
};

room.onPlayerBallKick = function(player){
    playerBallKick(room, player);
};

room.onTeamGoal = function(team){
    teamGoal(room);
};

room.onPlayerActivity = function(player){
    playerActivity(player);
};

