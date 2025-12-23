// console.log("Start");
// setTimeout(() => {
//     console.log("Middle");
// }, 0);
// console.log("End");

let text = "";
console.log("Start");
text += "Start\n";
setTimeout(() => {
    console.log("Middle");
    text += "Middle\n";

    document.getElementById('loop').innerHTML = text;
}, 0 );

console.log("End");
text += "End\n";