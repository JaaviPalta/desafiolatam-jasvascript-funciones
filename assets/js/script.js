// 2.1

// function pintar(){
//     ele.style.backgroundColor = 'yellow'
//     }
//     const ele = document.getElementById("ele1")
//     ele.addEventListener("click", pintar)



// 2.2

// const ele = document.getElementById("ele1")

// function pintar(){
//     ele.style.backgroundColor = 'yellow'
// }

// ele.addEventListener("click", function () {
//     pintar (ele)
// })



//2.3

const ele = document.getElementById("ele1")
ele.style.backgroundColor = 'green';

function pintar(){
    ele.style.backgroundColor = 'yellow'
}

ele.addEventListener("click", function () {
    pintar (ele)
})
