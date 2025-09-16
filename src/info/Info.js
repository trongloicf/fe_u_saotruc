import React, { useState, useEffect } from 'react';
import axios from 'axios';

import '../base.css';
import '../main.css';
import '../home.css';
import './info.css';

function Info() {
    const user = JSON.parse(localStorage.getItem("user"));
    const [info, setInfo] = useState({
        khachhang_ten: '',
        khachhang_sdt: '',
        khachhang_dia_chi: '',
    });

    const [id, setId] = useState(null);
    useEffect(() => {
        if (user?.id) {
            axios.get(`http://localhost:3000/api/khachhang/user/${user.id}`)
                .then(res => {
                    if (res.data) {
                        setInfo({
                            khachhang_ten: res.data.khachhang_ten,
                            khachhang_sdt: res.data.khachhang_sdt,
                            khachhang_dia_chi: res.data.khachhang_dia_chi
                        });
                        setId(res.data.id);
                    }
                })
                .catch(() => { });
        }
    }, [user.id]);
    const handleChange = e => {
        setInfo({ ...info, [e.target.name]: e.target.value });
    };
    const handleSave = () => {
        if (id) {
            axios.put(`http://localhost:3000/api/khachhang/${id}`, info)
                .then(() => alert('Cập nhật thành công'));
        } else {
            axios.post(`http://localhost:3000/api/khachhang`, {
                ...info,
                user_id: user.id
            }).then(() => alert('Thêm mới thành công'));
        }
    };
    return (
        <section className='app__container mt-header mh-540'>
            <div className='grid'>
                <div className="grid-row">
                    <div className="grid--full-width">
                        <div className='my-file'>
                            <div className='file'>
                                <h1 className='h1-file'>Hồ sơ của tôi</h1>
                                <div className="total-file">
                                    <table>
                                        <tbody>
                                            <tr>
                                                <td>Tên hiển thị</td>
                                                <td>{user.name}</td>
                                            </tr>
                                            <tr>
                                                <td>Tên</td>
                                                <td>
                                                    <input
                                                        type="text"
                                                        name="khachhang_ten"
                                                        value={info.khachhang_ten}
                                                        className="input-info"
                                                        onChange={handleChange}
                                                    />
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>Số điện thoại</td>
                                                <td>
                                                    <input
                                                        type="text"
                                                        name="khachhang_sdt"
                                                        value={info.khachhang_sdt}
                                                        className="input-info"
                                                        onChange={handleChange}
                                                    />
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>Email</td>
                                                <td>
                                                    <input
                                                        type="text"
                                                        name="email"
                                                        value={user.email}
                                                        className="input-info"
                                                        onChange={handleChange}
                                                    />
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>Địa chỉ</td>
                                                <td>
                                                    <input
                                                        type="text"
                                                        name="khachhang_dia_chi"
                                                        className="input-info"
                                                        value={info.khachhang_dia_chi}
                                                        onChange={handleChange}
                                                    />
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                                <button className="btn-save" onClick={handleSave}>Lưu</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Info;
