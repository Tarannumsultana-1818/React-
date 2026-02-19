import img1 from "./assets/img1.jpg";
import img2 from "./assets/img2.jpg";
import img3 from "./assets/img3.jpg";
import img4 from "./assets/img4.jpg";
import img5 from "./assets/img5.jpg";

function Cards() {
    const handleAddToCart = (productName) => {
        alert(productName + " added to cart 🛒");
    };
    return (
        <>
            <h3 className="text-center my-4">Products section</h3>

            <div
                className="container"
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, 1fr)",
                    gap: "40px",
                    justifyItems: "center",
                    justifyContent: "center",
                }}
            >




                {/* Card 1 */}
                <div className="card">
                    <img
                        src={img1}
                        alt="iphone"
                        style={{ height: "180px", objectFit: "cover", width: "100%" }}
                    />
                    <div className="card-body text-center">
                        <h5>Product 1</h5>
                        <p>Product detail</p>
                        <div style={{ marginBottom: "8px" }}>
                            <span style={{ textDecoration: "line-through", color: "gray", marginRight: "8px" }}>
                                ₹70,000
                            </span>
                            <span style={{ fontWeight: "bold", color: "green" }}>
                                ₹60,000
                            </span>
                        </div>

                        <button
                            className="btn btn-primary btn-sm"
                            onClick={() => handleAddToCart("iphone")}
                        >
                            Add to cart
                        </button>



                    </div>
                </div>

                {/* Card 2 */}
                <div className="card">
                    <img
                        src={img2}
                        alt="product"
                        style={{ height: "180px", objectFit: "cover", width: "100%" }}
                    />
                    <div className="card-body text-center">
                        <h5>Product 2</h5>
                        <p>Product detail</p>
                        <div style={{ marginBottom: "8px" }}>
                            <span style={{ textDecoration: "line-through", color: "gray", marginRight: "8px" }}>
                                ₹72,000
                            </span>
                            <span style={{ fontWeight: "bold", color: "green" }}>
                                ₹60,000
                            </span>
                        </div>
                        <button
                            className="btn btn-primary btn-sm"
                            onClick={() => handleAddToCart("camera")}
                        >
                            Add to cart
                        </button>
                    </div>
                </div>

                {/* Card 3 */}
                <div className="card">
                    <img
                        src={img3}
                        alt="product"
                        style={{ height: "180px", objectFit: "cover", width: "100%" }}
                    />
                    <div className="card-body text-center">
                        <h5>Product 3</h5>
                        <p>Product detail</p>
                        <div style={{ marginBottom: "8px" }}>
                            <span style={{ textDecoration: "line-through", color: "gray", marginRight: "8px" }}>
                                ₹70,000
                            </span>
                            <span style={{ fontWeight: "bold", color: "green" }}>
                                ₹60,000
                            </span>
                        </div>
                        <button
                            className="btn btn-primary btn-sm"
                            onClick={() => handleAddToCart("earbuds")}
                        >
                            Add to cart
                        </button>
                    </div>
                </div>

                {/* Card 4 */}
                <div className="card">
                    <img
                        src={img4}
                        alt="product"
                        style={{ height: "180px", objectFit: "cover", width: "100%" }}
                    />
                    <div className="card-body text-center">
                        <h5>Product 4</h5>
                        <p>Product detail</p>
                        <div style={{ marginBottom: "8px" }}>
                            <span style={{ textDecoration: "line-through", color: "gray", marginRight: "8px" }}>
                                ₹30,000
                            </span>
                            <span style={{ fontWeight: "bold", color: "green" }}>
                                ₹25,000
                            </span>
                        </div>
                        <button
                            className="btn btn-primary btn-sm"
                            onClick={() => handleAddToCart("clothes")}
                        >
                            Add to cart
                        </button>
                    </div>
                </div>

                {/* Card 5 */}
                <div className="card">
                    <img
                        src={img5}
                        alt="product"
                        style={{ height: "180px", objectFit: "cover", width: "100%" }}
                    />
                    <div className="card-body text-center">
                        <h5>Product 5</h5>
                        <p>Product detail</p>
                        <div style={{ marginBottom: "8px" }}>
                            <span style={{ textDecoration: "line-through", color: "gray", marginRight: "8px" }}>
                                ₹70,000
                            </span>
                            <span style={{ fontWeight: "bold", color: "green" }}>
                                ₹60,000
                            </span>
                        </div>
                        <button
                            className="btn btn-primary btn-sm"
                            onClick={() => handleAddToCart("makeup")}
                        >
                            Add to cart
                        </button>
                    </div>
                </div>

                {/* Card 6 */}
                <div className="card">
                    <img
                        src={img1}
                        alt="product"
                        style={{ height: "180px", objectFit: "cover", width: "100%" }}
                    />
                    <div className="card-body text-center">
                        <h5>Product 6</h5>
                        <p>Product detail</p>
                        <div style={{ marginBottom: "8px" }}>
                            <span style={{ textDecoration: "line-through", color: "gray", marginRight: "8px" }}>
                                ₹72,000
                            </span>
                            <span style={{ fontWeight: "bold", color: "green" }}>
                                ₹60,000
                            </span>
                        </div>
                        <button
                            className="btn btn-primary btn-sm"
                            onClick={() => handleAddToCart("iphone")}
                        >
                            Add to cart
                        </button>
                    </div>
                </div>

                {/* Card 7 */}
                <div className="card">
                    <img
                        src={img2}
                        alt="product"
                        style={{ height: "180px", objectFit: "cover", width: "100%" }}
                    />
                    <div className="card-body text-center">
                        <h5>Product 7</h5>
                        <p>Product detail</p>
                        <div style={{ marginBottom: "8px" }}>
                            <span style={{ textDecoration: "line-through", color: "gray", marginRight: "8px" }}>
                                ₹70,000
                            </span>
                            <span style={{ fontWeight: "bold", color: "green" }}>
                                ₹60,000
                            </span>
                        </div>
                        <button
                            className="btn btn-primary btn-sm"
                            onClick={() => handleAddToCart("camera")}
                        >
                            Add to cart
                        </button>
                    </div>
                </div>

                {/* Card 8 */}
                <div className="card">
                    <img
                        src={img3}
                        alt="product"
                        style={{ height: "180px", objectFit: "cover", width: "100%" }}
                    />
                    <div className="card-body text-center">
                        <h5>Product 8</h5>
                        <p>Product detail</p>
                        <div style={{ marginBottom: "8px" }}>
                            <span style={{ textDecoration: "line-through", color: "gray", marginRight: "8px" }}>
                                ₹70,000
                            </span>
                            <span style={{ fontWeight: "bold", color: "green" }}>
                                ₹60,000
                            </span>
                        </div>
                        <button
                            className="btn btn-primary btn-sm"
                            onClick={() => handleAddToCart("earbuds")}
                        >
                            Add to cart
                        </button>
                    </div>
                </div>

                {/* Card 9 */}
                <div className="card">
                    <img
                        src={img4}
                        alt="product"
                        style={{ height: "180px", objectFit: "cover", width: "100%" }}
                    />
                    <div className="card-body text-center">
                        <h5>Product 9</h5>
                        <p>Product detail</p>
                        <div style={{ marginBottom: "8px" }}>
                            <span style={{ textDecoration: "line-through", color: "gray", marginRight: "8px" }}>
                                ₹30,000
                            </span>
                            <span style={{ fontWeight: "bold", color: "green" }}>
                                ₹25,000
                            </span>
                        </div>
                        <button
                            className="btn btn-primary btn-sm"
                            onClick={() => handleAddToCart("clothes")}
                        >
                            Add to cart
                        </button>
                    </div>
                </div>

            </div>
        </>
    );
}

export default Cards;

