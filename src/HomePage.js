import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

import './base.css';
import './main.css';
import './home.css';

import banner from './bannner.png';

function HomePage() {
  const [sanphams, setProducts] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:3000/api/sanpham')
      .then(response => {
        const products = response.data;

        const recentProducts = [...products]
          .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
          .slice(0, 5);

        const updatePricePromises = recentProducts.map(sanpham =>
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
  }, []);
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);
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
    <div className='app__container home'>
      <div className="grid bg-white">
        <div className="banner">
          <div className="banner__overlay"></div>
          <img
            src={banner}
            alt="Sáo Trúc"
            className="banner__image"
          />
          <div className="banner__content">
            <h2 className="banner__title">SÁO TRÚC</h2>
            <p className="banner__description">
              Âm chuẩn, khớp beat nhạc, hình thức đẹp.
              <br />
              Vận chuyển tận nơi - Chế độ bảo hành dài hạn.
            </p>
            <Link to="/sanpham" className='view-product'>Xem sản phẩm</Link>
          </div>
        </div>

        <div className="grid__row">
          <div className="grid--full-width">
            <div className="home-product">
              <div className="header__card-products bg-white">
                <h2 className="title-deal">Sản phẩm mới</h2>
                <Link to="/sanpham" className="view-more">
                  Xem tất cả sản phẩm <i className="fa-solid fa-right-long"></i>
                </Link>
              </div>
              <div className="home-product">
                <div className="grid__row">
                  {sanphams.map(sanpham => {
                    return (
                      <div key={sanpham.id} className="grid__column-2-4">
                        <div className="card-products home bd-ddd">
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
                            {/* <div className="card-products__price">
                              {sanpham.gia_sau_khuyen_mai < sanpham.sanpham_gia && (
                                <span className="card-products__price-old">
                                  {formatCurrency(sanpham.sanpham_gia)}
                                </span>
                              )}
                              <span className="card-products__price-current">
                                {formatCurrency(sanpham.gia_sau_khuyen_mai)}
                              </span>
                            </div> */}
                            <div className="card-products__price">
                              <span className="card-products__price-current">
                                {formatCurrency(sanpham.gia_sau_khuyen_mai)}
                              </span>
                            </div>

                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
