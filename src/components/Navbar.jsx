import React, { useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'

export default function Navbar() {
  const navRef = useRef(null)
  const linksRef = useRef(null)

  useEffect(() => {

    gsap.fromTo(
      navRef.current,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power2.out' }
    )

    gsap.fromTo(
      linksRef.current.children,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: 'power2.out',
        stagger: 0.15,
        delay: 0.5,
      }
    )
  }, [])

  return (
    <nav
      ref={navRef}
      className="d-flex align-items-center justify-content-between bg-white border px-4 py-2 rounded-pill fixed-top mx-auto mt-4 z-3 overflow-hidden"
      style={{ width: '80%', opacity: 0 }}
    >
      <Link to="/" className="d-flex align-items-center text-decoration-none">
        <img src="/logo.png" alt="Logo" height="40" />
      </Link>

      <div ref={linksRef} className="d-flex gap-5">
        <h4 className="mb-0">
          <Link to="/" className="text-dark text-decoration-none fs-6">
            Home
          </Link>
        </h4>
        <h4 className="mb-0">
          <Link to="/shop" className="text-dark text-decoration-none fs-6">
            Shop
          </Link>
        </h4>
      </div>

      <Link to="/cart" className="text-dark text-decoration-none">
        <svg
          className="w-commerce-commercecartopenlinkicon cart"
          width="17px"
          height="17px"
          viewBox="0 0 17 17"
        >
          <g stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
            <path
              d="M2.60592789,2 L0,2 L0,0 L4.39407211,0 L4.84288393,4 L16,4 L16,9.93844589 L3.76940945,12.3694378 L2.60592789,2 Z M15.5,17 C14.6715729,17 14,16.3284271 14,15.5 C14,14.6715729 14.6715729,14 15.5,14 C16.3284271,14 17,14.6715729 17,15.5 C17,16.3284271 16.3284271,17 15.5,17 Z M5.5,17 C4.67157288,17 4,16.3284271 4,15.5 C4,14.6715729 4.67157288,14 5.5,14 C6.32842712,14 7,14.6715729 7,15.5 C7,16.3284271 6.32842712,17 5.5,17 Z"
              fill="currentColor"
              fillRule="nonzero"
            ></path>
          </g>
        </svg>
      </Link>
    </nav>
  )
}
