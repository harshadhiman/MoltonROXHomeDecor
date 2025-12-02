import { Container,Row,Col ,Card} from "react-bootstrap";
import lamp from "./assets/lamp.jpg";
import vases from "./assets/vases.jpg";
import mirror from "./assets/mirror.jpg";
import clock from "./assets/clock.jpg";
import wallart from "./assets/wallart.jpg";

function Highlight()
{
    return(
        <>
        <hr></hr>
        <Container fluid className="p-0" style={{padding:"10px"}}>
            <h1 style={{textAlign:"center"}}>Highlights</h1>
            <Row className="g-0" style={{display:"flex" ,justifyContent:"center",alignItems:"center",gap:"10px",textAlign:"center"}}>
            <Col md={2} sm={3} xs={4}>
                <Card style={{backgroundColor:"black",padding:"10px",borderRadius:"10px",color:"gold"}}>
                    <img src={wallart} style={{width:"150px",height:"150px",margin:"auto" ,borderRadius:"50px"}}></img>
                    <h2>Wall Art</h2>
                    <hr></hr>
                    <p>Transform your walls into masterpieces.</p>
                    <button style={{color:"black",backgroundColor:"gold",borderRadius:"10px",padding:"10px"}}>View More</button>
                </Card>
                </Col>

                <Col md={2} sm={3} xs={4}>
                <Card style={{backgroundColor:"black",padding:"10px",borderRadius:"10px",color:"gold"}}>
                    <img src={lamp} style={{width:"150px",height:"150px" ,margin:"auto",borderRadius:"50px"}}></img>
                    <h2>Lamp</h2>
                    <hr></hr>
                    <p>Warm lighting for a cozy ambience.</p>
                    <button style={{color:"black",backgroundColor:"gold",borderRadius:"10px",padding:"10px"}}>View More</button>
                </Card>
                </Col>
                
                <Col md={2} sm={3} xs={4}>
                <Card style={{backgroundColor:"black",padding:"10px",borderRadius:"10px",color:"gold"}}>
                    <img src={mirror} style={{width:"150px",height:"150px",margin:"auto",borderRadius:"50px" }}></img>
                    <h2>Mirror</h2>
                    <hr></hr>
                    <p>Reflect elegance in every corner.</p>
                    <button style={{color:"black",backgroundColor:"gold",borderRadius:"10px",padding:"10px"}}>View More</button>
                </Card>
                </Col>

                <Col  md={2} sm={3} xs={4}>
                <Card style={{backgroundColor:"black",padding:"10px",borderRadius:"10px",color:"gold"}}>
                    <img src={vases} style={{width:"150px",height:"150px",margin:"auto" ,borderRadius:"50px"}}></img>
                    <h2>Vases</h2>
                    <hr></hr>
                    <p>Handcrafted accents for modern décor.</p>
                    <button style={{color:"black",backgroundColor:"gold",borderRadius:"10px",padding:"10px"}}>View More</button>
                </Card>
                </Col>

                <Col  md={2} sm={3} xs={4}>
                <Card style={{backgroundColor:"black",padding:"10px",borderRadius:"10px",color:"gold"}}>
                    <img src={clock} style={{width:"150px",height:"150px",margin:"auto" ,borderRadius:"50px"}}></img>
                    <h2>Clock</h2>
                    <hr></hr>
                    <p>Timeless style for your living space</p>
                    <button style={{color:"black",backgroundColor:"gold",borderRadius:"10px",padding:"10px"}}>View More</button>
                </Card>
                </Col>
                
            </Row>
        </Container>
        </>
    )
}
export default Highlight;