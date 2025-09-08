  const ROWS = 6;
  const COLS = 7;
  
  class Board 
  {
      constructor()
       {
          this.grid = Array.from({ length: ROWS }, () => Array(COLS).fill('_'));
      }
  
      setCoin(col, color) 
      {
          if (col < 0 || col >= COLS) return false;
          for (let row = ROWS - 1; row >= 0; row--)
             {
              if (this.grid[row][col] === '_') 
                {
                  this.grid[row][col] = color;
                  return row;
              }
          }
          return false;
      }
  
      getCell(row, col) 
      {
          return this.grid[row][col];
      }
  
      isFull()
       {
          return this.grid.every(row => row.every(cell => cell !== '_'));
      }
  }
  
  class Player 
  {
      constructor(name, color) 
      {
          this.name = name;
          this.color = color;
      }
  
      getColor() {
          return this.color;
      }
  
      getName() {
          return this.name;
      }
  }
  
  class Game {
      constructor(name1, color1, name2, color2) {
          this.board = new Board();
          this.player1 = new Player(name1, color1);
          this.player2 = new Player(name2, color2);
          this.currentPlayer = this.player1;
          this.gameOver = false;
          this.initUI();
      }
  
      initUI() {
          const boardElem = document.getElementById("board");
          boardElem.innerHTML = "";
  
          for (let row = 0; row < ROWS; row++) {
              for (let col = 0; col < COLS; col++) {
                  const cell = document.createElement("div");
                  cell.className = "cell";
                  cell.dataset.row = row;
                  cell.dataset.col = col;
                  boardElem.appendChild(cell);
              }
          }
  
          boardElem.addEventListener("click", (e) => {
              if (this.gameOver || !e.target.classList.contains("cell")) return;
  
              const col = parseInt(e.target.dataset.col);
              const row = this.board.setCoin(col, this.currentPlayer.getColor());
  
              if (row !== false) {
                  this.updateUI();
                  if (this.checkWin(row, col)) {
                      document.getElementById("status").textContent = `${this.currentPlayer.getName()} wins!`;
                      this.gameOver = true;
                      return;
                  }
  
                  if (this.board.isFull()) {
                      document.getElementById("status").textContent = "It's a draw!";
                      this.gameOver = true;
                      return;
                  }
  
                  this.switchPlayer();
                  document.getElementById("status").textContent = `Player ${this.currentPlayer.getColor()}'s turn`;
              }
          });
  
          this.updateUI();
      }
  
      updateUI() {
          const cells = document.querySelectorAll(".cell");
          cells.forEach(cell => {
              const row = parseInt(cell.dataset.row);
              const col = parseInt(cell.dataset.col);
              const val = this.board.getCell(row, col);
              cell.textContent = val === '_' ? '' : val;
          });
      }
  
      switchPlayer() {
          this.currentPlayer = this.currentPlayer === this.player1 ? this.player2 : this.player1;
      }
  
      checkWin(row, col) {
          const directions = [
              [0, 1], [1, 0], [1, 1], [1, -1]
          ];
          const color = this.currentPlayer.getColor();
  
          for (let [dr, dc] of directions) {
              let count = 1;
              count += this.countInDirection(row, col, dr, dc, color);
              count += this.countInDirection(row, col, -dr, -dc, color);
              if (count >= 4) return true;
          }
          return false;
      }
  
      countInDirection(row, col, dr, dc, color) {
          let r = row + dr;
          let c = col + dc;
          let count = 0;
          while (r >= 0 && r < ROWS && c >= 0 && c < COLS && this.board.getCell(r, c) === color) {
              count++;
              r += dr;
              c += dc;
          }
          return count;
      }
  }
  
  const game = new Game("Player 🔴", "🔴", "Player 🟡", "🟡");

  document.getElementById("restart").addEventListener("click", () => {
    location.reload();
  });

