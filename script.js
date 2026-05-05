// var h1 = document.querySelector(" h1")
// h1.style.color='red';
// h1.innerHTML = "Hello bhai";
// h1.addEventListener("click",function(){
//     h1.style.color = "blue";
//     h1.innerHTML = "Hello bhaiya";
// });

var btn =document.querySelector("button")
var box = document.querySelector(".box")
var p = document.querySelector("p")

btn.addEventListener("click",function(){
    var c1 = Math.floor(Math.random()*256);
    var c2 = Math.floor(Math.random()*256);
    var c3 = Math.floor(Math.random()*256);
    console.log(c1,c2,c3);
    p.innerHTML = `rgb(${c1},${c2},${c3})`;

    box.style.backgroundColor = `rgb(${c1},${c2},${c3})`;
})