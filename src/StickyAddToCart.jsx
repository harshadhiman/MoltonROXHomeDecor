import product from "./assets/LampProduct.jpg"
function StickyAddToCart()
{
    return(
        <>
        <div style={{position:"fixed",bottom:"0",right:"0",width:"auto",display:"Flex",gap:"5px",backgroundColor:"gold",color:"black",padding:"10px",borderRadius:"10px",textAlign:"center"}}>
            <img src={product} width={50} height={50} style={{border:"2px solid black",borderRadius:"50px"}}/>
            <h3>Wooden Lamp</h3>
            <button style={{backgroundColor:"black",color:"gold",padding:"5px",borderRadius:"5px 20px 5px 20px",boxShadow:"0px 0px 10px white"}}>Add To cart</button>
        </div>
        </>
    )
}
export default StickyAddToCart