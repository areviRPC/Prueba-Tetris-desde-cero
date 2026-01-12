import './style.css'

// inicializamos el juego

// llamamos al vanvas con query selector y damos contexto 2D
const canvas = document.querySelector('canvas')
const context = canvas.getContext('2d')

// definimos constantes del juego
const BLOCK_SIZE = 20
const BOARD_WIDTH = 14
const BOARD_HEIGHT = 30

let score = 0;

// 1 definimos el tamaño del canvas
canvas.width = BLOCK_SIZE * BOARD_WIDTH
canvas.height = BLOCK_SIZE * BOARD_HEIGHT

context.scale(BLOCK_SIZE, BLOCK_SIZE)

// board 3 

const board = createBoard(BOARD_WIDTH, BOARD_HEIGHT)

// funcion para crear el tablero

function createBoard(width, height) {
  return Array(height).fill(0).map(() => Array(width).fill(0))
}

// 4 crear piezas 

const piece = {
  position: { x: 5, y: 5 },
  shape : [
    [1,1],
    [1,1],
  ]
}

// 9 crear muchas mas piezas 

const PIECES = [
// 1 cuadrado  
[
  [1,1],
  [1,1],
],
// 2 linea
[
  [2,2,2,2]

],
// 3 L izquierda
[
  [3,0,0],
  [3,3,3]
],
// 4 L derecha
[
  [0,0,4],
  [4,4,4]
],
// 5 T
[
  [0,5,0],
  [5,5,5]
],
// 6 S
[
  [0,6,6],
  [6,6,0]
],
// 7 Z
[
  [7,7,0],
  [0,7,7]
],

]
// 2 game loop

// funcion para actualizar el juego
/* function update() {
  draw()
  window.requestAnimationFrame(update) // llama a la funcion update en cada frame
} */

// definimos variables temporales
let lastTime = 0
let dropCounter = 0

// funcion para actualizar el juego
function update (time = 0) {
  const deltaTime = time - lastTime
  lastTime = time

  // sumamos al drop counter el delta time
  dropCounter += deltaTime
  if (dropCounter > 1000) { // cada 1 segundo
    piece.position.y++
    dropCounter = 0 

    // verificamos colisiones
    if (checkCollision()) {
      piece.position.y--
      solidifyPiece()
      removeRows()
    }
  }

  // llamos a la funcion draw 
  draw()
  window.requestAnimationFrame(update) // llama a la funcion update en cada frame

}


// funcion para dibujar el juego
function draw() {
  context.fillStyle = '#000'
  context.fillRect(0, 0, canvas.width, canvas.height)
  
  // borde del tablero
  context.strokeStyle = 'white'
  context.lineWidth = 0.05
  context.strokeRect(0, 0, BOARD_WIDTH, BOARD_HEIGHT)

  // para cada parte del board dibujamos un bloque ( 1 amarrillo , 0 negro)
  board.forEach((row, y) => {
    row.forEach((value, x) => {

      if (value !== 0) {
      switch (value) {
        case 1:
          context.fillStyle = 'yellow'   
          break;
        case 2:
          context.fillStyle = 'cyan'  
          break;
        case 3:
          context.fillStyle = 'blue'
          break;
        case 4:
          context.fillStyle = 'orange'
          break;
        case 5:
          context.fillStyle = 'purple'
          break;
        case 6:
          context.fillStyle = 'green'
          break;
        case 7:
          context.fillStyle = 'red'  
          break;

        default:
          context.fillStyle = 'black'
          break;
      }

        context.fillRect(x, y, 1, 1)

        // borde del bloque
        context.strokeStyle = 'black'
        context.lineWidth = 0.05
        context.strokeRect(x, y, 1, 1)
      }
    })
  })

  // funcion que ubica cada pieza en el tablero
  piece.shape.forEach((row, y) => {
    row.forEach((value, x) => {
      if (value !== 0) {
        context.strokeRect(x, y, 1, 1)

        switch (value) {
        case 1:
          context.fillStyle = 'yellow'
          break;
        case 2:
          context.fillStyle = 'cyan'  
          break;
        case 3:
          context.fillStyle = 'blue'
          break;
        case 4:
          context.fillStyle = 'orange'
          break;
        case 5:
          context.fillStyle = 'purple'
          break;
        case 6:
          context.fillStyle = 'green'
          break;
        case 7:
          context.fillStyle = 'red'  
          break;

        default:
          context.fillStyle = 'black'
          break;
      }

        context.fillRect(piece.position.x + x, piece.position.y + y, 1, 1)
        // hay que sumar la posicion de cada pieza a la del tablero

        context.strokeStyle = 'black'
        context.lineWidth = 0.05
        context.strokeRect(piece.position.x + x, piece.position.y + y, 1, 1)
      }
    })
  })

  document.querySelector('span').innerText = score

}

// mover la pieza 

document.addEventListener('keydown', event => {
  // izquierda
  if (event.key === 'ArrowLeft') {
    piece.position.x--
    if (checkCollision()) piece.position.x++ // si colisiona se devuelvde de x++ a x--
  }

  // derecha
  if (event.key === 'ArrowRight'){
    piece.position.x++
    if (checkCollision()) piece.position.x-- // si colisiona se devuelvde de x-- a x++
  } 

  // abajo
  if (event.key === 'ArrowDown') {
    piece.position.y++
    if (checkCollision()) {
      piece.position.y-- // si colisiona se devuelvde de y-- a y++
      solidifyPiece() // solidifica la pieza en el tablero
      removeRows() // remueve las filas completas
    }
  }
  // arriba (rotar la pieza)
  if (event.key === 'ArrowUp') {
    const rotated = []

    for(let i = 0; i <piece.shape[0].length; i++) {
      const row = []

      for (let j = piece.shape.length - 1; j >= 0; j--) {
        row.push(piece.shape[j][i]) 
      }
      rotated.push(row)
    }

    const previousShape = piece.shape
    piece.shape = rotated

    if (checkCollision()) {
      piece.shape = previousShape // si colisiona se devuelve a la forma anterior
    }
  }

})

// colisiones (el metodo find devuelve true o false)
// si la posicion en y coincide con un cuadro que no es 0 se debe devolver
function checkCollision (){
  return piece.shape.find((row, y) => {
    return row.find((value, x) => {
      return (
        value !== 0 && 
        board[y + piece.position.y]?.[x + piece.position.x] !== 0 
      )
    })
  })
}

// funcion para solidificar la pieza en el tablero
function solidifyPiece() {
  piece.shape.forEach((row, y) => {
    row.forEach((value, x) => {
      if (value !== 0) {
        // colorea las piezas deacuerdo a su valor
        board[y + piece.position.y][x + piece.position.x] = value
      }
    })
  })

  // nueva pieza aleatoria
  piece.shape = PIECES[Math.floor(Math.random() * PIECES.length)]

  piece.position.x = 5
  piece.position.y = 0  

  if (checkCollision()) {
    window.alert('Game Over!!!')
    score = 0
    board.forEach(row => row.fill(0))
  }
}



// remover las lienas completas
function removeRows () {
  const rowsToRemove = []

  // busca cada fila que este completa
  board.forEach((row, y) => {
    if (row.every(value => value !== 0)) {
      rowsToRemove.push(y)
    }
  })

  rowsToRemove.forEach(y => {
    board.splice(y, 1) // elimina la fila completa
    const newRow = new Array(BOARD_WIDTH).fill(0) // crea una nueva fila vacia
    board.unshift(newRow) // agrega la nueva fila al inicio del tablero
    score += 10; // aumenta el puntaje en 10 por cada fila eliminada
  })
}


update()