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