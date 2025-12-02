import "./app.css";
import BoardImage from "./BoardImage";
import logo from "./assets/LOGO.png"
import Highlight from "./Highlight";
import Product from "./Product";
import StickyAddToCart from "./StickyAddToCart";
import FAQ from "./FAQ";
import Footer from "./Footer";
function App()
{
  return(
    <>
    <div className="p-3" style={{position:"fixed",top:"0",right:"0",left:"0",zIndex:"1",display:"flex", textAlign:"center", justifyContent:"center",gap:"10px",backgroundColor:"black"}}>
      <img src={logo} style={{width:"250px"}}/>
      <marquee scrollamount="15" >Welcome to MoltonRox Home Decor - Premium Products</marquee>
    </div> 
    <BoardImage/>
    <Highlight/>
    <hr></hr>
    <Product/>
    <hr></hr>
    <FAQ/>
    <StickyAddToCart/>
    <hr></hr>
    <Footer/>
    </>
  )
}
export default App;