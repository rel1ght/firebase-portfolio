import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react"
import { Link } from "gatsby"

const FOCUS_CLASS_NAME =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
const WALL_CELL = "#"
const START_CELL = "S"
const EXIT_CELL = "E"
const MAZE_INSTRUCTIONS_ID = "maze-game-instructions"
const WALL_CELL_CLASS_NAME =
  "flex items-center justify-center bg-surface-raised"
const PATH_CELL_CLASS_NAME = "flex items-center justify-center bg-canvas"
const EXIT_CELL_CLASS_NAME =
  "flex items-center justify-center bg-canvas text-success"
const PLAYER_CELL_CLASS_NAME =
  "flex items-center justify-center bg-accent-strong"
const DIRECTION_BUTTON_CLASS_NAME = `flex h-11 w-11 items-center justify-center rounded border border-text/10 bg-surface-raised text-heading hover:bg-accent-strong hover:text-white disabled:cursor-not-allowed disabled:opacity-50 ${FOCUS_CLASS_NAME}`
export interface MazePosition {
  row: number
  column: number
}

export interface MoveDirection {
  rowOffset: number
  columnOffset: number
}

const KEY_DIRECTION_BY_KEY = {
  ArrowUp: { rowOffset: -1, columnOffset: 0 },
  ArrowDown: { rowOffset: 1, columnOffset: 0 },
  ArrowLeft: { rowOffset: 0, columnOffset: -1 },
  ArrowRight: { rowOffset: 0, columnOffset: 1 },
  w: { rowOffset: -1, columnOffset: 0 },
  s: { rowOffset: 1, columnOffset: 0 },
  a: { rowOffset: 0, columnOffset: -1 },
  d: { rowOffset: 0, columnOffset: 1 },
} as const satisfies Record<string, MoveDirection>

// Fixed rather than generated so SSR and hydration render the identical
// starting grid with no mismatch, and so the exit is solvable by
// construction; the BFS test in mazeGame.test.js proves that route.
export const MAZE_ROWS = [
  "###########",
  "#S..#.....#",
  "##.##.###.#",
  "#...#...#.#",
  "#.###.###.#",
  "#.#.....#.#",
  "#.#.###.#.#",
  "#...#...#E#",
  "###########",
]

function findCellPosition(cellType: string): MazePosition {
  for (let rowIndex = 0; rowIndex < MAZE_ROWS.length; rowIndex += 1) {
    const columnIndex = MAZE_ROWS[rowIndex]?.indexOf(cellType) ?? -1
    if (columnIndex !== -1) {
      return { row: rowIndex, column: columnIndex }
    }
  }
  return { row: 0, column: 0 }
}

export const START_POSITION = findCellPosition(START_CELL)
export const EXIT_POSITION = findCellPosition(EXIT_CELL)
export const MAZE_COLUMN_COUNT = MAZE_ROWS[0]?.length ?? 0

function isOpenCell(rowIndex: number, columnIndex: number): boolean {
  const cell = MAZE_ROWS[rowIndex]?.[columnIndex]
  return cell !== undefined && cell !== WALL_CELL
}

export default function MazeGame() {
  const [playerPosition, setPlayerPosition] = useState(START_POSITION)
  const [moveCount, setMoveCount] = useState(0)
  const mazeRegionRef = useRef<HTMLDivElement>(null)
  const winHeadingRef = useRef<HTMLHeadingElement>(null)

  const isComplete =
    playerPosition.row === EXIT_POSITION.row &&
    playerPosition.column === EXIT_POSITION.column

  // Winning moves focus off the maze, so the success heading takes focus
  // to announce completion instead of leaving the player at a dead stop.
  useEffect(() => {
    if (isComplete && winHeadingRef.current) {
      winHeadingRef.current.focus()
    }
  }, [isComplete])

  function movePlayer(moveDirection: MoveDirection) {
    if (isComplete) {
      return
    }
    const nextRow = playerPosition.row + moveDirection.rowOffset
    const nextColumn = playerPosition.column + moveDirection.columnOffset
    if (!isOpenCell(nextRow, nextColumn)) {
      return
    }
    setPlayerPosition({ row: nextRow, column: nextColumn })
    setMoveCount((currentMoveCount) => currentMoveCount + 1)
  }

  function resetMaze(shouldFocusMazeRegion: boolean) {
    setPlayerPosition(START_POSITION)
    setMoveCount(0)
    // Play again unmounts the button that had focus, so focus returns to
    // the maze region instead of dropping to the document body.
    if (shouldFocusMazeRegion && mazeRegionRef.current) {
      mazeRegionRef.current.focus()
    }
  }

  function handleMazeKeyDown(event: ReactKeyboardEvent<HTMLDivElement>) {
    const normalizedKey =
      event.key.length === 1 ? event.key.toLowerCase() : event.key
    const moveDirection = Object.hasOwn(KEY_DIRECTION_BY_KEY, normalizedKey)
      ? KEY_DIRECTION_BY_KEY[normalizedKey as keyof typeof KEY_DIRECTION_BY_KEY]
      : undefined
    if (!moveDirection) {
      return
    }
    // Arrow keys scroll the page by default even when the maze holds
    // focus; WASD has no default scrolling to suppress.
    if (event.key.startsWith("Arrow")) {
      event.preventDefault()
    }
    movePlayer(moveDirection)
  }

  const directionButtons = [
    {
      ariaLabel: "Move up",
      symbol: "▲",
      moveDirection: KEY_DIRECTION_BY_KEY.ArrowUp,
      placementClassName: "col-start-2 row-start-1",
    },
    {
      ariaLabel: "Move left",
      symbol: "◀",
      moveDirection: KEY_DIRECTION_BY_KEY.ArrowLeft,
      placementClassName: "col-start-1 row-start-2",
    },
    {
      ariaLabel: "Move right",
      symbol: "▶",
      moveDirection: KEY_DIRECTION_BY_KEY.ArrowRight,
      placementClassName: "col-start-3 row-start-2",
    },
    {
      ariaLabel: "Move down",
      symbol: "▼",
      moveDirection: KEY_DIRECTION_BY_KEY.ArrowDown,
      placementClassName: "col-start-2 row-start-3",
    },
  ]

  return (
    <div className="w-full max-w-md rounded-theme border border-text/10 bg-surface p-4 sm:p-6">
      <p id={MAZE_INSTRUCTIONS_ID} className="mb-4 text-center text-sm">
        Use arrow keys, WASD, or the buttons to reach the star exit.
      </p>

      {/* eslint-disable jsx-a11y/no-noninteractive-element-interactions, jsx-a11y/no-noninteractive-tabindex -- The maze is a labeled region that takes arrow/WASD keys; the direction buttons below are the native-control alternative. */}
      <div
        ref={mazeRegionRef}
        role="region"
        aria-label="Maze game: use arrow keys or the buttons to reach the exit"
        aria-describedby={MAZE_INSTRUCTIONS_ID}
        tabIndex={0}
        onKeyDown={handleMazeKeyDown}
        className={`rounded ${FOCUS_CLASS_NAME}`}
      >
        <div
          aria-hidden="true"
          className="grid w-full gap-0.5 overflow-hidden rounded border border-text/10 bg-surface-raised p-0.5"
          style={{
            aspectRatio: `${MAZE_COLUMN_COUNT} / ${MAZE_ROWS.length}`,
            gridTemplateColumns: `repeat(${MAZE_COLUMN_COUNT}, minmax(0, 1fr))`,
            gridTemplateRows: `repeat(${MAZE_ROWS.length}, minmax(0, 1fr))`,
          }}
        >
          {MAZE_ROWS.flatMap((rowString, rowIndex) =>
            rowString.split("").map((cell, columnIndex) => {
              const isWallCell = cell === WALL_CELL
              const isExitCell = cell === EXIT_CELL
              const isPlayerCell =
                playerPosition.row === rowIndex &&
                playerPosition.column === columnIndex
              const cellClassName = isPlayerCell
                ? PLAYER_CELL_CLASS_NAME
                : isWallCell
                  ? WALL_CELL_CLASS_NAME
                  : isExitCell
                    ? EXIT_CELL_CLASS_NAME
                    : PATH_CELL_CLASS_NAME

              return (
                <div
                  key={`${rowIndex}-${columnIndex}`}
                  data-row={rowIndex}
                  data-column={columnIndex}
                  {...(isPlayerCell
                    ? { "data-testid": "maze-player-cell" }
                    : isExitCell
                      ? { "data-testid": "maze-exit-cell" }
                      : {})}
                  className={cellClassName}
                >
                  {isPlayerCell ? (
                    <span className="block h-2 w-2 rounded-full bg-white sm:h-3 sm:w-3" />
                  ) : isExitCell ? (
                    <span className="text-sm font-bold sm:text-base">★</span>
                  ) : null}
                </div>
              )
            })
          )}
        </div>
      </div>
      {/* eslint-enable jsx-a11y/no-noninteractive-element-interactions, jsx-a11y/no-noninteractive-tabindex */}

      {isComplete ? (
        <div className="mt-4 rounded-theme border border-success/40 bg-canvas p-4 text-center">
          <h2
            ref={winHeadingRef}
            tabIndex={-1}
            className={`rounded text-xl text-heading ${FOCUS_CLASS_NAME}`}
          >
            You found your way out — the homepage is that-a-way
          </h2>
          <p aria-live="polite" role="status" className="mt-2 text-sm">
            Maze complete in {moveCount} moves
          </p>
          <p className="mt-3 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/"
              className={`inline-flex items-center justify-center rounded-full bg-accent-strong px-5 py-2 font-semibold text-white hover:opacity-90 ${FOCUS_CLASS_NAME}`}
            >
              Home
            </Link>
            <Link
              to="/#projects"
              className={`inline-flex items-center justify-center rounded-full border border-text/10 bg-surface-raised px-5 py-2 font-semibold text-heading hover:bg-accent-strong hover:text-white ${FOCUS_CLASS_NAME}`}
            >
              Projects
            </Link>
          </p>
          <button
            type="button"
            onClick={() => resetMaze(true)}
            className={`mt-4 inline-flex min-h-11 items-center justify-center rounded-full border border-text/10 bg-surface-raised px-5 py-2 font-semibold text-heading hover:bg-accent-strong hover:text-white ${FOCUS_CLASS_NAME}`}
          >
            Play again
          </button>
        </div>
      ) : null}

      <div className="mt-4 flex items-center justify-between gap-3">
        <p>Moves: {moveCount}</p>
        <button
          type="button"
          onClick={() => resetMaze(false)}
          className={`inline-flex min-h-11 items-center justify-center rounded-full border border-text/10 bg-surface-raised px-4 py-2 font-semibold text-heading hover:bg-accent-strong hover:text-white ${FOCUS_CLASS_NAME}`}
        >
          Reset maze
        </button>
      </div>

      <div className="mx-auto mt-4 grid w-fit grid-cols-3 gap-2">
        {directionButtons.map((directionButton) => (
          <button
            key={directionButton.ariaLabel}
            type="button"
            aria-label={directionButton.ariaLabel}
            disabled={isComplete}
            onClick={() => movePlayer(directionButton.moveDirection)}
            className={`${DIRECTION_BUTTON_CLASS_NAME} ${directionButton.placementClassName}`}
          >
            <span aria-hidden="true">{directionButton.symbol}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
