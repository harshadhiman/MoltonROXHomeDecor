import { useState } from "react";

function FAQ() {
    const QA = [
        {
            q: "What material is the vase made of?",
            a: "The vase is made of premium ceramic with a matte finish."
        },
        {
            q: "Do you offer cash on delivery?",
            a: "Yes, we offer COD for all home decor products."
        },
        {
            q: "What is the return policy?",
            a: "You can return the product within 7 days if the product is unused."
        },
        {
            q: "How long does delivery take?",
            a: "Delivery usually takes 3–5 business days."
        }
    ];

    const [Clickedindex, setIndex] = useState(null);

    const toggle = (i) => {
        setIndex(Clickedindex === i ? null : i);
    };

    return (
        <>
            <h1 className="p-3" style={{ textAlign: "center", color: "gold" }}>
                Frequently Asked Questions
            </h1>

            <div style={{ width: "60%", margin: "auto" }}>
                {QA.map((item, index) => (
                    <div
                        key={index}
                        onClick={() => toggle(index)}
                        style={{
                            backgroundColor: "#111",
                            padding: "15px",
                            marginBottom: "10px",
                            borderRadius: "10px",
                            cursor: "pointer",
                            transition: "0.3s",
                            border: "1px solid gold",
                        }}
                    >
                        <p
                            style={{
                                color: "gold",
                                margin: 0,
                                fontSize: "18px",
                                fontWeight: "bold",
                            }}
                        >
                            {item.q}
                        </p>

                        {Clickedindex === index && (
                            <p
                                style={{
                                    backgroundColor: "black",
                                    color: "white",
                                    padding: "10px",
                                    marginTop: "10px",
                                    borderRadius: "10px",
                                    border: "1px solid #444",
                                }}
                            >
                                {item.a}
                            </p>
                        )}
                    </div>
                ))}
            </div>
        </>
    );
}

export default FAQ;
