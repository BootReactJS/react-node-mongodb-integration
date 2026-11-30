import Product  from "../product/Product"
import "./Shelf.css"

import { useSelector } from "react-redux"

export function EarShelf({parameter1, parameter2, parameter3, parameter4 }) {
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
                <Product parameter={parameter1} />
                <Product parameter={parameter2} />
                <Product parameter={parameter3} />
                <Product parameter={parameter4} />
            </section>
        </div>
    );
}
export default EarShelf;