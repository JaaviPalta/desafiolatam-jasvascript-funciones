let key = document.getElementById('key')
let fondo = 'white'


document.addEventListener('keydown', function (event) {

    key.style.backgroundColor = fondo

    if (event.key === 'a') {
        fondo = 'pink'
    
    } else if (event.key === 's') {
        fondo = 'orange'

    } else if (event.key === 'd') {
        fondo = 'skyblue'
    }


    })


let key2 = document.getElementById('key2')
let fondo2 = 'white'

document.addEventListener('keydown', function (event) {

    key2.style.backgroundColor = fondo2
    
    if (event.key === 'q') {
            fondo2 = 'purple'
        
    } else if (event.key === 'w') {
            fondo2 = 'gray'
    
    } else if (event.key === 'e') {
            fondo2 = 'brown'
    }
    
    
    })