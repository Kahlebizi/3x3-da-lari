const fs = require("fs");


const files = [

    "database.js",
    "ranks.js",
    "teams.js",
    "uniforms.js",
    "bot.js",
    "commands.js",
    "index.js"

];



let output = `
// =====================================
// 3x3 Da Lari🖤
// Headless Build
// =====================================

`;





for (const file of files) {


    let code = fs.readFileSync(
        file,
        "utf8"
    );



    // Remove require do Node

    code = code.replace(
        /const\s+.*?\s*=\s*require\(.*?\);/g,
        ""
    );



    // Remove qualquer tipo de module.exports

    code = code.replace(
        /module\.exports\s*=\s*[\s\S]*?;/g,
        ""
    );



    output += `


// =====================================
// ${file}
// =====================================

`;



    output += code;



    output += "\n\n";


}





// Remove qualquer sobra

output = output.replace(
    /module\.exports[\s\S]*?;/g,
    ""
);



output = output.replace(
    /require\([\s\S]*?\);/g,
    ""
);






fs.writeFileSync(

    "headless.js",

    output

);



console.log(
    "✅ headless.js criado com sucesso!"
);