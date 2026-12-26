import { Link } from "react-router-dom";
import "../styles/Home.css";
import coffeeImage from "../assets/coffee3.png";
function Home() {
    return (
        <div className="home">
            <section className="hero">
                <div className="hero-content">
                    <p className="hero-subtitle">WELCOME TO COFFEEZONE</p>

                    <h1>
                        Start Your Day With
                        <span> A Perfect Coffee</span>
                    </h1>

                    <p className="hero-description">
                        Discover delicious coffee, fresh pastries,
                        and unforgettable moments.
                    </p>

                    <div className="hero-buttons">
                        <Link to="/menu" className="btn-primary">
                            Explore Our Menu
                        </Link>

                        <Link to="/register" className="btn-secondary">
                            Join Us
                        </Link>
                    </div>
                </div>
                <div className="hero-image">
                    <img src={coffeeImage} alt="coffee cup" />
                </div>
            </section>
            <section className="features">
                <h2>Why Choose CoffeeZone?</h2>

                <div className="features-container">
                    <div className="feature-card">
                        <h3> Quality Coffee</h3>
                        <p>Enjoy carefully selected coffee beans.</p>
                    </div>

                    <div className="feature-card">
                        <h3> Fresh Products</h3>
                        <p>Discover delicious drinks and fresh pastries.</p>
                    </div>

                    <div className="feature-card">
                        <h3> Great Experience</h3>
                        <p>Every cup is prepared with care and passion.</p>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Home;