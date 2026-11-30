//import ProductShelf from "./productshelf/ProductShelf.jsx"
import Header from  "../header/Header.jsx";

import EarShelf from "./shelf/EarShelf.jsx"
import CableShelf from "./shelf/CableShelf.jsx"
import SpeakerShelf from "./shelf/SpeakerShelf.jsx"
import SDCardShelf from "./shelf/SDCardShelf.jsx" 

export function Home(){

    const showHeaderComponent =  () => {
        alert("Header Clicked")
    }

    return (
        <div>
            {/* <button type="submit" onClick={showHeaderComponent}>
                Header
            </button> */}
            <EarShelf parameter1={"./headsets.jpg"} 
                    parameter2={"./headsets.jpg"} 
                    parameter3={"./headsets.jpg"} 
                    parameter4={"./headsets.jpg"} />
            <CableShelf parameter={"./neoncables.jpg"}
                    parameter2={"./neoncables.jpg"} 
                    parameter3={"./neoncables.jpg"} 
                    parameter4={"./neoncables.jpg"} 
            />
            <SpeakerShelf parameter={"./bluetoothspeaker.jpg"}
                    parameter2={"./bluetoothspeaker.jpg"} 
                    parameter3={"./bluetoothspeaker.jpg"} 
                    parameter4={"./bluetoothspeaker.jpg"} 
            />
            <SDCardShelf parameter={"./microsdcard.jpg"}
                    parameter2={"./microsdcard.jpg"} 
                    parameter3={"./microsdcard.jpg"} 
                    parameter4={"./microsdcard.jpg"} 
            />

        </div>
    );
}

export default Home;