import React, { useState } from 'react';
import axios from 'axios';

import '../base.css';
import '../main.css';
import '../home.css';
import '../ProductDetail.css';
import '../donhang/quanlydonhang.css';
import './tracuu.css';

function TraCuuDonHang() {
    const [sdt, setSdt] = useState('');
    const [donhangs, setDonhangs] = useState([]);

    const handleSearch = async () => {
        if (!sdt) return alert("Nhập số điện thoại");

        try {
            const res = await axios.post('http://localhost:3000/api/donhang/tra-cuu-don-hang', { sdt });
            setDonhangs(res.data);
        } catch (err) {
            alert("Không tìm thấy đơn hàng");
        }
    };
    function convertToHanoiTime(dateInput) {
        const date = new Date(dateInput);
        const options = {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false,
        };

        const formatter = new Intl.DateTimeFormat('vi-VN', {
            ...options,
            timeZone: 'Asia/Ho_Chi_Minh',
        });

        return formatter.format(date);
    }

    const formatCurrency = (value) => {
        return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);
    };

    return (
        <div className='app__container mt-135 mh-540'>
            <div className='grid'>
                <div className='grid-row'>
                    <div className='grid--full-width'>
                        <div className="lookup-container">
                            <h2>Tra cứu đơn hàng</h2>

                            <div className="lookup-form">
                                <input
                                    type="text"
                                    placeholder="Nhập số điện thoại"
                                    value={sdt}
                                    onChange={(e) => setSdt(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                            handleSearch();
                                        }
                                    }}
                                />
                                <button onClick={handleSearch}>Tra cứu</button>
                            </div>
                        </div>
                    </div>
                    <div className='grid--full-width'>
                    {donhangs.length > 0 ? (
                <div className="order-list">
                    {donhangs.map((dh) => (
                        <div key={dh.id} className="order-card">
                            <h3>Người nhận: {dh.donhang_nguoi_nhan}</h3>
                            <p>SĐT: {dh.donhang_nguoi_nhan_sdt}</p>
                            <p>Ngày đặt: {convertToHanoiTime(dh.created_at)}</p>
                            <p><strong>Tổng tiền: {formatCurrency(dh.donhang_tong_tien)}</strong></p>
                            <div>
                                <strong>Chi tiết sản phẩm:</strong>
                                <ul>
                                    {dh.sanphams.map((sp, idx) => (
                                        <li key={idx}>
                                            {sp.sanpham_ten} - SL: {sp.so_luong} - {formatCurrency(sp.gia)} 
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <p>Tình trạng đơn hàng: {dh.tinhtranghd_ten}</p>
                        </div>
                    ))}
                </div>
            ) : (
                <p className="no-order">Không có đơn hàng nào.</p>
            )}
                    </div>
                </div>
            </div>

            
        </div>

    );
}

export default TraCuuDonHang;
