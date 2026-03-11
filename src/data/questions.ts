export interface Question {
  id: number;
  question: string;
  options: string[];
  correct: number;
  image?: string;
  isCritical?: boolean; // Câu hỏi điểm liệt
}

export const questions: Question[] = [
  {
    id: 1,
    question: "Phần của đường bộ được sử dụng cho các phương tiện giao thông qua lại là gì?",
    options: [
      "Phần mặt đường và lề đường.",
      "Phần đường xe chạy.",
      "Phần đường xe cơ giới."
    ],
    correct: 1
  },
  {
    id: 2,
    question: "\"Làn đường\" là gì?",
    options: [
      "Là một phần của phần đường xe chạy được chia theo chiều dọc của đường, sử dụng cho xe chạy.",
      "Là một phần của phần đường xe chạy được chia theo chiều dọc của đường, có bề rộng đủ cho xe chạy an toàn.",
      "Là đường cho xe ô tô chạy, dừng, đỗ an toàn."
    ],
    correct: 1
  },
  {
    id: 3,
    question: "Khái niệm \"khổ giới hạn của đường bộ\" được hiểu như thế nào là đúng?",
    options: [
      "Là khoảng trống có kích thước giới hạn về chiều cao, chiều rộng của đường, cầu, bến phà, hầm đường bộ để các xe kể cả hàng hóa xếp trên xe đi qua được an toàn.",
      "Là khoảng trống có kích thước giới hạn về chiều rộng của đường, cầu, bến phà, hầm trên đường bộ để các xe kể cả hàng hóa xếp trên xe đi qua được an toàn.",
      "Là khoảng trống có kích thước giới hạn về chiều cao của cầu, bến phà, hầm trên đường bộ để các xe đi qua được an toàn."
    ],
    correct: 0
  },
  {
    id: 4,
    question: "Trong các khái niệm dưới đây, \"dải phân cách\" được hiểu như thế nào là đúng?",
    options: [
      "Là bộ phận của đường để ngăn cách không cho các loại xe vào những nơi không được phép.",
      "Là bộ phận của đường để phân tách phần đường xe chạy và hành lang an toàn giao thông.",
      "Là bộ phận của đường để phân chia mặt đường thành hai chiều xe chạy riêng biệt hoặc để phân chia phần đường của xe cơ giới và xe thô sơ."
    ],
    correct: 2
  },
  {
    id: 5,
    question: "\"Dải phân cách\" trên đường bộ gồm những loại nào?",
    options: [
      "Dải phân cách gồm loại cố định và loại di động.",
      "Dải phân cách gồm tường chống ồn, hộ lan cứng và hộ lan mềm.",
      "Dải phân cách gồm giá long môn và biển báo hiệu đường bộ."
    ],
    correct: 0
  },
  {
    id: 6,
    question: "Người lái xe được hiểu như thế nào trong các khái niệm dưới đây?",
    options: [
      "Là người điều khiển xe cơ giới.",
      "Là người điều khiển xe thô sơ.",
      "Là người điều khiển xe có súc vật kéo."
    ],
    correct: 0
  },
  {
    id: 7,
    question: "Đường mà trên đó phương tiện tham gia giao thông được các phương tiện giao thông đến từ hướng khác nhường đường khi qua nơi giao nhau, được cắm biển báo hiệu đường ưu tiên là loại đường gì?",
    options: [
      "Đường không ưu tiên.",
      "Đường tỉnh lộ.",
      "Đường quốc lộ.",
      "Đường ưu tiên."
    ],
    correct: 3
  },
  {
    id: 8,
    question: "Khái niệm \"phương tiện giao thông cơ giới đường bộ\" được hiểu thế nào là đúng?",
    options: [
      "Gồm xe ô tô; máy kéo; xe mô tô hai bánh; xe mô tô ba bánh; xe gắn máy; xe cơ giới dùng cho người khuyết tật và xe máy chuyên dùng.",
      "Gồm xe ô tô; máy kéo; rơ moóc hoặc sơ mi rơ moóc được kéo bởi xe ô tô, máy kéo; xe mô tô hai bánh; xe mô tô ba bánh, xe gắn máy (kể cả xe máy điện) và các loại xe tương tự."
    ],
    correct: 1
  },
  {
    id: 9,
    question: "Khái niệm \"phương tiện giao thông thô sơ đường bộ\" được hiểu thế nào là đúng?",
    options: [
      "Gồm xe đạp (kể cả xe đạp máy, xe đạp điện), xe xích lô, xe lăn dùng cho người khuyết tật, xe súc vật kéo và các loại xe tương tự.",
      "Gồm xe đạp (kể cả xe đạp máy, xe đạp điện), xe gắn máy, xe cơ giới dùng cho người khuyết tật và xe máy chuyên dùng.",
      "Gồm xe ô tô, máy kéo, rơ moóc hoặc sơ mi rơ moóc được kéo bởi xe ô tô, máy kéo."
    ],
    correct: 0
  },
  {
    id: 10,
    question: "\"Phương tiện tham gia giao thông đường bộ\" gồm những loại nào?",
    options: [
      "Phương tiện giao thông cơ giới đường bộ.",
      "Phương tiện giao thông thô sơ đường bộ và xe máy chuyên dùng.",
      "Cả ý 1 và ý 2."
    ],
    correct: 2
  },
  {
    id: 11,
    question: "\"Người tham gia giao thông đường bộ\" gồm những đối tượng nào?",
    options: [
      "Người điều khiển, người sử dụng phương tiện tham gia giao thông đường bộ.",
      "Người điều khiển, dẫn dắt súc vật; người đi bộ trên đường bộ.",
      "Cả ý 1 và ý 2."
    ],
    correct: 2
  },
  {
    id: 12,
    question: "\"Người điều khiển phương tiện tham gia giao thông đường bộ\" gồm những đối tượng nào dưới đây?",
    options: [
      "Người điều khiển xe cơ giới, người điều khiển xe thô sơ.",
      "Người điều khiển xe máy chuyên dùng tham gia giao thông đường bộ.",
      "Cả ý 1 và ý 2."
    ],
    correct: 2
  },
  {
    id: 13,
    question: "Khái niệm \"người điều khiển giao thông\" được hiểu như thế nào là đúng?",
    options: [
      "Là người điều khiển phương tiện tham gia giao thông tại nơi thi công, nơi ùn tắc giao thông, ở bến phà, tại cầu đường bộ đi chung với đường sắt.",
      "Là cảnh sát giao thông; người được giao nhiệm vụ hướng dẫn giao thông tại nơi thi công, nơi ùn tắc giao thông, ở bến phà, tại cầu đường bộ đi chung với đường sắt.",
      "Là người tham gia giao thông tại nơi thi công, nơi ùn tắc giao thông, ở bến phà, tại cầu đường bộ đi chung với đường sắt."
    ],
    correct: 1
  },
  {
    id: 14,
    question: "Trong các khái niệm dưới đây khái niệm \"dừng xe\" được hiểu như thế nào là đúng?",
    options: [
      "Là trạng thái đứng yên của phương tiện giao thông không giới hạn thời gian để cho người lên, xuống phương tiện, xếp dỡ hàng hóa hoặc thực hiện công việc khác.",
      "Là trạng thái đứng yên tạm thời của phương tiện giao thông trong một khoảng thời gian cần thiết đủ để cho người lên, xuống phương tiện, xếp dỡ hàng hóa hoặc thực hiện công việc khác.",
      "Là trạng thái đứng yên của phương tiện giao thông không giới hạn thời gian giữa 02 lần vận chuyển hàng hoá hoặc hành khách."
    ],
    correct: 1
  },
  {
    id: 15,
    question: "Khái niệm \"đỗ xe\" được hiểu như thế nào là đúng?",
    options: [
      "Là trạng thái đứng yên của phương tiện giao thông có giới hạn trong một khoảng thời gian cần thiết đủ để cho người lên, xuống phương tiện đó, xếp dỡ hàng hóa hoặc thực hiện công việc khác.",
      "Là trạng thái đứng yên của phương tiện giao thông không giới hạn thời gian."
    ],
    correct: 1
  },
  {
    id: 16,
    question: "Khái niệm \"đường cao tốc\" được hiểu như thế nào là đúng?",
    options: [
      "Đường dành riêng cho xe ôtô và một số loại xe chuyên dùng được phép đi vào theo quy định của Luật Giao thông đường bộ.",
      "Có dải phân cách phân chia đường cho xe chạy hai chiều riêng biệt mà dải phân cách này xe không đi được lên trên; không giao nhau cùng mức với một hoặc một số đường khác.",
      "Được bố trí đầy đủ trang thiết bị phục vụ, bảo đảm giao thông liên tục, an toàn, rút ngắn thời gian hành trình và chỉ cho xe ra, vào ở những điểm nhất định.",
      "Tất cả các ý trên."
    ],
    correct: 3
  },
  {
    id: 17,
    question: "Hành vi nào dưới đây bị nghiêm cấm?",
    options: [
      "Đỗ xe trên đường phố.",
      "Sử dụng xe đạp đi trên các tuyến quốc lộ có tốc độ cao.",
      "Làm hỏng (cố ý) cọc tiêu, gương cầu, dải phân cách.",
      "Sử dụng còi và quay đầu xe trong khu dân cư."
    ],
    correct: 2
  },
  {
    id: 18,
    question: "Hành vi đưa xe cơ giới, xe máy chuyên dùng không bảo đảm tiêu chuẩn an toàn kỹ thuật và bảo vệ môi trường vào tham gia giao thông đường bộ có bị nghiêm cấm hay không?",
    options: [
      "Không nghiêm cấm.",
      "Bị nghiêm cấm.",
      "Bị nghiêm cấm tuỳ theo các tuyến đường.",
      "Bị nghiêm cấm tuỳ theo loại xe."
    ],
    correct: 1
  },
  {
    id: 19,
    question: "Cuộc đua xe chỉ được thực hiện khi nào?",
    options: [
      "Diễn ra trên đường phố không có người qua lại.",
      "Được người dân ủng hộ.",
      "Được cơ quan có thẩm quyền cấp phép."
    ],
    correct: 2
  },
  {
    id: 20,
    question: "Người điều khiển phương tiện giao thông đường bộ mà trong cơ thể có chất ma tuý có bị nghiêm cấm hay không?",
    options: [
      "Bị nghiêm cấm.",
      "Không bị nghiêm cấm.",
      "Không bị nghiêm cấm, nếu có chất ma tuý ở mức nhẹ, có thể điều khiển phương tiện tham gia giao thông."
    ],
    correct: 0
  },
  {
    id: 21,
    question: "Việc lái xe mô tô, ô tô, máy kéo ngay sau khi uống rượu, bia có được phép hay không?",
    options: [
      "Không được phép.",
      "Chỉ được lái ở tốc độ chậm và quãng đường ngắn.",
      "Chỉ được lái nếu trong cơ thể có nồng độ cồn thấp."
    ],
    correct: 0
  },
  {
    id: 22,
    question: "Người điều khiển xe mô tô, ô tô, máy kéo trên đường mà trong máu hoặc hơi thở có nồng độ cồn có bị nghiêm cấm không?",
    options: [
      "Bị nghiêm cấm.",
      "Không bị nghiêm cấm.",
      "Không bị nghiêm cấm, nếu nồng độ cồn trong máu ở mức nhẹ, có thể điều khiển phương tiện tham gia giao thông."
    ],
    correct: 0
  },
  {
    id: 23,
    question: "Sử dụng rượu, bia khi lái xe, nếu bị phát hiện thì bị xử lý như thế nào?",
    options: [
      "Chỉ bị nhắc nhở.",
      "Bị xử phạt hành chính hoặc có thể bị xử lý hình sự tùy theo mức độ vi phạm.",
      "Không bị xử lý hình sự."
    ],
    correct: 1
  },
  {
    id: 24,
    question: "Theo Luật phòng chống tác hại của rượu, bia, đối tượng nào dưới đây bị cấm sử dụng rượu, bia khi tham gia giao thông?",
    options: [
      "Người điều khiển: Xe ô tô, xe mô tô, xe đạp, xe gắn máy.",
      "Người ngồi phía sau người điều khiển xe cơ giới.",
      "Người đi bộ.",
      "Cả ý 1 và ý 2."
    ],
    correct: 0
  },
  {
    id: 25,
    question: "Hành vi giao xe cơ giới, xe máy chuyên dùng cho người không đủ điều kiện để điều khiển xe tham gia giao thông có được phép hay không?",
    options: [
      "Chỉ được thực hiện nếu đã hướng dẫn đầy đủ.",
      "Không được phép.",
      "Được phép tuỳ từng trường hợp.",
      "Chỉ được phép thực hiện với thành viên trong gia đình."
    ],
    correct: 1
  },
  {
    id: 26,
    question: "Hành vi điều khiển xe cơ giới chạy quá tốc độ quy định, giành đường, vượt ẩu có bị nghiêm cấm hay không?",
    options: [
      "Bị nghiêm cấm tuỳ từng trường hợp.",
      "Không bị nghiêm cấm.",
      "Bị nghiêm cấm."
    ],
    correct: 2
  },
  {
    id: 27,
    question: "Khi lái xe trên đường, người lái xe cần quan sát và bảo đảm tốc độ phương tiện như thế nào?",
    options: [
      "Chỉ lớn hơn tốc độ tối đa cho phép khi đường vắng.",
      "Chỉ lớn hơn tốc độ tối đa cho phép vào ban đêm.",
      "Không vượt quá tốc độ cho phép."
    ],
    correct: 2
  },
  {
    id: 28,
    question: "Phương tiện giao thông đường bộ di chuyển với tốc độ thấp hơn phải đi như thế nào?",
    options: [
      "Đi về phía bên trái.",
      "Đi về phía bên phải.",
      "Đi ở giữa."
    ],
    correct: 1
  },
  {
    id: 29,
    question: "Trên đường có nhiều làn đường, khi điều khiển phương tiện ở tốc độ chậm bạn phải đi ở làn đường nào?",
    options: [
      "Đi ở làn bên phải trong cùng.",
      "Đi ở làn phía bên trái.",
      "Đi ở làn giữa.",
      "Đi ở bất cứ làn nào nhưng phải bấm đèn cảnh báo nguy hiểm để báo hiệu cho các phương tiện khác."
    ],
    correct: 0
  },
  {
    id: 30,
    question: "Hành vi vượt xe tại các vị trí có tầm nhìn hạn chế, đường vòng, đầu dốc có bị nghiêm cấm hay không?",
    options: [
      "Không bị nghiêm cấm.",
      "Không bị nghiêm cấm khi rất vội.",
      "Bị nghiêm cấm.",
      "Không bị nghiêm cấm khi khẩn cấp."
    ],
    correct: 2
  }
];
