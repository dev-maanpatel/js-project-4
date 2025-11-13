let moveCount = 0;
let currentTurn = "X";
let playerXScore = 0;
let playerOScore = 0;

function checkwin(symbol) {
    let winFlag = true;
    for (let i = 1; i <= 3; i++) {
        let player = document.getElementById(`player${i}`).innerHTML;
        if (player !== symbol) {
            winFlag = false;
            break;
        }
    }
    if (winFlag) {
        fire(symbol);
        return true;
    }

    winFlag = true;
    for (let i = 4; i <= 6; i++) {
        let player = document.getElementById(`player${i}`).innerHTML;
        if (player !== symbol) {
            winFlag = false;
            break;
        }
    }
    if (winFlag) {
        fire(symbol);
        return true;
    }

    winFlag = true;
    for (let i = 7; i <= 9; i++) {
        let player = document.getElementById(`player${i}`).innerHTML;
        if (player !== symbol) {
            winFlag = false;
            break;
        }
    }
    if (winFlag) {
        fire(symbol);
        return true;
    }

    winFlag = true;
    for (let i = 1; i <= 7; i += 3) {
        let player = document.getElementById(`player${i}`).innerHTML;
        if (player !== symbol) {
            winFlag = false;
            break;
        }
    }
    if (winFlag) {
        fire(symbol);
        return true;
    }

    winFlag = true;
    for (let i = 2; i <= 8; i += 3) {
        let player = document.getElementById(`player${i}`).innerHTML;
        if (player !== symbol) {
            winFlag = false;
            break;
        }
    }
    if (winFlag) {
        fire(symbol);
        return true;
    }

    winFlag = true;
    for (let i = 3; i <= 9; i += 3) {
        let player = document.getElementById(`player${i}`).innerHTML;
        if (player !== symbol) {
            winFlag = false;
            break;
        }
    }
    if (winFlag) {
        fire(symbol);
        return true;
    }

    winFlag = true;
    for (let i = 1; i <= 9; i += 4) {
        let player = document.getElementById(`player${i}`).innerHTML;
        if (player !== symbol) {
            winFlag = false;
            break;
        }
    }
    if (winFlag) {
        fire(symbol);
        return true;
    }

    winFlag = true;
    for (let i = 3; i <= 7; i += 2) {
        let player = document.getElementById(`player${i}`).innerHTML;
        if (player !== symbol) {
            winFlag = false;
            break;
        }
    }
    if (winFlag) {
        fire(symbol);
        return true;
    }

    return false;
}

function fire(symbol) {
    if (symbol === "X") {
        playerXScore++;
        $("#playerXScore").text(playerXScore);
    } else {
        playerOScore++;
        $("#playerOScore").text(playerOScore);
    }

    Swal.fire({
        title: `🎉 Player ${symbol} Wins!`,
        icon: "success",
        showConfirmButton: false,
        timer: 1500,
        background: "#1a1a1a",
        color: "#fff",
    });

    resetBoard();
}

function resetBoard() {
    moveCount = 0;
    for (let i = 1; i <= 9; i++) {
        let box = document.getElementById(`player${i}`);
        box.innerHTML = "";
        box.classList.remove("x", "o");
    }
    $("#currentTurn").text(currentTurn);
}

function checkDraw() {
    if (moveCount === 9) {
        Swal.fire({
            title: "🤝 It's a Draw!",
            icon: "info",
            timer: 1200,
            showConfirmButton: false,
            background: "#1a1a1a",
            color: "#fff",
        });
        resetBoard();
    }
}

$(document).ready(function () {
    $("#currentTurn").text(currentTurn);

    $(".tile").on("click", function () {
        let tile = this;

        if (tile.innerHTML !== "") {
            Swal.fire({
                title: "⚠️ Invalid Move!",
                icon: "warning",
                timer: 1000,
                showConfirmButton: false,
                background: "#1a1a1a",
                color: "#fff",
            });
            return;
        } else {
            tile.innerHTML = currentTurn;
            if (currentTurn === "X") {
                tile.classList.add("x");
            } else {
                tile.classList.add("o");
            }
            moveCount++;
        }

        if (moveCount >= 5) {
            let win = checkwin(currentTurn);
            if (win) return;
            if (moveCount === 9) checkDraw();
        }

        currentTurn = currentTurn === "X" ? "O" : "X";
        $("#currentTurn").text(currentTurn);
    });

    $("#resetButton").on("click", function () {
        resetBoard();
        Swal.fire({
            title: "Reset 🔄!",
            icon: "info",
            timer: 1200,
            showConfirmButton: false,
            background: "#1a1a1a",
            color: "#fff",
        });
    });
});
