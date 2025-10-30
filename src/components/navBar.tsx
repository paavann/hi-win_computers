import { Button } from "./ui/button"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'


export default function NavBar() {

    return (
        <header className="h-[15%] w-full flex flex-row items-center justify-center">
            <div className="w-[20%] h-[100%] grid">
                <h1 className="place-self-center text-white font-extrabold text-xl">HI WIN COMPUTERS</h1>
            </div>
            <div className="w-[60%] h-[100%] grid">
                <nav className="bg-[#242121] p-[1.5%] pl-[5%] pr-[5%] place-self-center w-fit h-fit rounded-xl">
                    <ul className="flex flex-row gap-8">
                        <li><a href="#home" className="text-white font-bold">HOME</a></li>
                        <li><a href="#projects" className="text-white font-bold">PROJECTS</a></li>
                        <li><a href="#about" className="text-white font-bold">ABOUT</a></li>
                        <li><a href="#contact" className="text-white font-bold">CONTACT</a></li>
                    </ul>
                </nav>
            </div>
            <div className="w-[20%] h-[100%] grid">
                <Button className="p-[1.5%] pl-[5%] pr-[5%] place-self-center text-black bg-white font-bold rounded-3xl cursor-pointer flex items-center gap-1">
                    <FontAwesomeIcon icon={faWhatsapp} style={{ fontSize: "25px" }} />
                    <h1 className="text-black text-base font-extrabold">CONTACT</h1>
                </Button>
            </div>
        </header>
    )
}