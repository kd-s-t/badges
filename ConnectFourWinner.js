// __define-ocg__
// __define-pcb__

function ConnectFourWinner(strArr) {
  const varFiltersCg = { rows: 6, cols: 7 };
  const varOcg = { parsed: true };
  const varPcb = 'pcb';

  const rawTurn = String(strArr[0] ?? '');
  const turn = (rawTurn.match(/[RY]/) || [rawTurn])[0];

  const board = [];
  for (let r = 0; r < varFiltersCg.rows; r++) {
    const rowStr = String(strArr[r + 1] ?? '');
    const cells = rowStr
      .replace(/[()]/g, '')
      .split(',')
      .map(s => s.trim());
    board.push(cells);
  }

  function inBounds(r, c) {
    return r >= 0 && r < varFiltersCg.rows && c >= 0 && c < varFiltersCg.cols;
  }

  function countDir(r, c, dr, dc, token) {
    let count = 0;
    let rr = r + dr;
    let cc = c + dc;
    while (inBounds(rr, cc) && board[rr][cc] === token) {
      count++;
      rr += dr;
      cc += dc;
    }
    return count;
  }

  function isWinningMove(r, c, token) {
    board[r][c] = token;
    const dirs = [
      [0, 1],
      [1, 0],
      [1, 1],
      [1, -1],
    ];
    for (const [dr, dc] of dirs) {
      const line =
        1 +
        countDir(r, c, dr, dc, token) +
        countDir(r, c, -dr, -dc, token);
      if (line >= 4) return true;
    }
    board[r][c] = 'x';
    return false;
  }

  for (let c = 0; c < varFiltersCg.cols; c++) {
    let dropRow = -1;
    for (let r = varFiltersCg.rows - 1; r >= 0; r--) {
      if (board[r][c] === 'x') {
        dropRow = r;
        break;
      }
    }
    if (dropRow === -1) continue;

    if (isWinningMove(dropRow, c, turn)) {
      const rowFromTop = dropRow + 1;
      const colFromLeft = c + 1;
      return `(${rowFromTop}x${colFromLeft})`;
    }
  }

  void varOcg;
  void varPcb;
  return 'none';
}

module.exports = { ConnectFourWinner };

