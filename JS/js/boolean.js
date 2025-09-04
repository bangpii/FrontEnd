let a;
// Undifined
let b = "Rafi";
// string
let c = 9;
// number
let d = 0;
// zero
let f = -100;
// non-zero
let e = null;
// null
let g = "";
// String kosong

// Nilai Truty Boolean Java Script
/*
        Truty (Nilai Benar)                         Falsty (Nilai Salah)

    1. True     (True)                          1. False        (false)
    2. non-zero (-1, -2, -3 seterusnya)         2. zero         ( 0 )
    3. number   (1, 2, 3, seterusnya)           3. ""           ("")  string kosong   
    4. "String" ("Baihaqie Ar Rafi")            4. udifined     (variable no value)
    5. Object   ( {} )                          5. NULL         (null) nilai null
    6. Array    ( [] )                          6. NaN          (Not a Number)
    7. Function ( () )   
*/

console.log(c < d);
console.log(Boolean(a));

a = prompt("Input Nilai : ");
if(parseInt(a) >= 0){
    alert("Nilai True");
} else {
    console.log("Nilai False");
}