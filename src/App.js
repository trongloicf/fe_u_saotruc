import { Routes, Route, Link, useLocation, useNavigate, Navigate } from "react-router-dom";
import HomePage from "./HomePage";
import AboutPage from "./AboutPage";
import NotFound from "./NotFound";
import ProductDetail from './ProductDetail';
import Product from './Product';
import AuthForm from './components/AuthForm';
import QuanLyDonHang from './donhang/QuanLyDonHang';
import Info from './info/Info';
import TimKiem from "./timkiem/timkiem";
import TraCuuDonHang from "./tracuudonhang/tracuudonhang";
import DonHangCuaToi from "./donhangcuatoi/donhangcuatoi";
import LienHe from "./lienhe/lienhe";
import GioiThieu from "./gioithieu/gioithieu";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone, faLocationDot, faCartArrowDown, faMagnifyingGlass, faHouse } from "@fortawesome/free-solid-svg-icons";
import { faFacebook, faInstagram, faTelegram } from "@fortawesome/free-brands-svg-icons";
import React, { useState, useEffect } from "react";
import { ShoppingBagIcon } from '@heroicons/react/24/outline';

import "./base.css";
import "./main.css";

import logo from './logomaomeo.png';
// import logo from './logo/logosaotruc.png';
import "./App.css";

function App() {
    const navigate = useNavigate();
    const location = useLocation();
    const isAuthPage = location.pathname === "/authform";
    const [user, setUser] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    const handleSearch = () => {
        if (searchTerm.trim()) {
            navigate(`/timkiem?keyword=${encodeURIComponent(searchTerm)}`);
        }
    };

    return (
        <div className="App">
            {!isAuthPage && (
                <header className="header">
                    <div className="header__top">
                        <div className="grid">
                            <nav className="navbar">
                                <ul className="navbar__list">
                                    <li className="navbar__list-item upper-text separate">
                                        <FontAwesomeIcon icon={faPhone} className="navbar__icon navbar__icon--nopointer" />
                                        <span className="navbar-title--nopointer">hotline - zalo: 0337.337.848</span>
                                    </li>
                                    <li className="navbar__list-item separate">
                                        <FontAwesomeIcon icon={faLocationDot} className="navbar__icon navbar__icon--nopointer" />
                                        <span className="navbar-title--nopointer">Xóm 2, Bắc Châu, Khoái Châu, Hưng Yên</span>
                                    </li>
                                    <li className="navbar__list-item">
                                        <span className="navbar-title--nopointer">Kết nối</span>
                                        <Link to="" className="navbar__list-icon-link">
                                            <FontAwesomeIcon icon={faFacebook} className="navbar__icon navbar__icon-blur" />
                                        </Link>
                                    </li>
                                </ul>
                                <ul className="navbar__list">
                                    {user ? (
                                        <>
                                            <li className="navbar__list-item user-menu-container weight-text">
                                                <div className="user-menu-label">
                                                    Xin chào, {user.name || user.email}
                                                </div>
                                                <ul className="user-menu-dropdown">
                                                    <li>
                                                        <Link className="navbar__list-item-link black" to="/info">Thông tin cá nhân</Link>
                                                    </li>
                                                    <li>
                                                        <Link className="navbar__list-item-link black" to="/cart">
                                                            <FontAwesomeIcon icon={faCartArrowDown} /> Giỏ hàng
                                                        </Link>
                                                    </li>
                                                    <li>
                                                        <Link className="navbar__list-item-link black" to="/order">
                                                            Lịch sử mua hàng
                                                        </Link>
                                                    </li>
                                                    <li
                                                        className="navbar__list-item-link black"
                                                        onClick={() => {
                                                            localStorage.removeItem("user");
                                                            localStorage.removeItem("token");
                                                            setUser(null);
                                                            window.location.href = "/home";
                                                        }}
                                                        style={{ cursor: "pointer" }}
                                                    >
                                                        Đăng xuất
                                                    </li>
                                                </ul>
                                            </li>

                                        </>
                                    ) : (
                                        <>
                                            <li className="registerhome navbar__list-item weight-text separate">
                                                <Link className="link-login" to="/authform">Đăng ký</Link>
                                            </li>
                                            <li className="loginhome navbar__list-item weight-text">
                                                <Link className="link-login" to="/authform">Đăng nhập</Link>
                                            </li>
                                        </>
                                    )}
                                </ul>

                            </nav>
                        </div>
                    </div>
                    <div className="grid">
                        <div className="header-with-search">
                            <div className="header__logo">
                                <Link to="/home">
                                    <img src={logo} alt="Logo" className="logo" />
                                </Link>
                            </div>
                            <div className="header__search">
                                <div className="header__search-input-wrap">
                                    <input className="header__search-input" type="text" placeholder="Tìm kiếm sản phẩm..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') handleSearch(); }} />
                                </div>
                                <button className="header__search-btn" onClick={handleSearch}>
                                    <FontAwesomeIcon icon={faMagnifyingGlass} className="header__search-btn-icon" />
                                </button>
                            </div>
                            <div className="header__cart">
                                <Link to="./cart">
                                    {/* <FontAwesomeIcon icon={faCartArrowDown} className="header__cart-icon" /> */}
                                    <ShoppingBagIcon className="header__cart-icon" />
                                    {/* <span className="cart-items">0</span> */}
                                </Link>
                            </div>
                        </div>
                    </div>
                    <div className="header__bottom">
                        <div className="grid">
                            <ul className="header__bottom-links">
                                <li>
                                    <Link to="./home">
                                        <FontAwesomeIcon icon={faHouse} className="menu-icon-right" />
                                        Trang chủ
                                    </Link>
                                </li>
                                <li>
                                    <Link to="./sanpham">Sản phẩm</Link>
                                </li>
                                <li>
                                    <Link to="./gioithieu">Giới thiệu</Link>
                                </li>
                                <li>
                                    <Link to="./lienhe">Liên hệ</Link>
                                </li>
                                <li>
                                    <Link to="./tracuudonhang">Tra Cứu Đơn Hàng</Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </header>
            )}


            {/* Nội dung trang */}
            <main>
                <Routes>
                    <Route path="/" element={<Navigate to="/home" />} />
                    <Route path="/home" element={<HomePage />} />
                    <Route path="/sanpham/:id" element={<ProductDetail />} />
                    <Route path="/sanpham" element={<Product />}></Route>
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="*" element={<NotFound />} />
                    <Route path="/authform" element={<AuthForm />} />
                    <Route path="/cart" element={<QuanLyDonHang />} />
                    <Route path="/info" element={<Info />}></Route>
                    <Route path="/tracuudonhang" element={<TraCuuDonHang />}></Route>
                    <Route path="/order" element={<DonHangCuaToi />}></Route>
                    <Route path="/timkiem" element={<TimKiem />}></Route>
                    <Route path="/lienhe" element={<LienHe />}></Route>
                    <Route path="/gioithieu" element={<GioiThieu />}></Route>
                </Routes>
            </main>
            {!isAuthPage && (
                <footer className="footer">
                    <div className="grid">
                        <div className="grid__row pl-pr-20">
                            <div className="grid__column-2-4 pt-20 ">
                                {/* <h3 className="footer__heading">
                                    Sáo trúc Việt - Sáo trúc số 1 Việt Nam
                                </h3> */}
                                <h3 className="footer__heading">
                                    Sáo trúc Mão Mèo - Sáo trúc số 1 Việt Nam
                                </h3>
                                <p className="contact-list">
                                    <b>Điện thoại:</b>
                                    <Link to="tel:0337337848"> 0337 337 848</Link>
                                    <br />
                                    <b>Email:</b>
                                    <Link to="mailto:dotrongloi9@gmail.com"> dotrongloi9@gmail.com</Link>
                                    <br />
                                    <b>Địa chỉ:</b> Xóm 2, Bắc Châu, Khoái Châu, Hưng Yên
                                </p>
                            </div>
                            <div className="grid__column-2-4 pt-20">
                                {/* <h3 className="footer__heading">
                                    Về Sáo Trúc Việt
                                </h3> */}
                                <h3 className="footer__heading">
                                    Về Sáo Trúc Mão Mèo
                                </h3>
                                <ul className="footer-list">
                                    <li className="footer-item">
                                        <Link to="/gioithieu" className="footer-item__link">Giới thiệu</Link>
                                    </li>
                                    <li className="footer-item">
                                        <Link to="/sanpham" className="footer-item__link">Sản phẩm</Link>
                                    </li>
                                    <li className="footer-item">
                                        <Link to="/lienhe" className="footer-item__link">Liên hệ</Link>
                                    </li>
                                    <li className="footer-item">
                                        <Link to="" className="footer-item__link">Điều khoản</Link>
                                    </li>
                                    <li className="footer-item">
                                        <Link to="" className="footer-item__link">Bảo mật</Link>
                                    </li>
                                </ul>
                            </div>
                            <div className="grid__column-2-4 pt-20">
                                <h3 className="footer__heading">
                                    Chăm sóc khách hàng
                                </h3>
                                <ul className="footer-list">
                                    <li className="footer-item">
                                        <Link to="" className="footer-item__link">Trung tâm trợ giúp</Link>
                                    </li>
                                    <li className="footer-item">
                                        <Link to="" className="footer-item__link">Hướng dẫn mua hàng</Link>
                                    </li>
                                </ul>
                            </div>
                            <div className="grid__column-2-4 pt-20">
                                <h3 className="footer__heading">
                                    Theo dõi chúng tôi trên
                                </h3>
                                <ul className="footer-list">
                                    <li className="footer-item">
                                        <Link to="" className="footer-item__link">
                                            <FontAwesomeIcon icon={faFacebook} className="footer-icon fa-brands fa-square-facebook"></FontAwesomeIcon>
                                            Facebook
                                        </Link>
                                    </li>
                                    <li className="footer-item">
                                        <Link to="" className="footer-item__link">
                                            <FontAwesomeIcon icon={faInstagram} className="footer-icon fa-brands fa-square-instagram"></FontAwesomeIcon>
                                            Instagram
                                        </Link>
                                    </li>
                                    <li className="footer-item">
                                        <Link to="" className="footer-item__link">
                                            <FontAwesomeIcon icon={faTelegram} className="footer-icon fa-brands fa-telegram"></FontAwesomeIcon>
                                            Telegram
                                        </Link>
                                    </li>
                                </ul>
                            </div>

                        </div>
                        <div className="grid">
                            {/* <div className="footer-copyright">
                                © SÁO TRÚC VIỆT. Thương hiệu đã được đăng ký độc quyền bởi cục sở hữu trí tuệ Việt Nam
                            </div> */}
                            <div className="footer-copyright">
                                © SÁO TRÚC MÃO MÈO. Thương hiệu đã được đăng ký độc quyền bởi cục sở hữu trí tuệ Việt Nam
                            </div>
                        </div>
                    </div>
                </footer>
            )}
        </div>
    );
}

export default App;
