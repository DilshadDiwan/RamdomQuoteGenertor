var btn = document.querySelector("#btn")
var main = document.querySelector("main")
var arr = ["Dream big, start with courage.","Small steps make big changes.","Believe more, doubt much less.","Grow daily, succeed every day.","Your confidence decides your future.","Learn always, improve your life."]

btn.addEventListener("click",function(){
   var h1 = document.createElement("h1")
   var a = Math.floor(Math.random()*arr.length)
   h1.innerHTML = arr[a]
   h1.style.color = "white"
   h1.style.fontFamily = "helvatica"
   h1.style.position = "absolute"
   var x = Math.random()*100
   var y = Math.random()*100
   var rot = Math.random()*360
   var scl = Math.random()*3
   h1.style.left = x+"%"
   h1.style.top = y+"%"
   h1.style.rotate = rot+"deg"
   h1.style.scale = scl
   h1.style.whiteSpace = "nowrap"
    main.append(h1)
})