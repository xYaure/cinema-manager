import { create } from "zustand";
import { persist } from "zustand/middleware";

interface Seat {
    id: number
    column: number
    row: number
    isReserved: boolean
}

interface Hall {
    id: number
    columns: number
    rows: number
    seats: Array<Seat>
}

interface CinemaStore {
    halls: Array<Hall>
    addHall: (columns: number, rows: number) => void
    updateSeat: (hallId: number, seatId: number) => void
}

const store = create<CinemaStore>()(
    persist(
        (set) => ({
            halls: [],
    addHall: (columns, rows) => set((state) => {
        const newSeats: Seat[] = []
        let seatId = 1

        for (let r = 1; r <= rows; r++) {
            for (let c = 1; c <= columns; c++) {
                newSeats.push({
                    id: seatId++,
                    column: c,
                    row: r,
                    isReserved: false
                })
            }
        }

        const newHall: Hall = {
            id: Date.now(),
            columns,
            rows,
            seats: newSeats
        }

        return {
            halls: [...state.halls, newHall]
        }
    }),
    updateSeat: (hallId, seatId) => {
        set((state) => ({
            halls: state.halls.map((hall) =>
            hall.id === hallId
                ? {
                    ...hall,
                    seats: hall.seats.map((seat) =>
                    seat.id === seatId
                        ? { ...seat, isReserved: !seat.isReserved }
                        : seat
                    ),
                }
                : hall
            ),
        }));
    }
        }),
        {
            name : 'cinema-storage'
        }
    )
)

export default store