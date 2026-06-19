import {useNavigate} from "react-router-dom";

export const Home=()=>{
    const navigate=useNavigate();
    function onNavigateToCart() {
        navigate("/cart");
    }

    return (
        <>
             <h1>This is Home Page</h1>
             <button onClick={onNavigateToCart}>Go To Cart</button>
        </>
    )
}