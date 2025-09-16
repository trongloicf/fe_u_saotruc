import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAngleDown, faAngleLeft, faAngleRight } from '@fortawesome/free-solid-svg-icons';
import { Squares2X2Icon } from '@heroicons/react/24/outline';

import "./base.css";
import "./main.css";
import "./home.css";

function Product() {
    const [sanphams, setProducts] = useState([]);
    const [loaisanphams, setLoaiSanPhams] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedLoaiId, setSelectedLoaiId] = useState(null);
    const [sortOption, setSortOption] = useState(null);
    useEffect(() => {
        axios.get('http://localhost:3000/api/sanpham')
            .then(response => {
                const products = response.data;

                const updatePricePromises = products.map(sanpham =>
                    getPriceWithDiscount(sanpham.id)
                        .then(updatedPrice => {
                            sanpham.gia_sau_khuyen_mai = Number(updatedPrice.gia_sau_khuyen_mai) || Number(sanpham.sanpham_gia);
                            return sanpham;
                        })
                );

                Promise.all(updatePricePromises)
                    .then(updatedProducts => {
                        setProducts(updatedProducts);
                    });
            })
            .catch(error => {
                console.error('There was an error fetching the products:', error);
            });
        axios.get('http://localhost:3000/api/loaisanpham')
            .then(response => setLoaiSanPhams(response.data))
            .catch(error => console.error('Lỗi lấy loại sản phẩm:', error));
    }, []);
    const formatCurrency = (value) => {
        return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);
    };

    const itemsPerPage = 10;
    const filterAndSortProducts = () => {
        let filtered = [...sanphams];

        if (selectedLoaiId) {
            filtered = filtered.filter(p => p.loaisanpham_id === selectedLoaiId);
        }

        if (sortOption === 'asc') {
            filtered.sort((a, b) => a.gia_sau_khuyen_mai - b.gia_sau_khuyen_mai);
        } else if (sortOption === 'desc') {
            filtered.sort((a, b) => b.gia_sau_khuyen_mai - a.gia_sau_khuyen_mai);
        }

        return filtered;
    };
    const filteredProducts = filterAndSortProducts();
    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentProducts = filteredProducts.slice(indexOfFirstItem, indexOfLastItem);

    const handleNextPage = () => {
        if (currentPage < totalPages) setCurrentPage(currentPage + 1);
    };

    const handlePrevPage = () => {
        if (currentPage > 1) setCurrentPage(currentPage - 1);
    };

    const handlePageClick = (page) => {
        setCurrentPage(page);
    };

    const getPriceWithDiscount = (id) => {
        return axios.get(`http://localhost:3000/api/sanpham/${id}/price`)
            .then(response => response.data)
            .catch(error => {
                console.error('There was an error fetching the discounted price:', error);
                return { gia_sau_khuyen_mai: null };
            });
    };

    return (
        <section className="app__container mt-header mh-540">
            <div className="grid">
                <div className="grid__row grid__row-sup">
                    <div className="grid__column-2">
                        <nav className="container__category">
                            <div className='cate-top'>
                                <h3 className="container__category-heading">
                                    <Squares2X2Icon className="container__category-heading-icon"/>
                                </h3>
                                <div className='f-14'>Danh mục sản phẩm</div>
                            </div>
                            <ul className="category-list">
                                <li className="category-item">
                                    <button
                                        style={{ border: 'none', backgroundColor: '#fff' }}
                                        onClick={() => {
                                            setSelectedLoaiId(null);
                                            setCurrentPage(1);
                                        }}
                                        className="category-item-link">
                                        Tất cả sản phẩm
                                    </button>
                                </li>
                                {loaisanphams.map((loaisanpham) => (
                                    <li key={loaisanpham.id} className="category-item">
                                        <button style={{ border: 'none', backgroundColor: '#fff' }} onClick={() => {
                                            setSelectedLoaiId(loaisanpham.id);
                                            setCurrentPage(1);
                                        }} className="category-item-link">
                                            {loaisanpham.ten}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    </div>
                    <div className="grid__column-10">
                        <div className="home-filter">
                            <span className="home-filter__label">Sắp xếp theo</span>
                            <button className="home-filter__btn btn btn--primary">Phổ biến</button>
                            <button className="home-filter__btn btn">Mới nhất</button>
                            <button className="home-filter__btn btn">Bán chạy</button>

                            <div className="select-input">
                                <span className="select-input__label">Giá</span>
                                <FontAwesomeIcon icon={faAngleDown} className='select-input__icon'></FontAwesomeIcon>
                                <ul className="select-input__list">
                                    <li className="select-input__item">
                                        <Link className="select-input__link" to="#" onClick={() => setSortOption('asc')}>
                                            Giá: Thấp đến cao
                                        </Link>
                                    </li>
                                    <li className="select-input__item">
                                        <Link className="select-input__link" to="#" onClick={() => setSortOption('desc')}>
                                            Giá: Cao đến thấp
                                        </Link>
                                    </li>
                                </ul>
                            </div>

                            <div className="home-filter__page">
                                <div className="home-filter__page-num">
                                    <span className="home-filter__page-curent">{currentPage}</span>/{totalPages}
                                </div>

                                {/* <div className="home-filter__page-controls">
                                    <Link to="#" className="home-filter__page-btn home-filter__page-btn--disabled">
                                        <i className="home-filter__page-icon fas fa-angle-left"></i>
                                    </Link>
                                    <Link to="#" className="home-filter__page-btn">
                                        <i className="home-filter__page-icon fas fa-angle-right"></i>
                                    </Link>
                                </div> */}
                            </div>
                        </div>

                        <div className="home-product">
                            <div className="grid__row">
                                {currentProducts.map(sanpham => (
                                    <div key={sanpham.id} className="grid__column-2-4">
                                        <div className="card-products home">
                                            <div className="p-img">
                                                <Link to={`/sanpham/${sanpham.id}`} className="product-link">
                                                    <div
                                                        className="card-products__img"
                                                        style={{
                                                            backgroundImage: `url(${sanpham.sanpham_anh})`,
                                                            backgroundSize: "cover",
                                                            backgroundPosition: "center"
                                                        }}
                                                    ></div>
                                                </Link>
                                            </div>
                                            <div className="card-products__content">
                                                <h4 className="card-products__name">{sanpham.sanpham_ten}</h4>
                                                <div className="card-products__price">
                                                    <span className="card-products__price-current">{formatCurrency(sanpham.gia_sau_khuyen_mai || sanpham.sanpham_gia)}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <ul className="pagination home-product__pagination">
                                <li className={`pagination-item ${currentPage === 1 ? 'pagination-item--disabled' : ''}`}>
                                    <button className="pagination-item__link" onClick={handlePrevPage}>
                                        <FontAwesomeIcon icon={faAngleLeft} className="pagination-item__icon" />
                                    </button>
                                </li>

                                {Array.from({ length: totalPages }, (_, i) => (
                                    <li
                                        key={i + 1}
                                        className={`pagination-item ${currentPage === i + 1 ? 'pagination-item--active' : ''}`}
                                    >
                                        <button className="pagination-item__link" onClick={() => handlePageClick(i + 1)}>
                                            {i + 1}
                                        </button>
                                    </li>
                                ))}

                                <li className={`pagination-item ${currentPage === totalPages ? 'pagination-item--disabled' : ''}`}>
                                    <button className="pagination-item__link" onClick={handleNextPage}>
                                        <FontAwesomeIcon icon={faAngleRight} className="pagination-item__icon" />
                                    </button>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Product;
