 document.getElementById("add").addEventListener("click",function(){
    let numfield = document.getElementById("numfield");
    numfield.value = parseInt(numfield.value) + 1;
 });
    
  document.getElementById("sub").addEventListener("click",function(){
    let numfield = document.getElementById("numfield");
    numfield.value = parseInt(numfield.value) - 1;
 });

  document.getElementById("mul").addEventListener("click",function(){
    let numfield = document.getElementById("numfield");
    numfield.value = parseInt(numfield.value) * 2;
 });

  document.getElementById("divide").addEventListener("click",function(){
    let numfield = document.getElementById("numfield");
    numfield.value = parseInt(numfield.value) / 2;
 });
