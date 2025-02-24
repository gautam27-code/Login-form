import Navbar from "./Navbar";
import {useGSAP} from "@gsap/react";
import Hero from "./Hero"

function App(){

    useGSAP(() => {

    })

    return (
        <>
            <Navbar/>
            <Hero/>
        </>
    )
}

export default App;