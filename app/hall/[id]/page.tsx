import HallDisplay from "@/app/components/HallDisplay"
import Link from "next/link"

interface PageProps {
    params: Promise<{ id: string }>
}

export default async function HallPage({ params }: PageProps) {
    const { id } = await params

    const hallId = parseInt(id)

    return (
        <main className="flex min-h-screen flex-col items-center justify-center bg-black p-24">
            <Link href="/">Wróć</Link>
            <h1 className="text-white text-2xl mb-8">Sala kinowa nr {hallId}</h1>
            <HallDisplay hallId={hallId} />
        </main>
    )
}