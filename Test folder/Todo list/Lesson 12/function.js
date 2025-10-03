// console.log("Hello")

// let add = function(){
//     console.log(2+3)
// }
// add()
// add()

// function runTwice(fun){
//     console.log(fun +"iii")
//     fun(2)
//     fun(1)
// }

// runTwice(function(i){
//     console.log(3+i)
// })

function startButton() {
  let startButton = document.querySelector(".js-start-button");
  setTimeout(function () {
    startButton.innerHTML = "Finished";
  }, 1000);
}
