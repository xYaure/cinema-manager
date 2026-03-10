'use client'
import store from "../CinemaStore/store"
import SeatDisplay from "./SeatDisplay"
import React from "react"

interface HallProps {
  hallId: number
}

const HallDisplay = ({ hallId }: HallProps) => {
  const hall = store(state => 
    state.halls?.find(h => h.id === hallId)
  )

  if (hall == null) {
    return (
      <p>Nie znaleziono sali...</p>
    )
  }

  const columns = hall.columns;
  const rows = hall.rows;

  return (
    <div 
      className="grid w-full items-center gap-1" 
      style={{ 
        // Dodajemy 2 do kolumn (na numery z lewej i prawej)
        gridTemplateColumns: `repeat(${columns + 2}, minmax(30px, 1fr))`,
      }}
    >
      {/* Generujemy rzędy po kolei */}
      {Array.from({ length: rows }).map((_, rowIndex) => {
        const currentRow = rowIndex + 1;
        const rowSeats = hall?.seats.filter(s => s.row === currentRow) || [];

        return (
          <React.Fragment key={currentRow}>
            {/* Lewy numer rzędu */}
            <span className="text-zinc-500 font-bold text-center text-sm">{currentRow}</span>

            {/* Siedzenia w tym rzędzie */}
            {rowSeats.map(s => (
              <SeatDisplay key={s.id} seatId={s.id} hallId={hall.id} />
            ))}

            {/* Prawy numer rzędu */}
            <span className="text-zinc-500 font-bold text-center text-sm">{currentRow}</span>
          </React.Fragment>
        );
      })}
    </div>
  )
}

export default HallDisplay