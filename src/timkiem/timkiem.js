import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useLocation, Link } from 'react-router-dom';

import "../base.css";
import "../main.css";
import "../home.css";
import './timkiem.css';


function useQuery() {
    return new URLSearchParams(useLocation().search);
}

function TimKiem() {
    const query = useQuery();
    const keyword = query.get('keyword');
    const [results, setResults] = useState([]);

    useEffect(() => {
        const fetchResults = async () => {
            try {
                const res = await axios.get(`http://localhost:3000/api/sanpham/search/search-byname?keyword=${encodeURIComponent(keyword)}`);
                const sanphams = res.data;

                const updatedSanphams = await Promise.all(
                    sanphams.map(async (sp) => {
                        try {
                            const priceRes = await axios.get(`http://localhost:3000/api/sanpham/${sp.id}/price`);
                            return {
                                ...sp,
                                gia_sau_khuyen_mai: Number(priceRes.data.gia_sau_khuyen_mai) || Number(sp.sanpham_gia),
                            };
                        } catch (err) {
                            console.error(`Lỗi khi lấy giá khuyến mãi cho sản phẩm ${sp.id}:`, err);
                            return {
                                ...sp,
                                gia_sau_khuyen_mai: Number(sp.sanpham_gia),
                            };
                        }
                    })
                );

                setResults(updatedSanphams);
            } catch (error) {
                console.error('Lỗi khi tìm kiếm:', error);
            }
        };

        if (keyword) {
            fetchResults();
        }
    }, [keyword]);

    const formatCurrency = (value) => {
        return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);
    };

    return (
        <section className="app__container mt-header mh-540">
            <div className="grid">
                <div className="grid__row grid__row-sup">
                    <div className='grid--full-width'>
                    <h2 className="text-xl font-semibold mb-4">Kết quả tìm kiếm cho: "{keyword}"</h2>
                    {results.length > 0 ? (
                    <div className="home-product bd-ccc">
                        <div className="grid__row">
                            {results.map(sanpham => (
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
                    </div>
                    ) : (
                        <p>Không tìm thấy sản phẩm nào.</p>
                    )}
                    </div>
                </div>
            </div>
        </section>
    );
}


export default TimKiem;