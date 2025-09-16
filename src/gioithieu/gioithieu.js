import "../base.css";
import "../main.css";
import "../home.css";
import './gioithieu.css';
import saoTrucImg from '../2.webp';

function GioiThieu() {
    return(
        <section className="app__container mt-header">
            <div className="grid">
                <div className="grid__row">
                    <div className="grid--full-width">
                        <div className="bg-white pl-pr-20 mt-16 mb-16">
                            <div className="pd-15">
                                <h1 className="page-title">Giới thiệu</h1>
                                <div className="page-content">
                                    <h2>
                                        <strong>
                                            Chào mừng bạn đến với website Sáo Trúc Mão Mèo – nơi tôn vinh âm nhạc dân tộc và lan tỏa vẻ đẹp truyền thống Việt Nam.
                                        </strong>
                                    </h2>
                                    <p>
                                        Sáo Trúc Mão Mèo là địa chỉ tin cậy dành cho những ai yêu thích âm nhạc dân tộc, đặc biệt là bộ môn sáo trúc – một nhạc cụ mộc mạc, gần gũi nhưng đầy cảm xúc. Chúng tôi tự hào là đơn vị chuyên cung cấp các sản phẩm sáo trúc chất lượng cao, được chế tác thủ công từ tre nứa tự nhiên, mang đậm bản sắc Việt.
                                    </p>
                                    <p>
                                        Với sứ mệnh giữ gìn và phát triển nét đẹp âm nhạc dân gian, Sáo Trúc Mão Mèo không chỉ là nơi bán sáo mà còn là không gian giao lưu, học hỏi và kết nối những người yêu sáo trên khắp cả nước.
                                    </p>
                                    <h2>
                                        <strong>Thông tin về Sáo Trúc Mão Mèo:</strong>
                                        <br/>
                                        <img src={saoTrucImg} alt="Sáo Trúc Mão Mèo" />
                                        <br/>
                                    </h2>
                                    <ul>
                                        <li>
                                            <h3>Tên đơn vị: Sáo Trúc Mão Mèo</h3>
                                        </li>
                                        <li>
                                            <h3>Địa chỉ: Xóm 2, Bắc Châu, Khoái Châu, Hưng Yên</h3>
                                        </li>
                                        <li>
                                            <h3>Lĩnh vực hoạt động:</h3>
                                            <h3>- Sản xuất, kinh doanh sáo trúc và các nhạc cụ truyền thống</h3>
                                            <h3>- Cung cấp sáo học, sáo biểu diễn, sáo chuyên nghiệp</h3>
                                            <h3>- Hướng dẫn, đào tạo thổi sáo từ cơ bản đến nâng cao</h3>
                                        </li>
                                    </ul>
                                    <h2>
                                        <strong>Các sản phẩm nổi bật tại Sáo Trúc Mão Mèo:</strong>
                                    </h2>
                                    <ul>
                                        <li><h3>1. Sáo trúc học sinh</h3></li>
                                        <li><h3>2. Sáo trúc biểu diễn</h3></li>
                                        <li><h3>3. Sáo trúc chuyên nghiệp</h3></li>
                                        <li><h3>4. Sáo mèo, sáo bầu, sáo dọc</h3></li>
                                        <li><h3>5. Phụ kiện sáo – bao sáo, ống sáo, dụng cụ vệ sinh</h3></li>
                                    </ul>
                                    <p>
                                        Tất cả sản phẩm đều được tuyển chọn kỹ lưỡng, bảo đảm chất lượng âm thanh tốt, chuẩn tông và dễ sử dụng cho cả người mới học lẫn nghệ sĩ chuyên nghiệp. 
                                        Để đặt mua sản phẩm hoặc cần tư vấn thêm, quý khách vui lòng liên hệ qua số điện thoại hiển thị trên website hoặc ghé thăm các showroom của chúng tôi.
                                    </p>
                                    <p>
                                        Sáo Trúc Mão Mèo – Đưa âm thanh dân tộc lan tỏa khắp muôn nơi.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default GioiThieu;
