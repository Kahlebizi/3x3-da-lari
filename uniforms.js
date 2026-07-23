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