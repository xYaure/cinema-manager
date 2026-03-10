'use client'
import Link from "next/link";
import store from "./CinemaStore/store";
import HallDisplay from "./components/HallDisplay";
import SeatDisplay from "./components/SeatDisplay";
import { useState } from "react";

export default function Home() {
  const addHall = store(state => state.addHall);
  const halls = store(state => state.halls);

  const [rows, setRows] = useState('')
  const [columns, setColumns] = useState('')

  const AddHallHandler = () => {
    if(rows != "" && columns != "") {
      addHall(parseInt(columns), parseInt(rows))
      setRows('')
      setColumns('')
    }

  }

  return (
    <div>
      <div>
        <input type="number" placeholder="Ilość rzędów" onChange={(e) => setRows(e.target.value)} value={rows} />
        <input type="number" placeholder="Ilość miejsc w rzędzie" onChange={(e) => setColumns(e.target.value)} value={columns} />
        <button onClick={AddHallHandler}>dodaj sale</button>
      </div>

      {
        halls.length > 0 ?
        halls.map((hall, index) => <Link href={`/hall/${hall.id}`} key={index}>Sala nr {index + 1}</Link>)
        : <p>Brak sal</p>
      }
    </div>
  );
}
