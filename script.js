let input =document.getElementById("input");
let result =document.getElementById("result");

let one= document.getElementById("one");
let two= document.getElementById("two");
let three= document.getElementById("three");
let four= document.getElementById("four");
let five= document.getElementById("five");
let six= document.getElementById("six");
let seven= document.getElementById("seven");
let eight= document.getElementById("eight");
let nine= document.getElementById("nine");
let zero= document.getElementById("zero");
let dzero= document.getElementById("dzero");

let plus= document.getElementById("sum");
let minus= document.getElementById("minus");
let division= document.getElementById("division");
let multiply= document.getElementById("multiply");
let clear= document.getElementById("clear");
let percentage= document.getElementById("percentage");
let delet= document.getElementById("delet");
let dot= document.getElementById("dot");

let equal =document.getElementById("equal");



one.addEventListener("click",()=>{
   input.value+=1;
})
two.addEventListener("click",()=>{
   input.value+=2;
})
three.addEventListener("click",()=>{
   input.value+="3";
})
four.addEventListener("click",()=>{
   input.value+="4";
})
five.addEventListener("click",()=>{
   input.value+="5";
})
six.addEventListener("click",()=>{
   input.value+="6";
})
seven.addEventListener("click",()=>{
   input.value+="7";
})
eight.addEventListener("click",()=>{
   input.value+="8";
})
nine.addEventListener("click",()=>{
   input.value+="9";
})

zero.addEventListener("click",()=>{
   input.value+="0";
})
dzero.addEventListener("click",()=>{
   input.value+="00";
})

plus.addEventListener("click",()=>{
   let p="+";
   input.value+= `${p}`;
})
minus.addEventListener("click",()=>{
   input.value+="-";
})
multiply.addEventListener("click",()=>{
   input.value+="*";
})
division.addEventListener("click",()=>{
   input.value+="/";
})
dot.addEventListener("click",()=>{
   input.value+=".";
})
percentage.addEventListener("click",()=>{
   input.value+="%";
})
clear.addEventListener("click",()=>{
   input.value="";
   result.value="";
})
delet.addEventListener("click",()=>{
input.value="";
})

equal.addEventListener("click",()=>{
    result.value=eval(input.value);
})
