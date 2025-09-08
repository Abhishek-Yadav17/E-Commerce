import React, { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import gsap from 'gsap'

export default function Shop() {

    const navigate = useNavigate()
    const [selectedCategory, setSelectedCategory] = useState('all');

    const titleRef = useRef(null)
    const subtitleRef = useRef(null)
    const shopRef = useRef(null)

    const products = [
        { id: 'denim-jacket', img: '/product1.png', name: 'Denim Jacket', price: '$49.99', category: 'new' },
        { id: 'leather-blazer', img: '/product2.png', name: 'Leather Blazer', price: '$89.99', category: 'collection-summer' },
        { id: 'graphic-hoodie', img: '/product3.png', name: 'Graphic Hoodie', price: '$39.99', category: 'collection-winter' },
        { id: 'urban-tee', img: '/product4.png', name: 'Urban Tee', price: '$29.99', category: 'collection-streetwear' },
        { id: 'wool-coat', img: '/product5.png', name: 'Wool Coat', price: '$119.99', category: 'collection-luxury' },
        { id: 'cargo-pants', img: '/product6.png', name: 'Cargo Pants', price: '$59.99', category: 'new' },
    ]

    const filteredProducts = selectedCategory === 'all'
        ? products
        : products.filter(p => p.category === selectedCategory);

    useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.fromTo(
        titleRef.current,
        { y: -50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1 }
    );

    tl.fromTo(
        subtitleRef.current,
        { y: -30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 },
        '-=0.5'
    );

    tl.fromTo(
        shopRef.current,
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1 },
        '-=0.4'
    );
}, []);


    return (
        <>
            <Navbar />
            <div
                className="d-flex flex-column gap-3 px-5"
                style={{ background: 'linear-gradient(to bottom right, #D9E2F3, #EEE8E6)', color: '#1B2A49', padding: '10vw 0' }}
            >
                <h1
                    ref={titleRef}
                    className="fw-semibold"
                    style={{ fontSize: '3vw', letterSpacing: '2px' }}
                >
                    Explore Our Shop
                </h1>
                <h4 
                    ref={subtitleRef}
                    style={{ fontSize: '1.4vw' }}
                >
                    Discover handpicked clothes made just for you.
                </h4>

                <div
                    ref={shopRef}
                    className="shop d-flex justify-content-between w-100 h-fit"
                    style={{ marginTop: '5vw' }}
                >
                    <div className="category d-flex flex-column" style={{ width: '15%', paddingTop: '1vw' }}>
                        <h4
                            className="pb-3 mb-4"
                            style={{ fontSize: '1.2vw', cursor: 'pointer', borderBottom: '1px solid #000' }}
                            onClick={() => setSelectedCategory('all')}
                        >
                            All
                        </h4>
                        <h4
                            className="pb-3 mb-4"
                            style={{ fontSize: '1.2vw', cursor: 'pointer', borderBottom: '1px solid #000' }}
                            onClick={() => setSelectedCategory('new')}
                        >
                            New Arrivals
                        </h4>
                        <div className="mb-4">
                            <h4
                                className="pb-3 mb-4"
                                style={{ fontSize: '1.2vw', cursor: 'pointer', borderBottom: '1px solid #000' }}
                            >
                                Collection
                            </h4>
                            <ul
                                className="d-flex flex-column gap-3 ms-2"
                                style={{ fontSize: '1vw' }}
                            >
                                <li
                                    style={{ cursor: 'pointer' }}
                                    onClick={() => setSelectedCategory('collection-summer')}
                                >
                                    Summer '25
                                </li>
                                <li
                                    style={{ cursor: 'pointer' }}
                                    onClick={() => setSelectedCategory('collection-winter')}
                                >
                                    Winter Essentials
                                </li>
                                <li
                                    style={{ cursor: 'pointer' }}
                                    onClick={() => setSelectedCategory('collection-streetwear')}
                                >
                                    Urban Streetwear
                                </li>
                                <li
                                    style={{ cursor: 'pointer' }}
                                    onClick={() => setSelectedCategory('collection-luxury')}
                                >
                                    Luxury Line
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div
                        className="products d-flex flex-wrap"
                        style={{ width: '75%', padding: '1vw', gap: '3vw' }}
                    >
                        {filteredProducts.map((product, i) => (
                            <div
                                key={product.id}
                                className="product-cards d-flex flex-column overflow-hidden"
                                style={{ width: '30%', aspectRatio: '3 / 3.5', cursor: 'pointer' }}
                                onClick={() => navigate(`/shop/${product.id}`)}
                            >
                                <div
                                    style={{ height: '80%', backgroundColor: '#EEF2FB', width: '100%', overflow: 'hidden' }}
                                >
                                    <img
                                        src={product.img}
                                        alt={product.name}
                                        style={{ objectFit: 'cover', height: '100%', width: '100%' }}
                                    />
                                </div>
                                <div
                                    className="d-flex flex-column justify-content-center mt-2"
                                    style={{ height: '20%', padding: '1vw' }}
                                >
                                    <h5 style={{ fontSize: '1.2vw' }}>{product.name}</h5>
                                    <h5 style={{ fontSize: '1vw' }}>{product.price}</h5>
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
