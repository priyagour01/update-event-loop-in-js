let text = "";
console.log("Start");
text += "Start\n";

setTimeout(() => {
    console.log("Middle");
    text += "Middle\n";

    document.getElementById('practice').innerHTML = text;
},0);

console.log("End");
text += "Ent\n";