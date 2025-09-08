import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer
            style={{ height: '80vh', width: '100%', background: 'linear-gradient(to bottom right, #D9E2F3, #EEE8E6)', color: '#1B2A49' }}
        >
            <div
                className="container-fluid h-50"
            >
                <div
                    className="row h-100"
                >
                    <div
                        className="col-md-4 d-flex flex-column justify-content-start gap-3"
                        style={{ padding: '4vw'}}
                    >
                        <h4 style={{ fontSize: '1.2vw' }}>akimia@gmail.com</h4>
                        <h4 style={{ fontSize: '1.2vw' }}>+1 206-123-1234</h4>
                        <div
                            className="d-flex gap-3 align-items-center"
                        >
                            <i className="ri-instagram-fill" style={{ fontSize: '1.5vw', border: '1px solid #1B2A49', padding: '0.1vw 0.4vw', borderRadius: '5px' }}></i>
                            <i className="ri-facebook-fill" style={{ fontSize: '1.5vw', border: '1px solid #1B2A49', padding: '0.1vw 0.4vw', borderRadius: '5px' }}></i>
                        </div>
                    </div>

                    <div className="col-md-4 d-flex justify-content-center align-items-start p-5">
                        <img src="/logo.png" alt="logo" style={{ width: '20vw' }} />
                    </div>

                    <div
                        className="col-md-4 d-flex justify-content-end align-items-start"
                        style={{ padding: '4vw' }}
                    >
                        <div
                            className="d-flex flex-column gap-4"
                        >
                            <h4 style={{ fontSize: '1.2vw' }}>Home</h4>
                            <h4 style={{ fontSize: '1.2vw' }}>Shop</h4>
                            <h4 style={{ fontSize: '1.2vw' }}>Contact</h4>
                        </div>
                    </div>
                </div>
            </div>

            <div
                className="container-fluid h-50 d-flex align-items-center justify-content-between"
                style={{ paddingLeft: '3vw' }}
            >
                <h1
                    style={{ fontSize: '15vw', letterSpacing: '10px', fontWeight: 'bold' }}
                >AKIMIA</h1>
                <div
                    className="d-flex flex-column justify-content-center gap-3"
                    style={{ width: '40%', paddingRight: '2vw' }}
                >
                    <h2
                        style={{ fontSize: '1.5vw' }}
                    >
                        Newsletter
                    </h2>
                    <div
                        className="d-flex gap-3 w-100"
                        style={{ width: '70%' }}
                    >
                        <input type="email" className="form-control" placeholder="Enter your email" style={{ flex: 1, padding: '1vw', fontSize: '1vw', borderRadius: '50px' }} />
                        <button className="btn" style={{ padding: '1vw', fontSize: '1vw', borderRadius: '50px', backgroundColor: '#1B2A49', color: '#FFF' }}>Subscribe</button>
                    </div>
                </div>
            </div>
        </footer>
    );
}
