const boardEl = document.getElementById('board');
const modeSelect = document.getElementById('modeSelect');
const playerSelect = document.getElementById('playerSelect');
const restartBtn = document.getElementById('restartBtn');
const scoreXEl = document.getElementById('scoreX');
const scoreOEl = document.getElementById('scoreO');
const statusMsg = document.getElementById('statusMsg');
const turnLabel = document.getElementById('turnLabel');
const popup = document.getElementById('popup');
const popupMsg = document.getElementById('popupMsg');
const popupBtn = document.getElementById('popupBtn');
const resetScoreBtn = document.getElementById('resetScoreBtn');

let board = Array(9).fill(null);
let currentPlayer = 'X';
let mode = modeSelect.value;
let humanPlayer = playerSelect.value;
let scores = { X: 0, O: 0 };
let gameOver = false;


const winCombos = [
[0,1,2],[3,4,5],[6,7,8],
[0,3,6],[1,4,7],[2,5,8],
[0,4,8],[2,4,6]
];


function createBoard(){
boardEl.innerHTML = '';
for(let i=0;i<9;i++){
const cell = document.createElement('div');
cell.className = 'cell';
cell.dataset.index = i;
cell.onclick = ()=>handleClick(i);
boardEl.appendChild(cell);
}
}

function render(){
[...boardEl.children].forEach((cell,i)=>{
cell.textContent = board[i] || '';
cell.classList.toggle('disabled', board[i] || gameOver);
});
turnLabel.textContent = gameOver ? '—' : currentPlayer;
}

function handleClick(i){
if(gameOver || board[i]) return;
if(mode==='computer' && currentPlayer!==humanPlayer) return;
board[i]=currentPlayer;
render();
const win=checkWinner(board);
if(win||isDraw(board))return endGame(win);
currentPlayer=currentPlayer==='X'?'O':'X';
render();
if(mode==='computer'&&currentPlayer!==humanPlayer)setTimeout(()=>computerMove(),400);
}

function computerMove(){
const avail=board.map((v,i)=>v?null:i).filter(i=>i!==null);
const move=avail[Math.floor(Math.random()*avail.length)];
board[move]=currentPlayer;
render();
const win=checkWinner(board);
if(win||isDraw(board))return endGame(win);
currentPlayer=currentPlayer==='X'?'O':'X';
render();
}


function checkWinner(bd){
for(const [a,b,c] of winCombos){
if(bd[a]&&bd[a]===bd[b]&&bd[a]===bd[c])return bd[a];
}
return null;
}


function isDraw(bd){
return bd.every(Boolean);
}


function endGame(win){
gameOver=true;
if(win){
scores[win]++;
scoreXEl.textContent=scores.X;
scoreOEl.textContent=scores.O;
popupMsg.textContent=`Player ${win} Wins!`;
}else popupMsg.textContent="It's a Draw!";
popup.classList.add('show');
}

function resetGame(){
board=Array(9).fill(null);
gameOver=false;
currentPlayer='X';
render();
}


popupBtn.onclick=()=>{popup.classList.remove('show');resetGame();}
restartBtn.onclick=resetGame;
resetScoreBtn.onclick=()=>{scores={X:0,O:0};scoreXEl.textContent='0';scoreOEl.textContent='0';};
modeSelect.onchange=()=>{mode=modeSelect.value;resetGame();};
playerSelect.onchange=()=>{humanPlayer=playerSelect.value;resetGame();};


createBoard();
render();