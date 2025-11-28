var choice = prompt("welcome area calculator. \n pls enter your choice. \n1.area of rectangle. \n2.area of triangle. \n3.area of circle. \n4.area of parellelogram.")
if (choice == "1"){
    var l = prompt("enter l  ")
      var b = prompt("enter b")
      var result = Number(l)*Number(b)
 alert("area of rectangle is " + result)
}
if (choice == "2"){
    var h = prompt("enter h ")
      var b = prompt("enter b ")
      var result = Number(h)*Number(b)/2
 alert("area of triangle is " + result)
}
if (choice == "3"){
    var r = prompt("enter r")
    var result = 3.14*Number(r)*Number(r)
    alert("area of cirecle is " + result)
}
if (choice == "4"){
    var h = prompt("enter h ")
      var cb = prompt("enter b ")
      var result = Number(h)*Number(cb)
 alert("area of parelelogram is " + result)
}

