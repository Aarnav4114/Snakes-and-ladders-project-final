
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    min-height: 100vh;
    font-family: Arial, sans-serif;
    background: #fdfcf8;
    color: #30394a;
    overflow-x: hidden;
    padding: 25px;
}

.background-glow {
    position: fixed;
    inset: 0;
    background:
        radial-gradient(circle at 15% 20%, #e4eaff 0, transparent 35%),
        radial-gradient(circle at 85% 80%, #ffe9ed 0, transparent 35%);
    z-index: -1;
}

header {
    text-align: center;
    margin-bottom: 35px;
}

header h1 {
    font-size: clamp(25px, 4vw, 43px);
    letter-spacing: 3px;
    color: #394a75;
    text-shadow: 2px 3px 5px #b7c1d8;
}

header p {
    margin-top: 10px;
    letter-spacing: 5px;
    color: #9299aa;
    font-weight: bold;
    font-size: 12px;
}

.game-container {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 65px;
    flex-wrap: wrap;
    perspective: 1200px;
}

.board-section {
    perspective: 1200px;
}

.board {
    position: relative;
    width: min(85vw, 500px);
    aspect-ratio: 1;
    background: white;
    border: 8px solid white;
    border-radius: 14px;
    box-shadow:
        0 25px 40px #9da6b855,
        0 12px 0 #c5cbd8,
        0 18px 0 #aab2c2;
    transform: rotateX(5deg);
    transform-style: preserve-3d;
}

.cells {
    display: grid;
    grid-template-columns: repeat(10, 1fr);
    grid-template-rows: repeat(10, 1fr);
    width: 100%;
    height: 100%;
}

.cell {
    position: relative;
    display: flex;
    justify-content: flex-start;
    align-items: flex-start;
    padding: 5px;
    font-size: clamp(9px, 1.5vw, 14px);
    font-weight: bold;
    border: 1px solid #dce2ec;
    background: linear-gradient(145deg, #fff, #e9effa);
    box-shadow: inset 1px 1px 3px #ffffff;
    transition: .3s;
}

.cell:nth-child(4n+1) {
    background: linear-gradient(145deg, #e5f2ff, #cbdffb);
}

.cell:nth-child(4n+2) {
    background: linear-gradient(145deg, #fff3e8, #fce1c9);
}

.cell:nth-child(4n+3) {
    background: linear-gradient(145deg, #f5eaff, #e4d5f8);
}

.cell:nth-child(4n) {
    background: linear-gradient(145deg, #e4fff1, #c9f1dc);
}

#connections {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    z-index: 2;
    overflow: visible;
    pointer-events: none;
}

.snake-line {
    fill: none;
    stroke: #19a66d;
    stroke-width: 8;
    stroke-linecap: round;
    stroke-dasharray: 13 4;
    animation: snakeMove 1.4s linear infinite;
    filter: drop-shadow(2px 3px 2px #5558);
}

.snake-head {
    fill: #0b8250;
    stroke: #064d35;
    stroke-width: 2;
    animation: snakePulse 1.2s ease-in-out infinite alternate;
}

.snake-eye {
    fill: white;
    stroke: #064d35;
    stroke-width: 1;
}

.ladder-rail {
    stroke: #bd792b;
    stroke-width: 5;
    stroke-linecap: round;
    filter: drop-shadow(2px 3px 2px #7777);
}

.ladder-rung {
    stroke: #f3bd62;
    stroke-width: 4;
    stroke-linecap: round;
    animation: ladderGlow 1.5s ease-in-out infinite alternate;
}

@keyframes snakeMove {
    to { stroke-dashoffset: -34; }
}

@keyframes snakePulse {
    from { transform: scale(.95); transform-origin: center; }
    to { transform: scale(1.12); transform-origin: center; }
}

@keyframes ladderGlow {
    from { opacity: .65; }
    to { opacity: 1; }
}

#pieces {
    position: absolute;
    inset: 0;
    z-index: 4;
    pointer-events: none;
}

.piece {
    position: absolute;
    width: 7%;
    height: 7%;
    border-radius: 50%;
    border: 3px solid white;
    box-shadow: 0 5px 9px #0006, inset 0 2px 4px #fff8;
    transform: translate(-50%, -50%);
    transition: left .35s ease, top .35s ease;
}

.piece.one {
    background: radial-gradient(circle at 30% 25%, #8edaff, #1761db);
}

.piece.two {
    background: radial-gradient(circle at 30% 25%, #ffb3a9, #e52e4f);
}

.control-panel {
    width: 270px;
    padding: 30px;
    text-align: center;
    background: #ffffffc9;
    border: 1px solid white;
    border-radius: 25px;
    box-shadow: 0 15px 40px #8a94a52c;
    backdrop-filter: blur(12px);
}

.control-panel h2 {
    font-size: 21px;
    letter-spacing: 2px;
    color: #485c8d;
}

.dice-area {
    height: 145px;
    display: grid;
    place-items: center;
    perspective: 500px;
}

.dice {
    position: relative;
    width: 75px;
    height: 75px;
    transform-style: preserve-3d;
    transition: transform .6s ease;
}

.face {
    position: absolute;
    width: 75px;
    height: 75px;
    display: grid;
    place-items: center;
    border-radius: 12px;
    border: 3px solid #d9dce3;
    background: linear-gradient(145deg, #ffffff, #dfe5ef);
    color: #263c69;
    font-size: 32px;
    font-weight: bold;
    box-shadow: inset 0 0 10px #aab5c8;
    backface-visibility: hidden;
}

.front  { transform: translateZ(37.5px); }
.back   { transform: rotateY(180deg) translateZ(37.5px); }
.right  { transform: rotateY(90deg) translateZ(37.5px); }
.left   { transform: rotateY(-90deg) translateZ(37.5px); }
.top    { transform: rotateX(90deg) translateZ(37.5px); }
.bottom { transform: rotateX(-90deg) translateZ(37.5px); }

.rolling {
    animation: roll3D .8s ease-in-out;
}

@keyframes roll3D {
    0% { transform: rotateX(0) rotateY(0) rotateZ(0); }
    30% { transform: rotateX(220deg) rotateY(190deg) rotateZ(90deg) scale(1.2); }
    60% { transform: rotateX(480deg) rotateY(400deg) rotateZ(180deg) scale(.9); }
    100% { transform: rotateX(720deg) rotateY(540deg) rotateZ(360deg); }
}

#turn {
    margin-bottom: 18px;
    color: #53648b;
}

button {
    width: 100%;
    border: none;
    padding: 14px;
    border-radius: 12px;
    font-weight: bold;
    font-size: 14px;
    cursor: pointer;
    color: white;
    background: linear-gradient(135deg, #5478ed, #8158d8);
    box-shadow: 0 6px 0 #384da1, 0 10px 15px #5467b555;
    transition: .2s;
}

button:hover {
    filter: brightness(1.12);
    transform: translateY(-2px);
}

button:active {
    transform: translateY(4px);
    box-shadow: 0 2px 0 #384da1;
}

button:disabled {
    opacity: .6;
    cursor: not-allowed;
}

.scoreboard {
    margin-top: 28px;
    display: grid;
    gap: 12px;
}

.player {
    display: flex;
    justify-content: space-between;
    padding: 13px;
    border-radius: 12px;
    background: #edf1fa;
    font-size: 14px;
}

.player1 { border-left: 5px solid #2479e8; }
.player2 { border-left: 5px solid #e74a60; }

#message {
    margin: 20px 0;
    min-height: 40px;
    color: #66718b;
    font-size: 13px;
}

.reset {
    background: linear-gradient(135deg, #ee7d8d, #d94b75);
    box-shadow: 0 6px 0 #a62f57;
}

footer {
    text-align: center;
    margin-top: 45px;
    color: #929bb1;
    letter-spacing: 3px;
    font-weight: bold;
    font-size: 12px;
}

@media(max-width: 700px) {
    .game-container { gap: 35px; }
    .control-panel { width: min(90vw, 350px); }
}
