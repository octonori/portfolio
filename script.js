const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

window.addEventListener("scroll", () => {
  document.querySelector(".nav-wrap").classList.toggle("scrolled", window.scrollY > 20);
});

const projectData = {
  1: {
    kicker: "Bài 1 · Quản lý dữ liệu",
    title: "Hệ thống tổ chức dữ liệu cá nhân",
    desc: "Tái cấu trúc thư mục thành 5 nhóm, chuẩn hóa quy tắc đặt tên NamThangNgay_TenNoiDung_PhienBan, loại bỏ file trùng lặp và thiết lập sao lưu hai tầng.",
    outcomes: ["Tổ chức lại dữ liệu trước và sau", "Quy tắc đặt tên thống nhất", "Sao lưu bằng ổ cứng ngoài và đám mây"],
    files: [
      ["Xem báo cáo tổ chức dữ liệu", "documents/01-To-chuc-du-lieu.pdf"],
      ["Xem bài thực hành tuần 1", "documents/01-Quan-ly-tieu-muc.pdf"]
    ]
  },
  2: {
    kicker: "Bài 2 · Prompt Engineering",
    title: "Quy trình prompt có kiểm chứng",
    desc: "Thiết kế ba mức prompt cho ba tác vụ học tập, từ cơ bản đến nâng cao, rồi so sánh độ chính xác, đầy đủ, cấu trúc và khả năng sử dụng.",
    outcomes: ["9 phiên bản prompt cho 3 tác vụ", "So sánh cơ bản, cải tiến và nâng cao", "Rà soát độ chính xác, đầy đủ và khả năng dùng ngay"],
    files: [["Xem bài tập tuần 3", "documents/02-Prompt-Week-3.pdf"]]
  },
  3: {
    kicker: "Bài 3 · Tổng hợp tài liệu khoa học",
    title: "Báo cáo tổng quan OsSWEET bằng CRISPR/Cas9",
    desc: "Truy vấn web và PubMed Central, chọn 6 bài thực nghiệm 2019–2025, trích xuất phương pháp, giống lúa, mẫu, kết quả kháng bệnh, đặc tính nông học và hạn chế.",
    outcomes: ["Đối chiếu 6 nghiên cứu gốc", "Trích xuất kết quả kháng bệnh và nông học", "Phân tích ưu thế promoter và knockout"],
    files: [["Xem báo cáo tổng quan khoa học", "documents/03-Tong-hop-khoa-hoc.pdf"]]
  },
  4: {
    kicker: "Bài 4 · Hợp tác trực tuyến",
    title: "Kế hoạch làm việc nhóm",
    desc: "Phân công công việc, thiết lập lịch họp, theo dõi công việc trên bảng Kanban và duy trì kênh phản hồi ngắn gọn.",
    outcomes: ["Thiết kế bảng hỏi và thu thập 112 phiếu", "Quản lý Google Tasks, Docs, Forms và Drive", "Tối ưu Discord và quy tắc cập nhật trạng thái"],
    files: [["Xem báo cáo tuần 4", "documents/04-Hop-tac-truc-tuyen.pdf"]]
  },
  5: {
    kicker: "Bài 5 · Sáng tạo nội dung",
    title: "Sản phẩm sáng tạo hỗ trợ bởi AI",
    desc: "Kết hợp ý tưởng con người với công cụ AI để tạo nội dung dạng hình ảnh, âm thanh hoặc văn bản trong khuôn khổ quy trình minh bạch.",
    outcomes: ["Quy trình Human-in-the-Loop 5 bước", "Sử dụng ChatGPT, Claude, Gemini, Image AI và Canva", "Biên tập 65% nội dung và kiểm chứng yếu tố thực tế"],
    files: [["Xem báo cáo tuần 5", "documents/05-Sang-tao-noi-dung-AI.pdf"]]
  },
  6: {
    kicker: "Bài 6 · AI có trách nhiệm",
    title: "Đánh giá rủi ro và nguyên tắc sử dụng",
    desc: "Phân tích quyền riêng tư, bias, tính minh bạch, an toàn dữ liệu và các liên kết với chính sách hoặc quy định liên quan.",
    outcomes: ["Đối chiếu chính sách AI tại VNU, NEU, FPT và VinUni", "Ba phân tích đạo đức: gian lận, bản quyền và tư duy phản biện", "Bộ 6 nguyên tắc AI có trách nhiệm"],
    files: [["Xem báo cáo tuần 6", "documents/06-AI-co-trach-nhiem.pdf"]]
  },
  7: {
    kicker: "Bài 7 · Tổng hợp tài liệu khoa học",
    title: "Chỉnh sửa OsSWEET để tạo giống lúa kháng bệnh bạc lá",
    desc: "Tổng hợp nhanh sáu nghiên cứu CRISPR/Cas9 trên SWEET11, SWEET13 và SWEET14, so sánh sửa promoter với knockout vùng mã hóa và đánh giá tác động nông học.",
    outcomes: ["Đối chiếu 6 bài báo gốc từ 2019–2025", "So sánh khả năng kháng Xoo và đặc tính nông học", "Đánh giá hạn chế mẫu, chủng thử và khảo nghiệm ruộng"],
    files: [["Xem báo cáo bài 7A", "documents/07-Tong-hop-nhanh-OsSWEET.pdf"]]
  }
};

const modal = document.getElementById("project-modal");
document.querySelectorAll(".project-detail").forEach((button) => {
  button.addEventListener("click", () => {
    const data = projectData[button.dataset.project];
    modal.querySelector(".modal-kicker").textContent = data.kicker;
    modal.querySelector("h3").textContent = data.title;
    modal.querySelector(".modal-desc").textContent = data.desc;
    modal.querySelector(".modal-outcomes").innerHTML = data.outcomes.map((item) => `<div>✓ ${item}</div>`).join("");
    modal.querySelector(".modal-links").innerHTML = (data.files || []).map(([label, file]) =>
      `<a href="${file}" target="_blank" rel="noopener">📄 ${label}</a>`
    ).join("");
    modal.showModal();
  });
});

modal.querySelector(".modal-close").addEventListener("click", () => modal.close());
modal.addEventListener("click", (event) => {
  const rect = modal.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) modal.close();
});
