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