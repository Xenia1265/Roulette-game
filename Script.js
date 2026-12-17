const gameArea = document.querySelector(".gamearea");
const topBar = adder(gameArea, "div", false, "topBar");
const score = adder(topBar, "div", "Coins: 50", "score");
const btn = adder(topBar, "button", "Spin", "btn");
const message = adder(topBar, "div", "Press Spin", "message");
const output = adder(gameArea, "div", "", "output");

function adder(parent, eleType, html, id) {
    const ele = document.createElement(eleType);
    if (html) ele.innerHTML = html;
    if (id) ele.id = id;
    return parent.appendChild(ele);
}

const game = {x:7, y:5, coins:50, selected:[], elements:[], winner: false, over: false};
const total = game.x*game.y;
btn.disabled = true;
btn.addEventListener("click", spinner);

function spinner() {
    btn.disabled = true;
    const ranVal = Math.floor(Math.random()*total)+1;
    console.log(ranVal);
    game.winner = ranVal-1;
    game.styler = [game.elements[ranVal-1].style.backgroundColor, 
    game.elements[ranVal-1].style.color];
    const win = game.selected.includes(ranVal);
    if (win) {
        game.elements[ranVal-1].style.backgroundColor = "green";
        game.coins += total-10;
        message.innerHTML = `${ranVal} is your winning bet! You have won ${total-10}.`
    } else {
        game.elements[ranVal-1].style.backgroundColor = "purple";
        game.coins -= total;
        message.innerHTML = `Sorry, you did not bet on ${ranVal}. You have lost ${total}.`;
    }
    game.selected = [];
    updateScore();
    const old = document.querySelectorAll(".bet");
    old.forEach(dollarSign => {
        dollarSign.remove();
    });
    game.elements.forEach(el => {
        el.bet = false;
    });
    if (game.coins <= 0) {
        game.over = true;
        btn.disabled = true;
        message.innerHTML += "<div><b>Game Over! You are out of coins.</b></div>";
    }
}

createBoard();

function createBoard() {
    for (let i=0; i<total; i++) {
        const cell = adder(output, "div", `${i+1}`, "cell");
        if (i%2) {
            cell.style.backgroundColor = "red";
        } else {
            cell.style.backgroundColor = "black";
            cell.style.color = "white";
        }
        game.elements.push(cell);
        cell.bet = false;
        cell.addEventListener("click", e => {
            if (game.over) return;
            if (game.winner !== false) {
                const winCell = game.elements[game.winner];
                winCell.style.backgroundColor = game.styler[0];
                winCell.style.color = game.styler[1];
                game.winner = false;
            }
            if (cell.bet) {
                const bets = cell.querySelector(".bet");
                bets.remove();
                cell.bet = false;
                game.coins++;
                const index = game.selected.indexOf(i+1);
                if (index > -1) {
                    game.selected.splice(index, 1);
                }
                message.innerHTML = "Press Spin";
            } else {
                if (game.coins <= 0) {
                    message.innerHTML = "Not enough coins to place another bet.";
                    return;
                }
                game.selected.push(i+1);
                game.coins--;
                cell.bet = true;
                const bet = adder(cell, "div", "$");
                bet.classList.add("bet");
                message.innerHTML = "Press Spin";
            }
            btn.disabled = game.selected.length === 0;
            updateScore();
        }, true);
    }
    output.style.setProperty(`grid-template-columns`, `repeat(${game.x},1fr)`);
}

function updateScore() {
    score.innerHTML = `Coins: ${game.coins}`;
}