import type { PageSet } from './types';

const disclaimer = {
  type: 'note' as const,
  title: 'Lưu ý',
  text: 'Nội dung trang này là thông tin chung, giúp bạn hiểu các quy trình và điểm cần lưu ý, không phải là ý kiến tư vấn pháp lý, thuế hay đầu tư. Quy định và yêu cầu phê duyệt có thể thay đổi, vui lòng căn cứ vào quy định mới nhất của cơ quan có thẩm quyền và ý kiến của đơn vị chuyên môn.',
};

export const viPages: PageSet = {
  /* ------------------------------------------------------------------ */
  about: {
    title: 'Giới thiệu',
    metaTitle: 'Giới thiệu YATAI | Nền tảng tư vấn kinh doanh quốc tế và dịch vụ xuyên biên giới',
    description:
      'YATAI International Business Consulting là nền tảng tư vấn kinh doanh quốc tế và dịch vụ doanh nghiệp xuyên biên giới, lấy Trung Quốc và Việt Nam làm trọng tâm, phục vụ doanh nghiệp toàn cầu bằng ba ngôn ngữ.',
    summary: 'Định vị, triết lý dịch vụ và cách chúng tôi làm việc.',
    hero: {
      kicker: 'Về YATAI',
      title: 'Lấy Trung Quốc và Việt Nam làm nền tảng, kết nối với thị trường toàn cầu',
      lead: 'YATAI International Business Consulting (雅泰国际商务咨询公司) tập trung vào tư vấn kinh doanh quốc tế và dịch vụ doanh nghiệp xuyên biên giới, giúp doanh nghiệp định hướng rõ ràng ở thị trường mới, tránh đi đường vòng và triển khai vững chắc.',
      points: [
        'Chuyên sâu giao thương hai chiều Trung Quốc – Việt Nam',
        'Tầm nhìn quốc tế hướng tới thị trường toàn cầu',
        'Trao đổi trực tiếp bằng tiếng Trung, tiếng Anh và tiếng Việt',
        'Điều phối trọn gói từ tư vấn đến triển khai',
      ],
    },
    blocks: [
      {
        type: 'prose',
        kicker: 'Chúng tôi là ai',
        title: 'Đối tác chuyên nghiệp cho sự phát triển xuyên biên giới',
        paragraphs: [
          'Ngày càng nhiều doanh nghiệp muốn vươn ra ngoài thị trường trong nước: doanh nghiệp Trung Quốc đầu tư xây dựng nhà máy tại Việt Nam và mở rộng sang Đông Nam Á; doanh nghiệp Việt Nam muốn đưa sản phẩm, dịch vụ vào thị trường Trung Quốc rộng lớn; nhiều doanh nghiệp quốc tế cũng đưa cả Trung Quốc và Việt Nam vào chiến lược chuỗi cung ứng và thị trường.',
          'Khó khăn của kinh doanh xuyên biên giới thường không nằm ở việc “có cơ hội hay không”, mà ở sự thiếu thông tin, khác biệt ngôn ngữ và văn hóa, chưa quen với quy định và thủ tục, cũng như thiếu nguồn lực địa phương đáng tin cậy. Vai trò của YATAI là giúp doanh nghiệp tháo gỡ từng điểm chưa rõ, hình thành lộ trình hành động cụ thể và khả thi.',
          'Lấy Trung Quốc và Việt Nam làm trọng tâm, đồng thời phục vụ khách hàng toàn cầu, chúng tôi cung cấp dịch vụ tư vấn kinh doanh quốc tế, hỗ trợ đầu tư và thành lập công ty, thương mại xuyên biên giới và chuỗi cung ứng, nghiên cứu và mở rộng thị trường, cùng tư vấn quản trị vận hành doanh nghiệp.',
        ],
        highlight: {
          title: 'Định vị của chúng tôi',
          items: [
            'Nền tảng tư vấn kinh doanh quốc tế và dịch vụ doanh nghiệp xuyên biên giới',
            'Dịch vụ xuyên biên giới Trung – Việt là trọng tâm',
            'Phục vụ doanh nghiệp Trung Quốc, Việt Nam và toàn cầu',
            'Đối tác lâu dài, hướng đến kết quả',
          ],
        },
      },
      {
        type: 'cards',
        kicker: 'Sứ mệnh và tầm nhìn',
        title: 'Điều thúc đẩy chúng tôi',
        columns: 3,
        items: [
          { title: 'Sứ mệnh', text: 'Giúp kinh doanh xuyên biên giới rõ ràng hơn, thuận lợi hơn và đáng tin cậy hơn — để doanh nghiệp gia nhập thị trường mới với chi phí thử nghiệm thấp hơn.' },
          { title: 'Tầm nhìn', text: 'Trở thành nền tảng dịch vụ kinh doanh Trung – Việt và quốc tế được doanh nghiệp tin cậy, kết nối cơ hội giữa Trung Quốc, Việt Nam và thị trường toàn cầu.' },
          { title: 'Giá trị cốt lõi', text: 'Chuyên nghiệp, chính trực, thực tế và lâu dài. Chúng tôi chỉ cam kết những gì có thể thực hiện và chịu trách nhiệm về chất lượng công việc.' },
        ],
      },
      {
        type: 'cards',
        kicker: 'Triết lý dịch vụ',
        title: 'Cách chúng tôi tạo giá trị cho khách hàng',
        intro: 'Mỗi dự án xuyên biên giới đều khác nhau. Chúng tôi luôn xuất phát từ mục tiêu thực tế của doanh nghiệp, không áp dụng khuôn mẫu cố định.',
        columns: 4,
        items: [
          { title: 'Hiểu rõ trước khi đề xuất', text: 'Tìm hiểu kỹ ngành nghề, nguồn lực, mục tiêu và giới hạn của doanh nghiệp trước khi đưa ra giải pháp.' },
          { title: 'Nói rõ rủi ro', text: 'Rủi ro quan trọng không kém cơ hội. Chúng tôi thẳng thắn chỉ ra những khó khăn và yếu tố chưa chắc chắn.' },
          { title: 'Giải pháp khả thi', text: 'Đề xuất phải thực hiện được: có bước đi, phân công, thời gian và nguồn lực rõ ràng.' },
          { title: 'Đồng hành liên tục', text: 'Cập nhật kịp thời trong quá trình triển khai và tiếp tục hỗ trợ sau khi dự án đi vào hoạt động.' },
        ],
      },
      {
        type: 'checklist',
        kicker: 'Khách hàng',
        title: 'Chúng tôi phục vụ những doanh nghiệp nào',
        groups: [
          { title: 'Doanh nghiệp Trung Quốc', items: ['Có kế hoạch đầu tư, xây nhà máy hoặc thành lập công ty tại Việt Nam', 'Muốn mở rộng thị trường Việt Nam và Đông Nam Á', 'Cần tìm nhà cung cấp hoặc đối tác tại Việt Nam', 'Đang điều chỉnh chuỗi cung ứng và bố trí năng lực sản xuất'] },
          { title: 'Doanh nghiệp Việt Nam', items: ['Muốn xuất khẩu hoặc bán sản phẩm sang Trung Quốc', 'Cần kết nối chuỗi cung ứng, thiết bị và nguyên liệu Trung Quốc', 'Dự định tham gia hội chợ hoặc khảo sát tại Trung Quốc', 'Tìm kiếm đầu tư hoặc hợp tác với doanh nghiệp Trung Quốc'] },
          { title: 'Doanh nghiệp quốc tế', items: ['Hoạt động đồng thời tại Trung Quốc và Việt Nam', 'Cần nghiên cứu và đánh giá gia nhập thị trường châu Á', 'Cần hỗ trợ giao tiếp kinh doanh Trung – Anh – Việt', 'Tìm đối tác triển khai đáng tin cậy trong khu vực'] },
        ],
      },
      {
        type: 'steps',
        kicker: 'Cách làm việc',
        title: 'Quy trình hợp tác rõ ràng, minh bạch',
        items: [
          { title: 'Trao đổi nhu cầu', text: 'Bối cảnh, thị trường mục tiêu, thời gian và ngân sách.' },
          { title: 'Đánh giá', text: 'Xác định vấn đề chính, phương án khả thi và rủi ro.' },
          { title: 'Đề xuất', text: 'Phạm vi dịch vụ, kế hoạch và kết quả bàn giao.' },
          { title: 'Triển khai', text: 'Điều phối nguồn lực, báo cáo tiến độ định kỳ.' },
          { title: 'Đánh giá và hỗ trợ', text: 'Tổng kết kết quả, tiếp tục hỗ trợ khi cần.' },
        ],
      },
    ],
    related: ['consulting', 'cross-border', 'contact'],
    cta: { title: 'Cùng YATAI hoạch định phát triển xuyên biên giới', text: 'Dù bạn đang ở giai đoạn nghiên cứu, chuẩn bị hay triển khai, chúng tôi luôn sẵn sàng lắng nghe kế hoạch của bạn.' },
  },

  /* ------------------------------------------------------------------ */
  consulting: {
    title: 'Tư vấn kinh doanh',
    metaTitle: 'Tư vấn kinh doanh quốc tế | Gia nhập thị trường, thương mại và kế hoạch kinh doanh — YATAI',
    description:
      'YATAI cung cấp dịch vụ tư vấn kinh doanh quốc tế: chiến lược xuyên biên giới, đánh giá gia nhập thị trường, tư vấn thương mại quốc tế, kế hoạch kinh doanh và hỗ trợ đàm phán cho thị trường Trung Quốc, Việt Nam và toàn cầu.',
    summary: 'Tư vấn chiến lược, gia nhập thị trường và thương mại quốc tế.',
    hero: {
      kicker: 'Tư vấn kinh doanh quốc tế',
      title: 'Cơ sở rõ ràng và giải pháp khả thi cho các quyết định xuyên biên giới',
      lead: 'Trước khi vào thị trường mới, điều chỉnh hoạt động hay hợp tác quốc tế, doanh nghiệp cần trả lời các câu hỏi then chốt: đi đâu, làm thế nào, cần đầu tư bao nhiêu và rủi ro nằm ở đâu. Dịch vụ tư vấn của YATAI giúp bạn suy nghĩ thấu đáo và lập kế hoạch bài bản.',
      points: ['Chiến lược và lộ trình gia nhập thị trường', 'Thương mại quốc tế và các điểm tuân thủ', 'Kế hoạch kinh doanh và phân tích khả thi', 'Hỗ trợ giao tiếp kinh doanh bằng ba ngôn ngữ'],
    },
    blocks: [
      {
        type: 'prose',
        kicker: 'Tổng quan',
        title: 'Từ “ý tưởng” đến “kế hoạch có thể thực hiện”',
        paragraphs: [
          'Nhiều dự án xuyên biên giới gặp vấn đề ngay từ điểm xuất phát: mục tiêu chưa rõ, đánh giá thị trường dựa trên thông tin rời rạc, đánh giá thấp thời gian và nguồn lực cần thiết. Dành thêm thời gian cho tư vấn và hoạch định ở giai đoạn đầu thường giúp giảm đáng kể chi phí thử nghiệm về sau.',
          'Dịch vụ tư vấn của YATAI xuất phát từ tình hình thực tế của doanh nghiệp, kết hợp với môi trường và quy định của thị trường mục tiêu, giúp hình thành đánh giá có hệ thống và kế hoạch hành động cụ thể, đồng thời có thể kết nối với dịch vụ triển khai khi cần.',
        ],
        highlight: {
          title: 'Tình huống phù hợp',
          items: ['Lần đầu vào thị trường Việt Nam, Trung Quốc hoặc nước ngoài khác', 'Đánh giá tính khả thi của dự án đầu tư, xây nhà máy', 'Điều chỉnh mô hình xuất nhập khẩu', 'Chuẩn bị trước khi đàm phán với đối tác nước ngoài', 'Cần góc nhìn bên ngoài về hoạt động xuyên biên giới hiện tại'],
        },
      },
      {
        type: 'cards',
        kicker: 'Nội dung dịch vụ',
        title: 'Các dịch vụ tư vấn',
        columns: 3,
        items: [
          { title: 'Chiến lược xuyên biên giới', text: 'Xác định mục tiêu quốc tế hóa, thị trường ưu tiên và thứ tự gia nhập, xây dựng lộ trình phát triển theo giai đoạn.', points: ['Đánh giá thứ tự ưu tiên thị trường', 'So sánh mô hình gia nhập', 'Mục tiêu và mốc theo giai đoạn'] },
          { title: 'Đánh giá gia nhập thị trường', text: 'Phân tích nhu cầu, cạnh tranh, kênh phân phối và điều kiện gia nhập để xác định thời điểm và cách thức phù hợp.', points: ['Ngành và bối cảnh cạnh tranh', 'Điều kiện gia nhập và tuân thủ', 'Ước tính chi phí và thời gian'] },
          { title: 'Tư vấn thương mại quốc tế', text: 'Rà soát quy trình xuất nhập khẩu, cấu trúc giao dịch và rủi ro thường gặp, nâng cao hiệu quả và độ an toàn.', points: ['Quy trình và chứng từ thương mại', 'Điều kiện Incoterms và phương thức thanh toán', 'Quy tắc xuất xứ và thuế quan'] },
          { title: 'Kế hoạch kinh doanh và khả thi', text: 'Hỗ trợ hoàn thiện kế hoạch kinh doanh, kiểm chứng các giả định chính, làm cơ sở cho quyết định đầu tư và hợp tác.', points: ['Rà soát mô hình kinh doanh', 'Khung tính toán đầu tư và lợi nhuận', 'Nhận diện và ứng phó rủi ro'] },
          { title: 'Hỗ trợ hợp tác và đàm phán', text: 'Chuẩn bị cho đàm phán hợp tác xuyên biên giới, hỗ trợ giao tiếp, xác định điểm đàm phán và sắp xếp cuộc họp.', points: ['Tìm hiểu bối cảnh đối tác', 'Chuẩn bị nội dung đàm phán', 'Hỗ trợ giao tiếp ba ngôn ngữ'] },
          { title: 'Tư vấn quản trị vận hành', text: 'Đề xuất cải thiện về tổ chức, quy trình và quản lý trong hoạt động kinh doanh xuyên biên giới.', points: ['Quản lý đội ngũ ở nước ngoài', 'Quy trình và quy chế', 'Vận hành bản địa hóa'] },
        ],
      },
      {
        type: 'checklist',
        kicker: 'Kết quả tư vấn',
        title: 'Bạn sẽ nhận được gì',
        intro: 'Tùy phạm vi dự án, kết quả tư vấn có thể khác nhau, thường bao gồm:',
        groups: [
          { title: 'Phân tích và đánh giá', items: ['Tóm tắt phân tích thị trường và ngành', 'Đánh giá cơ hội và rủi ro', 'So sánh các phương án gia nhập'] },
          { title: 'Kế hoạch và công cụ', items: ['Kế hoạch hành động theo giai đoạn', 'Danh mục công việc chính và tiến độ', 'Khung ngân sách và nguồn lực'] },
          { title: 'Trao đổi và kết nối', items: ['Buổi trình bày và thảo luận giải pháp', 'Đề xuất dịch vụ triển khai tiếp theo', 'Gợi ý kết nối nguồn lực địa phương'] },
        ],
      },
      {
        type: 'steps',
        kicker: 'Quy trình',
        title: 'Một dự án tư vấn được triển khai như thế nào',
        items: [
          { title: 'Trao đổi ban đầu', text: 'Tìm hiểu bối cảnh, thống nhất phạm vi.' },
          { title: 'Thu thập thông tin', text: 'Tài liệu doanh nghiệp, nghiên cứu thị trường, phỏng vấn.' },
          { title: 'Phân tích', text: 'Hình thành kết luận chính và các phương án.' },
          { title: 'Bàn giao', text: 'Trình bày kết quả và thống nhất bước tiếp theo.' },
        ],
      },
      {
        type: 'faq',
        title: 'Câu hỏi thường gặp về tư vấn kinh doanh',
        items: [
          { q: 'Phí tư vấn được tính như thế nào?', a: 'Phí phụ thuộc vào phạm vi, khối lượng công việc và thời gian. Sau buổi trao đổi ban đầu, chúng tôi sẽ đưa ra phạm vi dịch vụ và đề xuất chi phí rõ ràng; công việc chỉ bắt đầu khi hai bên thống nhất.' },
          { q: 'Một dự án tư vấn thường kéo dài bao lâu?', a: 'Tư vấn chuyên đề đơn giản có thể hoàn thành trong vài tuần; dự án nghiên cứu nhiều thị trường hoặc đánh giá đầu tư phức tạp sẽ lâu hơn. Thời gian cụ thể được nêu rõ trong đề xuất.' },
          { q: 'Sau khi tư vấn, YATAI có hỗ trợ triển khai không?', a: 'Có. Kết quả tư vấn có thể kết nối trực tiếp với dịch vụ thành lập công ty, mở rộng thị trường, kết nối chuỗi cung ứng; doanh nghiệp cũng có thể tự triển khai và chúng tôi hỗ trợ khi cần.' },
          { q: 'Thông tin doanh nghiệp có được bảo mật không?', a: 'Có. Chúng tôi bảo mật nghiêm ngặt mọi thông tin kinh doanh của khách hàng và có thể ký thỏa thuận bảo mật trước khi bắt đầu hợp tác.' },
        ],
      },
    ],
    related: ['operations-consulting', 'market-expansion', 'cross-border'],
    cta: { title: 'Hoạch định kỹ lưỡng kế hoạch xuyên biên giới', text: 'Hãy cho chúng tôi biết thị trường và vấn đề bạn đang cân nhắc, chúng tôi sẽ đưa ra hướng phân tích ban đầu và đề xuất dịch vụ.' },
  },

  /* ------------------------------------------------------------------ */
  'operations-consulting': {
    title: 'Tư vấn quản trị vận hành',
    metaTitle: 'Tư vấn quản trị vận hành doanh nghiệp | Quản lý công ty con và bản địa hóa — YATAI',
    description:
      'YATAI tư vấn quản trị vận hành cho doanh nghiệp kinh doanh xuyên biên giới: quản lý công ty con ở nước ngoài, thiết kế tổ chức và quy trình, vận hành bản địa hóa và hợp tác đa văn hóa.',
    summary: 'Quản lý công ty con, quy trình và vận hành bản địa hóa.',
    hero: {
      kicker: 'Tư vấn quản trị vận hành doanh nghiệp',
      title: 'Không chỉ “triển khai được”, mà còn “vận hành ổn định”',
      lead: 'Thành lập công ty mới chỉ là bước khởi đầu. Cách quản lý đội ngũ tại chỗ, kết nối quy trình và phối hợp giữa trụ sở chính với công ty địa phương quyết định hoạt động xuyên biên giới có phát triển bền vững hay không.',
      points: ['Khung quản lý công ty con ở nước ngoài', 'Cơ cấu tổ chức và chức danh', 'Quy trình nghiệp vụ và quy chế quản lý', 'Giao tiếp và hợp tác đa văn hóa'],
    },
    blocks: [
      {
        type: 'prose',
        kicker: 'Thách thức thường gặp',
        title: 'Những vấn đề quản lý trong hoạt động xuyên biên giới',
        paragraphs: [
          'Sau khi thành lập công ty ở nước ngoài, nhiều doanh nghiệp gặp những vấn đề tương tự: trụ sở chính chưa nắm rõ tình hình địa phương, quá trình ra quyết định kéo dài; nhân sự biệt phái và nhân viên địa phương khó phối hợp; quy chế áp dụng nguyên mẫu từ trong nước không hiệu quả; các quy trình tài chính, mua hàng, nhân sự thiếu liên kết.',
          'Nếu không xử lý kịp thời, những vấn đề này sẽ dẫn đến chi phí tăng, hiệu quả giảm và rủi ro tuân thủ. Mục tiêu của tư vấn quản trị vận hành là cân bằng giữa kiểm soát của trụ sở chính và sự linh hoạt tại địa phương, xây dựng hệ thống quản lý rõ ràng, khả thi.',
        ],
        highlight: {
          title: 'Bạn có đang gặp tình trạng này?',
          items: ['Số liệu vận hành của công ty ở nước ngoài thiếu minh bạch', 'Nhân sự biệt phái và nhân viên địa phương khó phối hợp', 'Quy chế quản lý “không hợp” với điều kiện địa phương', 'Quy trình giữa các bộ phận chưa thông suốt', 'Biến động nhân sự địa phương lớn'],
        },
      },
      {
        type: 'cards',
        kicker: 'Nội dung dịch vụ',
        title: 'Dịch vụ tư vấn quản trị vận hành',
        columns: 3,
        items: [
          { title: 'Khung quản lý công ty con', text: 'Phân định quyền hạn, trách nhiệm, quy trình ra quyết định và cơ chế báo cáo giữa trụ sở chính và công ty con.', points: ['Hệ thống ủy quyền và phê duyệt', 'Báo cáo kinh doanh và bảng theo dõi', 'Thiết lập chỉ số then chốt'] },
          { title: 'Thiết kế tổ chức và chức danh', text: 'Thiết kế cơ cấu tổ chức gọn nhẹ, hiệu quả và mô tả công việc phù hợp với giai đoạn phát triển.', points: ['Sơ đồ tổ chức', 'Mô tả công việc', 'Bố trí vị trí biệt phái và địa phương'] },
          { title: 'Quy trình và quy chế', text: 'Rà soát các quy trình cốt lõi như mua hàng, bán hàng, tài chính, nhân sự và xây dựng quy chế phù hợp với địa phương.', points: ['Sơ đồ quy trình cốt lõi', 'Khung quy chế quản lý', 'Điểm kiểm soát nội bộ'] },
          { title: 'Vận hành bản địa hóa', text: 'Giúp doanh nghiệp hiểu tập quán kinh doanh, quy định lao động và văn hóa quản lý địa phương.', points: ['Tập quán kinh doanh địa phương', 'Lưu ý về quản lý lao động', 'Quản lý nhà cung cấp địa phương'] },
          { title: 'Giao tiếp và hợp tác đa văn hóa', text: 'Cải thiện cách giao tiếp giữa đội ngũ Trung Quốc, Việt Nam và quốc tế, giảm hiểu lầm và nâng cao hiệu quả.', points: ['Thiết kế cơ chế giao tiếp', 'Khuyến nghị hợp tác đa văn hóa', 'Hỗ trợ ba ngôn ngữ'] },
          { title: 'Đánh giá và cải tiến vận hành', text: 'Đánh giá hoạt động hiện tại ở nước ngoài, tìm nguyên nhân gốc rễ và đề xuất kế hoạch cải tiến.', points: ['Phỏng vấn và đánh giá hiện trạng', 'Danh sách vấn đề và ưu tiên', 'Lộ trình cải tiến'] },
        ],
      },
      {
        type: 'steps',
        kicker: 'Quy trình',
        title: 'Tư vấn quản trị vận hành được triển khai thế nào',
        items: [
          { title: 'Đánh giá hiện trạng', text: 'Phỏng vấn trụ sở chính và đội ngũ địa phương.' },
          { title: 'Xác định vấn đề', text: 'Nhận diện vấn đề then chốt và thứ tự ưu tiên.' },
          { title: 'Thiết kế giải pháp', text: 'Cải tiến tổ chức, quy trình và quy chế.' },
          { title: 'Hỗ trợ áp dụng', text: 'Đồng hành triển khai và theo dõi hiệu quả.' },
        ],
      },
      {
        type: 'faq',
        title: 'Câu hỏi thường gặp về tư vấn vận hành',
        items: [
          { q: 'Công ty quy mô nhỏ có cần tư vấn quản trị vận hành không?', a: 'Công ty nhỏ ở nước ngoài cũng cần phân định trách nhiệm rõ ràng và quy trình cơ bản. Chúng tôi đưa ra giải pháp gọn nhẹ, thiết thực theo giai đoạn phát triển, tránh hệ thống quản lý quá phức tạp.' },
          { q: 'YATAI có trực tiếp tham gia quản lý hằng ngày không?', a: 'Vai trò của chúng tôi là tư vấn và hướng dẫn: giúp doanh nghiệp thiết kế cơ chế và đưa vào áp dụng; việc quản lý kinh doanh hằng ngày vẫn do đội ngũ doanh nghiệp đảm nhận.' },
          { q: 'Có thể chỉ tư vấn một vấn đề cụ thể không?', a: 'Có. Ví dụ chỉ rà soát quy trình mua hàng, hoặc chỉ cải thiện cơ chế báo cáo giữa trụ sở chính và công ty con; phạm vi được xác định theo từng chuyên đề.' },
        ],
      },
    ],
    related: ['consulting', 'china-to-vietnam', 'about'],
    cta: { title: 'Giúp đội ngũ ở nước ngoài vận hành thông suốt hơn', text: 'Hãy chia sẻ những vấn đề bạn gặp phải trong vận hành ở nước ngoài, chúng tôi cùng bạn tìm hướng cải thiện khả thi.' },
  },

  /* ------------------------------------------------------------------ */
  'cross-border': {
    title: 'Dịch vụ xuyên biên giới',
    metaTitle: 'Dịch vụ doanh nghiệp xuyên biên giới | Đầu tư, thương mại và chuỗi cung ứng Trung – Việt — YATAI',
    description:
      'Dịch vụ doanh nghiệp xuyên biên giới của YATAI: doanh nghiệp Trung Quốc đầu tư và thành lập công ty tại Việt Nam, doanh nghiệp Việt Nam vào thị trường Trung Quốc, thương mại và chuỗi cung ứng xuyên biên giới.',
    summary: 'Tổng quan dịch vụ đầu tư, thị trường và chuỗi cung ứng Trung – Việt hai chiều.',
    hero: {
      kicker: 'Dịch vụ doanh nghiệp xuyên biên giới',
      title: 'Dịch vụ xuyên biên giới hai chiều Trung Quốc – Việt Nam, giúp doanh nghiệp triển khai thuận lợi',
      lead: 'Trung Quốc và Việt Nam là hai nước láng giềng, có quan hệ kinh tế – thương mại chặt chẽ và chuỗi ngành bổ trợ cao. YATAI cung cấp dịch vụ theo cả hai chiều — doanh nghiệp Trung Quốc vào Việt Nam và doanh nghiệp Việt Nam kết nối Trung Quốc — từ đánh giá ban đầu đến triển khai thực tế.',
      points: ['Doanh nghiệp Trung Quốc đầu tư, thành lập công ty tại Việt Nam', 'Doanh nghiệp Việt Nam vào thị trường Trung Quốc', 'Thương mại xuyên biên giới và chuỗi cung ứng', 'Khảo sát và kết nối kinh doanh Trung – Việt'],
    },
    blocks: [
      {
        type: 'cards',
        kicker: 'Mảng dịch vụ',
        title: 'Ba mảng dịch vụ xuyên biên giới',
        intro: 'Chọn mảng dịch vụ phù hợp với hướng kinh doanh của bạn để xem chi tiết.',
        columns: 3,
        items: [
          { title: 'Doanh nghiệp Trung Quốc đầu tư tại Việt Nam', text: 'Nghiên cứu môi trường đầu tư, khảo sát địa điểm, hỗ trợ thành lập công ty, tuân thủ và vận hành sau khi đi vào hoạt động.', points: ['Đánh giá khả thi đầu tư', 'Hỗ trợ quy trình thành lập công ty', 'Khảo sát địa điểm và khu công nghiệp'] },
          { title: 'Doanh nghiệp Việt Nam vào Trung Quốc', text: 'Nghiên cứu thị trường Trung Quốc, kết nối kênh phân phối và đối tác, điều kiện gia nhập của sản phẩm, hội chợ và khảo sát.', points: ['Nghiên cứu thị trường và kênh phân phối', 'Điều kiện gia nhập và chứng nhận', 'Hội chợ và khảo sát kinh doanh'] },
          { title: 'Thương mại và chuỗi cung ứng', text: 'Quy trình thương mại Trung – Việt và quốc tế, tìm kiếm và đánh giá nhà cung cấp, phương án logistics và tối ưu chuỗi cung ứng.', points: ['Tìm kiếm và đánh giá nhà máy', 'Quy trình và chứng từ thương mại', 'Phương án logistics xuyên biên giới'] },
        ],
      },
      {
        type: 'prose',
        kicker: 'Vì sao là Trung – Việt',
        title: 'Cơ hội hợp tác kinh tế – thương mại Trung – Việt',
        paragraphs: [
          'Trung Quốc từ lâu là đối tác thương mại quan trọng của Việt Nam. Hai nước có nhiều tuyến vận tải đường bộ, đường biển, đường sắt cùng nhiều cửa khẩu biên giới; Hiệp định Đối tác Kinh tế Toàn diện Khu vực (RCEP) và Khu vực Thương mại Tự do ASEAN – Trung Quốc tạo nền tảng thể chế cho thương mại song phương.',
          'Với doanh nghiệp Trung Quốc, Việt Nam có lực lượng lao động trẻ, môi trường đầu tư cởi mở và vị trí kết nối thị trường ASEAN. Với doanh nghiệp Việt Nam, Trung Quốc có thị trường tiêu dùng khổng lồ và chuỗi cung ứng công nghiệp hoàn chỉnh. Cơ hội tồn tại ở cả hai chiều — điều quan trọng là tìm được cách tiếp cận phù hợp.',
        ],
        highlight: {
          title: 'Điểm khác biệt của YATAI',
          items: ['Am hiểu môi trường kinh doanh và thói quen giao tiếp hai nước', 'Trao đổi trực tiếp bằng tiếng Trung, tiếng Việt và tiếng Anh', 'Hiểu cả góc nhìn “đi ra” và “đi vào”', 'Có thể điều phối nguồn lực hai nước song song'],
        },
      },
      {
        type: 'checklist',
        kicker: 'Nhu cầu thường gặp',
        title: 'Những câu hỏi doanh nghiệp thường đặt ra',
        groups: [
          { title: 'Đầu tư và thành lập', items: ['Thành lập công ty tại Việt Nam cần những bước nào', 'Nên đặt nhà máy ở khu vực nào', 'Doanh nghiệp có vốn nước ngoài cần những giấy phép gì', 'Sau khi thành lập cần tuân thủ những gì'] },
          { title: 'Thị trường và bán hàng', items: ['Sản phẩm có thị trường ở Trung Quốc hoặc Việt Nam không', 'Làm sao tìm nhà phân phối, người mua đáng tin cậy', 'Cần chứng nhận hoặc đăng ký sản phẩm gì', 'Nên tham gia hội chợ nào'] },
          { title: 'Thương mại và chuỗi cung ứng', items: ['Làm sao tìm và xác minh nhà cung cấp', 'Chọn đường biển, đường bộ hay đường sắt', 'Tận dụng hiệp định thương mại tự do để giảm thuế', 'Kiểm soát rủi ro chất lượng và giao hàng'] },
        ],
      },
      {
        type: 'steps',
        kicker: 'Quy trình',
        title: 'Cách triển khai dự án xuyên biên giới',
        items: [
          { title: 'Trao đổi nhu cầu', text: 'Xác định hướng kinh doanh, thị trường và thời gian.' },
          { title: 'Đánh giá, hoạch định', text: 'Nghiên cứu thị trường, xây dựng phương án khả thi.' },
          { title: 'Kết nối nguồn lực', text: 'Điều phối dịch vụ và đối tác hai nước.' },
          { title: 'Triển khai', text: 'Thành lập, khảo sát, thương mại và các việc cụ thể.' },
          { title: 'Hỗ trợ lâu dài', text: 'Tuân thủ, vận hành và mở rộng sau triển khai.' },
        ],
      },
    ],
    related: ['china-to-vietnam', 'vietnam-to-china', 'trade-supply-chain'],
    cta: { title: 'Bắt đầu kinh doanh xuyên biên giới Trung – Việt', text: 'Hãy cho chúng tôi biết hướng kinh doanh và mục tiêu, chúng tôi sẽ xác định lộ trình xuyên biên giới phù hợp nhất cho bạn.' },
  },

  /* ------------------------------------------------------------------ */
  'china-to-vietnam': {
    title: 'Đầu tư vào Việt Nam',
    metaTitle: 'Doanh nghiệp Trung Quốc đầu tư và thành lập công ty tại Việt Nam — YATAI',
    description:
      'YATAI hỗ trợ doanh nghiệp Trung Quốc đầu tư và thành lập công ty tại Việt Nam: nghiên cứu môi trường đầu tư, khảo sát địa điểm và khu công nghiệp, hỗ trợ thủ tục thành lập, mở tài khoản ngân hàng và tuân thủ sau thành lập.',
    summary: 'Đánh giá đầu tư, thành lập công ty và hỗ trợ triển khai tại Việt Nam.',
    hero: {
      kicker: 'Doanh nghiệp Trung Quốc đầu tư và thành lập công ty tại Việt Nam',
      title: 'Vào Việt Nam vững chắc, bắt đầu từ kế hoạch đầu tư rõ ràng',
      lead: 'Việt Nam là một trong những điểm đến quan trọng của doanh nghiệp Trung Quốc khi mở rộng sang Đông Nam Á và tối ưu chuỗi cung ứng. YATAI hỗ trợ từ đánh giá đầu tư, khảo sát địa điểm, thành lập công ty đến khi đi vào hoạt động.',
      points: ['Nghiên cứu môi trường và tính khả thi đầu tư', 'Khảo sát địa điểm và khu công nghiệp', 'Hỗ trợ thủ tục thành lập doanh nghiệp có vốn nước ngoài', 'Hỗ trợ tuân thủ và vận hành sau thành lập'],
    },
    blocks: [
      {
        type: 'prose',
        kicker: 'Vì sao là Việt Nam',
        title: 'Lý do doanh nghiệp Trung Quốc quan tâm đến Việt Nam',
        paragraphs: [
          'Việt Nam có quy mô dân số lớn, lực lượng lao động trẻ, kinh tế tăng trưởng khá, đã ký kết nhiều hiệp định thương mại tự do và gắn kết chặt chẽ với Trung Quốc về địa lý lẫn chuỗi ngành. Với doanh nghiệp sản xuất, thương mại, hàng tiêu dùng và dịch vụ, Việt Nam vừa là cơ sở sản xuất vừa là thị trường tiêu dùng đang phát triển.',
          'Đồng thời, hệ thống pháp luật, thủ tục phê duyệt, quy định lao động và tập quán kinh doanh tại Việt Nam có nhiều khác biệt so với Trung Quốc. Hiểu rõ những khác biệt này và chuẩn bị thời gian, nguồn lực trước khi đầu tư là điều kiện để dự án triển khai thuận lợi.',
        ],
        highlight: {
          title: 'Các hình thức đầu tư phổ biến',
          items: ['Thành lập doanh nghiệp 100% vốn nước ngoài (công ty TNHH, v.v.)', 'Thành lập liên doanh với đối tác Việt Nam', 'Mua lại hoặc góp vốn vào doanh nghiệp Việt Nam', 'Lập văn phòng đại diện để nghiên cứu thị trường và liên lạc'],
        },
      },
      {
        type: 'cards',
        kicker: 'Nội dung dịch vụ',
        title: 'Những việc chúng tôi có thể hỗ trợ',
        columns: 3,
        items: [
          { title: 'Nghiên cứu môi trường đầu tư', text: 'Tổng hợp chính sách ngành, tình hình thị trường, cơ cấu chi phí và ưu đãi đầu tư, làm cơ sở ra quyết định.', points: ['Điều kiện và hạn chế ngành nghề', 'Các khoản chi phí chính', 'Ưu đãi đầu tư có thể áp dụng'] },
          { title: 'Khảo sát địa điểm và khu công nghiệp', text: 'Sàng lọc khu vực và khu công nghiệp theo ngành nghề, logistics, lao động và chi phí; sắp xếp khảo sát thực tế.', points: ['So sánh miền Bắc và miền Nam', 'Tổng hợp thông tin khu công nghiệp', 'Lịch trình khảo sát và trao đổi'] },
          { title: 'Hỗ trợ thủ tục thành lập', text: 'Làm rõ các bước và hồ sơ thành lập doanh nghiệp có vốn nước ngoài, phối hợp với đơn vị chuyên môn để hoàn tất giấy phép.', points: ['Đề xuất phương án và cơ cấu sở hữu', 'Danh mục và hướng dẫn chuẩn bị hồ sơ', 'Phối hợp với công ty luật, kế toán'] },
          { title: 'Chuẩn bị khai trương', text: 'Hỗ trợ con dấu, tài khoản ngân hàng, đăng ký thuế, giấy phép lao động cho người nước ngoài sau khi thành lập.', points: ['Mở tài khoản ngân hàng và tài khoản vốn', 'Sắp xếp thuế và kế toán', 'Hướng dẫn giấy phép lao động'] },
          { title: 'Kết nối nguồn lực địa phương', text: 'Kết nối dịch vụ pháp lý, thuế, nhân sự, logistics, nhà xưởng để doanh nghiệp xây dựng đội ngũ tại chỗ.', points: ['Đơn vị dịch vụ chuyên môn', 'Nhà xưởng và văn phòng', 'Tuyển dụng và dịch vụ nhân sự'] },
          { title: 'Tuân thủ và vận hành liên tục', text: 'Giúp doanh nghiệp nắm các nghĩa vụ báo cáo hằng năm, lao động, xuất nhập khẩu và cung cấp tư vấn vận hành.', points: ['Nhắc việc tuân thủ định kỳ', 'Lưu ý quản lý lao động', 'Tư vấn quản trị vận hành'] },
        ],
      },
      {
        type: 'steps',
        kicker: 'Quy trình chung',
        title: 'Các bước chung khi nhà đầu tư nước ngoài thành lập công ty tại Việt Nam',
        intro: 'Dưới đây là khái quát quy trình thường gặp; các bước và thời gian cụ thể phụ thuộc vào ngành nghề, quy mô vốn và địa phương.',
        items: [
          { title: 'Đánh giá ban đầu', text: 'Xác định hình thức đầu tư, điều kiện ngành, địa điểm và quy mô.' },
          { title: 'Đăng ký đầu tư', text: 'Thông thường cần Giấy chứng nhận đăng ký đầu tư (IRC).' },
          { title: 'Đăng ký doanh nghiệp', text: 'Xin Giấy chứng nhận đăng ký doanh nghiệp (ERC) để thành lập công ty.' },
          { title: 'Thủ tục sau cấp phép', text: 'Con dấu, tài khoản ngân hàng, đăng ký thuế và công bố thông tin.' },
          { title: 'Góp vốn và giấy phép', text: 'Góp đủ vốn điều lệ đúng hạn và xin giấy phép kinh doanh ngành nghề nếu có.' },
          { title: 'Vận hành và tuân thủ', text: 'Tuyển dụng, giấy phép lao động cho người nước ngoài, báo cáo tài chính.' },
        ],
      },
      disclaimer,
      {
        type: 'faq',
        title: 'Câu hỏi thường gặp về đầu tư vào Việt Nam',
        items: [
          { q: 'Thành lập công ty có vốn nước ngoài tại Việt Nam mất bao lâu?', a: 'Thời gian phụ thuộc vào việc ngành nghề có thuộc diện kinh doanh có điều kiện hay không, mức độ chuẩn bị hồ sơ và tiến độ xử lý của cơ quan có thẩm quyền. Dự án đơn giản và dự án cần giấy phép chuyên ngành có sự khác biệt lớn; chúng tôi sẽ ước tính cụ thể hơn ở giai đoạn đánh giá.' },
          { q: 'Có bắt buộc phải có cổ đông Việt Nam không?', a: 'Phần lớn ngành nghề cho phép nhà đầu tư nước ngoài sở hữu 100% vốn, nhưng một số ngành có giới hạn tỷ lệ sở hữu hoặc điều kiện kinh doanh. Cần kiểm tra quy định áp dụng cho từng ngành cụ thể.' },
          { q: 'Nên chọn miền Bắc hay miền Nam?', a: 'Miền Bắc gần Trung Quốc, thuận tiện về logistics đường bộ và kết nối chuỗi cung ứng; miền Nam kinh tế sôi động, điều kiện cảng biển và thị trường tiêu dùng tốt. Lựa chọn phụ thuộc vào sản phẩm, khách hàng, chuỗi cung ứng và nhu cầu lao động, nên kết hợp khảo sát thực tế.' },
          { q: 'YATAI có làm thay toàn bộ giấy phép không?', a: 'Chúng tôi điều phối tổng thể và hỗ trợ quy trình; các phần liên quan đến hồ sơ pháp lý và nộp hồ sơ lên cơ quan nhà nước sẽ phối hợp với công ty luật, công ty kế toán có đủ điều kiện tại địa phương để bảo đảm tuân thủ.' },
        ],
      },
    ],
    related: ['trade-supply-chain', 'operations-consulting', 'market-expansion'],
    cta: { title: 'Dự định đầu tư vào Việt Nam? Hãy bắt đầu bằng một đánh giá toàn diện', text: 'Hãy cho chúng tôi biết ngành nghề, quy mô đầu tư và thời gian dự kiến, chúng tôi giúp bạn xác định lộ trình khả thi vào Việt Nam.' },
  },

  /* ------------------------------------------------------------------ */
  'vietnam-to-china': {
    title: 'Vào thị trường Trung Quốc',
    metaTitle: 'Doanh nghiệp Việt Nam vào thị trường Trung Quốc | Nghiên cứu, kênh phân phối và điều kiện gia nhập — YATAI',
    description:
      'YATAI hỗ trợ doanh nghiệp Việt Nam vào thị trường Trung Quốc: nghiên cứu thị trường và người tiêu dùng, điều kiện gia nhập và đăng ký sản phẩm, kết nối nhà phân phối và đối tác, thương mại điện tử xuyên biên giới, hội chợ và đàm phán.',
    summary: 'Nghiên cứu thị trường Trung Quốc, điều kiện gia nhập và kết nối đối tác.',
    hero: {
      kicker: 'Doanh nghiệp Việt Nam vào thị trường Trung Quốc',
      title: 'Đưa sản phẩm và dịch vụ chất lượng của Việt Nam vào thị trường Trung Quốc rộng lớn',
      lead: 'Trung Quốc có thị trường tiêu dùng khổng lồ và hệ thống công nghiệp hoàn chỉnh, đồng thời là thị trường xuất khẩu quan trọng của Việt Nam. YATAI giúp doanh nghiệp Việt Nam hiểu quy tắc thị trường Trung Quốc, tìm đúng kênh phân phối và đối tác, phát triển kinh doanh một cách vững chắc.',
      points: ['Nghiên cứu thị trường và người tiêu dùng Trung Quốc', 'Điều kiện gia nhập và đăng ký sản phẩm', 'Kết nối nhà nhập khẩu, nhà phân phối và đối tác', 'Hỗ trợ hội chợ, khảo sát và đàm phán'],
    },
    blocks: [
      {
        type: 'prose',
        kicker: 'Cơ hội thị trường',
        title: 'Cơ hội của doanh nghiệp Việt Nam tại Trung Quốc',
        paragraphs: [
          'Nông sản, thủy sản, thực phẩm và đồ uống, cà phê, sản phẩm gỗ, dệt may của Việt Nam đã có mức độ nhận biết nhất định tại Trung Quốc. Đồng thời, doanh nghiệp Việt Nam cũng có thể nhập khẩu thiết bị, nguyên liệu và công nghệ từ Trung Quốc để nâng cao năng lực cạnh tranh.',
          'Tuy nhiên, thị trường Trung Quốc cạnh tranh gay gắt, khác biệt lớn giữa các vùng; cấu trúc kênh phân phối và thói quen tiêu dùng khác Việt Nam, một số sản phẩm còn phải đáp ứng yêu cầu riêng về gia nhập, đăng ký và nhãn mác. Nghiên cứu và chuẩn bị kỹ trước khi gia nhập là chìa khóa để giảm rủi ro và tăng khả năng thành công.',
        ],
        highlight: {
          title: 'Các cách gia nhập phổ biến',
          items: ['Xuất khẩu chính ngạch qua nhà nhập khẩu, nhà phân phối Trung Quốc', 'Thử nghiệm thị trường qua thương mại điện tử xuyên biên giới', 'Tham gia hội chợ chuyên ngành tại Trung Quốc để tìm người mua', 'Liên doanh hoặc hợp tác lâu dài với doanh nghiệp Trung Quốc', 'Lập văn phòng đại diện hoặc công ty tại Trung Quốc'],
        },
      },
      {
        type: 'cards',
        kicker: 'Nội dung dịch vụ',
        title: 'Những việc chúng tôi có thể hỗ trợ',
        columns: 3,
        items: [
          { title: 'Nghiên cứu thị trường Trung Quốc', text: 'Phân tích quy mô thị trường, đối thủ chính, khoảng giá và khác biệt vùng miền của ngành hàng, đánh giá định vị sản phẩm.', points: ['Phân tích ngành hàng và đối thủ', 'Chọn khu vực, thành phố mục tiêu', 'Đề xuất giá và định vị'] },
          { title: 'Điều kiện gia nhập và tuân thủ', text: 'Làm rõ yêu cầu kiểm dịch, đăng ký, chứng nhận và nhãn mác khi đưa sản phẩm vào Trung Quốc, lập kế hoạch chuẩn bị.', points: ['Yêu cầu nhập khẩu theo ngành hàng', 'Hướng dẫn đăng ký doanh nghiệp sản xuất nước ngoài', 'Nhãn tiếng Trung và bao bì'] },
          { title: 'Kết nối kênh phân phối và đối tác', text: 'Tìm kiếm, sàng lọc nhà nhập khẩu, nhà phân phối, người mua và đối tác thương mại điện tử Trung Quốc; sắp xếp đàm phán.', points: ['Sàng lọc đối tác tiềm năng', 'Xác minh sơ bộ thông tin đối tác', 'Sắp xếp gặp gỡ và hỗ trợ giao tiếp'] },
          { title: 'Hội chợ và khảo sát kinh doanh', text: 'Gợi ý hội chợ phù hợp tại Trung Quốc, hỗ trợ chuẩn bị tham gia, lịch trình và giao tiếp tại chỗ.', points: ['Đề xuất hội chợ', 'Lập lịch trình khảo sát', 'Điều phối phiên dịch và đi cùng'] },
          { title: 'Tư vấn thương hiệu và quảng bá', text: 'Đề xuất cách thể hiện thương hiệu, tài liệu sản phẩm và kênh quảng bá phù hợp với người tiêu dùng và khách hàng doanh nghiệp Trung Quốc.', points: ['Tài liệu thương hiệu tiếng Trung', 'Đề xuất kênh quảng bá', 'Hướng dẫn tham gia sàn thương mại điện tử'] },
          { title: 'Thành lập pháp nhân tại Trung Quốc', text: 'Nếu cần lập văn phòng đại diện hoặc công ty tại Trung Quốc, hỗ trợ tìm hiểu hình thức, quy trình và công tác chuẩn bị.', points: ['So sánh các hình thức pháp nhân', 'Hướng dẫn quy trình thành lập', 'Phối hợp với đơn vị chuyên môn'] },
        ],
      },
      {
        type: 'steps',
        kicker: 'Lộ trình',
        title: 'Lộ trình vào thị trường Trung Quốc',
        items: [
          { title: 'Đánh giá thị trường', text: 'Xác định cơ hội và định vị tại Trung Quốc.' },
          { title: 'Chuẩn bị gia nhập', text: 'Hoàn tất đăng ký, chứng nhận và nhãn mác cần thiết.' },
          { title: 'Kết nối kênh phân phối', text: 'Sàng lọc và đàm phán với đối tác phù hợp.' },
          { title: 'Bán hàng thử nghiệm', text: 'Kiểm chứng với lô nhỏ hoặc một kênh.' },
          { title: 'Mở rộng quy mô', text: 'Tối ưu chiến lược và mở rộng từng bước.' },
        ],
      },
      disclaimer,
      {
        type: 'faq',
        title: 'Câu hỏi thường gặp khi vào thị trường Trung Quốc',
        items: [
          { q: 'Xuất khẩu thực phẩm Việt Nam sang Trung Quốc cần chuẩn bị gì?', a: 'Thông thường cần xác định ngành hàng đã được phép xuất khẩu sang Trung Quốc chưa, doanh nghiệp sản xuất có cần đăng ký với Hải quan Trung Quốc không, cũng như các yêu cầu về kiểm dịch và nhãn tiếng Trung. Mỗi ngành hàng có yêu cầu khác nhau và cần kiểm tra cụ thể.' },
          { q: 'Chưa có khách hàng Trung Quốc thì bắt đầu từ đâu?', a: 'Có thể bắt đầu từ nghiên cứu thị trường để xác định nhóm khách hàng mục tiêu, sau đó tiếp cận đối tác tiềm năng qua hội chợ, kênh ngành hàng, sàn thương mại điện tử và kết nối có định hướng. Chúng tôi có thể hỗ trợ xây dựng kế hoạch kết nối.' },
          { q: 'Có thể tận dụng hiệp định thương mại tự do để giảm thuế không?', a: 'Hàng hóa đáp ứng quy tắc xuất xứ có thể được hưởng thuế suất ưu đãi theo Khu vực Thương mại Tự do ASEAN – Trung Quốc hoặc RCEP, với chứng từ chứng nhận xuất xứ tương ứng. Cần kiểm tra cụ thể cho từng sản phẩm.' },
          { q: 'YATAI có hỗ trợ giao tiếp song ngữ Trung – Việt không?', a: 'Có. Chúng tôi hỗ trợ bằng tiếng Trung, tiếng Việt và tiếng Anh, bao gồm dịch tài liệu, đàm phán kinh doanh và liên lạc hằng ngày.' },
        ],
      },
    ],
    related: ['trade-supply-chain', 'market-expansion', 'resources'],
    cta: { title: 'Đưa sản phẩm của bạn vào thị trường Trung Quốc', text: 'Hãy cho chúng tôi biết sản phẩm và mục tiêu của bạn, chúng tôi sẽ đánh giá cơ hội và hoạch định lộ trình vào Trung Quốc.' },
  },

  /* ------------------------------------------------------------------ */
  'trade-supply-chain': {
    title: 'Thương mại và chuỗi cung ứng',
    metaTitle: 'Thương mại xuyên biên giới và chuỗi cung ứng | Tìm nhà cung cấp, đánh giá nhà máy, logistics — YATAI',
    description:
      'Dịch vụ thương mại xuyên biên giới và chuỗi cung ứng: tư vấn quy trình thương mại Trung – Việt và quốc tế, tìm kiếm và đánh giá nhà cung cấp, kiểm tra nhà máy, phương án logistics, quy tắc xuất xứ và thuế quan.',
    summary: 'Quy trình thương mại, tìm nhà cung cấp và logistics xuyên biên giới.',
    hero: {
      kicker: 'Thương mại xuyên biên giới và chuỗi cung ứng',
      title: 'Xây dựng chuỗi cung ứng xuyên biên giới ổn định, tin cậy và tối ưu chi phí',
      lead: 'Dù nhập hàng từ Trung Quốc, sản xuất tại Việt Nam hay bán ra thị trường toàn cầu, sự ổn định của chuỗi cung ứng và tính chuẩn hóa của quy trình thương mại đều ảnh hưởng trực tiếp đến chi phí và tiến độ giao hàng. YATAI giúp doanh nghiệp tìm nhà cung cấp phù hợp và thiết kế phương án thương mại, logistics hợp lý.',
      points: ['Tư vấn quy trình thương mại Trung – Việt và quốc tế', 'Tìm kiếm, đánh giá nhà cung cấp và kiểm tra nhà máy', 'Phương án vận tải và logistics xuyên biên giới', 'Quy tắc xuất xứ và ưu đãi thuế quan'],
    },
    blocks: [
      {
        type: 'prose',
        kicker: 'Bối cảnh',
        title: 'Đa dạng hóa chuỗi cung ứng tạo ra nhu cầu mới',
        paragraphs: [
          'Những năm gần đây, ngày càng nhiều doanh nghiệp bố trí chuỗi cung ứng tại nhiều nơi như “Trung Quốc + Việt Nam” để phân tán rủi ro, đến gần thị trường hoặc giảm chi phí. Điều này đặt ra thách thức quản lý mới: tìm nhà cung cấp đáng tin cậy ở quốc gia mới, kiểm soát chất lượng và thời gian giao hàng, thiết kế quy trình vận tải và thông quan xuyên biên giới.',
          'YATAI lấy thương mại xuyên biên giới Trung – Việt làm trọng tâm, đồng thời hỗ trợ mua hàng và bán hàng ra thị trường toàn cầu, giúp doanh nghiệp cân bằng giữa hiệu quả, chi phí và rủi ro.',
        ],
        highlight: {
          title: 'Các phương thức vận tải chính',
          items: ['Đường biển: phù hợp hàng khối lượng lớn, cự ly xa', 'Đường bộ: qua cửa khẩu Trung – Việt, thời gian linh hoạt', 'Đường sắt: tàu liên vận Trung – Việt và vận tải đa phương thức', 'Đường hàng không: phù hợp hàng giá trị cao, cần gấp'],
        },
      },
      {
        type: 'cards',
        kicker: 'Nội dung dịch vụ',
        title: 'Dịch vụ thương mại và chuỗi cung ứng',
        columns: 3,
        items: [
          { title: 'Tư vấn quy trình thương mại', text: 'Rà soát quy trình xuất nhập khẩu, điều khoản hợp đồng, Incoterms, phương thức thanh toán và chứng từ, giảm rủi ro giao dịch.', points: ['Hợp đồng và Incoterms', 'Phương thức thanh toán và rủi ro', 'Danh mục chứng từ xuất nhập khẩu'] },
          { title: 'Tìm kiếm và đánh giá nhà cung cấp', text: 'Tìm và sàng lọc nhà cung cấp tại Trung Quốc, Việt Nam và các nước khác theo quy cách, năng lực và yêu cầu chất lượng.', points: ['Danh sách nhà cung cấp', 'Xác minh sơ bộ tư cách pháp lý', 'So sánh báo giá và mẫu'] },
          { title: 'Kiểm tra nhà máy và theo dõi chất lượng', text: 'Điều phối đánh giá nhà máy, theo dõi sản xuất và kiểm tra trước khi giao hàng, giúp kiểm soát chất lượng và tiến độ.', points: ['Sắp xếp đánh giá nhà máy', 'Theo dõi tiến độ sản xuất', 'Điều phối kiểm tra trước giao hàng'] },
          { title: 'Phương án logistics xuyên biên giới', text: 'So sánh đường biển, đường bộ, đường sắt và hàng không theo thời gian và chi phí; kết nối đơn vị logistics.', points: ['So sánh phương thức vận tải', 'Kết nối đơn vị logistics', 'Kết nối quy trình thông quan'] },
          { title: 'Xuất xứ và thuế quan', text: 'Giúp doanh nghiệp hiểu quy tắc xuất xứ và ưu đãi từ hiệp định thương mại tự do để hoạch định nguồn hàng và phân loại sản phẩm.', points: ['RCEP và ACFTA (ASEAN – Trung Quốc)', 'Hướng dẫn chứng nhận xuất xứ', 'Ước tính chi phí thuế'] },
          { title: 'Tối ưu chuỗi cung ứng', text: 'Rà soát cấu trúc chuỗi cung ứng hiện tại, nhận diện khâu chi phí và rủi ro, đề xuất phương án đa dạng hóa và tối ưu.', points: ['Rà soát hiện trạng chuỗi cung ứng', 'Nhận diện điểm rủi ro', 'Đề xuất bố trí đa quốc gia'] },
        ],
      },
      {
        type: 'steps',
        kicker: 'Quy trình hợp tác',
        title: 'Các bước triển khai dự án chuỗi cung ứng',
        items: [
          { title: 'Xác nhận nhu cầu', text: 'Sản phẩm, số lượng, tiêu chuẩn chất lượng và yêu cầu giao hàng.' },
          { title: 'Tìm và sàng lọc', text: 'Tìm nhà cung cấp tiềm năng và so sánh sơ bộ.' },
          { title: 'Xác minh', text: 'Duyệt mẫu, đánh giá nhà máy và đàm phán điều khoản.' },
          { title: 'Thực hiện đơn hàng', text: 'Theo dõi sản xuất, kiểm tra, vận chuyển và thông quan.' },
        ],
      },
      disclaimer,
      {
        type: 'faq',
        title: 'Câu hỏi thường gặp về thương mại và chuỗi cung ứng',
        items: [
          { q: 'YATAI có phải là công ty thương mại hưởng chênh lệch giá không?', a: 'Không. YATAI là đơn vị tư vấn và cung cấp dịch vụ, thu phí dịch vụ theo thỏa thuận, giúp doanh nghiệp hợp tác trực tiếp với nhà cung cấp và đơn vị logistics.' },
          { q: 'Làm thế nào để đánh giá nhà cung cấp có đáng tin cậy?', a: 'Có thể đánh giá tổng hợp qua tư cách pháp lý, năng lực sản xuất, hệ thống quản lý chất lượng, kinh nghiệm xuất khẩu, chất lượng mẫu và khảo sát thực tế. Chúng tôi hỗ trợ sắp xếp xác minh và đánh giá nhà máy.' },
          { q: 'Vận chuyển giữa Trung Quốc và Việt Nam nên chọn đường bộ hay đường biển?', a: 'Tùy loại hàng, số lượng, điểm đi – điểm đến và yêu cầu thời gian. Đường bộ linh hoạt về thời gian, đường biển phù hợp hàng số lượng lớn, đường sắt cân bằng chi phí và thời gian trên một số tuyến; cần tính toán so sánh cụ thể.' },
        ],
      },
    ],
    related: ['china-to-vietnam', 'vietnam-to-china', 'consulting'],
    cta: { title: 'Tối ưu thương mại và chuỗi cung ứng xuyên biên giới', text: 'Hãy cho chúng tôi biết sản phẩm và nhu cầu mua hàng hoặc bán hàng của bạn, chúng tôi sẽ thiết kế phương án chuỗi cung ứng phù hợp.' },
  },

  /* ------------------------------------------------------------------ */
  'market-expansion': {
    title: 'Mở rộng thị trường',
    metaTitle: 'Nghiên cứu và mở rộng thị trường quốc tế | Chiến lược gia nhập và phát triển kênh — YATAI',
    description:
      'Dịch vụ nghiên cứu và mở rộng thị trường quốc tế: nghiên cứu thị trường mục tiêu, phân tích đối thủ, khảo sát khách hàng và kênh phân phối, chiến lược gia nhập, phát triển nhà phân phối và kết nối kinh doanh tại Việt Nam, Trung Quốc, ASEAN và toàn cầu.',
    summary: 'Nghiên cứu thị trường, chiến lược gia nhập và phát triển kênh.',
    hero: {
      kicker: 'Nghiên cứu và mở rộng thị trường quốc tế',
      title: 'Mỗi bước mở rộng quốc tế đều cần nền tảng nghiên cứu vững chắc',
      lead: 'Rủi ro khi vào thị trường mới thường đến từ việc đánh giá sai thị trường. YATAI giúp doanh nghiệp hiểu nhu cầu, cạnh tranh và kênh phân phối thông qua nghiên cứu có hệ thống, từ đó xây dựng kế hoạch gia nhập và mở rộng khả thi — tập trung vào Việt Nam, Trung Quốc và ASEAN, đồng thời hỗ trợ nghiên cứu thị trường toàn cầu.',
      points: ['Nghiên cứu thị trường và ngành mục tiêu', 'Phân tích đối thủ và giá', 'Khảo sát khách hàng và kênh phân phối', 'Chiến lược gia nhập và phát triển kênh'],
    },
    blocks: [
      {
        type: 'cards',
        kicker: 'Nghiên cứu thị trường',
        title: 'Dịch vụ nghiên cứu thị trường quốc tế',
        intro: 'Tùy nhu cầu ra quyết định, nghiên cứu có thể là khảo sát nhanh hoặc nghiên cứu chuyên sâu.',
        columns: 4,
        items: [
          { title: 'Tổng quan thị trường', text: 'Quy mô, xu hướng tăng trưởng, môi trường chính sách và cấu trúc ngành.' },
          { title: 'Phân tích cạnh tranh', text: 'Đối thủ chính, sản phẩm và giá, kênh phân phối và cách tiếp thị.' },
          { title: 'Khảo sát khách hàng', text: 'Chân dung khách hàng mục tiêu, thói quen mua hàng và vấn đề cần giải quyết.' },
          { title: 'Khảo sát kênh phân phối', text: 'Cấu trúc phân phối, kênh bán lẻ và thương mại điện tử, trung gian chủ chốt.' },
        ],
      },
      {
        type: 'cards',
        kicker: 'Mở rộng thị trường',
        title: 'Hỗ trợ mở rộng từ chiến lược đến triển khai',
        columns: 3,
        items: [
          { title: 'Chiến lược gia nhập thị trường', text: 'Xác định phân khúc mục tiêu, định vị sản phẩm, chiến lược giá và cách thức gia nhập, đặt mục tiêu theo giai đoạn.', points: ['Chọn phân khúc thị trường', 'Đề xuất định vị và giá', 'Cách thức và nhịp độ gia nhập'] },
          { title: 'Phát triển kênh phân phối', text: 'Tìm kiếm, sàng lọc nhà phân phối, đại lý, nhà bán buôn và đối tác bán lẻ, hỗ trợ xây dựng kênh bán hàng.', points: ['Danh sách kênh tiềm năng', 'Đề xuất điều kiện hợp tác', 'Sắp xếp đàm phán'] },
          { title: 'Kết nối và khảo sát thị trường', text: 'Sắp xếp gặp gỡ khách hàng, đối tác tiềm năng; tổ chức khảo sát thị trường và giao lưu ngành.', points: ['Sắp xếp gặp gỡ kinh doanh', 'Lịch trình khảo sát thị trường', 'Hỗ trợ ba ngôn ngữ'] },
          { title: 'Hỗ trợ tham gia hội chợ', text: 'Gợi ý hội chợ chuyên ngành tại thị trường mục tiêu, hỗ trợ chuẩn bị và theo dõi sau hội chợ.', points: ['Chọn hội chợ', 'Chuẩn bị tài liệu', 'Theo dõi khách hàng sau hội chợ'] },
          { title: 'Tư vấn tiếp thị bản địa hóa', text: 'Giúp điều chỉnh cách thể hiện thương hiệu, tài liệu sản phẩm và cách quảng bá cho phù hợp khách hàng địa phương.', points: ['Tài liệu đa ngôn ngữ', 'Đề xuất kênh quảng bá', 'Định hướng tiếp thị số'] },
          { title: 'Đánh giá hiệu quả', text: 'Theo dõi phản hồi thị trường và số liệu bán hàng, đánh giá hiệu quả và điều chỉnh chiến lược.', points: ['Tổng kết theo giai đoạn', 'Nhận diện vấn đề và cơ hội', 'Đề xuất điều chỉnh chiến lược'] },
        ],
      },
      {
        type: 'checklist',
        kicker: 'Thị trường trọng điểm',
        title: 'Các thị trường chúng tôi tập trung',
        groups: [
          { title: 'Thị trường Việt Nam', items: ['Sản xuất và công nghiệp hỗ trợ', 'Hàng tiêu dùng và bán lẻ', 'Nông nghiệp và thực phẩm', 'Vật liệu xây dựng và ngành liên quan hạ tầng'] },
          { title: 'Thị trường Trung Quốc', items: ['Nhập khẩu thực phẩm và nông sản', 'Hàng tiêu dùng và thương mại điện tử xuyên biên giới', 'Mua nguyên liệu và thiết bị công nghiệp', 'Khác biệt thị trường và kênh theo vùng'] },
          { title: 'ASEAN và toàn cầu', items: ['Lấy Việt Nam làm điểm tựa mở rộng ASEAN', 'Đánh giá gia nhập thị trường châu Á', 'Hoạch định xuất khẩu sang châu Âu, Bắc Mỹ', 'So sánh và xếp hạng ưu tiên nhiều thị trường'] },
        ],
      },
      {
        type: 'steps',
        kicker: 'Quy trình',
        title: 'Cách triển khai nghiên cứu và mở rộng thị trường',
        items: [
          { title: 'Xác định vấn đề', text: 'Mục tiêu nghiên cứu và câu hỏi then chốt.' },
          { title: 'Thực hiện nghiên cứu', text: 'Kết hợp tài liệu, phỏng vấn và khảo sát thực địa.' },
          { title: 'Xây dựng chiến lược', text: 'Kết luận và chiến lược gia nhập, mở rộng.' },
          { title: 'Triển khai mở rộng', text: 'Phát triển kênh, kết nối và theo dõi hiệu quả.' },
        ],
      },
      {
        type: 'faq',
        title: 'Câu hỏi thường gặp về nghiên cứu và mở rộng thị trường',
        items: [
          { q: 'Nghiên cứu thị trường sử dụng nguồn thông tin nào?', a: 'Thường kết hợp số liệu công khai và báo cáo ngành, thông tin từ cơ quan nhà nước và hiệp hội, phỏng vấn doanh nghiệp và kênh phân phối, cùng khảo sát thực địa khi cần. Báo cáo sẽ nêu rõ nguồn thông tin và giới hạn.' },
          { q: 'Có thể chỉ làm nghiên cứu mà không triển khai mở rộng không?', a: 'Có. Nghiên cứu và mở rộng có thể thực hiện riêng; doanh nghiệp tự quyết định bước tiếp theo dựa trên kết luận nghiên cứu.' },
          { q: 'YATAI có cam kết tìm được khách hàng hoặc nhà phân phối không?', a: 'Chúng tôi nỗ lực tìm kiếm và kết nối đối tác phù hợp, nhưng việc hợp tác thành công còn phụ thuộc vào năng lực cạnh tranh của sản phẩm và điều kiện thương mại của hai bên. Chúng tôi không đưa ra cam kết thiếu thực tế.' },
        ],
      },
    ],
    related: ['consulting', 'vietnam-to-china', 'china-to-vietnam'],
    cta: { title: 'Sẵn sàng mở rộng sang thị trường mới?', text: 'Hãy cho chúng tôi biết sản phẩm và thị trường mục tiêu, chúng tôi sẽ thiết kế phương án nghiên cứu và mở rộng phù hợp.' },
  },

  /* ------------------------------------------------------------------ */
  resources: {
    title: 'Tài nguyên kinh doanh',
    metaTitle: 'Tài nguyên kinh doanh và đối tác | Kết nối dịch vụ xuyên biên giới — YATAI',
    description:
      'Tài nguyên kinh doanh và đối tác của YATAI: kết nối đơn vị dịch vụ xuyên biên giới, chương trình đối tác, kênh thông tin chính thức của Trung Quốc và Việt Nam, danh mục chuẩn bị cho kinh doanh xuyên biên giới.',
    summary: 'Kết nối dịch vụ, chương trình đối tác và thông tin hữu ích.',
    hero: {
      kicker: 'Tài nguyên kinh doanh và đối tác',
      title: 'Kết nối nguồn lực tin cậy, kinh doanh xuyên biên giới hiệu quả hơn',
      lead: 'Hoạt động xuyên biên giới cần nhiều nguồn lực chuyên môn như pháp lý, thuế, logistics, khu công nghiệp, nhân sự. YATAI hỗ trợ doanh nghiệp kết nối với đơn vị dịch vụ phù hợp, đồng thời chào đón các tổ chức chuyên môn hợp tác cùng chúng tôi.',
      points: ['Kết nối dịch vụ chuyên môn', 'Chương trình đối tác', 'Kênh thông tin chính thức Trung – Việt', 'Danh mục chuẩn bị xuyên biên giới'],
    },
    blocks: [
      {
        type: 'cards',
        kicker: 'Kết nối nguồn lực',
        title: 'Các loại nguồn lực chúng tôi hỗ trợ kết nối',
        intro: 'Tùy nhu cầu dự án, chúng tôi hỗ trợ doanh nghiệp tìm kiếm, so sánh và kết nối các loại đơn vị dịch vụ sau. Doanh nghiệp tự lựa chọn và ký hợp đồng với đơn vị cung cấp.',
        columns: 4,
        items: [
          { title: 'Dịch vụ pháp lý', text: 'Thành lập công ty, hợp đồng, lao động, sở hữu trí tuệ.' },
          { title: 'Kế toán và thuế', text: 'Kế toán, khai thuế, kiểm toán và tuân thủ.' },
          { title: 'Logistics và thông quan', text: 'Vận tải quốc tế, vận tải đường bộ xuyên biên giới, kho bãi và khai báo hải quan.' },
          { title: 'Khu công nghiệp và nhà xưởng', text: 'Khu công nghiệp, nhà xưởng xây sẵn, kho và văn phòng.' },
          { title: 'Nhân sự', text: 'Tuyển dụng, cung ứng lao động, tiền lương và dịch vụ nhân sự thuê ngoài.' },
          { title: 'Kiểm định và chứng nhận', text: 'Đánh giá nhà máy, kiểm tra sản phẩm, thử nghiệm và tổ chức chứng nhận.' },
          { title: 'Biên dịch và bản địa hóa', text: 'Biên phiên dịch kinh doanh Trung – Việt – Anh, bản địa hóa tài liệu.' },
          { title: 'Tiếp thị và hội chợ', text: 'Dịch vụ hội chợ, thiết kế thương hiệu và tiếp thị số.' },
        ],
      },
      {
        type: 'prose',
        kicker: 'Chương trình đối tác',
        title: 'Trân trọng mời các tổ chức chuyên môn trở thành đối tác',
        paragraphs: [
          'YATAI chào đón các tổ chức cung cấp dịch vụ chuyên môn tại Trung Quốc, Việt Nam và các thị trường khác hợp tác cùng chúng tôi, bao gồm công ty luật, công ty kế toán, doanh nghiệp logistics, khu công nghiệp, đơn vị nhân sự, tổ chức kiểm định – chứng nhận, đơn vị biên dịch và tiếp thị.',
          'Chúng tôi coi trọng năng lực chuyên môn, chất lượng dịch vụ và uy tín của đối tác. Thông qua hợp tác, chúng tôi mong muốn mang đến cho khách hàng dịch vụ xuyên biên giới đầy đủ và đáng tin cậy hơn, đồng thời tạo thêm cơ hội kinh doanh cho đối tác.',
        ],
        highlight: {
          title: 'Hình thức hợp tác',
          items: ['Phối hợp phục vụ dự án khách hàng', 'Hợp tác bổ trợ chuyên môn', 'Cùng tổ chức sự kiện giao lưu, giới thiệu', 'Chia sẻ thông tin ngành và nguồn lực'],
        },
      },
      {
        type: 'links',
        kicker: 'Kênh thông tin chính thức',
        title: 'Các trang thông tin chính thức thường dùng',
        intro: 'Một số trang web chính thức của Trung Quốc và Việt Nam giúp doanh nghiệp tra cứu chính sách và thủ tục (liên kết bên ngoài, nội dung do từng trang chịu trách nhiệm).',
        items: [
          { title: 'Bộ Thương mại Trung Quốc', text: 'Chính sách và thông tin về ngoại thương, hợp tác đầu tư ra nước ngoài.', href: 'https://www.mofcom.gov.cn/', label: 'mofcom.gov.cn' },
          { title: 'Tổng cục Hải quan Trung Quốc', text: 'Thông tin về quản lý xuất nhập khẩu, thông quan và kiểm dịch.', href: 'http://www.customs.gov.cn/', label: 'customs.gov.cn' },
          { title: 'Cổng thông tin quốc gia về đăng ký doanh nghiệp', text: 'Tra cứu thông tin và thực hiện đăng ký doanh nghiệp trực tuyến tại Việt Nam.', href: 'https://dangkykinhdoanh.gov.vn/', label: 'dangkykinhdoanh.gov.vn' },
          { title: 'Hải quan Việt Nam', text: 'Thông tin về xuất nhập khẩu và thủ tục hải quan tại Việt Nam.', href: 'https://www.customs.gov.vn/', label: 'customs.gov.vn' },
        ],
      },
      {
        type: 'checklist',
        kicker: 'Danh mục hữu ích',
        title: 'Danh mục chuẩn bị cho kinh doanh xuyên biên giới',
        intro: 'Trước khi khởi động dự án xuyên biên giới, hãy đối chiếu các câu hỏi sau để kiểm tra mức độ chuẩn bị:',
        groups: [
          { title: 'Chiến lược và thị trường', items: ['Xác định rõ mục đích vào thị trường mục tiêu', 'Hiểu khách hàng và tình hình cạnh tranh', 'Đánh giá vốn đầu tư và lợi nhuận kỳ vọng', 'Đặt mục tiêu theo giai đoạn và phương án rút lui'] },
          { title: 'Tuân thủ và vận hành', items: ['Kiểm tra điều kiện ngành và giấy phép', 'Nắm quy định thuế, ngoại hối và lao động', 'Xác định đội ngũ địa phương và cách quản lý', 'Chuẩn bị hợp đồng, tài liệu đa ngôn ngữ'] },
          { title: 'Đối tác và nguồn lực', items: ['Xác minh bối cảnh và uy tín đối tác', 'So sánh phương án của nhiều đơn vị', 'Thống nhất trách nhiệm và tiêu chuẩn bàn giao', 'Thiết lập cơ chế liên lạc ổn định'] },
        ],
      },
    ],
    related: ['cross-border', 'news', 'contact'],
    cta: { title: 'Cần kết nối dịch vụ xuyên biên giới hoặc muốn trở thành đối tác?', text: 'Hãy liên hệ và cho chúng tôi biết nhu cầu hoặc ý định hợp tác, chúng tôi sẽ phản hồi sớm nhất.' },
  },

  /* ------------------------------------------------------------------ */
  news: {
    title: 'Tin tức',
    metaTitle: 'Tin tức và góc nhìn | Kiến thức kinh doanh xuyên biên giới và tin YATAI',
    description:
      'Tin tức YATAI: góc nhìn thực tiễn về đầu tư, thương mại và mở rộng thị trường Trung – Việt, cùng tin hoạt động của công ty, giúp doanh nghiệp nắm bắt kiến thức kinh doanh xuyên biên giới.',
    summary: 'Góc nhìn thực tiễn và tin hoạt động công ty.',
    hero: {
      kicker: 'Tin tức',
      title: 'Góc nhìn kinh doanh xuyên biên giới và tin tức YATAI',
      lead: 'Chúng tôi tổng hợp những vấn đề thường gặp và kiến thức thực tiễn trong kinh doanh Trung – Việt và quốc tế, giúp doanh nghiệp hiểu thị trường và hoạch định tốt hơn. Tin hoạt động của công ty cũng sẽ được đăng tại đây.',
    },
    blocks: [
      {
        type: 'articles',
        kicker: 'Góc nhìn kinh doanh',
        title: 'Kiến thức thực tiễn về kinh doanh xuyên biên giới',
        intro: 'Các bài viết dưới đây là kiến thức chung, không phải ý kiến tư vấn pháp lý, thuế hay đầu tư.',
        items: [
          {
            category: 'Đầu tư vào Việt Nam',
            title: 'Năm câu hỏi doanh nghiệp Trung Quốc cần trả lời trước khi thành lập công ty tại Việt Nam',
            summary: 'Hình thức đầu tư, điều kiện ngành, địa điểm, nguồn vốn và nhân sự là năm yếu tố quyết định dự án có triển khai thuận lợi hay không.',
            body: [
              'Thứ nhất, chọn hình thức đầu tư nào. Doanh nghiệp 100% vốn nước ngoài, liên doanh, mua lại – góp vốn hay lập văn phòng đại diện đều có tình huống phù hợp riêng. Sở hữu toàn bộ giúp chủ động kiểm soát; liên doanh tận dụng nguồn lực của đối tác địa phương; văn phòng đại diện phù hợp nghiên cứu ban đầu nhưng không được trực tiếp kinh doanh.',
              'Thứ hai, ngành nghề có hạn chế gia nhập không. Một số ngành thuộc diện kinh doanh có điều kiện, có yêu cầu về tỷ lệ sở hữu nước ngoài, vốn hoặc năng lực, cần kiểm tra trước khi đầu tư.',
              'Thứ ba, chọn địa điểm thế nào. Miền Bắc gần Trung Quốc, thuận tiện logistics đường bộ; miền Nam kinh tế sôi động, điều kiện cảng biển và thị trường tiêu dùng tốt. Cần cân nhắc chuỗi cung ứng, khách hàng và lao động, kết hợp khảo sát thực tế.',
              'Thứ tư, sắp xếp vốn ra sao. Cần hoạch định vốn điều lệ, thời hạn góp vốn, tài khoản ngoại tệ và dòng tiền, đồng thời dự phòng vốn lưu động trước và sau khi đi vào hoạt động.',
              'Thứ năm, ai sẽ quản lý. Cách bố trí nhân sự biệt phái và đội ngũ địa phương, cũng như cách họ giao tiếp, ảnh hưởng trực tiếp đến hiệu quả vận hành.',
            ],
          },
          {
            category: 'Thị trường Trung Quốc',
            title: 'Đưa sản phẩm Việt Nam vào Trung Quốc: chuẩn bị từ điều kiện gia nhập đến kênh phân phối',
            summary: 'Trước khi vào thị trường Trung Quốc, cần chuẩn bị sớm về điều kiện gia nhập, nhãn tiếng Trung, lựa chọn kênh và chiến lược giá.',
            body: [
              'Về điều kiện gia nhập: với thực phẩm, nông sản, cần xác định ngành hàng đã được phép xuất khẩu sang Trung Quốc chưa, doanh nghiệp sản xuất có cần đăng ký với Hải quan Trung Quốc không, cùng các yêu cầu kiểm dịch và nhãn tiếng Trung.',
              'Về kênh phân phối: xuất khẩu chính ngạch qua nhà nhập khẩu và nhà phân phối giúp tiếp cận kênh truyền thống; thương mại điện tử xuyên biên giới phù hợp để thử nghiệm thị trường; hội chợ chuyên ngành là cách hiệu quả để gặp người mua.',
              'Về giá: cần tính đến thuế, logistics, chi phí kênh phân phối và quảng bá để sản phẩm vẫn cạnh tranh khi đến tay người tiêu dùng.',
              'Nên bắt đầu thử nghiệm ở một khu vực hoặc một kênh trọng điểm, kiểm chứng sản phẩm và giá rồi mới mở rộng từng bước.',
            ],
          },
          {
            category: 'Thương mại và chuỗi cung ứng',
            title: 'Tận dụng RCEP và Khu vực Thương mại Tự do ASEAN – Trung Quốc để giảm chi phí thương mại',
            summary: 'Hàng hóa đáp ứng quy tắc xuất xứ có thể hưởng thuế suất ưu đãi, nhưng cần hoạch định trước nguồn nguyên liệu và chứng từ.',
            body: [
              'Trung Quốc và Việt Nam đều là thành viên của Khu vực Thương mại Tự do ASEAN – Trung Quốc và Hiệp định Đối tác Kinh tế Toàn diện Khu vực (RCEP). Hàng hóa đáp ứng quy tắc xuất xứ tương ứng có thể đề nghị áp dụng thuế suất ưu đãi theo hiệp định.',
              'Việc được hưởng ưu đãi phụ thuộc vào xác định xuất xứ, ví dụ hàng hóa có xuất xứ thuần túy, hoặc đáp ứng tiêu chí hàm lượng giá trị khu vực, chuyển đổi mã số hàng hóa.',
              'Doanh nghiệp cần phân loại hàng hóa chính xác, lưu giữ hồ sơ nguồn gốc nguyên liệu và làm chứng từ chứng nhận xuất xứ theo yêu cầu. Quy tắc và thuế suất giữa các hiệp định có thể khác nhau, nên so sánh để chọn phương án có lợi hơn.',
            ],
          },
          {
            category: 'Giao tiếp xuyên biên giới',
            title: 'Vì sao cách giao tiếp lại quan trọng trong hợp tác kinh doanh Trung – Việt',
            summary: 'Ngoài ngôn ngữ, khác biệt về tập quán kinh doanh, cách ra quyết định và nhịp độ trao đổi thường ảnh hưởng đến hiệu quả hợp tác.',
            body: [
              'Nhiều hiểu lầm trong hợp tác xuyên biên giới không đến từ lỗi dịch thuật mà từ cách hiểu khác nhau về tập quán kinh doanh, chẳng hạn ý nghĩa của “đã xác nhận”, “đồng ý về nguyên tắc”, độ dài quy trình ra quyết định, hay mức độ coi trọng thỏa thuận bằng văn bản so với lời nói.',
              'Nên thống nhất cơ chế giao tiếp ngay từ đầu: xác nhận bằng văn bản các nội dung quan trọng, hợp đồng song ngữ, chỉ định người liên lạc cố định và rà soát tiến độ định kỳ.',
              'Có người hỗ trợ am hiểu ngôn ngữ và văn hóa của cả hai bên sẽ giúp giảm đáng kể hiểu lầm và nâng cao hiệu quả hợp tác.',
            ],
          },
        ],
      },
      {
        type: 'cards',
        kicker: 'Tin hoạt động',
        title: 'Tin tức YATAI',
        intro: 'Tin tức, sự kiện và cập nhật dịch vụ của YATAI sẽ được đăng tại đây.',
        columns: 2,
        items: [
          { title: 'Ra mắt website chính thức', text: 'Website chính thức của YATAI International Business Consulting được phát hành bằng tiếng Trung, tiếng Anh và tiếng Việt, giới thiệu đầy đủ dịch vụ và thông tin liên hệ.' },
          { title: 'Sắp có thêm tin tức', text: 'Các sự kiện, buổi giao lưu và cập nhật dịch vụ sẽ tiếp tục được đăng tại đây. Để nhận thông tin mới nhất, vui lòng liên hệ với chúng tôi.' },
        ],
      },
    ],
    related: ['resources', 'china-to-vietnam', 'vietnam-to-china'],
    cta: { title: 'Bạn có câu hỏi cụ thể?', text: 'Bài viết chỉ cung cấp thông tin chung. Hãy chia sẻ tình hình cụ thể, chúng tôi sẽ đưa ra đề xuất phù hợp cho bạn.' },
  },

  /* ------------------------------------------------------------------ */
  contact: {
    title: 'Liên hệ',
    metaTitle: 'Liên hệ YATAI | Tư vấn kinh doanh và hợp tác',
    description:
      'Liên hệ YATAI International Business Consulting: gửi yêu cầu tư vấn về đầu tư xuyên biên giới, gia nhập thị trường, thương mại và chuỗi cung ứng hoặc hợp tác. Chúng tôi trao đổi bằng tiếng Trung, tiếng Anh và tiếng Việt.',
    summary: 'Biểu mẫu tư vấn và hợp tác kinh doanh.',
    hero: {
      kicker: 'Hợp tác kinh doanh và liên hệ',
      title: 'Hãy cho chúng tôi biết nhu cầu của bạn để bắt đầu hợp tác xuyên biên giới',
      lead: 'Dù bạn là doanh nghiệp Trung Quốc dự định đầu tư vào Việt Nam, doanh nghiệp Việt Nam muốn vào thị trường Trung Quốc hay doanh nghiệp quốc tế cần hỗ trợ tại châu Á, vui lòng điền biểu mẫu dưới đây. Chúng tôi sẽ trao đổi với bạn bằng ngôn ngữ bạn quen dùng.',
    },
    blocks: [
      { type: 'contact' },
      {
        type: 'cards',
        kicker: 'Hình thức hợp tác',
        title: 'Chúng tôi chào đón các hình thức hợp tác sau',
        columns: 3,
        items: [
          { title: 'Doanh nghiệp cần tư vấn', text: 'Nhu cầu tư vấn và dịch vụ về đầu tư xuyên biên giới, thành lập công ty, gia nhập thị trường, thương mại, chuỗi cung ứng và quản trị vận hành.' },
          { title: 'Hợp tác với tổ chức chuyên môn', text: 'Công ty luật, công ty kế toán, logistics, khu công nghiệp, nhân sự, chứng nhận và các tổ chức dịch vụ chuyên môn khác.' },
          { title: 'Giao lưu và sự kiện', text: 'Giao lưu ngành, đoàn khảo sát kinh doanh, sự kiện xúc tiến và hợp tác truyền thông.' },
        ],
      },
    ],
    related: ['about', 'cross-border', 'resources'],
    cta: { title: 'Rất mong được trao đổi cùng bạn', text: 'Nếu muốn tìm hiểu thêm trước, bạn có thể xem phần giới thiệu dịch vụ của chúng tôi.' },
  },
};
