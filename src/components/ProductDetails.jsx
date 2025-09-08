import React, { useState, useRef, useEffect } from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useParams, useNavigate } from 'react-router-dom'

gsap.registerPlugin(ScrollTrigger)

const products = [
    {
        id: 'denim-jacket',
        img: '/product1.png',
        name: 'Denim Jacket',
        price: '$49.99',
        description: 'Our Denim Jacket is a timeless classic crafted from high-quality, durable denim. Designed to withstand daily wear, it features a structured fit, metal buttons, and functional pockets. Whether layered over a hoodie or paired with a tee, this jacket offers the perfect blend of rugged style and modern comfort for any season.'
    },
    {
        id: 'leather-blazer',
        img: '/product2.png',
        name: 'Leather Blazer',
        price: '$89.99',
        description: 'Elevate your wardrobe with our premium Leather Blazer, made from supple faux leather that offers both luxury and sustainability. With its tailored silhouette, sharp lapels, and smooth lining, this piece seamlessly transitions from day to night. Perfect for professional settings or chic evening outings.'
    },
    {
        id: 'graphic-hoodie',
        img: '/product3.png',
        name: 'Graphic Hoodie',
        price: '$39.99',
        description: 'This Graphic Hoodie is all about bold expression and cozy vibes. Made with a soft cotton-blend fabric, it features a relaxed fit, kangaroo pocket, and statement artwork on the front. Whether you’re lounging or heading out, this hoodie is your go-to for comfort with attitude.'
    },
    {
        id: 'urban-tee',
        img: '/product4.png',
        name: 'Urban Tee',
        price: '$29.99',
        description: 'Our Urban Tee is a must-have basic with an edge. Designed with a modern streetwear aesthetic, it features a relaxed fit, breathable cotton, and minimalist branding. Wear it solo or under a jacket — this tee is the foundation of every urban wardrobe.'
    },
    {
        id: 'wool-coat',
        img: '/product5.png',
        name: 'Wool Coat',
        price: '$119.99',
        description: 'Stay warm and elegant with our luxurious Wool Coat. Expertly tailored, it boasts a refined structure, button closure, and deep pockets. Made from a rich wool blend, it provides both warmth and sophistication — perfect for elevating your winter outfits.'
    },
    {
        id: 'cargo-pants',
        img: '/product6.png',
        name: 'Cargo Pants',
        price: '$59.99',
        description: 'Function meets fashion in our modern Cargo Pants. Constructed from a durable cotton twill fabric, these pants feature multiple utility pockets, an adjustable waistband, and a relaxed taper fit. Ideal for casual days or active outings, they blend street style with practical design.'
    }
]


export default function ProductDetails() {

    const imgRef = useRef(null);
    const detailsRef = useRef(null);
    const instructionsRef = useRef(null);
    const similarRef = useRef(null);

    const { productId } = useParams()
    const navigate = useNavigate()
    const [quantity, setQuantity] = useState(1);

    const product = products.find((p) => p.id === productId)

    if (!product) {
        return (
            <div className="container py-5">
                <h2>Product not found</h2>
                <button className="btn btn-primary mt-3" onClick={() => navigate(-1)}>
                    Go Back
                </button>
            </div>
        )
    }

    useEffect(() => {
        const tlMain = gsap.timeline({
            scrollTrigger: {
                trigger: imgRef.current,
                start: "top 80%",
            },
            defaults: { ease: "power3.out", duration: 1 }
        });

        tlMain
            .fromTo(imgRef.current,
                { x: -100, opacity: 0 },
                { x: 0, opacity: 1 }
            )
            .fromTo(detailsRef.current,
                { x: 100, opacity: 0 },
                { x: 0, opacity: 1 },
                "-=0.7"
            );

        const instructionsElements = instructionsRef.current.children;
        gsap.fromTo(
            instructionsElements,
            { y: 50, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 1,
                ease: "power3.out",
                stagger: 0.2,
                scrollTrigger: {
                    trigger: instructionsRef.current,
                    start: "top 90%",
                },
            }
        );

        const similarProducts = similarRef.current.querySelectorAll('.product-cards');
        gsap.fromTo(
            similarProducts,
            { y: 50, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 1,
                ease: "power3.out",
                stagger: 0.2,
                scrollTrigger: {
                    trigger: similarRef.current,
                    start: "top 90%",
                },
            }
        );

    }, []);


    return (
        <>
            <Navbar />
            <div
                className="d-flex flex-column gap-3 px-5"
                style={{ background: 'linear-gradient(to bottom right, #D9E2F3, #EEE8E6)', color: '#1B2A49', padding: '10vw 0', overflow: 'hidden' }}
            >
                <div
                    className="d-flex align-items-center w-100"
                    style={{ height: '80vh', gap: '5vw' }}
                >
                    <div
                        ref={imgRef}
                        className="rounded"
                        style={{ height: '100%', width: '50%', backgroundColor: '#EEF2FB' }}
                    >
                        <img
                            src={product.img}
                            alt={product.name}
                            className="h-100"
                            style={{ objectFit: 'cover', width: '80%' }}
                        />
                    </div>

                    <div
                        ref={detailsRef}
                        className="d-flex flex-column justify-content-between"
                        style={{ height: '100%', width: '50%', padding: '1vw' }}
                    >
                        <h1 className="fw-bold">{product.name}</h1>
                        <p style={{ fontSize: '1.1vw', lineHeight: '1.7' }}>{product.description}</p>
                        <h4>{product.price}</h4>

                        <div className="d-flex align-items-center" style={{ gap: '1.5vw' }}>
                            <button
                                className="btn d-flex align-items-center"
                                style={{ backgroundColor: 'transparent', borderRadius: '50px', border: '1px solid #1B2A49', padding: '0.7vw 2vw', gap: '1vw' }}
                            >
                                Add to Cart<i className="ri-shopping-cart-2-fill fs-5"></i>
                            </button>
                            <input
                                type="number"
                                min="1"
                                value={quantity}
                                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                                className="form-control"
                                style={{ width: '80px', fontSize: '1vw', padding: '0.8vw', border: '1px solid #1B2A49', borderRadius: '50px', backgroundColor: 'transparent', textAlign: 'center' }}
                            />
                        </div>

                        <div className="d-flex align-items-center justify-content-between mt-4">
                            <div className="text-center">
                                <img src="/support.svg" alt="support" />
                                <h4 style={{ fontSize: '1.1vw' }}>Premium Support</h4>
                            </div>
                            <div className="text-center">
                                <img src="/shipping.svg" alt="shipping" />
                                <h4 style={{ fontSize: '1.1vw' }}>Free Shipping</h4>
                            </div>
                            <div className="text-center">
                                <img src="/payment.svg" alt="payment" />
                                <h4 style={{ fontSize: '1.1vw' }}>Flexible Payment</h4>
                            </div>
                        </div>
                    </div>
                </div>
                <div
                    ref={instructionsRef}
                    className="instructions d-flex flex-column"
                    style={{ gap: '2vw', marginTop: '5vw' }}
                >
                    <h1>Care Instructions</h1>

                    <h4 style={{ fontSize: '1.2vw', lineHeight: '1.7' }}>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Reiciendis, nobis assumenda distinctio incidunt hic quidem est placeat veritatis amet labore quod sit dolor minus, voluptatibus obcaecati autem. Dolorem reprehenderit excepturi architecto animi earum aliquam, temporibus quibusdam, cum et, illum illo dolores voluptas! Facere veniam, asperiores esse nulla iste sint provident tenetur recusandae perspiciatis cupiditate vero quas harum veritatis quod nisi.
                    </h4>

                    <ul className="d-flex flex-column" style={{ gap: '1vw' }}>
                        <li style={{ fontSize: '1.1vw', lineHeight: '1.7' }}>
                            Machine wash cold on a gentle cycle. Hang dry or tumble dry on low heat. Iron on low if needed. Avoid bleach and dry cleaning.
                        </li>
                        <li style={{ fontSize: '1.1vw', lineHeight: '1.7' }}>
                            While dry cleaning is not necessary for regular care, if preferred, choose a reputable dry cleaner experienced with delicate fabrics.
                        </li>
                        <li style={{ fontSize: '1.1vw', lineHeight: '1.7' }}>
                            Some items may be labeled as "dry clean only." Follow the care label instructions for these garments.
                        </li>
                    </ul>
                </div>
                <div
                    ref={similarRef}
                    className="similar d-flex flex-column px-5"
                    style={{ color: '#1B2A49', padding: '4vw 0' }}
                >
                    <h1 className="text-center mb-4">Similar Products</h1>

                    <div
                        className="products d-flex flex-wrap justify-content-between align-self-center"
                        style={{ width: '95%', gap: '2vw', rowGap: '2vw', marginTop: '4vw' }}
                    >
                        {products.slice(0, 4).map((item, i) => (
                            <div
                                key={i}
                                onClick={() => window.location.href = `/shop/${item.id}`}
                                className="product-cards d-flex flex-column overflow-hidden"
                                style={{ width: '23%', aspectRatio: '3 / 5', cursor: 'pointer' }}
                            >
                                <div style={{ height: '55vh', width: '100%', backgroundColor: '#EEF2FB', overflow: 'hidden' }}>
                                    <img
                                        src={item.img}
                                        alt={item.name}
                                        className="w-100 h-100"
                                        style={{ objectFit: 'cover' }}
                                    />
                                </div>
                                <div
                                    className="pricing d-flex flex-column justify-content-center"
                                    style={{ padding: '1vw 0' }}
                                >
                                    <h4 style={{ fontSize: '1.2vw' }}>{item.name}</h4>
                                    <h5>{item.price}</h5>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <Footer />
        </>
    )
}
