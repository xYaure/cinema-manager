import { MdEventSeat } from "react-icons/md";
import store from "../CinemaStore/store"


interface SeatProps {
    hallId: number
    seatId: number
}

const SeatDisplay = ({ hallId, seatId}: SeatProps) => {

    const seat = store(state =>
        state.halls.find(h => h.id === hallId)?.seats.find(s => s.id === seatId)
    )

    const updateSeat = store(state => 
        state.updateSeat
    )

    return (
            <div className="relative flex justify-center items-center aspect-square w-full cursor-pointer" 
            onClick={() => updateSeat(hallId, seatId)}>
                <MdEventSeat className={`${seat?.isReserved ? "fill-gray-700" : "fill-blue-500"} w-full h-full`} />

                    <span
                        style={{ fontSize: 'clamp(8px, 2.5vw, 15px)' }}
                        className="absolute flex justify-center items-center w-[50%] h-[50%] top-[10%] "
                    >
                        {seat?.column}
                    </span>
            </div>
    )
}

export default SeatDisplay