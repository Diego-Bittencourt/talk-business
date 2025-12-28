
import Image from "next/image"

export default function Header() {

    return (
        <header className="h-28 flex justify-between items-center px-8 bg-transparent">
            <div className="flex items-center gap-4">
                <Image src="https://picsum.photos/60" alt="logo" width={60} height={60} />
                <div>
                    <h1 className="text-2xl font-bold">Talk Business</h1>
                    <p>Ingles com a Tia Glenda</p>
                </div>
            </div>
            <nav className="w-2/5">
                <ul className="w-full flex justify-between gap-4">
                    <li><a href="#">Home</a></li>
                    <li><a href="#">Sobre</a></li>
                    <li><a href="#contato">Contato</a></li>
                </ul>
            </nav>
        </header>
    )
}