import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FaAngleRight } from 'react-icons/fa';

import './ProductDetail.css';

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [sanphams, setProduct] = useState(null);
  const [loaisanpham, setLoaiSanPham] = useState(null);
  const [giaKhuyenMai, setGiaKhuyenMai] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    axios.get(`http://localhost:3000/api/sanpham/${id}`)
      .then(response => {
        setProduct(response.data[0]);
        const productId = response.data[0].id;

        axios.get(`http://localhost:3000/api/loaisanpham/${response.data[0].loaisanpham_id}`)
          .then(res => {
            setLoaiSanPham(res.data[0]);
          })
          .catch(error => console.error('Lỗi khi lấy loại sản phẩm:', error));

        getPriceWithDiscount(productId);
      })
      .catch(error => console.error('Lỗi khi lấy sản phẩm:', error));
  }, [id]);

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);
  };
  const getPriceWithDiscount = async (id) => {
    try {
      const response = await axios.get(`http://localhost:3000/api/sanpham/${id}/price`);
      setGiaKhuyenMai(response.data.gia_sau_khuyen_mai);
    } catch (error) {
      console.error('Lỗi khi lấy giá khuyến mãi:', error);
      setGiaKhuyenMai(null);
    }
  };

  const handleQuantityChange = (e) => {
    const newQuantity = parseInt(e.target.value) || 1;
    if (newQuantity <= sanphams.sanpham_soluong) {
      setQuantity(newQuantity);
    } else {
      setQuantity(sanphams.sanpham_soluong);
    }
  };

  const increaseQuantity = () => {
    if (quantity < sanphams.sanpham_soluong) {
      setQuantity(quantity + 1);
    }
  };

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const AddtoCart = () => {
    const cartItem = {
      id: sanphams.id,
      name: sanphams.sanpham_ten,
      image: sanphams.sanpham_anh,
      price: giaKhuyenMai && Number(giaKhuyenMai) < Number(sanphams.sanpham_gia) ? giaKhuyenMai : sanphams.sanpham_gia,
      originalPrice: sanphams.sanpham_gia,
      quantity: quantity,
      category: loaisanpham.ten
    };
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const index = cart.findIndex(item => item.id === cartItem.id);
    if (index !== -1) {
      cart[index].quantity += cartItem.quantity;
    } else {
      cart.push(cartItem);
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Đã thêm vào giỏ hàng!");
  }

  const BuyNow = () => {
    AddtoCart();
    const updatedCart = JSON.parse(localStorage.getItem("cart")) || [];
    const latestIndex = updatedCart.length - 1;
    localStorage.setItem("selectedBuyNow", JSON.stringify([latestIndex]));
    navigate("/cart");
  }

  if (!sanphams || !loaisanpham) return <p>Đang tải sản phẩm...</p>;

  return (
    <section className="app__container app__container--details">
      <div className="grid">
        <div className="grid__row">
          <div className="grid--full-width mt-16">
            <div className="page-product__breadcrumb">
              <Link className="breadcrumb-link" to="">Sáo trúc Mão Mèo</Link>
              <FaAngleRight />
              <span className="breadcrumb-text">{sanphams.sanpham_ten}</span>
            </div>
          </div>

          <div className="grid--full-width flex mt-16 card mh-540">
            <div className="grid__column-5">
              <div className="content__product-left flex flex-column">
                <div className="product__img-large">
                  <img className="img-main" src={sanphams.sanpham_anh} alt={sanphams.sanpham_ten} />
                </div>
              </div>
            </div>

            <div className="grid__column-7">
              <div className="content__product-right">
                <div className="product__title mb-25">
                  <span>{sanphams.sanpham_ten}</span>
                </div>
                <div className="flex mb-25">
                  <h3 className="left-details-title">An tâm mua sắm cùng Sáo trúc Mão Mèo</h3>
                  <span id="product-type" className="left-details-title c-black">Trả hàng miễn phí 15 ngày </span>
                </div>
                <div className="flex mb-25">
                  <h3 className="left-details-title">Loại sáo</h3>
                  <span id="product-type" className="left-details-title text-color">{loaisanpham.ten}</span>
                </div>
                <div className="quantity-detail flex mb-25">
                  <h3 className="left-details-title">Số lượng</h3>
                  {/* <div className="flex bg-white">
                    <button className="decrease">-</button>
                    <input className="input-quantity-detail" type="text" value="1" />
                    <button className="increase">+</button>
                  </div> */}
                  <div className="flex bg-white">
                    <button className="decrease" onClick={decreaseQuantity}>-</button>
                    <input
                      className="input-quantity-detail"
                      type="number"
                      value={quantity}
                      min="1"
                      max={sanphams.sanpham_soluong}
                      onChange={handleQuantityChange}
                    />
                    <button className="increase" onClick={increaseQuantity}>+</button>
                  </div>
                  <span className='ml-10'>{Number(sanphams.sanpham_soluong)} sản phẩm có sẵn</span>
                </div>

                <div className="products__price flex">
                  {giaKhuyenMai && Number(giaKhuyenMai) < Number(sanphams.sanpham_gia) ? (
                    <>
                      <div className="products__price-old">{formatCurrency(sanphams.sanpham_gia)}</div>
                      <div className="products__price-current">{formatCurrency(giaKhuyenMai)}</div>
                      <div className="products__percent">
                        -{Math.round(((Number(sanphams.sanpham_gia) - Number(giaKhuyenMai)) / Number(sanphams.sanpham_gia)) * 100)}%
                      </div>
                    </>
                  ) : (
                    <div className="products__price-current">{formatCurrency(sanphams.sanpham_gia)}</div>
                  )}

                </div>

                {sanphams.sanpham_soluong > 0 ? (
                  <div className="btn-group-detail">
                    <button className="btn add-to-cart mr-16" onClick={AddtoCart}>Thêm vào giỏ hàng</button>
                    <button className="btn buy" onClick={BuyNow}>Mua ngay</button>

                  </div>
                ) : (
                  <div className="btn-group-detail">
                    <span className="text-danger">Hết hàng</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="grid--full-width mt-16 mb-16 bg-white card">
            <div className="page-detail__product">
              <section className="wrap-infor-detail">
                <h2 className="title-detail__product">Mô tả sản phẩm</h2>
                <p className="mota">{sanphams.sanpham_mo_ta}</p>
              </section>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductDetail;
