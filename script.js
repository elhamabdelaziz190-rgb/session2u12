 var btntop=document.getElementById("b");
 console.log(btntop);
 
 window.onscroll=function(){
    if(document.documentElement.scrollTop>200){
        btntop.style.diplay="block";
    }
    else{
        btntop.style.display="none";
    }
 };
 btntop.addEventListener("click",function(){
    window.scroll({
        top:0,
     right:0,
    })

 });

 const btn=document.getElementById("button");
 
console.log(btn);
btn.onclick=function(){
    document.body.classList.toggle("dark");
}





