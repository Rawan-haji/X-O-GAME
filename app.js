

let board
let turn
let winner
let tie

const squareELs=document.querySelectorAll('.sqr')
const messageEL=document.querySelector('#message')
const resetBtnEL=document.querySelector('#reset')

const winningCombos=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
]

//console.log(squareELs)
//console.log(messageEL)

function init(){
    console.log('start game')
    border=[
        '','','',
        '','','',
        '','','']

    turn='X';
    winner=false
    tie=false
    render()
}
//init()

function updateBoard(){
   border.forEach(function(cell,index){
    squareELs[index].textContent=cell
    //if(square){
    //square.textContent=cell
    //}
   })
    

}
function updateMessage(){
//     if(winner===false && tie===false){
//         messageEL.textContent= `It ${turn}is turn`
//     }
//     else if(winner===false && tie===true){
//         messageEL.textContent='It a tie'

//     }
//    // messageEL.textContent=`you are ${tie} winner`
if (!winner && !tie) {
    messageEl.textContent = `It's ${turn}'s turn`;
  } else if (!winner && tie) {
    messageEl.textContent = "It's a tie!";
  } else {
    messageEl.textContent = `Congratulations ${winner}!`;
  }
}

 


function render(){
    updateBoard()
    updateMessage()

}



function handleClick(e){
 if(e.target.textContent==='X'||e.target.textContent==='O'){
    return;

 }   if(winner===true){
    return;
 }
 //squareELs.forEach(function(square){
   // square.addEventListener('click',handleClick)
 placePiece(e.target)
 checkForWinner()
 checkForTie()
 switchPlayerTurn()
render()
    
//})
}

function placePiece(index){
    const targetIndex=index.id
    board[targetIndex]=true
}

function checkForWinner(){
    winningCombos.forEach(function(combo){
       // const pos1=board[combo[0]]
        //const pos2=board[combo[1]]
        //const pos3=board[combo[2]]
       // if(pos1!==''&& pos1===pos2&& pos1===pos3){
         //   winner=true;
        //}
        const [a, b, c] = combo;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      winner = board[a];
      return;
    }
  
  if (!board.includes('')) {
    tie = true;
  }


    })
    console.log('is there a winner',winner)
}




function checkForTie(){
    if(winner===true){
        return;
    }
    tie=!border.includes('')
}
console.log('is it a tie',tie)

function switchPlayerTurn(){
    if(winner===true){
       return 
    }
    if(turn==='X'){
      turn='O'  
    }
    turn='X'

    console.log('turn is now:',turn)
}

squareELs.forEach(function(square){
    square.addEventListener('click',init)
})
//resetBtnEL.addEventListener('click',init)
init()
