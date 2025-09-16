import React, { useState, useEffect } from 'react';
import axios from 'axios';

import '../base.css';
import '../main.css';
import '../home.css';
import '../ProductDetail.css';
import './quanlydonhang.css';

function QuanLyDonHang() {
    const [cartItems, setCartItems] = useState([]);
    const [customerInfo, setCustomerInfo] = useState(null);
    const [user, setUser] = useState(null);
    const [selectedItems, setSelectedItems] = useState([]);
    const [guestInfo, setGuestInfo] = useState({
        ten: '',
        sdt: '',
        email: '',
        dia_chi: ''
    });
    useEffect(() => {
        const localUser = JSON.parse(localStorage.getItem("user"));
        setUser(localUser);
        const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
        setCartItems(storedCart);
    }, []);
    useEffect(() => {
        const buyNowSelected = JSON.parse(localStorage.getItem("selectedBuyNow"));
        if (buyNowSelected && buyNowSelected.length > 0 && cartItems.length > 0) {
            setSelectedItems(buyNowSelected);
            localStorage.removeItem("selectedBuyNow");
        }
    }, [cartItems]);
    useEffect(() => {
        if (user?.id) {
            axios.get(`http://localhost:3000/api/khachhang/user/${user.id}`)
                .then(res => setCustomerInfo(res.data))
                .catch(err => console.error("Lỗi khi lấy thông tin khách hàng:", err));
        }
    }, [user]);
    const formatCurrency = (value) => {
        return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);
    };

    const updateQuantity = (index, newQuantity) => {
        if (newQuantity < 1) return;
        const updated = [...cartItems];
        updated[index].quantity = newQuantity;
        setCartItems(updated);
        localStorage.setItem("cart", JSON.stringify(updated));
    };

    const removeItem = (index) => {
        const updated = [...cartItems];
        updated.splice(index, 1);
        setCartItems(updated);
        localStorage.setItem("cart", JSON.stringify(updated));
    };
    // const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const totalPrice = selectedItems.reduce((sum, index) => {
        const item = cartItems[index];
        return sum + (item.price * item.quantity);
    }, 0);
    const handleCheckout = async () => {
        let info = customerInfo;

        if (!user) {
            if (!guestInfo || !guestInfo.ten || !guestInfo.email || !guestInfo.sdt || !guestInfo.dia_chi) {
                alert("Vui lòng nhập đầy đủ thông tin người nhận.");
                return;
            }
            info = {
                khachhang_ten: guestInfo.ten,
                khachhang_sdt: guestInfo.sdt,
                khachhang_dia_chi: guestInfo.dia_chi
            };
        }

        if (!info || selectedItems.length === 0) {
            alert("Vui lòng chọn sản phẩm và điền thông tin khách hàng.");
            return;
        }

        const selectedProducts = selectedItems.map(index => cartItems[index]);
        const donhangTongTien = selectedProducts.reduce((sum, item) => sum + item.price * item.quantity, 0);

        try {
            const resDH = await axios.post('http://localhost:3000/api/donhang', {
                donhang_nguoi_nhan: info.khachhang_ten,
                donhang_nguoi_nhan_email: user?.email || guestInfo.email,
                donhang_nguoi_nhan_sdt: info.khachhang_sdt,
                donhang_nguoi_nhan_dia_chi: info.khachhang_dia_chi,
                donhang_ghi_chu: "Không",
                donhang_tong_tien: donhangTongTien,
                khachhang_id: user ? customerInfo.id : null,
                tinhtranghd_id: 1
            });

            const donhangId = resDH.data.id;
            for (let item of selectedProducts) {
                await axios.post('http://localhost:3000/api/chitietdonhang', {
                    sanpham_id: item.id,
                    chitietdonhang_gia: item.price,
                    donhang_id: donhangId,
                    chitietdonhang_so_luong: item.quantity,
                    chitietdonhang_thanh_tien: item.price * item.quantity
                });
            }

            const zaloRes = await axios.post('http://localhost:3000/api/zalopay/payment', {
                amount: donhangTongTien,
                donhang_id: donhangId
            });
            window.location.href = zaloRes.data.order_url;

            const updatedCart = cartItems.filter((_, index) => !selectedItems.includes(index));
            setCartItems(updatedCart);
            localStorage.setItem("cart", JSON.stringify(updatedCart));
            setSelectedItems([]);
            alert("Đặt hàng thành công!");
        } catch (error) {
            console.error("Lỗi khi đặt hàng:", error);
            alert("Có lỗi xảy ra khi đặt hàng.");
        }
    };


    return (
        <section className="app__container mt-header mh-540">
            <div className="grid">
                <div className="grid-row">
                    <div className="grid--full-width">
                        {user ? (
                            customerInfo && (
                                <div className='contain-location'>
                                    <h3 className='h3-location'>Địa chỉ nhận hàng</h3>
                                    <div className='contain-location-nl'>
                                        <div className='name-location'>
                                            {customerInfo.khachhang_ten} {customerInfo.khachhang_sdt || ""}
                                        </div>
                                        <div className='location'>
                                            {customerInfo.khachhang_dia_chi || "Chưa có địa chỉ"}
                                        </div>
                                    </div>
                                </div>
                            )
                        ) : (
                            <div className='contain-location'>
                                <h3 className='h3-location'>Thông tin người nhận</h3>
                                <div className='input-location'>
                                    <input
                                        type="text"
                                        placeholder="Họ tên"
                                        value={guestInfo.ten}
                                        onChange={e => setGuestInfo({ ...guestInfo, ten: e.target.value })}
                                    />
                                    <input
                                        type="text"
                                        placeholder="Số điện thoại"
                                        value={guestInfo.sdt}
                                        onChange={e => setGuestInfo({ ...guestInfo, sdt: e.target.value })}
                                    />
                                    <input
                                        type="email"
                                        placeholder="Email"
                                        value={guestInfo.email}
                                        onChange={e => setGuestInfo({ ...guestInfo, email: e.target.value })}
                                    />
                                    <input
                                        type="text"
                                        placeholder="Địa chỉ"
                                        value={guestInfo.dia_chi}
                                        onChange={e => setGuestInfo({ ...guestInfo, dia_chi: e.target.value })}
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                    <div className="grid--full-width">
                        <div className="cart-table">
                            <table>
                                <tr>
                                    {/* <th className='text-center'><input type="checkbox" name="agree" /></th> */}
                                    <th className='text-center'></th>
                                    <th className="text-center">Sản phẩm</th>
                                    <th className="text-center">Loại sản phẩm</th>
                                    <th className="text-center">Đơn giá</th>
                                    <th className="text-center">Số lượng</th>
                                    <th className="text-center">Số tiền</th>
                                    <th className="text-center">Thao tác</th>
                                </tr>
                                {cartItems.map((item, index) => (
                                    <tr key={index}>
                                        <td>
                                            <input type="checkbox" name="agree"
                                                checked={selectedItems.includes(index)}
                                                onChange={() => {
                                                    if (selectedItems.includes(index)) {
                                                        setSelectedItems(selectedItems.filter(i => i !== index));
                                                    } else {
                                                        setSelectedItems([...selectedItems, index]);
                                                    }
                                                }} />
                                        </td>
                                        <td>
                                            <div className="cart-info">
                                                <img src={item.image} alt={item.name} />
                                                <div>
                                                    <p>{item.name}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="text-center">{item.category}</td>
                                        <td>
                                            <div className="flex">
                                                {item.originalPrice !== item.price && (
                                                    <div className="products__price-old fs-13px">{formatCurrency(item.originalPrice)}</div>
                                                )}
                                                <div className="products__price-current fs-13px">{formatCurrency(item.price)}</div>
                                            </div>
                                        </td>
                                        <td>
                                            <div className="flex bg-default">
                                                <button className="decrease bg-default" onClick={() => updateQuantity(index, item.quantity - 1)}>-</button>
                                                <input className="input-quantity-detail bg-default" type="text" value={item.quantity} readOnly />
                                                <button className="increase bg-default" onClick={() => updateQuantity(index, item.quantity + 1)}>+</button>
                                            </div>
                                        </td>
                                        <td className="text-center">{formatCurrency(item.price * item.quantity)}</td>
                                        <td className="text-center">
                                            <button className="text-red-500 underline btn-delete" onClick={() => removeItem(index)}>Xóa</button>
                                        </td>
                                    </tr>
                                ))}
                            </table>
                            <div className="total-price">
                                <table>
                                    <tr>
                                        <td>Số tiền</td>
                                        <td>{formatCurrency(totalPrice)}</td>
                                    </tr>
                                    <tr>
                                        <td>Tổng số tiền</td>
                                        <td>{formatCurrency(totalPrice)}</td>
                                    </tr>
                                </table>
                            </div>
                            <div className="total-price mt-16">
                                <div className="space-btn">
                                    <button id="clear-cart" className="btn-scart" onClick={() => {
                                        localStorage.removeItem("cart");
                                        setCartItems([]);
                                    }}>
                                        Xóa tất cả
                                    </button>
                                        
                                    <button id="check-out" className="btn-scart" onClick={handleCheckout}>Đặt hàng</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default QuanLyDonHang;