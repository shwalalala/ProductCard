import {UseState} from 'react';

function AppCard(props) {
    return (
        <div className="card">
            <img src={props.imgSrc} alt={props.pName} />
            <h1>{props.pName}</h1>
            <p>Price: ${props.price}</p>
            <button>Add to Cart</button>
        </div>
    );
}

export default AppCard;