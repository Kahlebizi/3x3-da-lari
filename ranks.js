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