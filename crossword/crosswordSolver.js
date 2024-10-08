/*
const emptyPuzzle = 
`
...1...........
..1000001000...
...0....0......
.1......0...1..
.0....100000000
100000..0...0..
.0.....1001000.
.0.1....0.0....
.10000000.0....
.0.0......0....
.0.0.....100...
...0......0....
..........0....`

const words = [
  'sun',
  'sunglasses',
  'suncream',
  'swimming',
  'bikini',
  'beach',
  'icecream',
  'tan',
  'deckchair',
  'sand',
  'seaside',
  'sandals',
]


...s...........
..sunglasses...
...n....u......
.s......n...s..
.w....deckchair
bikini..r...n..
.m.....seaside.
.m.b....a.a....
.icecream.n....
.n.a......d....
.g.c.....tan...
...h......l....
..........s....
function crosswordSolver(){

}

don't worry about len
don't worry about words
worry about empty cells
focus on tasks (it is to fill one word at time)


*/

const emptyPuzzle =
`2001
0..0
1000
0..0`

const words = ['casa', 'alan', 'ciao', 'anta']

let Matrix = emptyPuzzle.split("\n")

for (let i = 0; i < Matrix.length; i++) {
    Matrix[i] = Matrix[i].split('')

}

let start = {
    len = start.length,
    x = Matrix[i], 
    y = Matrix[i][j] 

}


function getValue( x, y) {
   return Matrix[x][y]

}

function PutValue(val, x, y) {

    Matrix[x][y] = val
}

function (){
    for (let i = 0; i < array.length; i++) {
        const element = array[i];
        
    }
} 



console.log(getValue( 0, 0))