(window.EXAM_SETS = window.EXAM_SETS || []).push({
  id: "A",
  title: { en: "Sample Exam A", vi: "Đề mẫu A" },
  version: "1.7",
  official: true,
  questions: [
    {
      id: "A-1", num: "1", ch: 1, lo: "FL-1.1.1", k: "K1", pick: 1,
      q: { en: "Which of the following statements describe a valid test objective?",
           vi: "Phát biểu nào sau đây mô tả một mục tiêu kiểm thử (test objective) hợp lệ?" },
      figure: null,
      options: [
        { key: "a", en: "To prove that there are no unfixed defects in the system under test", vi: "Chứng minh rằng không còn defect nào chưa được sửa trong hệ thống được kiểm thử" },
        { key: "b", en: "To prove that there will be no failures after the implementation of the system into production", vi: "Chứng minh rằng sẽ không có lỗi vận hành (failure) nào sau khi triển khai hệ thống lên môi trường production" },
        { key: "c", en: "To reduce the risk level of the test object and to build confidence in the quality level", vi: "Giảm mức độ rủi ro của đối tượng kiểm thử và tạo dựng niềm tin vào mức chất lượng" },
        { key: "d", en: "To verify that there are no untested combinations of inputs", vi: "Xác minh rằng không còn tổ hợp đầu vào nào chưa được kiểm thử" }
      ],
      answer: ["c"],
      explain: {
        en: "a) Is not correct. It is impossible to prove that there are no defects anymore in the system under test. See testing principle 1<br>b) Is not correct. See testing principle 7<br>c) Is correct. Testing finds defects and failures which reduces the level of risk and at the same time gives more confidence in the quality level of the test object<br>d) Is not correct. It is impossible to test all combinations of inputs (see testing principle 2)",
        vi: "a) Không đúng. Không thể chứng minh rằng hệ thống được kiểm thử không còn defect nào. Xem nguyên tắc kiểm thử 1<br>b) Không đúng. Xem nguyên tắc kiểm thử 7<br>c) Đúng. Kiểm thử tìm ra defect và failure, nhờ đó giảm mức rủi ro, đồng thời tăng niềm tin vào mức chất lượng của đối tượng kiểm thử<br>d) Không đúng. Không thể kiểm thử mọi tổ hợp đầu vào (xem nguyên tắc kiểm thử 2)"
      },
      tip: "Mọi phương án có chữ “chứng minh không còn lỗi” hay “không có failure” đều sai vì vi phạm nguyên tắc “kiểm thử cho thấy sự hiện diện của defect, không chứng minh sự vắng mặt”. Trên dự án, hãy báo cáo kết quả theo hướng rủi ro còn lại và mức độ tin cậy, đừng hứa “sạch lỗi”."
    },
    {
      id: "A-2", num: "2", ch: 1, lo: "FL-1.2.1", k: "K2", pick: 1,
      q: { en: "Which of the following options shows an example of test activities that contribute to success?",
           vi: "Phương án nào sau đây là ví dụ về các hoạt động kiểm thử góp phần vào thành công (của dự án)?" },
      figure: null,
      options: [
        { key: "a", en: "Having testers involved during various software development lifecycle (SDLC) activities will help to detect defects in work products", vi: "Việc tester tham gia vào nhiều hoạt động khác nhau của vòng đời phát triển phần mềm (SDLC) sẽ giúp phát hiện defect trong các sản phẩm công việc (work product)" },
        { key: "b", en: "Testers try not to disturb the developers while coding, so that the developers write better code", vi: "Tester cố gắng không làm phiền developer khi họ đang code, để developer viết code tốt hơn" },
        { key: "c", en: "Testers collaborating with end users help to improve the quality of defect reports during component integration and system testing", vi: "Tester cộng tác với người dùng cuối giúp nâng cao chất lượng báo cáo defect trong kiểm thử tích hợp thành phần và kiểm thử hệ thống" },
        { key: "d", en: "Certified testers will design much better test cases than non-certified testers", vi: "Tester có chứng chỉ sẽ thiết kế test case tốt hơn nhiều so với tester không có chứng chỉ" }
      ],
      answer: ["a"],
      explain: {
        en: "a) Is correct. It is important that testers are involved from the beginning of the software development lifecycle (SDLC). It will increase understanding of design decisions and will detect defects early.<br>b) Is not correct. Both developers and testers will have more understanding of each other's work products and how to test the code<br>c) Is not correct. End users will not help the testers in increasing the quality of defect reports; also, users usually do not participate in low-level testing levels like integration testing<br>d) Is not correct. Being certified does not automatically mean that the tester will be better in test design",
        vi: "a) Đúng. Điều quan trọng là tester được tham gia ngay từ đầu vòng đời phát triển phần mềm (SDLC). Việc này giúp hiểu rõ hơn các quyết định thiết kế và phát hiện defect sớm.<br>b) Không đúng. (Khi làm việc cùng nhau) cả developer và tester sẽ hiểu rõ hơn sản phẩm công việc của nhau và cách kiểm thử code<br>c) Không đúng. Người dùng cuối không giúp tester nâng cao chất lượng báo cáo defect; hơn nữa, người dùng thường không tham gia các cấp kiểm thử thấp như kiểm thử tích hợp<br>d) Không đúng. Có chứng chỉ không tự động có nghĩa là tester sẽ thiết kế test tốt hơn"
      },
      tip: "Tham gia sớm (review yêu cầu, ngồi cùng buổi refinement) là cách tester tạo giá trị rõ nhất. Trên dự án thật, một câu hỏi đúng lúc trong buổi làm rõ yêu cầu rẻ hơn rất nhiều so với một bug phát hiện ở system test."
    },
    {
      id: "A-3", num: "3", ch: 1, lo: "FL-1.3.1", k: "K2", pick: 1,
      q: { en: "You have been assigned as a tester to a team producing a new system incrementally. You have noticed that no changes have been made to the existing regression test cases for several iterations and no new regression defects were identified. Your manager is happy, but you are not. Which testing principle explains your skepticism?",
           vi: "Bạn được phân công làm tester trong một nhóm đang phát triển hệ thống mới theo kiểu tăng dần (incremental). Bạn nhận thấy bộ test case hồi quy hiện có không hề được thay đổi trong nhiều vòng lặp (iteration) và không phát hiện thêm defect hồi quy mới nào. Quản lý của bạn thì hài lòng, nhưng bạn thì không. Nguyên tắc kiểm thử nào giải thích sự hoài nghi của bạn?" },
      figure: null,
      options: [
        { key: "a", en: "Tests wear out", vi: "Test bị mòn (tests wear out)" },
        { key: "b", en: "Absence-of-defects fallacy", vi: "Ngụy biện về sự vắng mặt của defect (absence-of-defects fallacy)" },
        { key: "c", en: "Defects cluster together", vi: "Defect tập trung thành cụm (defects cluster together)" },
        { key: "d", en: "Exhaustive testing is impossible", vi: "Kiểm thử toàn diện là không thể (exhaustive testing is impossible)" }
      ],
      answer: ["a"],
      explain: {
        en: "a) Is correct. This principle means that if the same tests are repeated over and over again, eventually these tests no longer find any new defects. This is probably why the tests all passed in this release as well<br>b) Is not correct. This principle says about the mistaken belief that just finding and fixing a large number of defects will ensure the success of a system<br>c) Is not correct. This principle says that a small number of components usually contain most of the defects<br>d) Is not correct. This principle states that testing all combinations of inputs and preconditions is not feasible",
        vi: "a) Đúng. Nguyên tắc này nói rằng nếu cùng một bộ test được lặp đi lặp lại, cuối cùng chúng sẽ không còn tìm ra defect mới. Đây có lẽ là lý do tất cả test đều pass trong bản phát hành này<br>b) Không đúng. Nguyên tắc này nói về niềm tin sai lầm rằng chỉ cần tìm và sửa thật nhiều defect là đảm bảo hệ thống thành công<br>c) Không đúng. Nguyên tắc này nói rằng một số ít thành phần thường chứa phần lớn defect<br>d) Không đúng. Nguyên tắc này nói rằng không khả thi để kiểm thử mọi tổ hợp đầu vào và điều kiện tiên quyết"
      },
      tip: "Bộ regression “xanh mãi” không phải lúc nào cũng là tin tốt: hãy định kỳ rà soát, bổ sung test cho phần mới thay đổi và dữ liệu mới. Từ khóa trong đề “không thay đổi test” + “không tìm thấy lỗi mới” gần như luôn trỏ tới nguyên tắc tests wear out."
    },
    {
      id: "A-4", num: "4", ch: 1, lo: "FL-1.4.1", k: "K2", pick: 1,
      q: { en: "You work in a team that develops a mobile application for food ordering. In the current iteration the team decided to implement the payment functionality.<br><br>Which of the following activities is a part of test analysis?",
           vi: "Bạn làm việc trong một nhóm phát triển ứng dụng di động đặt đồ ăn. Trong iteration hiện tại, nhóm quyết định triển khai chức năng thanh toán.<br><br>Hoạt động nào sau đây thuộc về phân tích kiểm thử (test analysis)?" },
      figure: null,
      options: [
        { key: "a", en: "Estimating that testing the integration with the payment service will take 8 person-days", vi: "Ước lượng rằng việc kiểm thử tích hợp với dịch vụ thanh toán sẽ mất 8 người-ngày" },
        { key: "b", en: "Deciding that the team should test if it is possible to properly share payment between many users", vi: "Quyết định rằng nhóm cần kiểm thử xem có thể chia thanh toán đúng cách giữa nhiều người dùng hay không" },
        { key: "c", en: "Using boundary value analysis (BVA) to derive the test data for the test cases that check the correct payment processing for the minimum allowed amount to be paid", vi: "Sử dụng phân tích giá trị biên (BVA) để suy ra dữ liệu kiểm thử cho các test case kiểm tra việc xử lý thanh toán đúng với số tiền tối thiểu được phép thanh toán" },
        { key: "d", en: "Analyzing the discrepancy between the actual result and expected result after executing a test case that checks the process of payment with a credit card, and reporting a defect", vi: "Phân tích sự khác biệt giữa kết quả thực tế và kết quả mong đợi sau khi thực thi một test case kiểm tra quy trình thanh toán bằng thẻ tín dụng, và báo cáo defect" }
      ],
      answer: ["b"],
      explain: {
        en: "a) Is not correct. Estimating the test effort is part of test planning<br>b) Is correct. This is an example of defining test conditions which is a part of test analysis<br>c) Is not correct. Using test techniques to derive coverage items is a part of test design<br>d) Is not correct. Reporting defects found during dynamic testing is a part of test execution",
        vi: "a) Không đúng. Ước lượng nỗ lực kiểm thử thuộc lập kế hoạch kiểm thử (test planning)<br>b) Đúng. Đây là ví dụ về việc xác định điều kiện kiểm thử (test condition), một phần của phân tích kiểm thử<br>c) Không đúng. Dùng kỹ thuật kiểm thử để suy ra các hạng mục bao phủ (coverage item) thuộc thiết kế kiểm thử (test design)<br>d) Không đúng. Báo cáo defect tìm được trong kiểm thử động thuộc thực thi kiểm thử (test execution)"
      },
      tip: "Mẹo phân biệt: test analysis trả lời “kiểm thử CÁI GÌ” (test condition), test design trả lời “kiểm thử NHƯ THẾ NÀO” (test case, dữ liệu, kỹ thuật). Thấy tên kỹ thuật như BVA, EP thì thường là test design."
    },
    {
      id: "A-5", num: "5", ch: 1, lo: "FL-1.4.2", k: "K2", pick: 1,
      q: { en: "Which of the following factors have a SIGNIFICANT influence on the test approach?<ol type=\"i\"><li>The SDLC</li><li>The number of defects detected in previous projects</li><li>The identified product risks</li><li>New regulatory requirements forcing formal white-box testing</li><li>The test environment setup</li></ol>",
           vi: "Những yếu tố nào sau đây có ảnh hưởng ĐÁNG KỂ đến cách tiếp cận kiểm thử (test approach)?<ol type=\"i\"><li>SDLC (mô hình vòng đời phát triển)</li><li>Số lượng defect phát hiện được ở các dự án trước</li><li>Các rủi ro sản phẩm đã được xác định</li><li>Yêu cầu pháp lý mới bắt buộc kiểm thử hộp trắng chính thức</li><li>Việc thiết lập môi trường kiểm thử</li></ol>" },
      figure: null,
      options: [
        { key: "a", en: "i, ii have significant influence", vi: "i, ii có ảnh hưởng đáng kể" },
        { key: "b", en: "i, iii, iv have significant influence", vi: "i, iii, iv có ảnh hưởng đáng kể" },
        { key: "c", en: "ii, iv, v have significant influence", vi: "ii, iv, v có ảnh hưởng đáng kể" },
        { key: "d", en: "iii, v have significant influence", vi: "iii, v có ảnh hưởng đáng kể" }
      ],
      answer: ["b"],
      explain: {
        en: "i. Is true. The SDLC has an influence on the test approach<br>ii. Is false. The number of defects detected in previous projects may have some influence, but this is not as significant as i, iii and iv<br>iii. Is true. The identified product risks are one of the most important factors influencing the test approach<br>iv. Is true. Regulatory requirements are important factors influencing the test approach<br>v. Is false. The test environment has no significant influence on the test approach<br><br>Thus:<br>a) Is not correct<br>b) Is correct<br>c) Is not correct<br>d) Is not correct",
        vi: "i. Đúng. SDLC có ảnh hưởng đến cách tiếp cận kiểm thử<br>ii. Sai. Số defect phát hiện ở các dự án trước có thể có chút ảnh hưởng, nhưng không đáng kể bằng i, iii và iv<br>iii. Đúng. Rủi ro sản phẩm đã xác định là một trong những yếu tố quan trọng nhất ảnh hưởng đến cách tiếp cận kiểm thử<br>iv. Đúng. Yêu cầu pháp lý là yếu tố quan trọng ảnh hưởng đến cách tiếp cận kiểm thử<br>v. Sai. Môi trường kiểm thử không có ảnh hưởng đáng kể đến cách tiếp cận kiểm thử<br><br>Do đó:<br>a) Không đúng<br>b) Đúng<br>c) Không đúng<br>d) Không đúng"
      },
      tip: "Khi xây dựng test approach, hãy bắt đầu từ: mô hình SDLC, rủi ro sản phẩm và các ràng buộc pháp lý/chuẩn ngành. Dạng câu hỏi chữ số La Mã: loại trừ từng phát biểu sai trước, rồi đối chiếu tổ hợp."
    },
    {
      id: "A-6", num: "6", ch: 1, lo: "FL-1.4.5", k: "K2", pick: 2,
      q: { en: "Which TWO of the following tasks belong MAINLY to a testing role?",
           vi: "HAI nhiệm vụ nào sau đây CHỦ YẾU thuộc về vai trò kiểm thử (testing role)?" },
      figure: null,
      options: [
        { key: "a", en: "Configure test environments", vi: "Cấu hình môi trường kiểm thử" },
        { key: "b", en: "Maintain the product backlog", vi: "Duy trì product backlog" },
        { key: "c", en: "Design solutions to new requirements", vi: "Thiết kế giải pháp cho các yêu cầu mới" },
        { key: "d", en: "Create the test plan", vi: "Lập kế hoạch kiểm thử (test plan)" },
        { key: "e", en: "Analyze the test basis", vi: "Phân tích cơ sở kiểm thử (test basis)" }
      ],
      answer: ["a", "e"],
      explain: {
        en: "a) Is correct. This is done by the testers<br>b) Is not correct. The product backlog is built and maintained by the product owner<br>c) Is not correct. This is done by the development team<br>d) Is not correct. This is a managerial role<br>e) Is correct. This is done by the testers since its technical task done as part of a test analysis.",
        vi: "a) Đúng. Việc này do tester thực hiện<br>b) Không đúng. Product backlog do product owner xây dựng và duy trì<br>c) Không đúng. Việc này do nhóm phát triển thực hiện<br>d) Không đúng. Đây là nhiệm vụ của vai trò quản lý (test management role)<br>e) Đúng. Việc này do tester thực hiện vì đây là nhiệm vụ kỹ thuật thuộc phân tích kiểm thử."
      },
      tip: "Syllabus 4.0 tách hai vai trò: vai trò quản lý kiểm thử (lập kế hoạch, giám sát, điều khiển, hoàn tất) và vai trò kiểm thử (phân tích, thiết kế, cài đặt, thực thi). Lập test plan là bẫy quen thuộc: nó thuộc vai trò quản lý, không phải vai trò testing."
    },
    {
      id: "A-7", num: "7", ch: 1, lo: "FL-1.5.1", k: "K2", pick: 1,
      q: { en: "Which of the following skills (i-v) are the MOST important skills of a tester?<ol type=\"i\"><li>Having domain knowledge</li><li>Creating a product vision</li><li>Being a good team player</li><li>Planning and organizing the work of the team</li><li>Critical thinking</li></ol>",
           vi: "Những kỹ năng nào (i-v) sau đây là kỹ năng QUAN TRỌNG NHẤT của một tester?<ol type=\"i\"><li>Có kiến thức nghiệp vụ (domain knowledge)</li><li>Xây dựng tầm nhìn sản phẩm</li><li>Là người làm việc nhóm tốt</li><li>Lập kế hoạch và tổ chức công việc của nhóm</li><li>Tư duy phản biện (critical thinking)</li></ol>" },
      figure: null,
      options: [
        { key: "a", en: "ii and iv are important", vi: "ii và iv quan trọng" },
        { key: "b", en: "i, iii and v are important", vi: "i, iii và v quan trọng" },
        { key: "c", en: "i, ii and v are important", vi: "i, ii và v quan trọng" },
        { key: "d", en: "iii and iv are important", vi: "iii và iv quan trọng" }
      ],
      answer: ["b"],
      explain: {
        en: "i. Is true. Having domain knowledge is an important tester skill<br>ii. Is false. This is a task of the business analyst together with the business representative<br>iii. Is true. Being a good team player is an important skill<br>iv. Is false. Planning and organizing the work of the team is a task of the test manager or, mostly in an Agile software development project, the whole team and not just the tester<br>v. Is true. Critical thinking is one of the most important skills of testers<br><br>Thus:<br>a) Is not correct<br>b) Is correct<br>c) Is not correct<br>d) Is not correct",
        vi: "i. Đúng. Kiến thức nghiệp vụ là một kỹ năng quan trọng của tester<br>ii. Sai. Đây là nhiệm vụ của business analyst cùng với đại diện nghiệp vụ<br>iii. Đúng. Làm việc nhóm tốt là một kỹ năng quan trọng<br>iv. Sai. Lập kế hoạch và tổ chức công việc của nhóm là nhiệm vụ của test manager, hoặc (chủ yếu trong dự án Agile) của cả nhóm chứ không chỉ riêng tester<br>v. Đúng. Tư duy phản biện là một trong những kỹ năng quan trọng nhất của tester<br><br>Do đó:<br>a) Không đúng<br>b) Đúng<br>c) Không đúng<br>d) Không đúng"
      },
      tip: "Kiến thức nghiệp vụ + tư duy phản biện giúp bạn đặt đúng câu hỏi “nếu… thì sao?”, còn tinh thần đồng đội giúp các câu hỏi đó được lắng nghe. Các việc như tầm nhìn sản phẩm hay điều phối nhóm thuộc vai trò khác."
    },
    {
      id: "A-8", num: "8", ch: 1, lo: "FL-1.5.2", k: "K1", pick: 1,
      q: { en: "How is the whole team approach present in the interactions between testers and business representatives?",
           vi: "Cách tiếp cận toàn nhóm (whole team approach) thể hiện như thế nào trong sự tương tác giữa tester và đại diện nghiệp vụ (business representative)?" },
      figure: null,
      options: [
        { key: "a", en: "Business representatives decide on test automation approaches", vi: "Đại diện nghiệp vụ quyết định cách tiếp cận tự động hóa kiểm thử" },
        { key: "b", en: "Testers help business representatives to define a test strategy", vi: "Tester giúp đại diện nghiệp vụ xác định chiến lược kiểm thử" },
        { key: "c", en: "Business representatives are not part of the whole team approach", vi: "Đại diện nghiệp vụ không thuộc cách tiếp cận toàn nhóm" },
        { key: "d", en: "Testers help business representatives to create suitable acceptance tests", vi: "Tester giúp đại diện nghiệp vụ tạo các kiểm thử chấp nhận (acceptance test) phù hợp" }
      ],
      answer: ["d"],
      explain: {
        en: "a) Is not correct. The test automation approach is defined by testers with the help of developers and business representatives<br>b) Is not correct. The test strategy is decided in collaboration with the developers<br>c) Is not correct. Testers, developers, and business representatives are part of the whole team approach<br>d) Is correct. Testers will work closely with business representatives to ensure that the desired quality levels are achieved. This includes supporting and collaborating with them to help them create suitable acceptance tests",
        vi: "a) Không đúng. Cách tiếp cận tự động hóa kiểm thử do tester xác định với sự hỗ trợ của developer và đại diện nghiệp vụ<br>b) Không đúng. Chiến lược kiểm thử được quyết định khi cộng tác với developer<br>c) Không đúng. Tester, developer và đại diện nghiệp vụ đều là một phần của cách tiếp cận toàn nhóm<br>d) Đúng. Tester làm việc chặt chẽ với đại diện nghiệp vụ để đảm bảo đạt mức chất lượng mong muốn, bao gồm hỗ trợ và cộng tác giúp họ tạo các acceptance test phù hợp"
      },
      tip: "Trong whole team approach, tester là “cầu nối”: cùng PO/BA viết acceptance criteria và acceptance test, cùng developer bàn chiến lược test và automation. Ghi nhớ cặp: tester – business = acceptance test; tester – developer = chiến lược test, automation."
    },
    {
      id: "A-9", num: "9", ch: 2, lo: "FL-2.1.2", k: "K1", pick: 1,
      q: { en: "Consider the following rule: \"for every SDLC activity there is a corresponding test activity\". In which SDLC models does this rule hold?",
           vi: "Xét quy tắc sau: “với mọi hoạt động trong SDLC đều có một hoạt động kiểm thử tương ứng”. Quy tắc này đúng trong những mô hình SDLC nào?" },
      figure: null,
      options: [
        { key: "a", en: "Only in sequential development models", vi: "Chỉ trong các mô hình phát triển tuần tự" },
        { key: "b", en: "Only in iterative development models", vi: "Chỉ trong các mô hình phát triển lặp" },
        { key: "c", en: "Only in iterative and incremental development models", vi: "Chỉ trong các mô hình phát triển lặp và tăng dần" },
        { key: "d", en: "In sequential, incremental, and iterative development models", vi: "Trong các mô hình phát triển tuần tự, tăng dần và lặp" }
      ],
      answer: ["d"],
      explain: {
        en: "a) Is not correct<br>b) Is not correct<br>c) Is not correct<br>d) Is correct. This rule holds for all SDLC models",
        vi: "a) Không đúng<br>b) Không đúng<br>c) Không đúng<br>d) Đúng. Quy tắc này đúng với mọi mô hình SDLC"
      },
      tip: "Đây là một trong các thực hành kiểm thử tốt áp dụng cho MỌI mô hình SDLC (cùng với: mỗi cấp kiểm thử có mục tiêu riêng, phân tích và thiết kế test bắt đầu sớm, tester review bản nháp tài liệu). Thấy chữ “chỉ” trong phương án thì cần cảnh giác."
    },
    {
      id: "A-10", num: "10", ch: 2, lo: "FL-2.1.3", k: "K1", pick: 1,
      q: { en: "Which of the following statements BEST describes the acceptance test-driven development (ATDD) approach?",
           vi: "Phát biểu nào sau đây mô tả ĐÚNG NHẤT cách tiếp cận phát triển hướng kiểm thử chấp nhận (acceptance test-driven development – ATDD)?" },
      figure: null,
      options: [
        { key: "a", en: "In ATDD, acceptance criteria are typically created based on the given/when/then format", vi: "Trong ATDD, tiêu chí chấp nhận thường được tạo theo định dạng given/when/then" },
        { key: "b", en: "In ATDD, test cases are mainly created at component testing and are code-oriented", vi: "Trong ATDD, test case chủ yếu được tạo ở cấp kiểm thử thành phần và hướng vào code" },
        { key: "c", en: "In ATDD, tests are created, based on acceptance criteria to drive the development of the related software", vi: "Trong ATDD, các test được tạo dựa trên tiêu chí chấp nhận để dẫn dắt việc phát triển phần mềm liên quan" },
        { key: "d", en: "in ATDD, tests are based on the desired behavior of the software, which makes it easier for team members to understand them", vi: "Trong ATDD, các test dựa trên hành vi mong muốn của phần mềm, giúp các thành viên trong nhóm dễ hiểu hơn" }
      ],
      answer: ["c"],
      explain: {
        en: "a) Is not correct. It is more often used in behavior-driven development (BDD)<br>b) Is not correct. It is the description of test-driven development (TDD)<br>c) Is correct. In acceptance test-driven development (ATDD) tests are written from acceptance criteria as part of the design process<br>d) Is not correct. It is used in BDD",
        vi: "a) Không đúng. Định dạng này thường được dùng trong phát triển hướng hành vi (BDD) hơn<br>b) Không đúng. Đây là mô tả của phát triển hướng kiểm thử (TDD)<br>c) Đúng. Trong ATDD, test được viết từ tiêu chí chấp nhận như một phần của quá trình thiết kế<br>d) Không đúng. Điều này dùng trong BDD"
      },
      tip: "Nhớ nhanh: TDD = test ở mức code/component; ATDD = test từ acceptance criteria; BDD = hành vi mong muốn, thường viết Given/When/Then. Đề thi hay trộn đặc điểm BDD vào phương án ATDD để gây nhiễu."
    },
    {
      id: "A-11", num: "11", ch: 2, lo: "FL-2.1.5", k: "K2", pick: 1,
      q: { en: "Which of the following is NOT an example of the shift-left approach?",
           vi: "Điều nào sau đây KHÔNG phải là ví dụ về cách tiếp cận dịch trái (shift-left)?" },
      figure: null,
      options: [
        { key: "a", en: "Reviewing the user requirements before they are formally accepted by the stakeholders", vi: "Review yêu cầu người dùng trước khi chúng được các bên liên quan chính thức chấp nhận" },
        { key: "b", en: "Writing a component test before the corresponding code is written", vi: "Viết test thành phần trước khi viết code tương ứng" },
        { key: "c", en: "Executing a performance efficiency test for a component during component testing", vi: "Thực thi kiểm thử hiệu năng (performance efficiency) cho một thành phần trong giai đoạn kiểm thử thành phần" },
        { key: "d", en: "Writing a test script before setting up the configuration management process", vi: "Viết test script trước khi thiết lập quy trình quản lý cấu hình (configuration management)" }
      ],
      answer: ["d"],
      explain: {
        en: "a) Is not correct. Early review is an example of the shift-left approach<br>b) Is not correct. TDD is an example of the shift-left approach<br>c) Is not correct. Early non-functional testing is an example of the shift-left approach<br>d) Is correct. Test scripts should be subject to configuration management, so it makes no sense to create the test scripts before this process is set up",
        vi: "a) Không đúng (tức là đây là ví dụ shift-left). Review sớm là một ví dụ của shift-left<br>b) Không đúng. TDD là một ví dụ của shift-left<br>c) Không đúng. Kiểm thử phi chức năng sớm là một ví dụ của shift-left<br>d) Đúng. Test script cần được đặt dưới quản lý cấu hình, nên việc tạo test script trước khi thiết lập quy trình này là không hợp lý"
      },
      tip: "Shift-left = làm hoạt động kiểm thử sớm hơn (review sớm, TDD, CI, kiểm thử phi chức năng ở cấp component). “Làm sớm” không có nghĩa là bỏ qua nền tảng như quản lý cấu hình. Câu hỏi có chữ NOT: đánh dấu ngay để tránh chọn ngược."
    },
    {
      id: "A-12", num: "12", ch: 2, lo: "FL-2.1.6", k: "K2", pick: 1,
      q: { en: "Which of the arguments below would you use to convince your manager to organize retrospectives at the end of each release cycle?",
           vi: "Bạn sẽ dùng lập luận nào dưới đây để thuyết phục quản lý tổ chức các buổi họp cải tiến (retrospective) vào cuối mỗi chu kỳ phát hành?" },
      figure: null,
      options: [
        { key: "a", en: "Retrospectives are very popular these days and clients would appreciate it if we added them to our processes", vi: "Retrospective hiện rất phổ biến và khách hàng sẽ đánh giá cao nếu chúng ta đưa nó vào quy trình" },
        { key: "b", en: "Organizing retrospectives will save the organization money because without them end user representatives do not provide immediate feedback about the product", vi: "Tổ chức retrospective sẽ giúp tổ chức tiết kiệm chi phí vì nếu không có chúng, đại diện người dùng cuối sẽ không đưa ra phản hồi tức thời về sản phẩm" },
        { key: "c", en: "Process weaknesses identified during the retrospective can be analyzed and serve as a to do list for the organization's continuous process improvement program", vi: "Các điểm yếu của quy trình được xác định trong retrospective có thể được phân tích và dùng làm danh sách việc cần làm cho chương trình cải tiến quy trình liên tục của tổ chức" },
        { key: "d", en: "Retrospectives embrace five values including courage and respect, which are crucial to maintain continuous improvement in the organization", vi: "Retrospective bao gồm năm giá trị, trong đó có sự can đảm và tôn trọng, vốn rất quan trọng để duy trì cải tiến liên tục trong tổ chức" }
      ],
      answer: ["c"],
      explain: {
        en: "a) Is not correct. Retrospectives are more useful for identifying improvement opportunities and have little importance for clients<br>b) Is not correct. Retrospectives are not aimed to collect feedback about the product, but about the process. Additionally, retrospectives are internal activity for the team and should not include end user representatives<br>c) Is correct. Regularly conducted retrospectives, when appropriate follow up activities occur, are critical to continual improvement of development and testing<br>d) Is not correct. Courage and respect are values of Extreme Programming and are not closely related to retrospectives",
        vi: "a) Không đúng. Retrospective hữu ích hơn trong việc xác định cơ hội cải tiến và ít có ý nghĩa với khách hàng<br>b) Không đúng. Retrospective không nhằm thu thập phản hồi về sản phẩm mà về quy trình. Ngoài ra, retrospective là hoạt động nội bộ của nhóm và không nên có đại diện người dùng cuối<br>c) Đúng. Retrospective được tổ chức đều đặn, kèm các hoạt động theo dõi phù hợp, là yếu tố then chốt để cải tiến liên tục việc phát triển và kiểm thử<br>d) Không đúng. Can đảm và tôn trọng là các giá trị của Extreme Programming và không liên quan chặt chẽ đến retrospective"
      },
      tip: "Retrospective chỉ có giá trị khi các điểm cần cải tiến được biến thành hành động cụ thể và được theo dõi ở sprint sau. Nhớ: retrospective bàn về QUY TRÌNH, còn demo/review bàn về SẢN PHẨM."
    },
    {
      id: "A-13", num: "13", ch: 2, lo: "FL-2.2.1", k: "K2", pick: 1,
      q: { en: "Which types of failures (1-4) fit which test levels (A-D) BEST?<ol><li>Failures in system behavior as it deviates from the user's business needs</li><li>Failures in communication between components</li><li>Failures in logic in the code</li><li>Failures in not correctly implemented business rules</li></ol>A. Component testing<br>B. Component integration testing<br>C. System testing<br>D. Acceptance testing",
           vi: "Loại failure nào (1-4) phù hợp NHẤT với cấp kiểm thử nào (A-D)?<ol><li>Failure trong hành vi hệ thống khi nó lệch khỏi nhu cầu nghiệp vụ của người dùng</li><li>Failure trong giao tiếp giữa các thành phần</li><li>Failure trong logic của code</li><li>Failure do các quy tắc nghiệp vụ được triển khai không đúng</li></ol>A. Kiểm thử thành phần (component testing)<br>B. Kiểm thử tích hợp thành phần (component integration testing)<br>C. Kiểm thử hệ thống (system testing)<br>D. Kiểm thử chấp nhận (acceptance testing)" },
      figure: null,
      options: [
        { key: "a", en: "1D, 2B, 3A, 4C", vi: "1D, 2B, 3A, 4C" },
        { key: "b", en: "1D, 2B, 3C, 4A", vi: "1D, 2B, 3C, 4A" },
        { key: "c", en: "1B, 2A, 3D, 4C", vi: "1B, 2A, 3D, 4C" },
        { key: "d", en: "1C, 2B, 3A, 4D", vi: "1C, 2B, 3A, 4D" }
      ],
      answer: ["a"],
      explain: {
        en: "Considering:<br>• The test basis for acceptance testing is the user's business needs (1D)<br>• Communication between components is tested during component integration testing (2B)<br>• Failures in logic can be found during component testing (3A)<br>• Business rules are the test basis for system testing (4C)<br><br>Thus:<br>a) Is correct<br>b) Is not correct<br>c) Is not correct<br>d) Is not correct",
        vi: "Xét:<br>• Cơ sở kiểm thử của kiểm thử chấp nhận là nhu cầu nghiệp vụ của người dùng (1D)<br>• Giao tiếp giữa các thành phần được kiểm thử trong kiểm thử tích hợp thành phần (2B)<br>• Failure về logic có thể được tìm thấy trong kiểm thử thành phần (3A)<br>• Quy tắc nghiệp vụ là cơ sở kiểm thử cho kiểm thử hệ thống (4C)<br><br>Do đó:<br>a) Đúng<br>b) Không đúng<br>c) Không đúng<br>d) Không đúng"
      },
      tip: "Với dạng ghép cặp, hãy chốt cặp chắc chắn nhất trước (giao tiếp giữa component = 2B, logic code = 3A) rồi loại trừ. Phân biệt: quy tắc nghiệp vụ đặc tả → system test; nhu cầu nghiệp vụ thực tế của người dùng → acceptance test."
    },
    {
      id: "A-14", num: "14", ch: 2, lo: "FL-2.2.3", k: "K2", pick: 1,
      q: { en: "You are testing a user story with three acceptance criteria: AC1, AC2 and AC3. AC1 is covered by test case TC1, AC2 by TC2, and AC3 by TC3. The test execution history had three test runs on three consecutive versions of the software as follows:<br><table><tr><th></th><th>Execution 1</th><th>Execution 2</th><th>Execution 3</th></tr><tr><th>TC1</th><td>(1) Failed</td><td>(4) Passed</td><td>(7) Passed</td></tr><tr><th>TC2</th><td>(2) Passed</td><td>(5) Failed</td><td>(8) Passed</td></tr><tr><th>TC3</th><td>(3) Failed</td><td>(6) Failed</td><td>(9) Passed</td></tr></table>Tests are repeated once you are informed that all defects found in the test run are corrected and a new version of the software is available.<br>Which of the above tests are executed as regression tests?",
           vi: "Bạn đang kiểm thử một user story có ba tiêu chí chấp nhận: AC1, AC2 và AC3. AC1 được bao phủ bởi test case TC1, AC2 bởi TC2 và AC3 bởi TC3. Lịch sử thực thi gồm ba lượt chạy trên ba phiên bản liên tiếp của phần mềm như sau:<br><table><tr><th></th><th>Lượt 1</th><th>Lượt 2</th><th>Lượt 3</th></tr><tr><th>TC1</th><td>(1) Failed</td><td>(4) Passed</td><td>(7) Passed</td></tr><tr><th>TC2</th><td>(2) Passed</td><td>(5) Failed</td><td>(8) Passed</td></tr><tr><th>TC3</th><td>(3) Failed</td><td>(6) Failed</td><td>(9) Passed</td></tr></table>Các test được chạy lại khi bạn được thông báo rằng mọi defect tìm thấy trong lượt chạy đã được sửa và có phiên bản phần mềm mới.<br>Những test nào ở trên được thực thi như kiểm thử hồi quy (regression test)?" },
      figure: null,
      options: [
        { key: "a", en: "Only 4, 7, 8, 9", vi: "Chỉ 4, 7, 8, 9" },
        { key: "b", en: "Only 5, 7", vi: "Chỉ 5, 7" },
        { key: "c", en: "Only 4, 6, 8, 9", vi: "Chỉ 4, 6, 8, 9" },
        { key: "d", en: "Only 5, 6", vi: "Chỉ 5, 6" }
      ],
      answer: ["b"],
      explain: {
        en: "Because TC1 and TC3 failed in Execution 1 (i.e., test (1) and test (3)), test (4) and test (6) are confirmation tests.<br>Because TC2 and TC3 failed in Execution 2 (i.e., tests (5) and (6)), test (8) and test (9) are also confirmation tests.<br>TC2 passed in Execution 1 (i.e., test (2)), so test (5) is a regression test.<br>TC1 passed in the Execution 2 (i.e., test (4)), so test (7) is also a regression test.<br><br>Thus:<br>a) Is not correct<br>b) Is correct<br>c) Is not correct<br>d) Is not correct",
        vi: "Vì TC1 và TC3 fail ở lượt 1 (tức test (1) và (3)), nên test (4) và (6) là kiểm thử xác nhận (confirmation test).<br>Vì TC2 và TC3 fail ở lượt 2 (tức test (5) và (6)), nên test (8) và (9) cũng là kiểm thử xác nhận.<br>TC2 pass ở lượt 1 (tức test (2)), nên test (5) là kiểm thử hồi quy.<br>TC1 pass ở lượt 2 (tức test (4)), nên test (7) cũng là kiểm thử hồi quy.<br><br>Do đó:<br>a) Không đúng<br>b) Đúng<br>c) Không đúng<br>d) Không đúng"
      },
      tip: "Quy tắc: nhìn ô bên trái. Lần chạy trước FAIL → lần này là confirmation test; lần chạy trước PASS → lần này là regression test. Kết quả của chính lần chạy hiện tại không quyết định loại test."
    },
    {
      id: "A-15", num: "15", ch: 3, lo: "FL-3.1.2", k: "K2", pick: 1,
      q: { en: "Which of the following is NOT a benefit of static testing?",
           vi: "Điều nào sau đây KHÔNG phải là lợi ích của kiểm thử tĩnh (static testing)?" },
      figure: null,
      options: [
        { key: "a", en: "Having less expensive defect management due to the ease of detecting defects later in the SDLC", vi: "Quản lý defect ít tốn kém hơn nhờ dễ phát hiện defect ở giai đoạn sau của SDLC" },
        { key: "b", en: "Fixing defects found during static testing is generally much less expensive than fixing defects found during dynamic testing", vi: "Sửa defect tìm được trong kiểm thử tĩnh thường rẻ hơn nhiều so với sửa defect tìm được trong kiểm thử động" },
        { key: "c", en: "Finding coding defects that might not have been found by only performing dynamic testing", vi: "Tìm ra các defect trong code mà có thể sẽ không tìm thấy nếu chỉ thực hiện kiểm thử động" },
        { key: "d", en: "Detecting gaps and inconsistencies in requirements", vi: "Phát hiện thiếu sót và mâu thuẫn trong yêu cầu" }
      ],
      answer: ["a"],
      explain: {
        en: "a) Is correct. Defect management is no less expensive. Finding and fixing defects later in the SDLC is more costly<br>b) Is not correct. This is a benefit of static testing<br>c) Is not correct. This is a benefit of static testing<br>d) Is not correct. This is a benefit of static testing",
        vi: "a) Đúng. Quản lý defect không hề rẻ hơn. Tìm và sửa defect ở giai đoạn sau của SDLC tốn kém hơn<br>b) Không đúng. Đây là lợi ích của kiểm thử tĩnh<br>c) Không đúng. Đây là lợi ích của kiểm thử tĩnh<br>d) Không đúng. Đây là lợi ích của kiểm thử tĩnh"
      },
      tip: "Giá trị cốt lõi của static testing là phát hiện defect SỚM, trước khi có code chạy được. Phương án nào nói về “phát hiện muộn” mà lại rẻ hơn là mâu thuẫn ngay với tinh thần này."
    },
    {
      id: "A-16", num: "16", ch: 3, lo: "FL-3.2.1", k: "K1", pick: 1,
      q: { en: "Which of the following is a benefit of early and frequent feedback?",
           vi: "Điều nào sau đây là lợi ích của việc phản hồi sớm và thường xuyên (early and frequent feedback)?" },
      figure: null,
      options: [
        { key: "a", en: "It improves the test process for future projects", vi: "Nó cải thiện quy trình kiểm thử cho các dự án tương lai" },
        { key: "b", en: "It forces customers to prioritize their requirements based on agreed risks", vi: "Nó buộc khách hàng phải ưu tiên các yêu cầu dựa trên các rủi ro đã thống nhất" },
        { key: "c", en: "It provides a measure for the quality of changes", vi: "Nó cung cấp thước đo cho chất lượng của các thay đổi" },
        { key: "d", en: "It helps avoid requirements misunderstandings", vi: "Nó giúp tránh hiểu sai yêu cầu" }
      ],
      answer: ["d"],
      explain: {
        en: "a) Is not correct. Feedback can improve the test process, but if one only wants to improve future projects, the feedback does not need to come early or frequently<br>b) Is not correct. Feedback is not used to prioritize requirements<br>c) Is not correct. There is no one, recommended way to measure quality of changes. Also, this is not one of the benefits of early feedback that are mentioned in section 3.2.1<br>d) Is correct. Early and frequent feedback can prevent misunderstandings about requirements",
        vi: "a) Không đúng. Phản hồi có thể cải thiện quy trình kiểm thử, nhưng nếu chỉ muốn cải thiện các dự án tương lai thì phản hồi không cần phải sớm hay thường xuyên<br>b) Không đúng. Phản hồi không dùng để ưu tiên yêu cầu<br>c) Không đúng. Không có một cách được khuyến nghị duy nhất để đo chất lượng của thay đổi. Ngoài ra, đây không phải là một trong các lợi ích của phản hồi sớm được nêu trong mục 3.2.1<br>d) Đúng. Phản hồi sớm và thường xuyên có thể ngăn ngừa hiểu sai về yêu cầu"
      },
      tip: "Demo sớm cho PO/khách hàng mỗi sprint là cách rẻ nhất để phát hiện “làm đúng cái mình hiểu nhưng sai cái khách cần”. Câu K1 này kiểm tra đúng ý trong mục 3.2.1: phản hồi sớm giúp tránh hiểu lầm yêu cầu và xử lý thay đổi sớm."
    },
    {
      id: "A-17", num: "17", ch: 3, lo: "FL-3.2.4", k: "K2", pick: 1,
      q: { en: "The reviews being used in your organization have the following attributes:<ul><li>There is the role of a scribe</li><li>The main purpose is to evaluate quality</li><li>The meeting is led by the author of the work product</li><li>There is individual preparation</li><li>A review report is produced</li></ul>Which of the following review types is MOST likely being used?",
           vi: "Các buổi review trong tổ chức của bạn có những đặc điểm sau:<ul><li>Có vai trò thư ký (scribe)</li><li>Mục đích chính là đánh giá chất lượng</li><li>Cuộc họp do tác giả của sản phẩm công việc dẫn dắt</li><li>Có chuẩn bị cá nhân</li><li>Có lập báo cáo review</li></ul>Loại review nào sau đây CÓ KHẢ NĂNG NHẤT đang được sử dụng?" },
      figure: null,
      options: [
        { key: "a", en: "Informal review", vi: "Review không chính thức (informal review)" },
        { key: "b", en: "Walkthrough", vi: "Walkthrough" },
        { key: "c", en: "Technical review", vi: "Review kỹ thuật (technical review)" },
        { key: "d", en: "Inspection", vi: "Thanh tra (inspection)" }
      ],
      answer: ["b"],
      explain: {
        en: "Considering the attributes:<br>• (Scribe) Specified for walkthroughs, technical reviews, and inspections; thus, the reviews being performed cannot be informal reviews<br>• The purpose of evaluating quality is one of the most important objectives of a walkthrough<br>• (Meeting led by the author) This is not allowed for inspections and is typically not done in technical reviews. A moderator is needed in walkthroughs and is allowed for informal reviews<br>• All types of reviews can include individual preparation (even informal reviews)<br>• All types of reviews can produce a review report, although informal reviews do not require documentation<br><br>Thus:<br>a) Is not correct<br>b) Is correct<br>c) Is not correct<br>d) Is not correct",
        vi: "Xét các đặc điểm:<br>• (Thư ký) Được quy định cho walkthrough, technical review và inspection; do đó review đang thực hiện không thể là informal review<br>• Đánh giá chất lượng là một trong những mục tiêu quan trọng nhất của walkthrough<br>• (Tác giả dẫn dắt cuộc họp) Điều này không được phép trong inspection và thường không làm trong technical review. Walkthrough cần người điều phối (moderator), còn informal review thì cho phép<br>• Mọi loại review đều có thể có chuẩn bị cá nhân (kể cả informal review)<br>• Mọi loại review đều có thể tạo báo cáo review, dù informal review không bắt buộc tài liệu<br><br>Do đó:<br>a) Không đúng<br>b) Đúng<br>c) Không đúng<br>d) Không đúng"
      },
      tip: "Dấu hiệu phân biệt mạnh nhất: “tác giả dẫn dắt buổi họp” → walkthrough. Inspection cấm tác giả làm người dẫn dắt hay thư ký; technical review do moderator lành nghề chủ trì."
    },
    {
      id: "A-18", num: "18", ch: 3, lo: "FL-3.2.5", k: "K1", pick: 1,
      q: { en: "Which of these statements is NOT a factor that contributes to successful reviews?",
           vi: "Phát biểu nào sau đây KHÔNG phải là yếu tố góp phần vào thành công của review?" },
      figure: null,
      options: [
        { key: "a", en: "Participants should dedicate adequate time for the review", vi: "Người tham gia nên dành đủ thời gian cho review" },
        { key: "b", en: "Splitting large work products into small parts to make the required effort less intense", vi: "Chia sản phẩm công việc lớn thành các phần nhỏ để nỗ lực cần thiết bớt căng thẳng" },
        { key: "c", en: "Participants should avoid behaviors that might indicate boredom, exasperation, or hostility to other participants", vi: "Người tham gia nên tránh các hành vi có thể thể hiện sự chán nản, bực bội hoặc thù địch với người khác" },
        { key: "d", en: "Failures found should be acknowledged, appreciated, and handled objectively", vi: "Các failure tìm được cần được ghi nhận, trân trọng và xử lý một cách khách quan" }
      ],
      answer: ["d"],
      explain: {
        en: "a) Is not correct. Adequate time for individuals is a success factor<br>b) Is not correct. Splitting work products into small adequate parts is a success factor<br>c) Is not correct. Avoiding behaviors that might indicate boredom, exasperation, etc. is a success factor<br>d) Is correct. During reviews one can find defects, not failures",
        vi: "a) Không đúng. Dành đủ thời gian cho từng cá nhân là yếu tố thành công<br>b) Không đúng. Chia sản phẩm công việc thành các phần nhỏ hợp lý là yếu tố thành công<br>c) Không đúng. Tránh các hành vi thể hiện sự chán nản, bực bội… là yếu tố thành công<br>d) Đúng. Trong review người ta tìm ra defect, không phải failure"
      },
      tip: "Bẫy thuật ngữ kinh điển: review (kiểm thử tĩnh) tìm ra DEFECT, chỉ kiểm thử động (chạy phần mềm) mới quan sát được FAILURE. Đọc kỹ từng danh từ, một chữ sai là cả phương án sai."
    },
    {
      id: "A-19", num: "19", ch: 4, lo: "FL-4.1.1", k: "K2", pick: 1,
      q: { en: "Which of the following is a characteristic of experience-based test techniques?",
           vi: "Điều nào sau đây là đặc điểm của các kỹ thuật kiểm thử dựa trên kinh nghiệm (experience-based test techniques)?" },
      figure: null,
      options: [
        { key: "a", en: "Test cases are created based on detailed design information", vi: "Test case được tạo dựa trên thông tin thiết kế chi tiết" },
        { key: "b", en: "Items tested within the interface code section are used to measure coverage", vi: "Các hạng mục được kiểm thử trong phần code giao diện được dùng để đo độ bao phủ" },
        { key: "c", en: "The test techniques heavily rely on the tester's knowledge of the software and the business domain", vi: "Các kỹ thuật kiểm thử phụ thuộc nhiều vào kiến thức của tester về phần mềm và lĩnh vực nghiệp vụ" },
        { key: "d", en: "The test cases are used to identify deviations from the requirements", vi: "Test case được dùng để phát hiện các sai lệch so với yêu cầu" }
      ],
      answer: ["c"],
      explain: {
        en: "a) Is not correct. This is a common characteristic of white-box test techniques. Test conditions, test cases, and test data are derived from a test basis that may include code, software architecture, detailed design, or any other source of information regarding the structure of the software.<br>b) Is not correct. This is a common characteristic of white-box test techniques. Coverage is measured based on the items tested within a selected structure and the test technique applied to the test basis<br>c) Is correct. This is a common characteristic of experience-based test techniques. This knowledge and experience include expected use of the software, its environment, likely defects, and the distribution of those defects is used to define tests<br>d) Is not correct. This is a common characteristic of black-box test techniques. Test cases may be used to detect gaps within requirements and the implementation of the requirements, as well as deviations from the requirements",
        vi: "a) Không đúng. Đây là đặc điểm chung của kỹ thuật hộp trắng. Test condition, test case và dữ liệu kiểm thử được suy ra từ cơ sở kiểm thử có thể gồm code, kiến trúc phần mềm, thiết kế chi tiết hoặc bất kỳ nguồn thông tin nào về cấu trúc phần mềm.<br>b) Không đúng. Đây là đặc điểm chung của kỹ thuật hộp trắng. Độ bao phủ được đo dựa trên các hạng mục được kiểm thử trong một cấu trúc đã chọn và kỹ thuật áp dụng lên cơ sở kiểm thử<br>c) Đúng. Đây là đặc điểm chung của kỹ thuật dựa trên kinh nghiệm. Kiến thức và kinh nghiệm này (về cách sử dụng dự kiến của phần mềm, môi trường, các defect có khả năng xảy ra và sự phân bố của chúng) được dùng để xác định test<br>d) Không đúng. Đây là đặc điểm chung của kỹ thuật hộp đen. Test case có thể được dùng để phát hiện khoảng trống giữa yêu cầu và việc hiện thực yêu cầu, cũng như sai lệch so với yêu cầu"
      },
      tip: "Ba nhóm kỹ thuật, ba nguồn: hộp đen dựa trên đặc tả, hộp trắng dựa trên cấu trúc/code, dựa trên kinh nghiệm dựa trên hiểu biết của tester. Trên thực tế, nên kết hợp cả ba vì kinh nghiệm bù đắp được chỗ mà tài liệu còn thiếu."
    },
    {
      id: "A-20", num: "20", ch: 4, lo: "FL-4.2.1", k: "K3", pick: 1,
      q: { en: "You are testing a simplified apartment search form which has only two search criteria:<ul><li>floor (with three possible options: ground floor; first floor; second or higher floor)</li><li>garden type (with three possible options: no garden; small garden; large garden)</li></ul>Each of the apartment on the ground floor has a garden, apartments on higher floors don't. The form has a built-in validation mechanism that will not allow you to use the search criteria which violate this rule.<br><br>Each test has two input values: floor and garden type. You want to apply equivalence partitioning (EP) to cover each floor and each garden type in your tests.<br><br>What is the minimal number of test cases to achieve 100% EP coverage for valid partitions?",
           vi: "Bạn đang kiểm thử một form tìm kiếm căn hộ đơn giản chỉ có hai tiêu chí tìm kiếm:<ul><li>tầng (ba lựa chọn: tầng trệt; tầng một; tầng hai trở lên)</li><li>loại vườn (ba lựa chọn: không có vườn; vườn nhỏ; vườn lớn)</li></ul>Mọi căn hộ ở tầng trệt đều có vườn, căn hộ ở các tầng cao hơn thì không. Form có cơ chế kiểm tra tích hợp, không cho phép dùng các tiêu chí tìm kiếm vi phạm quy tắc này.<br><br>Mỗi test có hai giá trị đầu vào: tầng và loại vườn. Bạn muốn áp dụng phân vùng tương đương (equivalence partitioning – EP) để bao phủ mọi tầng và mọi loại vườn trong các test.<br><br>Số test case tối thiểu để đạt 100% độ bao phủ EP cho các phân vùng hợp lệ là bao nhiêu?" },
      figure: null,
      options: [
        { key: "a", en: "3", vi: "3" },
        { key: "b", en: "4", vi: "4" },
        { key: "c", en: "5", vi: "5" },
        { key: "d", en: "6", vi: "6" }
      ],
      answer: ["b"],
      explain: {
        en: "The situation presented in the question is described in the syllabus as \"each choice\" coverage.<br>\"Small garden\" and \"large garden\" can go only with \"ground floor\", so we need two test cases with \"ground floor\" which cover these two \"garden type\" partitions.<br>We need two more test cases to cover the two other \"floor\" partitions. The remaining \"garden type\" partition of \"no garden\" is covered by these tests. We need a total of four test cases:<br>TC1 (ground floor, small garden)<br>TC2 (ground floor, large garden)<br>TC3 (first floor, no garden)<br>TC4 (second or higher floor, no garden)<br><br>Thus:<br>a) Is not correct<br>b) Is correct<br>c) Is not correct<br>d) Is not correct",
        vi: "Tình huống trong câu hỏi được syllabus mô tả là độ bao phủ “each choice”.<br>“Vườn nhỏ” và “vườn lớn” chỉ đi được với “tầng trệt”, nên cần hai test case với “tầng trệt” để bao phủ hai phân vùng loại vườn này.<br>Cần thêm hai test case để bao phủ hai phân vùng “tầng” còn lại. Phân vùng “không có vườn” còn lại được bao phủ bởi chính các test này. Tổng cộng cần bốn test case:<br>TC1 (tầng trệt, vườn nhỏ)<br>TC2 (tầng trệt, vườn lớn)<br>TC3 (tầng một, không có vườn)<br>TC4 (tầng hai trở lên, không có vườn)<br><br>Do đó:<br>a) Không đúng<br>b) Đúng<br>c) Không đúng<br>d) Không đúng"
      },
      tip: "Nếu không có ràng buộc, each choice chỉ cần 3 test (bằng số phân vùng lớn nhất). Ràng buộc giữa các tham số làm tăng số test tối thiểu, vì vậy luôn kiểm tra tổ hợp nào bị cấm trước khi đếm."
    },
    {
      id: "A-21", num: "21", ch: 4, lo: "FL-4.2.2", k: "K3", pick: 1,
      q: { en: "You are testing a system that calculates the final course grade for a given student.<br><br>The final grade is assigned based on the final result, according to the following rules:<ul><li>0 – 50 points: failed</li><li>51 – 60 points: fair</li><li>61 – 70 points: satisfactory</li><li>71 – 80 points: good</li><li>81 – 90 points: very good</li><li>91 – 100 points: excellent</li></ul>You have prepared the following set of test cases:<br><table><tr><th></th><th>Final result</th><th>Final grade</th></tr><tr><th>TC1</th><td>91</td><td>excellent</td></tr><tr><th>TC2</th><td>50</td><td>failed</td></tr><tr><th>TC3</th><td>81</td><td>very good</td></tr><tr><th>TC4</th><td>60</td><td>fair</td></tr><tr><th>TC5</th><td>70</td><td>satisfactory</td></tr><tr><th>TC6</th><td>80</td><td>good</td></tr></table>What is the 2-value boundary value analysis (BVA) coverage for the final result that is achieved with the existing test cases?",
           vi: "Bạn đang kiểm thử một hệ thống tính điểm tổng kết môn học cho một sinh viên.<br><br>Xếp loại cuối cùng được gán dựa trên kết quả cuối cùng theo các quy tắc sau:<ul><li>0 – 50 điểm: trượt (failed)</li><li>51 – 60 điểm: trung bình (fair)</li><li>61 – 70 điểm: khá (satisfactory)</li><li>71 – 80 điểm: tốt (good)</li><li>81 – 90 điểm: rất tốt (very good)</li><li>91 – 100 điểm: xuất sắc (excellent)</li></ul>Bạn đã chuẩn bị bộ test case sau:<br><table><tr><th></th><th>Kết quả cuối</th><th>Xếp loại</th></tr><tr><th>TC1</th><td>91</td><td>excellent</td></tr><tr><th>TC2</th><td>50</td><td>failed</td></tr><tr><th>TC3</th><td>81</td><td>very good</td></tr><tr><th>TC4</th><td>60</td><td>fair</td></tr><tr><th>TC5</th><td>70</td><td>satisfactory</td></tr><tr><th>TC6</th><td>80</td><td>good</td></tr></table>Độ bao phủ phân tích giá trị biên 2 giá trị (2-value BVA) cho kết quả cuối cùng mà bộ test case hiện có đạt được là bao nhiêu?" },
      figure: null,
      options: [
        { key: "a", en: "50%", vi: "50%" },
        { key: "b", en: "60%", vi: "60%" },
        { key: "c", en: "33.3%", vi: "33,3%" },
        { key: "d", en: "100%", vi: "100%" }
      ],
      answer: ["a"],
      explain: {
        en: "There are 12 boundary values for the final result values: 0, 50, 51, 60, 61, 70, 71, 80, 81, 90, 91, and 100.<br>The test cases cover six of them (TC1 – 91, TC2 – 50, TC3 – 81, TC4 – 60, TC5 – 70 and TC7 – 51).<br>[Note: the official answer text says “TC7 – 51”; in the question TC6 covers 80. Either way six boundary values are covered.]<br>Therefore, the test cases cover 6/12 = 50%.<br><br>Thus:<br>a) Is correct<br>b) Is not correct<br>c) Is not correct<br>d) Is not correct",
        vi: "Có 12 giá trị biên cho kết quả cuối cùng: 0, 50, 51, 60, 61, 70, 71, 80, 81, 90, 91 và 100.<br>Các test case bao phủ sáu giá trị trong số đó (TC1 – 91, TC2 – 50, TC3 – 81, TC4 – 60, TC5 – 70 và TC7 – 51).<br>[Ghi chú: đáp án chính thức ghi “TC7 – 51”; trong đề, TC6 bao phủ giá trị 80. Dù thế nào cũng có sáu giá trị biên được bao phủ.]<br>Vì vậy, các test case bao phủ 6/12 = 50%.<br><br>Do đó:<br>a) Đúng<br>b) Không đúng<br>c) Không đúng<br>d) Không đúng"
      },
      tip: "Với 2-value BVA, mỗi phân vùng có thứ tự đóng góp đúng 2 biên (min và max), kể cả biên ngoài cùng 0 và 100. Liệt kê đủ toàn bộ biên ra giấy trước rồi mới đánh dấu những giá trị đã được test."
    },
    {
      id: "A-22", num: "22", ch: 4, lo: "FL-4.2.3", k: "K3", pick: 1,
      q: { en: "Your favorite bicycle daily rental store has just introduced a new Customer Relationship Management system and asked you, one of their most loyal members, to test it.<br><br>The implemented features are as follows:<ul><li>Anyone can rent a bicycle, but members receive a 20% discount</li><li>However, if the return deadline is missed, the discount is no longer available</li><li>After 15 rentals, members get a gift: a T-Shirt</li></ul>Decision table describing the implemented features looks as follows (see the table).<br><br>Based ONLY on the feature description of the Customer Relationship Management system, which of the above rules describes an impossible situation?",
           vi: "Cửa hàng cho thuê xe đạp theo ngày mà bạn yêu thích vừa đưa vào sử dụng một hệ thống Quản lý quan hệ khách hàng (CRM) mới và nhờ bạn, một trong những hội viên thân thiết nhất, kiểm thử nó.<br><br>Các tính năng đã được triển khai như sau:<ul><li>Ai cũng có thể thuê xe đạp, nhưng hội viên được giảm giá 20%</li><li>Tuy nhiên, nếu trễ hạn trả xe, hội viên không còn được giảm giá</li><li>Sau 15 lần thuê, hội viên được tặng quà: một chiếc áo thun</li></ul>Bảng quyết định (decision table) mô tả các tính năng đã triển khai như sau (xem bảng).<br><br>CHỈ dựa trên mô tả tính năng của hệ thống CRM, quy tắc nào ở trên mô tả một tình huống không thể xảy ra?" },
      figure: {
        en: "<table><tr><th>Conditions</th><th>R1</th><th>R2</th><th>R3</th><th>R4</th><th>R5</th><th>R6</th><th>R7</th><th>R8</th></tr><tr><td>Being a member</td><td>T</td><td>T</td><td>T</td><td>T</td><td>F</td><td>F</td><td>F</td><td>F</td></tr><tr><td>Missed deadline</td><td>T</td><td>F</td><td>T</td><td>F</td><td>T</td><td>F</td><td>F</td><td>T</td></tr><tr><td>15th rental</td><td>F</td><td>F</td><td>T</td><td>T</td><td>F</td><td>F</td><td>T</td><td>T</td></tr><tr><th>Actions</th><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr><tr><td>20% discount</td><td></td><td>X</td><td></td><td>X</td><td></td><td></td><td></td><td></td></tr><tr><td>Gift T-Shirt</td><td></td><td></td><td>X</td><td>X</td><td></td><td></td><td></td><td>X</td></tr></table>",
        vi: "<table><tr><th>Điều kiện</th><th>R1</th><th>R2</th><th>R3</th><th>R4</th><th>R5</th><th>R6</th><th>R7</th><th>R8</th></tr><tr><td>Là hội viên</td><td>T</td><td>T</td><td>T</td><td>T</td><td>F</td><td>F</td><td>F</td><td>F</td></tr><tr><td>Trễ hạn trả xe</td><td>T</td><td>F</td><td>T</td><td>F</td><td>T</td><td>F</td><td>F</td><td>T</td></tr><tr><td>Lần thuê thứ 15</td><td>F</td><td>F</td><td>T</td><td>T</td><td>F</td><td>F</td><td>T</td><td>T</td></tr><tr><th>Hành động</th><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr><tr><td>Giảm giá 20%</td><td></td><td>X</td><td></td><td>X</td><td></td><td></td><td></td><td></td></tr><tr><td>Tặng áo thun</td><td></td><td></td><td>X</td><td>X</td><td></td><td></td><td></td><td>X</td></tr></table>"
      },
      options: [
        { key: "a", en: "R4", vi: "R4" },
        { key: "b", en: "R2", vi: "R2" },
        { key: "c", en: "R6", vi: "R6" },
        { key: "d", en: "R8", vi: "R8" }
      ],
      answer: ["d"],
      explain: {
        en: "a) Is not correct. A member without a missed deadline can get a discount and a gift T-Shirt after 15 bicycle rentals<br>b) Is not correct. A member without a missed deadline can get a discount but no gift T-Shirt until they rented a bicycle 15 times<br>c) Is not correct. Non-members cannot get a discount, even if they did not miss a deadline yet<br>d) Is correct. No discount as a non-member that has also missed a deadline, but only members can receive a gift T-Shirt. Hence, the action is not correct",
        vi: "a) Không đúng. Hội viên không trễ hạn có thể được giảm giá và nhận áo thun sau 15 lần thuê xe<br>b) Không đúng. Hội viên không trễ hạn có thể được giảm giá nhưng chưa nhận áo thun cho đến khi thuê đủ 15 lần<br>c) Không đúng. Người không phải hội viên không được giảm giá, kể cả khi chưa trễ hạn<br>d) Đúng. Người không phải hội viên và đã trễ hạn thì không được giảm giá, nhưng chỉ hội viên mới được tặng áo thun. Do đó hành động (tặng áo) là không đúng"
      },
      tip: "Khi review decision table, đối chiếu từng cột với từng câu trong đặc tả: cột nào cho ra hành động mà đặc tả không cho phép chính là dấu hiệu defect trong bảng hoặc trong yêu cầu. Đây là cách decision table giúp tìm lỗi ngay từ bước kiểm thử tĩnh."
    },
    {
      id: "A-23", num: "23", ch: 4, lo: "FL-4.2.4", k: "K3", pick: 1,
      q: { en: "You test a system whose lifecycle is modeled by the state transition diagram shown below. The system starts in the INIT state and ends its operation in the OFF state.<br><br>What is the MINIMAL number of test cases to achieve valid transitions coverage?",
           vi: "Bạn kiểm thử một hệ thống có vòng đời được mô hình hóa bằng sơ đồ chuyển trạng thái (state transition diagram) bên dưới. Hệ thống bắt đầu ở trạng thái INIT và kết thúc hoạt động ở trạng thái OFF.<br><br>Số test case TỐI THIỂU để đạt độ bao phủ các chuyển trạng thái hợp lệ (valid transitions coverage) là bao nhiêu?" },
      figure: {
        en: "<pre>State transition diagram (start: INIT, end: OFF)\n\nINIT         --test-->    DEBUG MODE\nINIT         --run-->     IN OPERATION\nIN OPERATION --error-->   DEBUG MODE\nIN OPERATION --pause-->   ON HOLD\nON HOLD      --resume-->  IN OPERATION\nDEBUG MODE   --done-->    OFF\nON HOLD      --done-->    OFF</pre>",
        vi: "<pre>Sơ đồ chuyển trạng thái (bắt đầu: INIT, kết thúc: OFF)\n\nINIT         --test-->    DEBUG MODE\nINIT         --run-->     IN OPERATION\nIN OPERATION --error-->   DEBUG MODE\nIN OPERATION --pause-->   ON HOLD\nON HOLD      --resume-->  IN OPERATION\nDEBUG MODE   --done-->    OFF\nON HOLD      --done-->    OFF</pre>"
      },
      options: [
        { key: "a", en: "4", vi: "4" },
        { key: "b", en: "2", vi: "2" },
        { key: "c", en: "7", vi: "7" },
        { key: "d", en: "3", vi: "3" }
      ],
      answer: ["d"],
      explain: {
        en: "\"test\" and \"error\" transitions cannot occur in one test case. Neither can both \"done\" transitions.<br>This means we need at least three test cases to achieve transition coverage. For example:<br>TC1: test, done<br>TC2: run, error, done<br>TC3: run, pause, resume, pause, done<br><br>Thus:<br>a) Is not correct<br>b) Is not correct<br>c) Is not correct<br>d) Is correct",
        vi: "Hai chuyển trạng thái “test” và “error” không thể cùng xuất hiện trong một test case. Hai chuyển trạng thái “done” cũng vậy.<br>Điều đó có nghĩa là cần ít nhất ba test case để đạt độ bao phủ chuyển trạng thái. Ví dụ:<br>TC1: test, done<br>TC2: run, error, done<br>TC3: run, pause, resume, pause, done<br><br>Do đó:<br>a) Không đúng<br>b) Không đúng<br>c) Không đúng<br>d) Đúng"
      },
      tip: "Mẹo đếm nhanh: tìm các chuyển trạng thái “loại trừ nhau” trong cùng một đường đi (hai cách vào DEBUG MODE, hai cách đi tới OFF) — số test tối thiểu ít nhất bằng số lớn nhất các chuyển trạng thái loại trừ nhau. Sau đó dựng thử các đường đi để xác nhận."
    },
    {
      id: "A-24", num: "24", ch: 4, lo: "FL-4.3.1", k: "K2", pick: 1,
      q: { en: "Your test suite achieved 100% statement coverage. What is the consequence of this fact?",
           vi: "Bộ test của bạn đạt 100% độ bao phủ câu lệnh (statement coverage). Hệ quả của điều này là gì?" },
      figure: null,
      options: [
        { key: "a", en: "Each instruction in the code that contains a defect has been executed at least once", vi: "Mọi câu lệnh trong code có chứa defect đều đã được thực thi ít nhất một lần" },
        { key: "b", en: "Any test suite containing more test cases than your test suite will also achieve 100% statement coverage", vi: "Bất kỳ bộ test nào có nhiều test case hơn bộ test của bạn cũng sẽ đạt 100% statement coverage" },
        { key: "c", en: "Each path in the code has been executed at least once", vi: "Mọi đường đi (path) trong code đều đã được thực thi ít nhất một lần" },
        { key: "d", en: "Every combination of input values has been tested at least once", vi: "Mọi tổ hợp giá trị đầu vào đều đã được kiểm thử ít nhất một lần" }
      ],
      answer: ["a"],
      explain: {
        en: "a) Is correct. Since 100% statement coverage is achieved, every statement, including the ones with defects, must have been executed and evaluated at least once<br>b) Is not correct. Coverage depends on what is tested, not on the number of test cases. For example, for code \"if (x==0) y=1\", one test case (x=0) achieves 100% statement coverage, but two test cases (x=1) and (x=2) together achieve only 50% statement coverage<br>c) Is not correct. If there is a loop in the code there may be an infinite number of possible paths, so it is not possible to execute all the possible paths in the code<br>d) Is not correct. Exhaustive testing is not possible (see the seven testing principles section in the syllabus). For example, for code \"input x; print x\" any single test with arbitrary x achieves 100% statement coverage, but covers one input value",
        vi: "a) Đúng. Vì đạt 100% statement coverage nên mọi câu lệnh, kể cả các câu lệnh chứa defect, đều đã được thực thi và đánh giá ít nhất một lần<br>b) Không đúng. Độ bao phủ phụ thuộc vào cái được kiểm thử, không phụ thuộc vào số lượng test case. Ví dụ, với code <code>if (x==0) y=1</code>, một test case (x=0) đạt 100% statement coverage, nhưng hai test case (x=1) và (x=2) cộng lại chỉ đạt 50%<br>c) Không đúng. Nếu code có vòng lặp thì số đường đi có thể là vô hạn, nên không thể thực thi mọi đường đi<br>d) Không đúng. Kiểm thử toàn diện là không thể (xem phần bảy nguyên tắc kiểm thử trong syllabus). Ví dụ, với code <code>input x; print x</code>, một test bất kỳ đạt 100% statement coverage nhưng chỉ bao phủ một giá trị đầu vào"
      },
      tip: "Lưu ý: câu lệnh lỗi “được thực thi” không có nghĩa là lỗi “được phát hiện” — defect có thể chỉ lộ ra với dữ liệu cụ thể. 100% statement coverage là mức sàn, không phải bằng chứng chất lượng."
    },
    {
      id: "A-25", num: "25", ch: 4, lo: "FL-4.3.3", k: "K2", pick: 1,
      q: { en: "Which of the following is NOT true for white-box testing?",
           vi: "Điều nào sau đây KHÔNG đúng với kiểm thử hộp trắng (white-box testing)?" },
      figure: null,
      options: [
        { key: "a", en: "During white-box testing the entire software implementation is considered", vi: "Trong kiểm thử hộp trắng, toàn bộ phần hiện thực của phần mềm được xem xét" },
        { key: "b", en: "White-box coverage metrics can help identify additional tests to increase code coverage", vi: "Các chỉ số bao phủ hộp trắng có thể giúp xác định thêm test để tăng độ bao phủ code" },
        { key: "c", en: "White-box test techniques can be used in static testing", vi: "Kỹ thuật kiểm thử hộp trắng có thể được dùng trong kiểm thử tĩnh" },
        { key: "d", en: "White-box testing can help identify gaps in requirements implementation", vi: "Kiểm thử hộp trắng có thể giúp phát hiện khoảng trống trong việc hiện thực yêu cầu" }
      ],
      answer: ["d"],
      explain: {
        en: "a) Is not correct. The fundamental strength of white-box test techniques is that the entire software implementation is taken into account during testing<br>b) Is not correct. White-box coverage measures provide an objective measure of coverage and provide the necessary information to allow additional tests to be generated to increase this coverage<br>c) Is not correct. White-box test techniques can be used to perform reviews (static testing)<br>d) Is correct. This is the weakness of the white-box test techniques. They are not able to identify the missing implementation, because they are based solely on the test object structure, not on the requirements specification",
        vi: "a) Không đúng (tức là phát biểu đúng). Điểm mạnh cơ bản của kỹ thuật hộp trắng là toàn bộ phần hiện thực phần mềm được xem xét khi kiểm thử<br>b) Không đúng. Các thước đo bao phủ hộp trắng cung cấp phép đo khách quan và thông tin cần thiết để sinh thêm test nhằm tăng độ bao phủ<br>c) Không đúng. Kỹ thuật hộp trắng có thể dùng khi thực hiện review (kiểm thử tĩnh)<br>d) Đúng. Đây là điểm yếu của kỹ thuật hộp trắng: chúng không thể phát hiện phần bị thiếu trong hiện thực, vì chỉ dựa trên cấu trúc của đối tượng kiểm thử chứ không dựa trên đặc tả yêu cầu"
      },
      tip: "Code không thể “bao phủ” thứ chưa được viết ra: tính năng bị thiếu chỉ lộ ra khi đối chiếu với yêu cầu (hộp đen) hoặc kinh nghiệm. Vì vậy coverage code cao vẫn cần đi kèm traceability tới yêu cầu."
    },
    {
      id: "A-26", num: "26", ch: 4, lo: "FL-4.4.1", k: "K2", pick: 1,
      q: { en: "Which of the following BEST describes the concept behind error guessing?",
           vi: "Điều nào sau đây mô tả ĐÚNG NHẤT ý tưởng đằng sau kỹ thuật đoán lỗi (error guessing)?" },
      figure: null,
      options: [
        { key: "a", en: "Error guessing involves using your knowledge and experience of defects found in the past and typical errors made by developers", vi: "Đoán lỗi là sử dụng kiến thức và kinh nghiệm về các defect đã tìm thấy trong quá khứ và các sai lầm điển hình mà developer hay mắc phải" },
        { key: "b", en: "Error guessing involves using your personal experience of development and the errors you made as a developer", vi: "Đoán lỗi là sử dụng kinh nghiệm phát triển cá nhân và những sai lầm bạn từng mắc khi làm developer" },
        { key: "c", en: "Error guessing requires you to imagine that you are the user of the test object and to guess errors the user could make interacting with it", vi: "Đoán lỗi yêu cầu bạn tưởng tượng mình là người dùng của đối tượng kiểm thử và đoán những lỗi người dùng có thể mắc khi tương tác với nó" },
        { key: "d", en: "Error guessing requires you to rapidly duplicate the development task to identify the sort of errors a developer might make", vi: "Đoán lỗi yêu cầu bạn nhanh chóng làm lại công việc phát triển để xác định loại sai lầm mà developer có thể mắc" }
      ],
      answer: ["a"],
      explain: {
        en: "a) Is correct. The basic concept behind error guessing is that the tester tries to guess what errors may have been made by the developer and what defects may be in the test object based on past experience (and sometimes checklists)<br>b) Is not correct. Although a tester who used to be a developer may use their personal experience to help them when performing error guessing, the test technique is not based on prior knowledge of development<br>c) Is not correct. Error guessing is not a usability technique for guessing how users may fail to interact with the test object<br>d) Is not correct. Duplicating the development task has several flaws that make it impractical, such as the tester having equivalent skills to the developer and the time involved to perform the development. It is not error guessing",
        vi: "a) Đúng. Ý tưởng cơ bản của đoán lỗi là tester cố gắng đoán những sai lầm developer có thể đã mắc và những defect có thể tồn tại trong đối tượng kiểm thử, dựa trên kinh nghiệm quá khứ (và đôi khi dựa trên checklist)<br>b) Không đúng. Dù tester từng là developer có thể dùng kinh nghiệm cá nhân để hỗ trợ việc đoán lỗi, kỹ thuật này không dựa trên kiến thức phát triển trước đó<br>c) Không đúng. Đoán lỗi không phải là kỹ thuật usability để đoán người dùng có thể thao tác sai như thế nào<br>d) Không đúng. Làm lại công việc phát triển có nhiều nhược điểm khiến nó không thực tế, như tester phải có kỹ năng tương đương developer và tốn thời gian phát triển. Đó không phải là đoán lỗi"
      },
      tip: "Hãy nuôi một “kho lỗi” của dự án (từ bug tracker, sự cố production) — đó là nguyên liệu tốt nhất cho error guessing và fault attack. Lỗi điển hình: null/rỗng, chia cho 0, sai biên, sai múi giờ, ký tự đặc biệt."
    },
    {
      id: "A-27", num: "27", ch: 4, lo: "FL-4.4.2", k: "K2", pick: 1,
      q: { en: "In your project there has been a delay in the release of a brand-new application and test execution started late, but you have very detailed domain knowledge and good analytical skills. The full list of requirements has not yet been shared with the team, but management is asking for some test results to be presented.<br><br>Which test technique fits BEST in this situation?",
           vi: "Trong dự án của bạn, việc phát hành một ứng dụng hoàn toàn mới bị chậm trễ và việc thực thi kiểm thử bắt đầu muộn, nhưng bạn có kiến thức nghiệp vụ rất chi tiết và kỹ năng phân tích tốt. Danh sách đầy đủ các yêu cầu vẫn chưa được chia sẻ với nhóm, nhưng ban quản lý đang yêu cầu trình bày một số kết quả kiểm thử.<br><br>Kỹ thuật kiểm thử nào phù hợp NHẤT trong tình huống này?" },
      figure: null,
      options: [
        { key: "a", en: "Checklist-based testing", vi: "Kiểm thử dựa trên checklist (checklist-based testing)" },
        { key: "b", en: "Error guessing", vi: "Đoán lỗi (error guessing)" },
        { key: "c", en: "Exploratory testing", vi: "Kiểm thử khám phá (exploratory testing)" },
        { key: "d", en: "Branch testing", vi: "Kiểm thử nhánh (branch testing)" }
      ],
      answer: ["c"],
      explain: {
        en: "a) Is not correct. This is a new product. You probably do not have a checklist yet and test conditions might not be known due to missing requirements<br>b) Is not correct. This is a new product. You probably do not have enough information to make correct error guesses<br>c) Is correct. Exploratory testing is most useful when there are few known specifications and/or there is a pressing timeline for testing<br>d) Is not correct. Branch testing is time-consuming, and your management is asking about some test results now. Also, branch testing does not involve domain knowledge",
        vi: "a) Không đúng. Đây là sản phẩm mới. Có lẽ bạn chưa có checklist và các test condition có thể chưa được biết do thiếu yêu cầu<br>b) Không đúng. Đây là sản phẩm mới. Có lẽ bạn chưa có đủ thông tin để đoán lỗi chính xác<br>c) Đúng. Kiểm thử khám phá hữu ích nhất khi có ít đặc tả và/hoặc thời gian kiểm thử gấp rút<br>d) Không đúng. Kiểm thử nhánh tốn thời gian, trong khi ban quản lý đang cần kết quả ngay. Ngoài ra, kiểm thử nhánh không dựa vào kiến thức nghiệp vụ"
      },
      tip: "Tín hiệu chọn exploratory testing: đặc tả thiếu/chưa đầy đủ + thời gian gấp + tester giàu kinh nghiệm nghiệp vụ. Thực tế nên chạy theo session có charter rõ ràng để vẫn có kết quả báo cáo được cho quản lý."
    },
    {
      id: "A-28", num: "28", ch: 4, lo: "FL-4.5.2", k: "K2", pick: 1,
      q: { en: "Which of the following BEST describes the way acceptance criteria can be documented?",
           vi: "Điều nào sau đây mô tả ĐÚNG NHẤT cách có thể tài liệu hóa tiêu chí chấp nhận (acceptance criteria)?" },
      figure: null,
      options: [
        { key: "a", en: "Performing retrospectives to determine the actual needs of the stakeholders regarding a given user story", vi: "Tổ chức retrospective để xác định nhu cầu thực sự của các bên liên quan đối với một user story" },
        { key: "b", en: "Using the given/when/then format to describe an example test condition related to a given user story", vi: "Sử dụng định dạng given/when/then để mô tả một ví dụ về test condition liên quan đến một user story" },
        { key: "c", en: "Using verbal communication to reduce the risk of misunderstanding the acceptance criteria by others", vi: "Sử dụng giao tiếp bằng lời để giảm rủi ro người khác hiểu sai tiêu chí chấp nhận" },
        { key: "d", en: "Documenting risks related to a given user story in a test plan to facilitate the risk-based testing of a given user story", vi: "Ghi lại các rủi ro liên quan đến một user story trong test plan để hỗ trợ kiểm thử dựa trên rủi ro cho user story đó" }
      ],
      answer: ["b"],
      explain: {
        en: "a) Is not correct. Retrospectives are used to capture lessons learned and to improve the development and testing process, not to document the acceptance criteria<br>b) Is correct. This is the standard way to document acceptance criteria<br>c) Is not correct. Verbal communication does not allow to physically document the acceptance criteria as part of a user story (\"card\" aspect in the 3C's model)<br>d) Is not correct. Acceptance criteria are related to a user story, not a test plan. Also, acceptance criteria are the conditions that have to be fulfilled to decide if the user story is complete. Risks are not such conditions",
        vi: "a) Không đúng. Retrospective dùng để ghi nhận bài học kinh nghiệm và cải tiến quy trình phát triển, kiểm thử, không dùng để tài liệu hóa tiêu chí chấp nhận<br>b) Đúng. Đây là cách tiêu chuẩn để tài liệu hóa tiêu chí chấp nhận<br>c) Không đúng. Giao tiếp bằng lời không cho phép ghi lại tiêu chí chấp nhận thành tài liệu như một phần của user story (khía cạnh “card” trong mô hình 3C)<br>d) Không đúng. Tiêu chí chấp nhận gắn với user story chứ không phải test plan. Hơn nữa, tiêu chí chấp nhận là các điều kiện phải thỏa mãn để quyết định user story đã hoàn thành; rủi ro không phải là các điều kiện như vậy"
      },
      tip: "Syllabus nêu hai dạng viết acceptance criteria: hướng kịch bản (Given/When/Then) và hướng quy tắc (danh sách gạch đầu dòng, bảng). Viết theo Given/When/Then giúp chuyển thẳng thành test ATDD/BDD."
    },
    {
      id: "A-29", num: "29", ch: 4, lo: "FL-4.5.3", k: "K3", pick: 1,
      q: { en: "Consider the following user story:<br><br><i>As an Editor<br>I want to review content before it is published<br>so that I can ensure the grammar is correct</i><br><br>and its acceptance criteria:<ul><li>The user can log in to the content management system with \"Editor\" role</li><li>The editor can view existing content pages</li><li>The editor can edit the page content</li><li>The editor can add markup comments</li><li>The editor can save changes</li><li>The editor can reassign to the \"content owner\" role to make updates</li></ul>Which of the following is the BEST example of an ATDD test for this user story?",
           vi: "Xét user story sau:<br><br><i>As an Editor<br>I want to review content before it is published<br>so that I can ensure the grammar is correct</i><br>(Là một Biên tập viên, tôi muốn review nội dung trước khi xuất bản để đảm bảo ngữ pháp chính xác)<br><br>và các tiêu chí chấp nhận của nó:<ul><li>Người dùng có thể đăng nhập vào hệ thống quản lý nội dung với vai trò “Editor”</li><li>Biên tập viên có thể xem các trang nội dung hiện có</li><li>Biên tập viên có thể chỉnh sửa nội dung trang</li><li>Biên tập viên có thể thêm bình luận đánh dấu (markup comment)</li><li>Biên tập viên có thể lưu thay đổi</li><li>Biên tập viên có thể chuyển giao cho vai trò “content owner” để cập nhật</li></ul>Đâu là ví dụ TỐT NHẤT về một test ATDD cho user story này?" },
      figure: null,
      options: [
        { key: "a", en: "Test if the editor can save the document after edit the page content", vi: "Kiểm thử xem biên tập viên có thể lưu tài liệu sau khi chỉnh sửa nội dung trang hay không" },
        { key: "b", en: "Test if the content owner can log in and make updates to the content", vi: "Kiểm thử xem content owner có thể đăng nhập và cập nhật nội dung hay không" },
        { key: "c", en: "Test if the editor can schedule the edited content for publication", vi: "Kiểm thử xem biên tập viên có thể lên lịch xuất bản nội dung đã chỉnh sửa hay không" },
        { key: "d", en: "Test if the editor can reassign to another editor to make updates", vi: "Kiểm thử xem biên tập viên có thể chuyển giao cho một biên tập viên khác để cập nhật hay không" }
      ],
      answer: ["a"],
      explain: {
        en: "a) Is correct. This test covers two acceptance criteria: one about editing the document and one about saving changes<br>b) Is not correct. Acceptance criteria cover the editor activities, not the content owner activities<br>c) Is not correct. Scheduling the edited content for publication may be a nice feature, but it is not covered by the acceptance criteria<br>d) Is not correct. Acceptance criteria state about reassigning from an editor to the content owner, not to another editor",
        vi: "a) Đúng. Test này bao phủ hai tiêu chí chấp nhận: một về chỉnh sửa tài liệu và một về lưu thay đổi<br>b) Không đúng. Tiêu chí chấp nhận bao phủ hoạt động của biên tập viên, không phải của content owner<br>c) Không đúng. Lên lịch xuất bản có thể là tính năng hay, nhưng không nằm trong tiêu chí chấp nhận<br>d) Không đúng. Tiêu chí chấp nhận nói về việc chuyển giao từ biên tập viên sang content owner, không phải sang biên tập viên khác"
      },
      tip: "Test ATDD phải truy vết được về một hoặc nhiều acceptance criteria cụ thể. Phương án nghe hợp lý nhưng nói về tính năng/vai trò không có trong AC (lên lịch, content owner tự đăng nhập) là bẫy."
    },
    {
      id: "A-30", num: "30", ch: 5, lo: "FL-5.1.2", k: "K1", pick: 1,
      q: { en: "How do testers add value to iteration and release planning?",
           vi: "Tester tạo giá trị cho việc lập kế hoạch iteration và kế hoạch phát hành (release planning) như thế nào?" },
      figure: null,
      options: [
        { key: "a", en: "Testers determine the priority of the user stories to be developed", vi: "Tester xác định mức độ ưu tiên của các user story sẽ được phát triển" },
        { key: "b", en: "Testers focus only on the functional aspects of the system to be tested", vi: "Tester chỉ tập trung vào các khía cạnh chức năng của hệ thống cần kiểm thử" },
        { key: "c", en: "Testers participate in the detailed risk identification and risk assessment of user stories", vi: "Tester tham gia vào việc nhận diện và đánh giá rủi ro chi tiết của các user story" },
        { key: "d", en: "Testers guarantee the release of high-quality software through early test design during the release planning", vi: "Tester đảm bảo phát hành phần mềm chất lượng cao nhờ thiết kế test sớm trong giai đoạn lập kế hoạch phát hành" }
      ],
      answer: ["c"],
      explain: {
        en: "a) Is not correct. Priorities for user stories are determined by the business representative together with the development team<br>b) Is not correct. Testers focus on both functional and non-functional aspects of the system to be tested<br>c) Is correct. According to the syllabus, this is one of the ways testers add value to iteration and release planning<br>d) Is not correct. Early test design is not part of release planning. Early test design does not automatically guarantee the release of quality software",
        vi: "a) Không đúng. Mức độ ưu tiên của user story do đại diện nghiệp vụ cùng nhóm phát triển xác định<br>b) Không đúng. Tester tập trung vào cả khía cạnh chức năng và phi chức năng của hệ thống cần kiểm thử<br>c) Đúng. Theo syllabus, đây là một trong những cách tester tạo giá trị cho việc lập kế hoạch iteration và phát hành<br>d) Không đúng. Thiết kế test sớm không phải là một phần của release planning, và cũng không tự động đảm bảo phát hành phần mềm chất lượng"
      },
      tip: "Trong sprint planning, tester đóng góp bằng cách: nhận diện rủi ro của story, ước lượng effort test, xác định cách tiếp cận test và đảm bảo story đủ kiểm thử được. Những từ như “guarantee/đảm bảo” trong phương án thường là dấu hiệu sai."
    },
    {
      id: "A-31", num: "31", ch: 5, lo: "FL-5.1.3", k: "K2", pick: 2,
      q: { en: "Which TWO of the following options are the exit criteria for testing a system?",
           vi: "HAI phương án nào sau đây là tiêu chí kết thúc (exit criteria) cho việc kiểm thử một hệ thống?" },
      figure: null,
      options: [
        { key: "a", en: "Test environment readiness", vi: "Môi trường kiểm thử đã sẵn sàng" },
        { key: "b", en: "The ability to log in to the test object by the tester", vi: "Tester có thể đăng nhập vào đối tượng kiểm thử" },
        { key: "c", en: "Estimated defect density is reached", vi: "Đạt được mật độ defect ước tính" },
        { key: "d", en: "Requirements are translated into given/when/then format", vi: "Yêu cầu đã được chuyển sang định dạng given/when/then" },
        { key: "e", en: "Regression tests are automated", vi: "Các test hồi quy đã được tự động hóa" }
      ],
      answer: ["c", "e"],
      explain: {
        en: "a) Is not correct. Test environment readiness is a resource availability criterion; hence it belongs to the entry criteria<br>b) Is not correct. This is a resource availability criterion; hence it belongs to the entry criteria<br>c) Is correct. Estimated defect density is a measure of diligence; hence it belongs to the exit criteria.<br>d) Is not correct. Requirements translated into a given format result in testable requirements; hence it belongs to the entry criteria<br>e) Is correct. Automation of regression tests is a completion criterion; hence it belongs to the exit criteria",
        vi: "a) Không đúng. Môi trường kiểm thử sẵn sàng là tiêu chí về sự sẵn có của tài nguyên, do đó thuộc tiêu chí bắt đầu (entry criteria)<br>b) Không đúng. Đây là tiêu chí về sự sẵn có của tài nguyên, do đó thuộc entry criteria<br>c) Đúng. Mật độ defect ước tính là thước đo mức độ kỹ lưỡng (diligence), do đó thuộc exit criteria<br>d) Không đúng. Yêu cầu được chuyển sang một định dạng cụ thể tạo ra yêu cầu có thể kiểm thử được, do đó thuộc entry criteria<br>e) Đúng. Tự động hóa test hồi quy là một tiêu chí hoàn thành, do đó thuộc exit criteria"
      },
      tip: "Entry criteria trả lời “đã đủ điều kiện để BẮT ĐẦU chưa?” (môi trường, quyền truy cập, test basis sẵn sàng). Exit criteria trả lời “đã đủ để DỪNG chưa?” (độ bao phủ, mật độ defect, số lỗi còn mở, công việc hoàn tất)."
    },
    {
      id: "A-32", num: "32", ch: 5, lo: "FL-5.1.4", k: "K3", pick: 1,
      q: { en: "Your team uses the three-point estimation technique to estimate the test effort for a new high-risk feature. The following estimates were made:<ul><li>Most optimistic estimation: 2 person-hours</li><li>Most likely estimation: 11 person-hours</li><li>Most pessimistic estimation: 14 person-hours</li></ul>What is the final estimate?",
           vi: "Nhóm của bạn dùng kỹ thuật ước lượng ba điểm (three-point estimation) để ước lượng nỗ lực kiểm thử cho một tính năng mới có rủi ro cao. Các ước lượng như sau:<ul><li>Ước lượng lạc quan nhất: 2 người-giờ</li><li>Ước lượng khả dĩ nhất: 11 người-giờ</li><li>Ước lượng bi quan nhất: 14 người-giờ</li></ul>Ước lượng cuối cùng là bao nhiêu?" },
      figure: null,
      options: [
        { key: "a", en: "9 person-hours", vi: "9 người-giờ" },
        { key: "b", en: "14 person-hours", vi: "14 người-giờ" },
        { key: "c", en: "11 person-hours", vi: "11 người-giờ" },
        { key: "d", en: "10 person-hours", vi: "10 người-giờ" }
      ],
      answer: ["d"],
      explain: {
        en: "In the three-point estimation technique:<br>E = (optimistic + 4*most likely + pessimistic)/6<br>E = (2+(4*11)+14)/6 = 10<br><br>Thus:<br>a) Is not correct<br>b) Is not correct<br>c) Is not correct<br>d) Is correct",
        vi: "Trong kỹ thuật ước lượng ba điểm:<br>E = (lạc quan + 4*khả dĩ nhất + bi quan)/6<br>E = (2+(4*11)+14)/6 = 10<br><br>Do đó:<br>a) Không đúng<br>b) Không đúng<br>c) Không đúng<br>d) Đúng"
      },
      tip: "Thuộc lòng công thức E = (a + 4m + b)/6 và độ lệch SD = (b − a)/6. Phương án nhiễu thường là trung bình cộng đơn giản (a+m+b)/3 = 9 hoặc chính giá trị m."
    },
    {
      id: "A-33", num: "33", ch: 5, lo: "FL-5.1.5", k: "K3", pick: 1,
      q: { en: "You are testing a mobile application that allows users to find a nearby restaurant based on the type of food they want to eat. Consider the following list of test cases, priorities (i.e., a smaller number means a higher priority), and dependencies:<br><table><tr><th>Test case number</th><th>Test condition covered</th><th>Priority</th><th>Logical dependency</th></tr><tr><td>TC 001</td><td>Select type of food</td><td>3</td><td>none</td></tr><tr><td>TC 002</td><td>Select restaurant</td><td>2</td><td>TC 001</td></tr><tr><td>TC 003</td><td>Get direction</td><td>1</td><td>TC 002</td></tr><tr><td>TC 004</td><td>Call restaurant</td><td>2</td><td>TC 002</td></tr><tr><td>TC 005</td><td>Make reservation</td><td>3</td><td>TC 002</td></tr></table>Which of the following test cases should be executed as the third one?",
           vi: "Bạn đang kiểm thử một ứng dụng di động cho phép người dùng tìm nhà hàng gần đó theo loại món ăn họ muốn. Xét danh sách test case, mức ưu tiên (số càng nhỏ thì ưu tiên càng cao) và các phụ thuộc sau:<br><table><tr><th>Mã test case</th><th>Test condition được bao phủ</th><th>Ưu tiên</th><th>Phụ thuộc logic</th></tr><tr><td>TC 001</td><td>Chọn loại món ăn</td><td>3</td><td>không có</td></tr><tr><td>TC 002</td><td>Chọn nhà hàng</td><td>2</td><td>TC 001</td></tr><tr><td>TC 003</td><td>Xem chỉ đường</td><td>1</td><td>TC 002</td></tr><tr><td>TC 004</td><td>Gọi điện cho nhà hàng</td><td>2</td><td>TC 002</td></tr><tr><td>TC 005</td><td>Đặt bàn</td><td>3</td><td>TC 002</td></tr></table>Test case nào sau đây nên được thực thi thứ ba?" },
      figure: null,
      options: [
        { key: "a", en: "TC 003", vi: "TC 003" },
        { key: "b", en: "TC 005", vi: "TC 005" },
        { key: "c", en: "TC 002", vi: "TC 002" },
        { key: "d", en: "TC 001", vi: "TC 001" }
      ],
      answer: ["a"],
      explain: {
        en: "Test TC 001 must come first, followed by TC 002, to satisfy dependencies. Afterwards, TC 003 to satisfy priority and then TC 004, followed by TC 005.<br><br>Thus:<br>a) Is correct<br>b) Is not correct<br>c) Is not correct<br>d) Is not correct",
        vi: "TC 001 phải chạy đầu tiên, tiếp theo là TC 002, để thỏa mãn các phụ thuộc. Sau đó là TC 003 theo mức ưu tiên, rồi TC 004 và cuối cùng TC 005.<br><br>Do đó:<br>a) Đúng<br>b) Không đúng<br>c) Không đúng<br>d) Không đúng"
      },
      tip: "Thứ tự xử lý: phụ thuộc trước, ưu tiên sau. Ở mỗi bước, chỉ chọn trong số các test đã “mở khóa” (đã chạy xong test tiền đề), rồi lấy test có ưu tiên cao nhất."
    },
    {
      id: "A-34", num: "34", ch: 5, lo: "FL-5.1.7", k: "K2", pick: 1,
      q: { en: "Consider the following test categories (1-4) and agile testing quadrants (A-D):<ol><li>Usability testing</li><li>Component testing</li><li>Functional testing</li><li>Reliability testing</li></ol>A. Agile testing quadrant Q1: technology facing, supporting the development team<br>B. Agile testing quadrant Q2: business facing, supporting the development team<br>C. Agile testing quadrant Q3: business facing, critique the product<br>D. Agile testing quadrant Q4: technology facing, critique the product<br><br>How do the following test categories map onto the agile testing quadrants?",
           vi: "Xét các loại kiểm thử (1-4) và các góc phần tư kiểm thử Agile (testing quadrants) (A-D) sau:<ol><li>Kiểm thử khả năng sử dụng (usability testing)</li><li>Kiểm thử thành phần (component testing)</li><li>Kiểm thử chức năng (functional testing)</li><li>Kiểm thử độ tin cậy (reliability testing)</li></ol>A. Góc phần tư Q1: hướng công nghệ, hỗ trợ nhóm phát triển<br>B. Góc phần tư Q2: hướng nghiệp vụ, hỗ trợ nhóm phát triển<br>C. Góc phần tư Q3: hướng nghiệp vụ, phản biện sản phẩm<br>D. Góc phần tư Q4: hướng công nghệ, phản biện sản phẩm<br><br>Các loại kiểm thử trên tương ứng với các góc phần tư Agile như thế nào?" },
      figure: null,
      options: [
        { key: "a", en: "1C, 2A, 3B, 4D", vi: "1C, 2A, 3B, 4D" },
        { key: "b", en: "1D, 2A, 3C, 4B", vi: "1D, 2A, 3C, 4B" },
        { key: "c", en: "1C, 2B, 3D, 4A", vi: "1C, 2B, 3D, 4A" },
        { key: "d", en: "1D, 2B, 3C, 4A", vi: "1D, 2B, 3C, 4A" }
      ],
      answer: ["a"],
      explain: {
        en: "Considering:<br>• Usability testing is in Q3 (1 – C)<br>• Component testing is in Q1 (2 – A)<br>• Functional testing is in Q2 (3 – B)<br>• Reliability testing is in Q4 (4 – D)<br><br>Thus:<br>a) Is correct<br>b) Is not correct<br>c) Is not correct<br>d) Is not correct",
        vi: "Xét:<br>• Usability testing thuộc Q3 (1 – C)<br>• Component testing thuộc Q1 (2 – A)<br>• Functional testing thuộc Q2 (3 – B)<br>• Reliability testing thuộc Q4 (4 – D)<br><br>Do đó:<br>a) Đúng<br>b) Không đúng<br>c) Không đúng<br>d) Không đúng"
      },
      tip: "Nhớ: Q1 = unit/component (tự động, kỹ thuật); Q2 = functional, story test, prototype; Q3 = exploratory, usability, UAT (thủ công, người dùng); Q4 = phi chức năng kỹ thuật như performance, security, reliability."
    },
    {
      id: "A-35", num: "35", ch: 5, lo: "FL-5.2.4", k: "K2", pick: 1,
      q: { en: "During a risk analysis the following risk was identified and assessed:<ul><li>Risk: Response time is too long to generate a report</li><li>Risk likelihood: medium; risk impact: high</li><li>Response to risk:<ul><li>An independent test team performs performance efficiency testing during system testing</li><li>A selected sample of end users performs alpha testing and beta testing before the release</li></ul></li></ul>What measure is proposed to be taken in response to this analyzed risk?",
           vi: "Trong quá trình phân tích rủi ro, rủi ro sau đã được nhận diện và đánh giá:<ul><li>Rủi ro: Thời gian phản hồi khi tạo báo cáo quá dài</li><li>Khả năng xảy ra: trung bình; mức tác động: cao</li><li>Ứng phó rủi ro:<ul><li>Một nhóm kiểm thử độc lập thực hiện kiểm thử hiệu năng (performance efficiency) trong giai đoạn kiểm thử hệ thống</li><li>Một nhóm người dùng cuối được chọn thực hiện alpha testing và beta testing trước khi phát hành</li></ul></li></ul>Biện pháp nào được đề xuất để ứng phó với rủi ro đã phân tích này?" },
      figure: null,
      options: [
        { key: "a", en: "Risk acceptance", vi: "Chấp nhận rủi ro (risk acceptance)" },
        { key: "b", en: "Contingency plan", vi: "Kế hoạch dự phòng (contingency plan)" },
        { key: "c", en: "Risk mitigation", vi: "Giảm thiểu rủi ro (risk mitigation)" },
        { key: "d", en: "Risk transfer", vi: "Chuyển giao rủi ro (risk transfer)" }
      ],
      answer: ["c"],
      explain: {
        en: "a) Is not correct. We do not accept the risk; concrete actions are proposed<br>b) Is not correct. No contingency plans are proposed<br>c) Is correct. The proposed actions are related to testing, which is a form of risk mitigation<br>d) Is not correct. Risk is not transferred but mitigated",
        vi: "a) Không đúng. Chúng ta không chấp nhận rủi ro; các hành động cụ thể đã được đề xuất<br>b) Không đúng. Không có kế hoạch dự phòng nào được đề xuất<br>c) Đúng. Các hành động đề xuất liên quan đến kiểm thử, vốn là một hình thức giảm thiểu rủi ro<br>d) Không đúng. Rủi ro không được chuyển giao mà được giảm thiểu"
      },
      tip: "Kiểm thử chính là công cụ giảm thiểu rủi ro sản phẩm (mitigation). Contingency plan là “nếu rủi ro xảy ra thì làm gì” (ví dụ: rollback, phương án thủ công), còn transfer là chuyển cho bên khác (bảo hiểm, nhà cung cấp)."
    },
    {
      id: "A-36", num: "36", ch: 5, lo: "FL-5.3.3", k: "K2", pick: 1,
      q: { en: "Which work product can be used by an agile team to show the amount of work that has been completed and the amount of total work remaining for a given iteration?",
           vi: "Sản phẩm công việc nào có thể được nhóm Agile dùng để thể hiện khối lượng công việc đã hoàn thành và tổng khối lượng công việc còn lại trong một iteration?" },
      figure: null,
      options: [
        { key: "a", en: "Acceptance criteria", vi: "Tiêu chí chấp nhận (acceptance criteria)" },
        { key: "b", en: "Defect report", vi: "Báo cáo defect (defect report)" },
        { key: "c", en: "Test completion report", vi: "Báo cáo hoàn tất kiểm thử (test completion report)" },
        { key: "d", en: "Burndown chart", vi: "Biểu đồ burndown (burndown chart)" }
      ],
      answer: ["d"],
      explain: {
        en: "a) Is not correct. Acceptance criteria are the conditions used to decide whether the user story is ready. They cannot show work progress<br>b) Is not correct. Defect reports inform about the defects. They do not show work progress<br>c) Is not correct. Test completion report can be created after the iteration is finished, so it will not show the progress continuously within an iteration<br>d) Is correct. Burndown charts are a graphical representation of work left to do versus time remaining. They are updated daily, so they can continuously show the work progress",
        vi: "a) Không đúng. Tiêu chí chấp nhận là các điều kiện dùng để quyết định user story đã sẵn sàng hay chưa. Chúng không thể hiện tiến độ công việc<br>b) Không đúng. Báo cáo defect cung cấp thông tin về defect, không thể hiện tiến độ công việc<br>c) Không đúng. Báo cáo hoàn tất kiểm thử được lập sau khi iteration kết thúc, nên không thể hiện tiến độ liên tục trong iteration<br>d) Đúng. Burndown chart là biểu đồ thể hiện khối lượng công việc còn lại so với thời gian còn lại. Nó được cập nhật hằng ngày nên thể hiện tiến độ công việc một cách liên tục"
      },
      tip: "Burndown chart là kênh truyền đạt tiến độ “nhìn là hiểu” trong daily stand-up. Nếu đường thực tế đi ngang nhiều ngày, đó là tín hiệu cần điều khiển (test control) sớm, đừng đợi cuối sprint."
    },
    {
      id: "A-37", num: "37", ch: 5, lo: "FL-5.4.1", k: "K2", pick: 1,
      q: { en: "You need to update one of the automated test scripts to be in line with a new requirement. Which process indicates that you create a new version of the test script in the test repository?",
           vi: "Bạn cần cập nhật một test script tự động cho phù hợp với một yêu cầu mới. Quy trình nào chỉ ra rằng bạn tạo một phiên bản mới của test script trong kho lưu trữ test (test repository)?" },
      figure: null,
      options: [
        { key: "a", en: "Traceability management", vi: "Quản lý truy vết (traceability management)" },
        { key: "b", en: "Maintenance testing", vi: "Kiểm thử bảo trì (maintenance testing)" },
        { key: "c", en: "Configuration management", vi: "Quản lý cấu hình (configuration management)" },
        { key: "d", en: "Requirements engineering", vi: "Kỹ nghệ yêu cầu (requirements engineering)" }
      ],
      answer: ["c"],
      explain: {
        en: "a) Is not correct. Traceability is the relationship between two or more work products, not between different versions of the same work product<br>b) Is not correct. Maintenance testing is about testing changes; it is not related closely to versioning<br>c) Is correct. To support testing, configuration management may involve the version control of all test items<br>d) Is not correct. Requirements engineering is the elicitation, documentation, and management of requirements; it is not closely related to test script versioning",
        vi: "a) Không đúng. Truy vết là mối quan hệ giữa hai hoặc nhiều sản phẩm công việc, không phải giữa các phiên bản khác nhau của cùng một sản phẩm công việc<br>b) Không đúng. Kiểm thử bảo trì là kiểm thử các thay đổi; nó không liên quan chặt chẽ đến việc quản lý phiên bản<br>c) Đúng. Để hỗ trợ kiểm thử, quản lý cấu hình có thể bao gồm kiểm soát phiên bản của mọi hạng mục kiểm thử<br>d) Không đúng. Kỹ nghệ yêu cầu là việc thu thập, tài liệu hóa và quản lý yêu cầu; nó không liên quan chặt chẽ đến việc quản lý phiên bản test script"
      },
      tip: "Trên dự án thật, test script tự động nên nằm cùng Git với code (hoặc repo riêng có tag theo bản build) để luôn biết phiên bản test nào chạy với phiên bản sản phẩm nào. Từ khóa “version/phiên bản” gần như luôn trỏ tới configuration management."
    },
    {
      id: "A-38", num: "38", ch: 5, lo: "FL-5.5.1", k: "K3", pick: 1,
      q: { en: "You received the following defect report from the developers stating that the anomaly described in this test report is not reproducible.<br><br><i><b>Application hangs up</b><br>2022-May-03 – John Doe – Rejected<br>The application hangs up after entering \"Test input: $ä\" in the Name field on the new user creation screen. Tried to log off, log in with test_admin01 account, same issue. Tried with other test admin accounts, same issue. No error message received; log (see attached) contains fatal error notification. Based on the test case TC-1305, the application should accept the provided input and create the user. Please fix with high priority, this feature is related to REQ-0012, which is a critical new business requirement.</i><br><br>What critical information is MISSING from this test report that would have been useful for the developers?",
           vi: "Bạn nhận được báo cáo defect sau từ các developer, kèm nhận định rằng sự bất thường (anomaly) được mô tả trong báo cáo này không thể tái hiện.<br><br><i><b>Application hangs up</b> (Ứng dụng bị treo)<br>2022-May-03 – John Doe – Rejected<br>Ứng dụng bị treo sau khi nhập “Test input: $ä” vào trường Name trên màn hình tạo người dùng mới. Đã thử đăng xuất, đăng nhập bằng tài khoản test_admin01, vẫn lỗi. Đã thử với các tài khoản test admin khác, vẫn lỗi. Không nhận được thông báo lỗi; log (xem tệp đính kèm) có thông báo lỗi nghiêm trọng (fatal error). Theo test case TC-1305, ứng dụng phải chấp nhận đầu vào đã cung cấp và tạo người dùng. Vui lòng sửa với độ ưu tiên cao, tính năng này liên quan đến REQ-0012, một yêu cầu nghiệp vụ mới quan trọng.</i><br><br>Thông tin quan trọng nào BỊ THIẾU trong báo cáo này mà lẽ ra sẽ hữu ích cho các developer?" },
      figure: null,
      options: [
        { key: "a", en: "Expected result and actual result", vi: "Kết quả mong đợi và kết quả thực tế" },
        { key: "b", en: "References and defect status", vi: "Tham chiếu và trạng thái defect" },
        { key: "c", en: "Test environment and test item", vi: "Môi trường kiểm thử và hạng mục kiểm thử (test item)" },
        { key: "d", en: "Priority and severity", vi: "Độ ưu tiên và mức độ nghiêm trọng" }
      ],
      answer: ["c"],
      explain: {
        en: "a) Is not correct. The expected result is \"the application should accept the provided input and create the user\". The actual result is \"The application hangs up after entering \"Test input. $ä\"\".<br>b) Is not correct. There is a reference to the test case and to the related requirement and it states that the defect is rejected. Also, the defect status would not be very helpful for the developers<br>c) Is correct. We do not know in which test environment the anomaly was detected, and we also do not know which application (and its version) is affected<br>d) Is not correct. The defect report states that the anomaly is urgent, that it is a global issue (i.e., many, if not all, test administration accounts are affected) and states the impact is high for business stakeholders",
        vi: "a) Không đúng. Kết quả mong đợi là “ứng dụng phải chấp nhận đầu vào đã cung cấp và tạo người dùng”. Kết quả thực tế là “ứng dụng bị treo sau khi nhập ‘Test input: $ä’”.<br>b) Không đúng. Báo cáo có tham chiếu tới test case và yêu cầu liên quan, đồng thời nêu defect đã bị từ chối (rejected). Hơn nữa, trạng thái defect cũng không hữu ích lắm cho developer<br>c) Đúng. Chúng ta không biết sự bất thường được phát hiện trong môi trường kiểm thử nào, cũng không biết ứng dụng nào (và phiên bản nào) bị ảnh hưởng<br>d) Không đúng. Báo cáo nêu rõ sự bất thường là khẩn cấp, là vấn đề diện rộng (nhiều, nếu không phải tất cả, tài khoản test admin đều bị ảnh hưởng) và có tác động cao đến các bên liên quan nghiệp vụ"
      },
      tip: "“Không tái hiện được” thường là do thiếu môi trường (OS, trình duyệt, DB, cấu hình) và phiên bản build. Trên dự án, hãy luôn ghi build number và môi trường ở đầu mỗi bug report — đó là lý do số một bug bị trả về."
    },
    {
      id: "A-39", num: "39", ch: 6, lo: "FL-6.1.1", k: "K2", pick: 1,
      q: { en: "Which test activity does a data preparation tool support?",
           vi: "Công cụ chuẩn bị dữ liệu (data preparation tool) hỗ trợ hoạt động kiểm thử nào?" },
      figure: null,
      options: [
        { key: "a", en: "Test monitoring and test control", vi: "Giám sát kiểm thử và điều khiển kiểm thử (test monitoring and test control)" },
        { key: "b", en: "Test analysis", vi: "Phân tích kiểm thử (test analysis)" },
        { key: "c", en: "Test design and test implementation", vi: "Thiết kế kiểm thử và cài đặt kiểm thử (test design and test implementation)" },
        { key: "d", en: "Test completion", vi: "Hoàn tất kiểm thử (test completion)" }
      ],
      answer: ["c"],
      explain: {
        en: "a) Is not correct. Test monitoring involves the ongoing checking of all activities and comparison of actual progress against the test plan. Test control involves taking the actions necessary to meet the test objectives of the test plan. No test data are prepared during these activities.<br>b) Is not correct. Test analysis includes analysis of the test basis to identify test conditions and prioritize them. Test data are not prepared during this activity.<br>c) Is correct. Test design and implementation can both include the identification, creation or acquisition of the testware necessary for test execution (e.g., test data).<br>d) Is not correct. Test completion activities occur at project milestones (e.g., release, end of iteration, test level completion), so it is too late for preparing test data.",
        vi: "a) Không đúng. Giám sát kiểm thử là việc kiểm tra liên tục mọi hoạt động và so sánh tiến độ thực tế với test plan. Điều khiển kiểm thử là thực hiện các hành động cần thiết để đạt mục tiêu kiểm thử trong test plan. Không có việc chuẩn bị dữ liệu kiểm thử trong các hoạt động này.<br>b) Không đúng. Phân tích kiểm thử gồm phân tích test basis để xác định và ưu tiên các test condition. Dữ liệu kiểm thử không được chuẩn bị trong hoạt động này.<br>c) Đúng. Thiết kế và cài đặt kiểm thử đều có thể bao gồm việc xác định, tạo hoặc thu thập testware cần cho việc thực thi (ví dụ: dữ liệu kiểm thử).<br>d) Không đúng. Hoàn tất kiểm thử diễn ra tại các mốc của dự án (ví dụ: phát hành, kết thúc iteration, hoàn thành một cấp kiểm thử), nên đã quá muộn để chuẩn bị dữ liệu kiểm thử."
      },
      tip: "Dữ liệu kiểm thử được xác định ở test design và được tạo/nạp thực tế ở test implementation. Khi dùng tool sinh dữ liệu, nhớ ẩn danh hóa (masking) dữ liệu production để tuân thủ quy định bảo vệ dữ liệu cá nhân."
    },
    {
      id: "A-40", num: "40", ch: 6, lo: "FL-6.2.1", k: "K1", pick: 1,
      q: { en: "Which item correctly identifies a potential risk of performing test automation?",
           vi: "Mục nào xác định đúng một rủi ro tiềm ẩn khi thực hiện tự động hóa kiểm thử (test automation)?" },
      figure: null,
      options: [
        { key: "a", en: "It may introduce unknown regressions in production", vi: "Nó có thể gây ra các lỗi hồi quy chưa biết trên production" },
        { key: "b", en: "Sufficient efforts to maintain testware may not be properly allocated", vi: "Nỗ lực cần thiết để bảo trì testware có thể không được phân bổ đúng mức" },
        { key: "c", en: "Testing tools and associated testware may not be sufficiently relied upon", vi: "Công cụ kiểm thử và testware đi kèm có thể không được tin cậy đủ mức" },
        { key: "d", en: "It may reduce the time allocated for manual testing", vi: "Nó có thể làm giảm thời gian dành cho kiểm thử thủ công" }
      ],
      answer: ["b"],
      explain: {
        en: "a) Is not correct. Test automation does not introduce unknown regressions in production<br>b) Is correct. Wrong allocation of effort to maintain testware is a risk<br>c) Is not correct. Test tools must be selected so that they and their testware can be relied upon<br>d) Is not correct. The primary goal of test automation is to reduce manual testing. So, this is a benefit, not a risk",
        vi: "a) Không đúng. Tự động hóa kiểm thử không gây ra lỗi hồi quy chưa biết trên production<br>b) Đúng. Phân bổ sai nỗ lực bảo trì testware là một rủi ro<br>c) Không đúng. Công cụ kiểm thử phải được lựa chọn sao cho có thể tin cậy được chính nó và testware của nó<br>d) Không đúng. Mục tiêu chính của tự động hóa là giảm kiểm thử thủ công. Vì vậy đây là lợi ích, không phải rủi ro"
      },
      tip: "Rủi ro thực tế lớn nhất của automation là chi phí bảo trì bị đánh giá thấp: UI đổi là script gãy hàng loạt. Hãy dự trù effort bảo trì ngay từ đầu. Lưu ý bẫy: syllabus nói rủi ro là “tin tưởng QUÁ MỨC” vào tool, không phải “tin tưởng chưa đủ”."
    }
  ]
});
