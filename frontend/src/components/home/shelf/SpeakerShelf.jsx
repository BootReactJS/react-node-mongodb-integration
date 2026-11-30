import Product  from "../product/Product"
import "./Shelf.css"

import { useSelector } from "react-redux"

export function SpeakerShelf({parameter}) {
  /*  const data =  useSelector(
        (store) => {
            return store;
        }
    ); */

    return(
        <div className="Shelf">
            <h3>Shelf</h3>
            {/* <h4>{data}</h4> */}
            <section className="Productrow">
                <Product parameter={parameter} />
                <Product parameter={parameter} />
                <Product parameter={parameter} />
                <Product parameter={parameter} />

            </section>
        </div>
    );
}
export default SpeakerShelf;