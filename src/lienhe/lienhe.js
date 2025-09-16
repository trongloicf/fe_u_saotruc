import "../base.css";
import "../main.css";
import "../home.css";
import './lienhe.css';

function LienHe() {
    return(
        <section className="app__container mt-header">
            <div className="grid">
                <div className="grid__row">
                    <div className="grid--full-width">
                        <div className="bg-white pl-pr-20 mt-16 mb-16">
                            <div className="pd-15">
                                <h1 className="page-title">Liên hệ</h1>
                                <div className="page-content hidden">
                                    <div className="contact-wrap">
                                        <div className="contact">
                                            <h1>Gửi tin nhắn cho chúng tôi</h1>
                                            <div className="form-contact">
                                                <div className="group-contact">
                                                    <input className="lienhe" type="text" name="" id="" placeholder="Tên của bạn"/>
                                                </div>
                                                <div className="group-contact">
                                                    <input className="lienhe" type="text" name="" id="" placeholder="Email của bạn" />
                                                </div>
                                                <div className="group-contact">
                                                    <textarea className="lienhe" name="" id="" placeholder="Tin nhắn của bạn"></textarea>
                                                </div>
                                                <button type="submit">GỬI ĐI</button>
                                            </div>
                                        </div>
                                        <div className="contact-info">
                                            <h1>Thông tin liên hệ</h1>
                                            <p><i className="fa-solid fa-phone"></i>0337.337.848</p>
                                            <p><i className="fa-solid fa-envelope"></i>dotrongloi9@gmail.com</p>
                                            <p><i className="fa-solid fa-location-dot"></i>Xóm 2, Bắc Châu, Khoái Châu, Hưng Yên</p>
                                        </div>
                                    </div>
                                    <div className="contact-map">
                                        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2715.6844203407986!2d105.94588012312131!3d20.836334084160743!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135b0c0060a210d%3A0xdc91c6b933d47a9f!2zTmjDoCB2xINuIGjDs2EgVGjDtG4gQuG6r2MgQ2jDonU!5e1!3m2!1svi!2s!4v1732893965498!5m2!1svi!2s" title="Map" width="600" height="450" style={{ border: 0 }} allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
export default LienHe;