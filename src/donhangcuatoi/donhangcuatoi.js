import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../base.css';
import '../main.css';
import '../home.css';
import '../ProductDetail.css';
import '../donhang/quanlydonhang.css';
import './donhangcuatoi.css';

function DonHangCuaToi() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    const user = JSON.parse(localStorage.getItem('user'));

    useEffect(() => {
        if (user) {
            axios.get(`http://localhost:3000/api/donhang/user/${user.id}`)
                .then(res => {
                    setOrders(res.data);
                    setLoading(false);
                })
                .catch(err => {
                    console.error("Lỗi khi lấy đơn hàng:", err);
                    setLoading(false);
                });
        }
    }, []);

    const handleCancel = (id) => {
        if (!window.confirm("Bạn chắc chắn muốn hủy đơn hàng này?")) return;

        axios.put(`http://localhost:3000/api/donhang/cancel/${id}`)
            .then(res => {
                alert("Đã hủy đơn hàng!");
                setOrders(prev => prev.map(o => o.id === id ? { ...o, tinhtranghd_ten: "Đã hủy" } : o));
            })
            .catch(err => {
                alert("Không thể hủy đơn hàng!");
                console.error(err);
            });
    };

    if (loading) {
        return <div className="app__container mt-header"><p>Đang tải đơn hàng...</p></div>;
    }

    return (
        <section className="app__container mt-header mh-540">
            <div className="grid">
                <div className="grid-row">
                    <div className="grid--full-width">
                        <h2>Lịch sử đơn hàng</h2>
                        <div className="order-list">
                            {orders.length === 0 ? (
                                <p>Không có đơn hàng nào.</p>
                            ) : (
                                orders.map(order => (
                                    <div className="order-card" key={order.id}>
                                        <h3>Người nhận: {order.donhang_nguoi_nhan}</h3>
                                        <p>SĐT: {order.donhang_nguoi_nhan_sdt}</p>
                                        <p>Ngày đặt: {new Date(order.created_at).toLocaleString()}</p>
                                        <p><strong>Tổng tiền: {Number(order.donhang_tong_tien).toLocaleString()} đ</strong></p>
                                        <p><strong>Tình trạng: {order.tinhtranghd_ten}</strong></p>

                                        <div>
                                            <p><strong>Chi tiết sản phẩm:</strong></p>
                                            <ul>
                                                {order.sanphams.map((item, idx) => (
                                                    <li key={idx}>
                                                        {item.sanpham_ten} - SL: {item.so_luong} - {Number(item.gia).toLocaleString()} đ
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        {order.tinhtranghd_ten === "Chưa thanh toán" && (
                                            <>
                                                <button className="cancel-button" onClick={() => handleCancel(order.id)}>
                                                    Hủy đơn hàng
                                                </button>
                                                {/* <button className="pay-button" onClick={() => alert("Chuyển đến trang thanh toán")}>
                                                    Thanh toán
                                                </button> */}
                                            </>
                                        )}
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default DonHangCuaToi;
