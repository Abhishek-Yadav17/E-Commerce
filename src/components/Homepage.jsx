import React, { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Navbar from './Navbar'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Footer from './Footer'

gsap.registerPlugin(ScrollTrigger)

export default function HomePage() {

    const textRef = useRef(null)
    const introRef = useRef(null)
    const img1Ref = useRef(null)
    const img2Ref = useRef(null)
    const modelRef = useRef(null)

    const products = [
        { img: '/product1.png', name: 'Leather Jacket', price: '$89.99' },
        { img: '/product2.png', name: 'Denim Jacket', price: '$49.99' },
        { img: '/product3.png', name: 'Hoodie', price: '$39.99' },
        { img: '/product4.png', name: 'Trench Coat', price: '$129.99' },
        { img: '/product5.png', name: 'Bomber Jacket', price: '$79.99' },
        { img: '/product6.png', name: 'Oversized Tee', price: '$29.99' },
        { img: '/product7.png', name: 'Plaid Shirt', price: '$34.99' },
        { img: '/product8.png', name: 'Puffer Jacket', price: '$99.99' },
    ];


    useEffect(() => {

        gsap.to(textRef.current, {
            x: '-=100%',
            duration: 10,
            ease: 'linear',
            repeat: -1,
        })

        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

        tl.fromTo(
            modelRef.current,
            { scale: 0.8, y: 50, opacity: 0 },
            { scale: 1, y: 0, opacity: 1, duration: 2 }
        )

        tl.fromTo(
            [textRef.current, introRef.current, img1Ref.current, img2Ref.current],
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1, duration: 1, stagger: 0.3 },
            '-=0.6'
        )
    }, [])

    return (
        <>
            <Navbar />
            <div
                className="hero d-flex align-items-center justify-content-center vh-100 w-100"
                style={{
                    background: 'linear-gradient(to bottom right, #EEE8E6, #D9E2F3)'
                }}
            >
                <div className="w-100 position-absolute start-50 translate-middle overflow-hidden text-center" style={{ top: '35%', wordSpacing: '1vw' }}>
                    <h1
                        ref={textRef}
                        className="text-uppercase text-muted fw-bold"
                        style={{ fontSize: '6vw', whiteSpace: 'nowrap', opacity: 0.4, userSelect: 'none' }}
                    >
                        wear your confidence • wear your confidence • wear your confidence • wear your confidence • wear your confidence • wear your confidence
                    </h1>
                </div>

                <div
                    ref={introRef}
                    className="position-absolute d-flex flex-column justify-content-center p-4 gap-4"
                    style={{ height: '30vh', width: '30vw', bottom: '10%', left: '5%', color: '#1B2A49' }}
                >
                    <h4
                        className="fs-5"
                        style={{ lineHeight: '1.5' }}
                    >
                        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Architecto, culpa delectus at blanditiis esse consectetur!
                    </h4>
                    <button
                        onClick={() => window.location.href = `/shop`}
                        className="btn btn-light text-dark py-2 rounded-pill d-flex align-items-center justify-content-center gap-2 w-50"
                    >
                        Shop Now <i className="ri-arrow-right-double-fill fs-5"></i>
                    </button>
                </div>

                <div
                    ref={img1Ref}
                    className="position-absolute d-flex flex-column justify-content-center p-4 gap-4"
                    style={{ height: '25vh', width: '15vw', bottom: '2.2%', right: '20%', color: '#1B2A49' }}
                >
                    <img
                        src="/model1.jpg"
                        alt=""
                    />
                </div>

                <div
                    ref={img2Ref}
                    className="position-absolute d-flex flex-column justify-content-center p-4 gap-4"
                    style={{ height: '30vh', width: '20vw', bottom: '6%', right: '3%', color: '#1B2A49' }}
                >
                    <img
                        src="/model2.jpg"
                        alt="model2"
                    />
                </div>

                <img
                    ref={modelRef}
                    src="/model.png"
                    alt="Model"
                    className="position-absolute bottom-0"
                    style={{ height: '45vw' }}
                />
            </div>
            <div
                className="page1 w-100 d-flex flex-column px-5 gap-2"
                style={{ background: 'linear-gradient(to bottom right, #D9E2F3, #EEE8E6)', padding: '4vw 0', color: '#1B2A49', height: '110vh' }}
            >
                <h1
                    className='fw-semibold'
                    style={{ fontSize: '3vw', letterSpacing: '2px' }}
                >
                    New Arrivals
                </h1>
                <h4
                    style={{ color: '#5f697eff', fontSize: '1.5vw' }}
                >
                    Take A Look At Fresh Selections
                </h4>

                <div
                    className="page1-cards d-flex justify-content-between align-self-center mt-5"
                    style={{ width: '95%', height: '45vh' }}
                >
                    {products.slice(0, 3).map((product, i) => (
                        <div
                            key={i}
                            className="card-container"
                            style={{ height: '100%', width: '30%' }}
                        >
                            <div
                                className="card-img position-relative mb-3 overflow-hidden cursor-pointer"
                                style={{ height: '100%', width: '100%', borderRadius: '8px', backgroundColor: '#EEF2FB' }}
                            >
                                <img
                                    src={product.img}
                                    alt={product.name}
                                    className="w-100 h-100 object-fit-cover"
                                    style={{ borderRadius: '8px', objectPosition: 'top' }}
                                />
                                <div className="view">
                                    <i className="ri-eye-line fs-5 text-dark"></i>
                                </div>
                            </div>
                            <h5>{product.name}</h5>
                            <h4>{product.price}</h4>
                        </div>
                    ))}
                </div>
            </div>
            <div
                className="page2 d-flex flex-column px-5 gap-2"
                style={{ background: 'linear-gradient(to bottom right, #EEE8E6, #D9E2F3)', color: '#1B2A49', height: '100vh' }}
            >
                <h1
                    className='fw-semibold align-self-center'
                    style={{ fontSize: '3vw', letterSpacing: '2px' }}
                >
                    Features
                </h1>

                <div
                    className="container d-flex flex-wrap justify-content-between"
                    style={{ width: '90%', height: '30vh', marginTop: '3vw', gap: '1.5vw', marginLeft: '10vw' }}
                >
                    <div className="feature-elems d-flex flex-column justify-content-between p-4" style={{ width: '49%', height: '100%' }}>
                        <div style={{ width: '60%', borderTop: '1px solid black' }}></div>

                        <div className="d-flex align-items-center gap-3">
                            <img
                                src="https://cdn.prod.website-files.com/678ca1173be404b47f58be4e/67b032a24b77b1d5954cc7e8_ic-shipping.svg"
                                alt="Shipping Icon"
                            />
                            <h4 className="mb-0">Free Shipping</h4>
                        </div>
                        <p className="mb-0" style={{ fontSize: '1.2vw', width: '80%' }}>
                            Shop your favorite styles with the convenience of free delivery, directly to your doorstep.
                        </p>
                    </div>

                    <div className="feature-elems d-flex flex-column justify-content-between p-4" style={{ width: '49%', height: '100%' }}>
                        <div style={{ width: '60%', borderTop: '1px solid black' }}></div>

                        <div className="d-flex align-items-center gap-3">
                            <img
                                src="https://cdn.prod.website-files.com/678ca1173be404b47f58be4e/67b032a2aaf1e19b18d04b8d_ic-delivery.svg"
                                alt="Delivery Icon"
                            />
                            <h4 className="mb-0">Fast Delivery</h4>
                        </div>
                        <p className="mb-0" style={{ fontSize: '1.2vw', width: '80%' }}>
                            Experience fast delivery, ensuring your stylish finds arrive at your door in no time.
                        </p>
                    </div>

                    <div className="feature-elems d-flex flex-column justify-content-between p-4 mt-4" style={{ width: '49%', height: '100%' }}>
                        <div style={{ width: '60%', borderTop: '1px solid black' }}></div>

                        <div className="d-flex align-items-center gap-3">
                            <img
                                src="https://cdn.prod.website-files.com/678ca1173be404b47f58be4e/67b032a2ac26ee049c1ee201_ic-payment.svg"
                                alt="Payment Icon"
                            />
                            <h4 className="mb-0">Flexible Payment</h4>
                        </div>
                        <p className="mb-0" style={{ fontSize: '1.2vw', width: '80%' }}>
                            Shop now and pay your way with flexible payment options designed to fit your budget.
                        </p>
                    </div>

                    <div className="feature-elems d-flex flex-column justify-content-between p-4 mt-4" style={{ width: '49%', height: '100%' }}>
                        <div style={{ width: '60%', borderTop: '1px solid black' }}></div>

                        <div className="d-flex align-items-center gap-3">
                            <img
                                src="https://cdn.prod.website-files.com/678ca1173be404b47f58be4e/67b032a2ac26ee049c1ee201_ic-payment.svg"
                                alt="Support Icon"
                            />
                            <h4 className="mb-0">Premium Support</h4>
                        </div>
                        <p className="mb-0" style={{ fontSize: '1.2vw', width: '80%' }}>
                            Enjoy premium support with personalized assistance, a seamless shopping experience every time.
                        </p>
                    </div>
                </div>
            </div>
            <div
                className="page3 d-flex flex-column px-5 gap-2"
                style={{ background: 'linear-gradient(to bottom right, #D9E2F3, #EEE8E6)', color: '#1B2A49', height: 'fit-content', padding: '4vw 0' }}
            >
                <h1
                    className='fw-semibold align-self-end'
                    style={{ fontSize: '3vw', letterSpacing: '2px' }}
                >
                    Featured Products
                </h1>

                <div
                    className="products d-flex flex-wrap justify-content-between align-self-center"
                    style={{
                        width: '95%', gap: '2vw', rowGap: '2vw', marginTop: '5vw',
                    }}
                >
                    {products.map((item, i) => (
                        <div
                            key={i}
                            className="product-cards"
                            style={{ width: '23%', aspectRatio: '3 / 5', display: 'flex', flexDirection: 'column', overflow: 'hidden', cursor: 'pointer' }}
                        >
                            <div style={{ height: '55vh', width: '100%', backgroundColor: '#EEF2FB', overflow: 'hidden' }}>
                                <img
                                    src={item.img}
                                    alt={item.name}
                                    style={{ objectFit: 'cover', height: '100%', width: '100%' }}
                                />
                            </div>
                            <div
                                className="pricing"
                                style={{ padding: '1vw 0', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
                            >
                                <h4 style={{ fontSize: '1.2vw' }}>{item.name}</h4>
                                <h5 >{item.price}</h5>
                            </div>
                        </div>
                    ))}
                </div>

                <button
                    onClick={() => window.location.href = `/shop`}
                    className="btn btn-light text-dark rounded-pill d-flex align-items-center align-self-end justify-content-center gap-2"
                    style={{ width: 'fit-content', padding: '0.7vw 2vw', marginRight: '2vw' }}
                >
                    Explore All Products <i className="ri-arrow-right-double-fill fs-5"></i>
                </button>
            </div>
            <Footer />
        </>
    )
}
