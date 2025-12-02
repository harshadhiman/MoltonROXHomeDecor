import logo from "./assets/LOGO.png"
function Footer() {
    return (
        <>
            <div style={{ backgroundColor: "black", color: "gold", textAlign: "center", padding: "10px" }}>
                <img src={logo} width={300} height={50} />
                <hr></hr>
                <p>Premium decor made for modern living — elevate your everyday space</p>
                <hr></hr>
                <h2 style={{color:"white"}}>Contact Us</h2>
                <p>Address:670‐7360 137th Street Surrey, BC V3W 1A3 Canada</p>
                <p>Phone:+1 (800) 648 - 2795</p>
                <p>Email:hello@moltonrox.com</p>
                <hr></hr>
                <p style={{color:"white"}}>© 2025 MOLTONROX HOME DECOR | Home decoration products | All rights reserved.</p>
        </div >
        </>
    )
}
export default Footer;