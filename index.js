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