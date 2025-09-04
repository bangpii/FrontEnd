var nama = ["Rafi", "Yuri", "Nilva", "Arfa", "Githa", "Sarah"];

//Join
console.log("JOIN\n-------");
console.log(nama.join(" - "));

//Push
console.log("\nPUSH\n-------");
nama.push("Kitty");
console.log(nama.join(" - "));

//Pop
console.log("\nPOP\n-------");
nama.pop();
console.log(nama.join(" - "));

//unshift
console.log("\nUNSHIFT\n-------");
nama.unshift("Kila", "Agus");
console.log(nama.join(" - "));

//Shift
console.log("\nSHIFT\n-------");
nama.shift();
nama.shift();
console.log(nama.join(" - "));

//Splice
console.log("\nSPLICE\n-------");
nama.splice(6, 0, "Baihaqie Ar Rafi", "Rahima Maisarah");
console.log(nama.join(" - "));

//Slice
console.log("\nSLICE\n-------");
var cthSlice = nama.slice(6, 8);
console.log(cthSlice.join(" : -_- : "));

//ForEach
console.log("\nFOREACH\n-------");
// for(var i = 0 ; i < cthSlice.length ; i++){
//     console.log(cthSlice[i]);
// }

var output = "";
cthSlice.forEach(function(e){
    output = output + e + " | ";
});

console.log(output);

//Map
console.log("\nMAP\n-------");
var cthClass;

cthClass = function(array){
    return array.map(function(e){
        return "SubsCribe Channel (" + e + ") ";
    });
}

console.log(cthClass(cthSlice).join(" | "));