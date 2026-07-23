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

module.exports = {
    createProfile,
    getProfile,
    getAllPlayers,
    addGoal,
    addAssist,
    addWin,
    addLoss,
    addGame,
    setUniform,
    setPlayerUniform
};