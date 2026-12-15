import { render, screen } from "../test-utils"
import userEvent from "@testing-library/user-event"
import MazeGame, {
  EXIT_POSITION,
  MAZE_COLUMN_COUNT,
  MAZE_ROWS,
  START_POSITION,
  type MazePosition,
} from "./mazeGame"

jest.mock("gatsby", () => {
  const React = require("react")
  return {
    Link: ({
      to,
      children,
      className,
    }: {
      to: string
      children?: React.ReactNode
      className?: string
    }) => React.createElement("a", { href: to, className }, children),
  }
})

const MOVE_CANDIDATES = [
  { key: "{ArrowUp}", rowOffset: -1, columnOffset: 0 },
  { key: "{ArrowDown}", rowOffset: 1, columnOffset: 0 },
  { key: "{ArrowLeft}", rowOffset: 0, columnOffset: -1 },
  { key: "{ArrowRight}", rowOffset: 0, columnOffset: 1 },
]

// BFS over the fixed grid: the same route a player can take, so replaying
// these keys in the win test proves the exit is reachable through the UI.
function findSolutionKeys(): string[] | null {
  const visitedPositions = new Set([
    `${START_POSITION.row},${START_POSITION.column}`,
  ])
  const queue: Array<MazePosition & { keys: string[] }> = [
    { ...START_POSITION, keys: [] },
  ]

  while (queue.length > 0) {
    const currentPosition = queue.shift()
    if (!currentPosition) {
      break
    }
    if (
      currentPosition.row === EXIT_POSITION.row &&
      currentPosition.column === EXIT_POSITION.column
    ) {
      return currentPosition.keys
    }
    MOVE_CANDIDATES.forEach((moveCandidate) => {
      const nextRow = currentPosition.row + moveCandidate.rowOffset
      const nextColumn = currentPosition.column + moveCandidate.columnOffset
      const visitedKey = `${nextRow},${nextColumn}`
      const nextCell = MAZE_ROWS[nextRow]?.[nextColumn]
      if (
        nextCell !== undefined &&
        nextCell !== "#" &&
        !visitedPositions.has(visitedKey)
      ) {
        visitedPositions.add(visitedKey)
        queue.push({
          row: nextRow,
          column: nextColumn,
          keys: [...currentPosition.keys, moveCandidate.key],
        })
      }
    })
  }
  return null
}

function expectPlayerAt(row: number, column: number) {
  const playerCell = screen.getByTestId("maze-player-cell")
  expect(playerCell).toHaveAttribute("data-row", String(row))
  expect(playerCell).toHaveAttribute("data-column", String(column))
}

describe("MazeGame", () => {
  test("fixed grid is 11 by 9 with one start and one exit, solvable in 28 moves", () => {
    expect(MAZE_ROWS).toHaveLength(9)
    expect(MAZE_COLUMN_COUNT).toBe(11)
    MAZE_ROWS.forEach((rowString) => {
      expect(rowString).toHaveLength(MAZE_COLUMN_COUNT)
    })

    const gridText = MAZE_ROWS.join("")
    expect(gridText.split("S")).toHaveLength(2)
    expect(gridText.split("E")).toHaveLength(2)

    const solutionKeys = findSolutionKeys()
    expect(solutionKeys).not.toBeNull()
    expect(solutionKeys).toHaveLength(28)
  })

  test("renders the player at the start, the exit, and zero moves", () => {
    render(<MazeGame />)

    const mazeRegion = screen.getByRole("region", {
      name: /Maze game: use arrow keys or the buttons to reach the exit/i,
    })
    expect(mazeRegion).toHaveAttribute("tabindex", "0")
    expect(
      screen.getByText(/use arrow keys, WASD, or the buttons/i)
    ).toBeInTheDocument()

    expectPlayerAt(START_POSITION.row, START_POSITION.column)
    const exitCell = screen.getByTestId("maze-exit-cell")
    expect(exitCell).toHaveAttribute("data-row", String(EXIT_POSITION.row))
    expect(exitCell).toHaveAttribute(
      "data-column",
      String(EXIT_POSITION.column)
    )
    expect(screen.getByText("Moves: 0")).toBeInTheDocument()
  })

  test("arrow key moves along the open path from the start, and WASD moves too", async () => {
    const user = userEvent.setup()
    render(<MazeGame />)

    const mazeRegion = screen.getByRole("region", { name: /Maze game/i })
    mazeRegion.focus()
    expect(document.activeElement).toBe(mazeRegion)

    // Right from S is open floor; down from there is open too.
    await user.keyboard("{ArrowRight}")
    expectPlayerAt(1, 2)
    expect(screen.getByText("Moves: 1")).toBeInTheDocument()

    await user.keyboard("s")
    expectPlayerAt(2, 2)
    expect(screen.getByText("Moves: 2")).toBeInTheDocument()
  })

  test("wall collision blocks movement and does not count as a move", async () => {
    const user = userEvent.setup()
    render(<MazeGame />)

    screen.getByRole("region", { name: /Maze game/i }).focus()

    // Both cells beside the start on the vertical axis are walls.
    await user.keyboard("{ArrowDown}")
    await user.keyboard("{ArrowUp}")

    expectPlayerAt(START_POSITION.row, START_POSITION.column)
    expect(screen.getByText("Moves: 0")).toBeInTheDocument()
  })

  test("D-pad buttons move the player", async () => {
    const user = userEvent.setup()
    render(<MazeGame />)

    await user.click(screen.getByRole("button", { name: "Move right" }))
    expectPlayerAt(1, 2)
    expect(screen.getByText("Moves: 1")).toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: "Move down" }))
    expectPlayerAt(2, 2)
    expect(screen.getByText("Moves: 2")).toBeInTheDocument()
  })

  test("reaching the exit shows the success panel, focuses its heading, and Play again resets", async () => {
    const user = userEvent.setup()
    render(<MazeGame />)

    const mazeRegion = screen.getByRole("region", { name: /Maze game/i })
    mazeRegion.focus()
    const solutionKeys = findSolutionKeys()
    if (!solutionKeys) {
      throw new Error("Expected the fixed maze to be solvable")
    }
    for (const solutionKey of solutionKeys) {
      await user.keyboard(solutionKey)
    }

    expectPlayerAt(EXIT_POSITION.row, EXIT_POSITION.column)
    const winHeading = screen.getByRole("heading", {
      name: /You found your way out/i,
    })
    expect(winHeading).toBeInTheDocument()
    expect(document.activeElement).toBe(winHeading)
    expect(screen.getByRole("status")).toHaveTextContent(
      "Maze complete in 28 moves"
    )
    expect(screen.getByText("Moves: 28")).toBeInTheDocument()
    expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute(
      "href",
      "/"
    )
    expect(screen.getByRole("link", { name: "Projects" })).toHaveAttribute(
      "href",
      "/#projects"
    )

    await user.click(screen.getByRole("button", { name: "Play again" }))

    expect(
      screen.queryByRole("heading", { name: /You found your way out/i })
    ).not.toBeInTheDocument()
    expectPlayerAt(START_POSITION.row, START_POSITION.column)
    expect(screen.getByText("Moves: 0")).toBeInTheDocument()
    expect(document.activeElement).toBe(mazeRegion)
  })

  test("reset returns the player to the start and clears the move count", async () => {
    const user = userEvent.setup()
    render(<MazeGame />)

    await user.click(screen.getByRole("button", { name: "Move right" }))
    expect(screen.getByText("Moves: 1")).toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: "Reset maze" }))

    expectPlayerAt(START_POSITION.row, START_POSITION.column)
    expect(screen.getByText("Moves: 0")).toBeInTheDocument()
  })
})
