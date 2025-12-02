import boarding from "./assets/boarding6.jpg";

function BoardImage()
{
    return(
        <>
        <div className="p-2 pt-5" style={{backgroundImage:`URL(${boarding})`,backgroundSize: "cover",width:"100%", height:"450px",marginTop:"70px"}}>
            <div style={{backgroundColor:"rgba(0,0,0,0.5)",boxShadow:"0px 0px 10px black",color:"white",padding:"50px",width:"50%",textAlign:"center",margin:"auto",marginLeft:"5%",borderRadius:"50px"}}>
                <h1 style={{color:"gold"}}>MOLTONROX</h1>
                <hr></hr>
                <h1> Make your Home Extra Special </h1>
                <button style={{backgroundColor:"gold",color:"black",padding:"10px",borderRadius:"50px",boxShadow:"2px 2px 2px 2px black"}}>Explore Home Decor</button>
            </div>
        </div>
        </>
    )
}
export default BoardImage;