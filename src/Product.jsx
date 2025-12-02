import { Carousel, Container, Row ,Col,Card} from "react-bootstrap";
import red from "./assets/RedProduct.jpg"
import blue from "./assets/BlueProduct.jpg"
import orange from "./assets/OrangeProduct.jpg"
import green from "./assets/GreenProduct.jpg"

function Product()
{
    return(
        <>
        <Container fluid className="p-4 bg-dark" style={{borderRadius:"10px",marginTop:"10px"}}>
            <Row style={{display:"flex", alignItems:"center",justifyContent:"center",gap:"5px"}}>
                <Col>
                <Carousel >
                    <Carousel.Item>
                    <img src={red} width="500px" height="500px"></img>
                    </Carousel.Item>
                    <Carousel.Item>
                    <img src={blue} width="500px" height="500px"></img>
                    </Carousel.Item>
                    <Carousel.Item>
                    <img src={orange} width="500" height="500px"></img>
                    </Carousel.Item>
                    <Carousel.Item>
                    <img src={green} width="500px" height="500px"></img>
                    </Carousel.Item>
                </Carousel>
                </Col>
                <Col>
                <Card style={{backgroundColor:"black",color:"gold",textAlign:"center",padding:"50px"}}>
                <h1 style={{textAlign:"center"}}>Product Details</h1>
                <hr></hr>
                    <h2 style={{backgroundColor:"rgba(255,255,255,0.5)",padding:"5px" ,borderRadius:"10px"}}>Marigold Flowers</h2>
                    <h2 style={{backgroundColor:"rgba(255,255,255,0.5)",padding:"5px",borderRadius:"10px"}}>Ceremic Vases</h2>
                    <h2 style={{backgroundColor:"rgba(255,255,255,0.5)",padding:"5px",borderRadius:"10px"}}>$100</h2>
                    <h2 style={{backgroundColor:"rgba(255,255,255,0.5)",padding:"5px",borderRadius:"10px"}}>Colors: Red, Blue, Orange, Green</h2>
                    <p style={{backgroundColor:"rgba(255,255,255,0.5)",padding:"5px",borderRadius:"10px"}}>Bring a modern touch to your home with this handcrafted ceramic vase. Designed with a matte finish and premium durability.</p>
                    <hr></hr>
                    <button style={{color:"black",backgroundColor:"gold",borderRadius:"10px",padding:"10px"}}>Add To Cart</button>
                </Card>
                </Col>
            </Row>
        </Container>
        </>
    )
}
export default Product;