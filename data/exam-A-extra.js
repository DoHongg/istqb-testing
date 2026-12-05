(window.EXAM_SETS = window.EXAM_SETS || []).push({
  id: "A-extra",
  title: { en: "Sample Exam A – Additional Questions", vi: "Đề mẫu A – Câu hỏi bổ sung" },
  version: "1.7",
  official: true,
  questions: [
    {
      id: "A-A1", num: "A1", ch: 1, lo: "FL-1.1.2", k: "K2", pick: 1,
      q: {
        en: "You were given a task to analyze and fix causes of failures in a new system to be released.<br>Which activity are you performing?",
        vi: "Bạn được giao nhiệm vụ phân tích và sửa các nguyên nhân gây ra sự cố (failure) trong một hệ thống mới sắp được phát hành.<br>Bạn đang thực hiện hoạt động nào?"
      },
      figure: null,
      options: [
        { key: "a", en: "Debugging", vi: "Gỡ lỗi (debugging)" },
        { key: "b", en: "Software testing", vi: "Kiểm thử phần mềm (software testing)" },
        { key: "c", en: "Requirement elicitation", vi: "Khơi gợi/thu thập yêu cầu (requirement elicitation)" },
        { key: "d", en: "Defect management", vi: "Quản lý lỗi (defect management)" }
      ],
      answer: ["a"],
      explain: {
        en: "a) Is correct. Debugging is the process of finding, analyzing, and removing the causes of failures in a component or system<br>b) Is not correct. Testing is the process concerned with planning, preparation and evaluation of a component or system and related work products to determine that they satisfy specified requirements, to demonstrate that they are fit for purpose and to detect defects. It is not related to fixing causes of failures<br>c) Is not correct. Requirement elicitation is the process of gathering, capturing, and consolidating requirements from available sources. It is not related to fixing causes of failures<br>d) Is not correct. Defect management is the process of recognizing, recording, classifying, investigating, resolving, and disposing of defects. It is not related to fixing causes of failures",
        vi: "a) Đúng. Gỡ lỗi (debugging) là quá trình tìm, phân tích và loại bỏ nguyên nhân gây ra failure trong một thành phần hoặc hệ thống<br>b) Sai. Kiểm thử là quá trình liên quan đến lập kế hoạch, chuẩn bị và đánh giá một thành phần hoặc hệ thống và các sản phẩm công việc liên quan nhằm xác định chúng có đáp ứng các yêu cầu đã đặc tả hay không, chứng minh chúng phù hợp với mục đích và phát hiện defect. Kiểm thử không liên quan đến việc sửa nguyên nhân gây failure<br>c) Sai. Khơi gợi yêu cầu (requirement elicitation) là quá trình thu thập, ghi nhận và hợp nhất yêu cầu từ các nguồn sẵn có. Nó không liên quan đến việc sửa nguyên nhân gây failure<br>d) Sai. Quản lý lỗi (defect management) là quá trình nhận biết, ghi nhận, phân loại, điều tra, giải quyết và xử lý dứt điểm các defect. Nó không liên quan đến việc sửa nguyên nhân gây failure"
      },
      tip: "Kiểm thử phát hiện failure; gỡ lỗi là việc của developer để tìm và sửa nguyên nhân. Đề thi hay gài từ “fix” — thấy “sửa nguyên nhân” là nghĩ ngay đến debugging."
    },
    {
      id: "A-A2", num: "A2", ch: 1, lo: "FL-1.2.2", k: "K1", pick: 1,
      q: {
        en: "In many software organizations the test department is called the Quality Assurance (QA) department. Is this sentence correct or not and why?",
        vi: "Trong nhiều tổ chức phần mềm, bộ phận kiểm thử được gọi là bộ phận Đảm bảo chất lượng (Quality Assurance – QA). Câu này đúng hay sai và tại sao?"
      },
      figure: null,
      options: [
        { key: "a", en: "It is correct. Testing and QA mean exactly the same thing", vi: "Đúng. Kiểm thử và QA có nghĩa hoàn toàn giống nhau" },
        { key: "b", en: "It is correct. These names can be used interchangeably because both testing and QA focus their activities on the same quality issues", vi: "Đúng. Hai tên gọi này có thể dùng thay thế cho nhau vì cả kiểm thử và QA đều tập trung hoạt động vào cùng các vấn đề chất lượng" },
        { key: "c", en: "It is not correct. Testing is something more; testing includes all activities with regard to quality. QA focuses on quality-related processes", vi: "Sai. Kiểm thử rộng hơn; kiểm thử bao gồm mọi hoạt động liên quan đến chất lượng. QA tập trung vào các quy trình liên quan đến chất lượng" },
        { key: "d", en: "It is not correct. QA is focused on quality-related processes while testing concentrates on demonstrating that a component or system is fit for purpose and to detect defects", vi: "Sai. QA tập trung vào các quy trình liên quan đến chất lượng, trong khi kiểm thử tập trung vào việc chứng minh một thành phần hoặc hệ thống phù hợp với mục đích và phát hiện defect" }
      ],
      answer: ["d"],
      explain: {
        en: "Considering: Testing and quality assurance are not the same. Testing is the process consisting of all software development lifecycle (SDLC) activities, both static and dynamic, concerned with planning, preparation and evaluation of a component or system and related work products to determine that they satisfy specified requirements, to demonstrate that they are fit for purpose and to detect defects. Quality assurance is focused on establishing, introducing, monitoring, improving, and adhering to the quality-related processes.<br>Thus:<br>a) Is not correct<br>b) Is not correct<br>c) Is not correct<br>d) Is correct",
        vi: "Xét: Kiểm thử và đảm bảo chất lượng (quality assurance) không giống nhau. Kiểm thử là quá trình gồm mọi hoạt động trong vòng đời phát triển phần mềm (SDLC), cả tĩnh lẫn động, liên quan đến lập kế hoạch, chuẩn bị và đánh giá một thành phần hoặc hệ thống và các sản phẩm công việc liên quan nhằm xác định chúng có đáp ứng yêu cầu đã đặc tả, chứng minh chúng phù hợp với mục đích và phát hiện defect. Đảm bảo chất lượng tập trung vào việc thiết lập, đưa vào áp dụng, giám sát, cải tiến và tuân thủ các quy trình liên quan đến chất lượng.<br>Do đó:<br>a) Sai<br>b) Sai<br>c) Sai<br>d) Đúng"
      },
      tip: "QA hướng quy trình (phòng ngừa), kiểm thử thuộc QC hướng sản phẩm (phát hiện). Trên thực tế nhiều công ty gọi tester là “QA”, nhưng khi thi phải phân biệt rõ."
    },
    {
      id: "A-A3", num: "A3", ch: 1, lo: "FL-1.2.3", k: "K2", pick: 1,
      q: {
        en: "A phone ringing in a neighboring cubicle distracts a programmer causing him to improperly program the logic that checks the upper boundary of an input variable. Later, during system testing, a tester notices that this input field accepts invalid input values.<br>Which of the following correctly describes an incorrectly coded upper bound?",
        vi: "Tiếng chuông điện thoại ở ô làm việc bên cạnh làm một lập trình viên mất tập trung, khiến anh ta lập trình sai logic kiểm tra biên trên của một biến đầu vào. Sau đó, trong kiểm thử hệ thống, một tester nhận thấy trường nhập liệu này chấp nhận các giá trị đầu vào không hợp lệ.<br>Phương án nào mô tả đúng về biên trên bị lập trình sai?"
      },
      figure: null,
      options: [
        { key: "a", en: "The root cause", vi: "Nguyên nhân gốc (root cause)" },
        { key: "b", en: "A failure", vi: "Một sự cố (failure)" },
        { key: "c", en: "An error", vi: "Một sai sót của con người (error)" },
        { key: "d", en: "A defect", vi: "Một khiếm khuyết (defect)" }
      ],
      answer: ["d"],
      explain: {
        en: "a) Is not correct. The root cause is the distraction that the programmer experienced while programming<br>b) Is not correct. Accepting invalid inputs is a failure<br>c) Is not correct. The error in thinking that put the defect in the code<br>d) Is correct. The problem in the code is a defect",
        vi: "a) Sai. Nguyên nhân gốc (root cause) là sự mất tập trung mà lập trình viên gặp phải khi lập trình<br>b) Sai. Việc chấp nhận đầu vào không hợp lệ là failure<br>c) Sai. Error là sai sót trong suy nghĩ đã đưa defect vào mã<br>d) Đúng. Vấn đề nằm trong mã là defect"
      },
      tip: "Nhớ chuỗi: root cause (mất tập trung) → error (sai sót của người) → defect (lỗi trong mã/tài liệu) → failure (hành vi sai khi chạy). Hỏi về thứ “nằm trong code” thì luôn là defect."
    },
    {
      id: "A-A4", num: "A4", ch: 1, lo: "FL-1.4.3", k: "K2", pick: 1,
      q: {
        en: "Consider the following testware.<br><table><tr><td colspan=\"2\"><b>Test Charter #04.018</b></td><td>Session time: 1h</td></tr><tr><td><b>Explore:</b></td><td colspan=\"2\">Registration page</td></tr><tr><td><b>With:</b></td><td colspan=\"2\">Different sets of incorrect input data</td></tr><tr><td><b>To discover:</b></td><td colspan=\"2\">Defects related to accepting the registration process with the incorrect input</td></tr></table>Which test activity produces this testware as an output?",
        vi: "Xem xét testware sau.<br><table><tr><td colspan=\"2\"><b>Test Charter #04.018</b></td><td>Thời lượng phiên: 1h</td></tr><tr><td><b>Explore (Khám phá):</b></td><td colspan=\"2\">Trang đăng ký</td></tr><tr><td><b>With (Với):</b></td><td colspan=\"2\">Các bộ dữ liệu đầu vào không hợp lệ khác nhau</td></tr><tr><td><b>To discover (Để phát hiện):</b></td><td colspan=\"2\">Các defect liên quan đến việc chấp nhận quy trình đăng ký với đầu vào không hợp lệ</td></tr></table>Hoạt động kiểm thử nào tạo ra testware này làm đầu ra?"
      },
      figure: null,
      options: [
        { key: "a", en: "Test planning", vi: "Lập kế hoạch kiểm thử (test planning)" },
        { key: "b", en: "Test monitoring and test control", vi: "Giám sát và kiểm soát kiểm thử (test monitoring and test control)" },
        { key: "c", en: "Test analysis", vi: "Phân tích kiểm thử (test analysis)" },
        { key: "d", en: "Test design", vi: "Thiết kế kiểm thử (test design)" }
      ],
      answer: ["d"],
      explain: {
        en: "The testware under consideration is a test charter. Test charters are the output from test design.<br>Thus:<br>a) Is not correct<br>b) Is not correct<br>c) Is not correct<br>d) Is correct",
        vi: "Testware đang xét là một test charter. Test charter là đầu ra của thiết kế kiểm thử (test design).<br>Do đó:<br>a) Sai<br>b) Sai<br>c) Sai<br>d) Đúng"
      },
      tip: "Theo syllabus, test design tạo ra test case, test charter, coverage item, yêu cầu dữ liệu và môi trường. Đừng nhầm với test analysis — đầu ra của analysis là test condition."
    },
    {
      id: "A-A5", num: "A5", ch: 1, lo: "FL-1.4.4", k: "K2", pick: 1,
      q: {
        en: "Which of the following is the BEST example of how traceability supports testing?",
        vi: "Phương án nào sau đây là ví dụ TỐT NHẤT về cách truy vết (traceability) hỗ trợ kiểm thử?"
      },
      figure: null,
      options: [
        { key: "a", en: "Performing the impact analysis of a change will give information about the completion of the tests", vi: "Thực hiện phân tích tác động (impact analysis) của một thay đổi sẽ cho thông tin về mức độ hoàn thành của các bài kiểm thử" },
        { key: "b", en: "Analyzing the traceability between test cases and test results will give information about the estimated level of residual risk", vi: "Phân tích truy vết giữa test case và kết quả kiểm thử sẽ cho thông tin về mức rủi ro tồn dư (residual risk) ước tính" },
        { key: "c", en: "Performing the impact analysis of a change will help selecting the right test cases for regression testing", vi: "Thực hiện phân tích tác động của một thay đổi sẽ giúp chọn đúng test case cho kiểm thử hồi quy (regression testing)" },
        { key: "d", en: "Analyzing the traceability between the test basis, the test objects and the test cases will help in selecting test data to achieve the assumed coverage of the test object", vi: "Phân tích truy vết giữa cơ sở kiểm thử (test basis), đối tượng kiểm thử và test case sẽ giúp chọn dữ liệu kiểm thử để đạt độ bao phủ dự kiến của đối tượng kiểm thử" }
      ],
      answer: ["c"],
      explain: {
        en: "a) Is not correct. Performing the impact analysis will not give information about completeness of tests. Analyzing the impact analysis of changes will help to select the right test cases for execution<br>b) Is not correct. Traceability does not give information about the estimated level of residual risk if the test cases are not traced back to risks<br>c) Is correct. Performing the impact analysis of the changes helps in selecting the test cases for the regression test<br>d) Is not correct. Analyzing the traceability between the test basis, test objects and test cases does not help in selecting test data to achieve the assumed coverage of the test object. Selecting test data is more related to test analysis and test implementation, not traceability",
        vi: "a) Sai. Phân tích tác động không cho thông tin về mức độ hoàn thành của kiểm thử. Phân tích tác động của thay đổi giúp chọn đúng test case để thực thi<br>b) Sai. Truy vết không cho thông tin về mức rủi ro tồn dư ước tính nếu test case không được truy vết ngược về rủi ro<br>c) Đúng. Phân tích tác động của thay đổi giúp chọn test case cho kiểm thử hồi quy<br>d) Sai. Phân tích truy vết giữa test basis, đối tượng kiểm thử và test case không giúp chọn dữ liệu kiểm thử để đạt độ bao phủ dự kiến. Việc chọn dữ liệu kiểm thử liên quan nhiều hơn đến phân tích kiểm thử (test analysis) và triển khai kiểm thử (test implementation), không phải truy vết"
      },
      tip: "Lợi ích thực tế lớn nhất của ma trận truy vết: khi yêu cầu thay đổi, bạn biết ngay test case nào cần chạy lại. Hãy duy trì liên kết requirement–test case trong công cụ quản lý test."
    },
    {
      id: "A-A6", num: "A6", ch: 1, lo: "FL-1.5.3", k: "K2", pick: 1,
      q: {
        en: "Which of the following BEST explains a benefit of independence of testing?",
        vi: "Phương án nào sau đây giải thích TỐT NHẤT một lợi ích của tính độc lập trong kiểm thử (independence of testing)?"
      },
      figure: null,
      options: [
        { key: "a", en: "The use of an independent test team allows project management to assign responsibility for the quality of the final deliverable to the test team", vi: "Việc sử dụng một đội kiểm thử độc lập cho phép quản lý dự án giao trách nhiệm về chất lượng của sản phẩm bàn giao cuối cùng cho đội kiểm thử" },
        { key: "b", en: "If a test team external to the organization can be afforded, then there are distinct benefits in terms of this external team not being so easily swayed by the delivery concerns of project management and the need to meet strict delivery deadlines", vi: "Nếu có đủ kinh phí thuê một đội kiểm thử bên ngoài tổ chức, sẽ có lợi ích rõ rệt ở chỗ đội bên ngoài này không dễ bị chi phối bởi những lo ngại về bàn giao của quản lý dự án và nhu cầu phải đáp ứng hạn bàn giao nghiêm ngặt" },
        { key: "c", en: "An independent test team can work separately from the developers, need not be distracted with project requirement changes, and can restrict communication with the developers to defect reporting through the defect management system", vi: "Một đội kiểm thử độc lập có thể làm việc tách biệt với developer, không cần bị phân tâm bởi các thay đổi yêu cầu của dự án, và có thể giới hạn giao tiếp với developer chỉ ở việc báo cáo defect qua hệ thống quản lý defect" },
        { key: "d", en: "When specifications contain ambiguities and inconsistencies, assumptions are made on their interpretation, and an independent tester can be useful in questioning those assumptions and the interpretation made by the developer", vi: "Khi đặc tả chứa những điểm mơ hồ và không nhất quán, người ta phải đưa ra giả định khi diễn giải chúng, và một tester độc lập có thể hữu ích trong việc chất vấn các giả định đó cũng như cách diễn giải của developer" }
      ],
      answer: ["d"],
      explain: {
        en: "a) Is not correct. Quality should be the responsibility of everyone working on the project and not the sole responsibility of the test team<br>b) Is not correct. First, it is not a benefit if an external test team does not meet delivery deadlines, and second, there is no reason to believe that external test teams will feel they do not have to meet strict delivery deadlines<br>c) Is not correct. It is bad practice for the test team to work in complete isolation, and we would expect an external test team to be concerned with changing project requirements and communicating well with developers<br>d) Is correct. Specifications are never perfect, meaning that assumptions will have to be made by the developer. An independent tester is useful in that they can challenge and verify the assumptions and subsequent interpretation made by the developer",
        vi: "a) Sai. Chất lượng phải là trách nhiệm của mọi người tham gia dự án, không phải trách nhiệm riêng của đội kiểm thử<br>b) Sai. Thứ nhất, việc đội kiểm thử bên ngoài không đáp ứng hạn bàn giao không phải là lợi ích; thứ hai, không có lý do gì để tin rằng đội kiểm thử bên ngoài sẽ cảm thấy mình không cần đáp ứng hạn bàn giao nghiêm ngặt<br>c) Sai. Đội kiểm thử làm việc hoàn toàn cô lập là thực hành không tốt; ta kỳ vọng một đội kiểm thử bên ngoài vẫn quan tâm đến các thay đổi yêu cầu của dự án và giao tiếp tốt với developer<br>d) Đúng. Đặc tả không bao giờ hoàn hảo, nghĩa là developer buộc phải đưa ra giả định. Tester độc lập hữu ích ở chỗ họ có thể chất vấn và kiểm chứng các giả định cũng như cách diễn giải tiếp theo của developer"
      },
      tip: "Giá trị của tester độc lập là góc nhìn khác, nhận ra các thiên kiến (bias) và giả định ngầm của tác giả. Nhưng độc lập không có nghĩa là cô lập — phương án nào cổ vũ tách biệt hay đẩy trách nhiệm chất lượng cho riêng tester đều sai."
    },
    {
      id: "A-A7", num: "A7", ch: 2, lo: "FL-2.1.1", k: "K2", pick: 2,
      q: {
        en: "You are working as a tester in the team that follows the V-model. Which of the following activities CAN be performed in the initial phases of the SDLC?",
        vi: "Bạn đang làm tester trong một nhóm áp dụng mô hình chữ V (V-model). Những hoạt động nào sau đây CÓ THỂ được thực hiện ở các giai đoạn đầu của SDLC?"
      },
      figure: null,
      options: [
        { key: "a", en: "Dynamic test execution", vi: "Thực thi kiểm thử động (dynamic test execution)" },
        { key: "b", en: "Static testing", vi: "Kiểm thử tĩnh (static testing)" },
        { key: "c", en: "Test planning", vi: "Lập kế hoạch kiểm thử (test planning)" },
        { key: "d", en: "Acceptance test execution", vi: "Thực thi kiểm thử chấp nhận (acceptance test execution)" },
        { key: "e", en: "Maintenance testing", vi: "Kiểm thử bảo trì (maintenance testing)" }
      ],
      answer: ["b", "c"],
      explain: {
        en: "a) Is not correct. The executable code is usually created in the later phases, so dynamic test execution cannot be performed early in the SDLC<br>b) Is correct. In sequential development models, in the initial phases, testers participate in requirement reviews, which is a form of static testing.<br>c) Is correct. Test planning could be performed early in the SDLC before the test project begins together with test analysis and test design.<br>d) Is not correct. Acceptance test execution can be performed when there is a working product. In sequential SDLC models the working product is usually delivered later in the SDLC<br>e) Is not correct. Maintenance testing when there is a working and deployed product, which is not done in the early phases of any SDLC.",
        vi: "a) Sai. Mã thực thi được thường chỉ được tạo ra ở các giai đoạn sau, nên không thể thực thi kiểm thử động sớm trong SDLC<br>b) Đúng. Trong các mô hình phát triển tuần tự, ở giai đoạn đầu tester tham gia review yêu cầu, đây là một hình thức kiểm thử tĩnh.<br>c) Đúng. Lập kế hoạch kiểm thử có thể được thực hiện sớm trong SDLC, trước khi dự án kiểm thử bắt đầu, cùng với phân tích và thiết kế kiểm thử.<br>d) Sai. Thực thi kiểm thử chấp nhận chỉ làm được khi đã có sản phẩm chạy được. Trong các mô hình SDLC tuần tự, sản phẩm chạy được thường được bàn giao ở giai đoạn sau của SDLC<br>e) Sai. Kiểm thử bảo trì diễn ra khi đã có sản phẩm hoạt động và đã được triển khai, điều này không xảy ra ở giai đoạn đầu của bất kỳ SDLC nào."
      },
      tip: "Trong V-model, “shift-left” vẫn khả thi: review yêu cầu và lập kế hoạch/thiết kế test cho mức tương ứng ngay từ nhánh trái chữ V. Thứ gì cần code chạy được thì không thể làm sớm."
    },
    {
      id: "A-A8", num: "A8", ch: 2, lo: "FL-2.1.4", k: "K2", pick: 1,
      q: {
        en: "Which of the following are advantages of DevOps?<ol type=\"i\"><li>Faster product release and faster time to market</li><li>Increases the need for repetitive manual testing</li><li>Constant availability of executable software</li><li>Reduction in the number of regression tests associated with code refactoring</li><li>Setting up the test automation framework is inexpensive since everything is automated</li></ol>",
        vi: "Những điều nào sau đây là ưu điểm của DevOps?<ol type=\"i\"><li>Phát hành sản phẩm nhanh hơn và đưa ra thị trường nhanh hơn</li><li>Làm tăng nhu cầu kiểm thử thủ công lặp đi lặp lại</li><li>Phần mềm thực thi được luôn sẵn có</li><li>Giảm số lượng kiểm thử hồi quy gắn với việc tái cấu trúc mã (refactoring)</li><li>Việc dựng framework tự động hóa kiểm thử không tốn kém vì mọi thứ đều được tự động hóa</li></ol>"
      },
      figure: null,
      options: [
        { key: "a", en: "i, ii, iv are advantages", vi: "i, ii, iv là ưu điểm" },
        { key: "b", en: "iii, v are advantages", vi: "iii, v là ưu điểm" },
        { key: "c", en: "i, iii are advantages", vi: "i, iii là ưu điểm" },
        { key: "d", en: "ii, iv, v are advantages", vi: "ii, iv, v là ưu điểm" }
      ],
      answer: ["c"],
      explain: {
        en: "Consider:<br>i. Is true. Faster product release and faster time to market is an advantage of DevOps<br>ii. Is false. Typically, we need less effort for manual tests because of the use of test automation<br>iii. Is true. Constant availability of executable software is an advantage<br>iv. Is false. More regression tests are needed<br>v. Is false. Not everything is automated and setting up a test automation framework is expensive<br>Thus:<br>a) Is not correct<br>b) Is not correct<br>c) Is correct<br>d) Is not correct",
        vi: "Xét:<br>i. Đúng. Phát hành sản phẩm nhanh hơn và đưa ra thị trường nhanh hơn là ưu điểm của DevOps<br>ii. Sai. Thông thường ta cần ít công sức kiểm thử thủ công hơn nhờ sử dụng tự động hóa kiểm thử<br>iii. Đúng. Phần mềm thực thi được luôn sẵn có là một ưu điểm<br>iv. Sai. Cần nhiều kiểm thử hồi quy hơn<br>v. Sai. Không phải mọi thứ đều được tự động hóa, và dựng framework tự động hóa kiểm thử là tốn kém<br>Do đó:<br>a) Sai<br>b) Sai<br>c) Đúng<br>d) Sai"
      },
      tip: "Syllabus liệt kê cả lợi ích lẫn rủi ro của DevOps: pipeline CI/CD phải được định nghĩa và thiết lập, công cụ CI/CD cần được duy trì, tự động hóa đòi hỏi đầu tư. Thấy “không tốn kém vì tự động hết” là bẫy."
    },
    {
      id: "A-A9", num: "A9", ch: 2, lo: "FL-2.2.2", k: "K2", pick: 1,
      q: {
        en: "You work as a tester on a project on a mobile application for food ordering for one of your clients. The client sent you a list of requirements. One of them, with high priority, says<br><i>\"The order must be processed in less than 10 seconds in 95% of the cases\".</i><br>You created a set of test cases in which a number of random orders were made, the processing time measured, and the test results were checked against the requirements.<br>What test type did you perform?",
        vi: "Bạn làm tester trong dự án ứng dụng di động đặt đồ ăn cho một khách hàng. Khách hàng gửi cho bạn danh sách yêu cầu. Một yêu cầu có độ ưu tiên cao ghi:<br><i>\"Đơn hàng phải được xử lý trong vòng dưới 10 giây trong 95% trường hợp\".</i><br>Bạn đã tạo một bộ test case, trong đó thực hiện một số đơn hàng ngẫu nhiên, đo thời gian xử lý và đối chiếu kết quả kiểm thử với yêu cầu.<br>Bạn đã thực hiện loại kiểm thử (test type) nào?"
      },
      figure: null,
      options: [
        { key: "a", en: "Functional, because the test cases cover the user's business requirement for the system", vi: "Chức năng (functional), vì các test case bao phủ yêu cầu nghiệp vụ của người dùng đối với hệ thống" },
        { key: "b", en: "Non-functional, because they measure the system's performance", vi: "Phi chức năng (non-functional), vì chúng đo hiệu năng của hệ thống" },
        { key: "c", en: "Functional, because the test cases interact with the user interface", vi: "Chức năng, vì các test case tương tác với giao diện người dùng" },
        { key: "d", en: "White-box, because we need to know the internal structure of the program to measure the order processing time", vi: "Hộp trắng (white-box), vì cần biết cấu trúc bên trong của chương trình để đo thời gian xử lý đơn hàng" }
      ],
      answer: ["b"],
      explain: {
        en: "a) Is not correct. The fact that the requirement about the system's performance comes directly from the client and that the performance is important from the business point of view (i.e., high priority) does not make these tests functional, because they do not check \"what\" the system does, but \"how\" (i.e., how fast the orders are processed)<br>b) Is correct. This is an example of testing for performance efficiency, a type of non-functional testing<br>c) Is not correct. From the scenario, we do not know if interacting with the user interface is a part of the test conditions. But even if we did, the main test objective of these tests is to check the performance, not the usability<br>d) Is not correct. We do not need to know the internal structure of the code to perform the performance efficiency testing. One can execute performance efficiency tests without structural knowledge",
        vi: "a) Sai. Việc yêu cầu về hiệu năng đến trực tiếp từ khách hàng và hiệu năng quan trọng về mặt nghiệp vụ (độ ưu tiên cao) không khiến các bài kiểm thử này trở thành kiểm thử chức năng, vì chúng không kiểm tra hệ thống làm \"gì\" mà kiểm tra làm \"như thế nào\" (tức là xử lý đơn hàng nhanh đến đâu)<br>b) Đúng. Đây là ví dụ về kiểm thử hiệu quả hiệu năng (performance efficiency), một loại kiểm thử phi chức năng<br>c) Sai. Từ tình huống, ta không biết việc tương tác với giao diện người dùng có thuộc test condition hay không. Nhưng ngay cả khi có, mục tiêu chính của các bài kiểm thử này là kiểm tra hiệu năng, không phải tính khả dụng (usability)<br>d) Sai. Không cần biết cấu trúc bên trong của mã để kiểm thử hiệu năng. Có thể thực thi kiểm thử hiệu năng mà không cần kiến thức về cấu trúc"
      },
      tip: "Phân loại theo “cái gì” (functional) hay “như thế nào/tốt đến đâu” (non-functional), không theo nguồn gốc hay độ ưu tiên của yêu cầu. Yêu cầu có con số thời gian/phần trăm gần như chắc chắn là phi chức năng."
    },
    {
      id: "A-A10", num: "A10", ch: 2, lo: "FL-2.3.1", k: "K2", pick: 1,
      q: {
        en: "Your organization's test strategy suggests that once a system is going to be retired, data migration shall be tested. As part of what test type is this testing MOST likely to be performed?",
        vi: "Chiến lược kiểm thử của tổ chức bạn đề xuất rằng khi một hệ thống sắp bị loại bỏ (retire), việc chuyển đổi dữ liệu (data migration) phải được kiểm thử. Hoạt động kiểm thử này NHIỀU KHẢ NĂNG NHẤT được thực hiện như một phần của loại kiểm thử nào?"
      },
      figure: null,
      options: [
        { key: "a", en: "Maintenance testing", vi: "Kiểm thử bảo trì (maintenance testing)" },
        { key: "b", en: "Regression testing", vi: "Kiểm thử hồi quy (regression testing)" },
        { key: "c", en: "Reliability testing", vi: "Kiểm thử độ tin cậy (reliability testing)" },
        { key: "d", en: "Integration testing", vi: "Kiểm thử tích hợp (integration testing)" }
      ],
      answer: ["a"],
      explain: {
        en: "a) Is correct. When a system is retired, this can require testing of data migration, which is a form of maintenance testing<br>b) Is not correct. Regression testing verifies whether a fix accidentally affected the behavior of other parts of the code, but now we are talking about data migration to a new system<br>c) Is not correct. Portability testing focuses on transferring the system to another environment<br>d) Is not correct. Integration testing focuses on interactions between components and/or systems, not on data migration. Also, it is not a test type, but a test level.",
        vi: "a) Đúng. Khi một hệ thống bị loại bỏ, có thể cần kiểm thử việc chuyển đổi dữ liệu, đây là một hình thức kiểm thử bảo trì<br>b) Sai. Kiểm thử hồi quy xác minh xem một bản sửa có vô tình ảnh hưởng đến hành vi của các phần khác trong mã hay không, còn ở đây ta đang nói về việc chuyển dữ liệu sang hệ thống mới<br>c) Sai. Kiểm thử tính khả chuyển (portability testing) tập trung vào việc chuyển hệ thống sang môi trường khác<br>d) Sai. Kiểm thử tích hợp tập trung vào tương tác giữa các thành phần và/hoặc hệ thống, không phải chuyển đổi dữ liệu. Ngoài ra, đó không phải loại kiểm thử (test type) mà là mức kiểm thử (test level)."
      },
      tip: "Ba trigger của kiểm thử bảo trì: chỉnh sửa (modification), nâng cấp/chuyển đổi môi trường (migration), và loại bỏ hệ thống (retirement) — kèm kiểm thử lưu trữ/khôi phục dữ liệu. Thực tế, dự án tắt hệ thống cũ luôn cần test việc chuyển và lưu trữ dữ liệu."
    },
    {
      id: "A-A11", num: "A11", ch: 3, lo: "FL-3.1.1", k: "K1", pick: 1,
      q: {
        en: "The following is a list of the work products produced in the SDLC.<ol type=\"i\"><li>Business requirements</li><li>Schedule</li><li>Test budget</li><li>Third-party executable code</li><li>User stories and their acceptance criteria</li></ol>Which of them can be reviewed?",
        vi: "Dưới đây là danh sách các sản phẩm công việc (work product) được tạo ra trong SDLC.<ol type=\"i\"><li>Yêu cầu nghiệp vụ</li><li>Lịch trình</li><li>Ngân sách kiểm thử</li><li>Mã thực thi của bên thứ ba</li><li>User story và tiêu chí chấp nhận (acceptance criteria) của chúng</li></ol>Những sản phẩm nào có thể được review?"
      },
      figure: null,
      options: [
        { key: "a", en: "i and iv can be reviewed", vi: "i và iv có thể được review" },
        { key: "b", en: "i, ii, iii and iv can be reviewed", vi: "i, ii, iii và iv có thể được review" },
        { key: "c", en: "i, ii, iii, and v can be reviewed", vi: "i, ii, iii và v có thể được review" },
        { key: "d", en: "iii, iv, v can be reviewed", vi: "iii, iv, v có thể được review" }
      ],
      answer: ["c"],
      explain: {
        en: "Only third-party executable code cannot be reviewed.<br>Thus:<br>a) Is not correct<br>b) Is not correct<br>c) Is correct<br>d) Is not correct",
        vi: "Chỉ có mã thực thi của bên thứ ba là không thể review.<br>Do đó:<br>a) Sai<br>b) Sai<br>c) Đúng<br>d) Sai"
      },
      tip: "Hầu như mọi work product đọc hiểu được đều review được (yêu cầu, kế hoạch, ngân sách, mã nguồn, testware). Thứ không đọc/phân tích được bởi con người như mã nhị phân của bên thứ ba thì không review được."
    },
    {
      id: "A-A12", num: "A12", ch: 3, lo: "FL-3.1.3", k: "K2", pick: 1,
      q: {
        en: "Decide which of the following statements (i-v) are true for static testing.<ol type=\"i\"><li>Abnormal external behaviors are easier to identify with this testing</li><li>Discrepancies from a coding standard are easier to find with this testing</li><li>It identifies failures caused by defects when the software is run</li><li>Its test objective is to identify defects as early as possible</li><li>Missing coverage for critical security requirements is easier to find and fix</li></ol>",
        vi: "Xác định những phát biểu nào (i-v) sau đây đúng với kiểm thử tĩnh (static testing).<ol type=\"i\"><li>Các hành vi bất thường bên ngoài dễ được nhận diện hơn với loại kiểm thử này</li><li>Các sai lệch so với chuẩn lập trình (coding standard) dễ được tìm thấy hơn với loại kiểm thử này</li><li>Nó nhận diện các failure do defect gây ra khi phần mềm được chạy</li><li>Mục tiêu kiểm thử của nó là nhận diện defect càng sớm càng tốt</li><li>Việc thiếu độ bao phủ cho các yêu cầu bảo mật quan trọng dễ được phát hiện và khắc phục hơn</li></ol>"
      },
      figure: null,
      options: [
        { key: "a", en: "i, iv, v are true for static testing", vi: "i, iv, v đúng với kiểm thử tĩnh" },
        { key: "b", en: "i, iii, iv are true for static testing", vi: "i, iii, iv đúng với kiểm thử tĩnh" },
        { key: "c", en: "ii, iii are true for static testing", vi: "ii, iii đúng với kiểm thử tĩnh" },
        { key: "d", en: "ii, iv, v are true for static testing", vi: "ii, iv, v đúng với kiểm thử tĩnh" }
      ],
      answer: ["d"],
      explain: {
        en: "Consider:<br>i. These behaviors are easily detectable while the software is running. Hence, dynamic testing shall be used to identify them<br>ii. This is an example of deviations from standards, which is a typical defect that is easier found with static testing<br>iii. If the software is executed during the test, it is dynamic testing<br>iv. Identifying defects as early as possible is the test objective of both static testing and dynamic testing<br>v. This is an example of gaps in the test basis traceability or coverage, which is a typical defect that is easier found with static testing<br>Thus:<br>a) Is not correct<br>b) Is not correct<br>c) Is not correct<br>d) Is correct",
        vi: "Xét:<br>i. Các hành vi này dễ phát hiện khi phần mềm đang chạy. Vì vậy nên dùng kiểm thử động để nhận diện chúng<br>ii. Đây là ví dụ về sai lệch so với chuẩn, một loại defect điển hình dễ tìm thấy hơn bằng kiểm thử tĩnh<br>iii. Nếu phần mềm được thực thi trong khi kiểm thử thì đó là kiểm thử động<br>iv. Nhận diện defect càng sớm càng tốt là mục tiêu của cả kiểm thử tĩnh lẫn kiểm thử động<br>v. Đây là ví dụ về lỗ hổng trong truy vết hoặc độ bao phủ của test basis, một loại defect điển hình dễ tìm thấy hơn bằng kiểm thử tĩnh<br>Do đó:<br>a) Sai<br>b) Sai<br>c) Sai<br>d) Đúng"
      },
      tip: "Kiểm thử tĩnh tìm thẳng defect (vi phạm chuẩn, thiếu yêu cầu, thiếu bao phủ), còn kiểm thử động tìm failure khi chạy. Từ khóa “khi chạy”, “hành vi bên ngoài” luôn thuộc về kiểm thử động."
    },
    {
      id: "A-A13", num: "A13", ch: 3, lo: "FL-3.2.2", k: "K2", pick: 1,
      q: {
        en: "Which of the following statements about formal reviews is TRUE?",
        vi: "Phát biểu nào sau đây về review chính thức (formal review) là ĐÚNG?"
      },
      figure: null,
      options: [
        { key: "a", en: "Some reviews do not require more than one role", vi: "Một số loại review không cần nhiều hơn một vai trò" },
        { key: "b", en: "The review process has several activities", vi: "Quy trình review có nhiều hoạt động" },
        { key: "c", en: "Documentation to be reviewed is not distributed before the review meeting, with the exception of the work product for specific review types", vi: "Tài liệu cần review không được phân phát trước cuộc họp review, ngoại trừ work product đối với một số loại review cụ thể" },
        { key: "d", en: "Defects found during the review are not reported since they are not found by dynamic testing", vi: "Các defect tìm thấy trong review không được báo cáo vì chúng không được phát hiện bằng kiểm thử động" }
      ],
      answer: ["b"],
      explain: {
        en: "a) Is not correct. In all types of reviews there is more than one role, even in informal ones<br>b) Is correct. There are several activities during the formal review process<br>c) Is not correct. Documentation to be reviewed should be distributed as early as possible<br>d) Is not correct. Defects found during the review should be reported",
        vi: "a) Sai. Trong mọi loại review đều có nhiều hơn một vai trò, kể cả review không chính thức<br>b) Đúng. Quy trình review chính thức gồm nhiều hoạt động<br>c) Sai. Tài liệu cần review nên được phân phát càng sớm càng tốt<br>d) Sai. Các defect tìm thấy trong review phải được báo cáo"
      },
      tip: "Quy trình review theo syllabus gồm: lập kế hoạch, khởi động review, review cá nhân, trao đổi và phân tích, khắc phục và báo cáo. Hãy gửi tài liệu sớm để reviewer có thời gian chuẩn bị — đó là yếu tố thành công then chốt."
    },
    {
      id: "A-A14", num: "A14", ch: 3, lo: "FL-3.2.3", k: "K1", pick: 1,
      q: {
        en: "What task may management take on during a formal review?",
        vi: "Ban quản lý (management) có thể đảm nhận nhiệm vụ nào trong một review chính thức?"
      },
      figure: null,
      options: [
        { key: "a", en: "Taking overall responsibility for the review", vi: "Chịu trách nhiệm tổng thể về buổi review" },
        { key: "b", en: "Deciding what is to be reviewed", vi: "Quyết định những gì sẽ được review" },
        { key: "c", en: "Ensuring the effective running of review meetings, and moderating, if necessary", vi: "Đảm bảo các cuộc họp review diễn ra hiệu quả và điều phối nếu cần" },
        { key: "d", en: "Recording review information such as review decisions", vi: "Ghi lại thông tin review như các quyết định review" }
      ],
      answer: ["b"],
      explain: {
        en: "a) Is not correct. This is the task of the review leader<br>b) Is correct. This is the task of the management in a formal review<br>c) Is not correct. This is the task of the moderator<br>d) Is not correct. This is the task of the scribe",
        vi: "a) Sai. Đây là nhiệm vụ của trưởng nhóm review (review leader)<br>b) Đúng. Đây là nhiệm vụ của ban quản lý trong review chính thức<br>c) Sai. Đây là nhiệm vụ của người điều phối (moderator)<br>d) Sai. Đây là nhiệm vụ của thư ký (scribe)"
      },
      tip: "Ghi nhớ vai trò: Manager quyết định review gì và cấp nguồn lực; Review leader chịu trách nhiệm tổng thể; Moderator/facilitator điều phối họp; Scribe/recorder ghi chép. Đề hay tráo nhiệm vụ giữa manager và review leader."
    },
    {
      id: "A-A15", num: "A15", ch: 4, lo: "FL-4.2.2", k: "K3", pick: 1,
      q: {
        en: "A wine storage system uses a control device that measures the wine cell temperature T (measured in °C, rounded to the nearest degree) and alarms the user if it deviates from the optimal value of 12, according to the following rules:<ul><li>if T = 12, the system says, \"optimal temperature\"</li><li>if T &lt; 12, the system says, \"temperature is too low!\"</li><li>if T &gt; 12, the system says, \"temperature is too high!\"</li></ul>You want to use the 3-point boundary value analysis (BVA) to verify the behavior of the control device. A test input is a temperature in °C provided by the device.<br>What is the MINIMAL set of test inputs that achieves 100% of the desired coverage?",
        vi: "Một hệ thống bảo quản rượu vang dùng thiết bị điều khiển đo nhiệt độ T của hầm rượu (đơn vị °C, làm tròn đến độ gần nhất) và cảnh báo người dùng nếu nhiệt độ lệch khỏi giá trị tối ưu là 12, theo các quy tắc sau:<ul><li>nếu T = 12, hệ thống báo \"nhiệt độ tối ưu\"</li><li>nếu T &lt; 12, hệ thống báo \"nhiệt độ quá thấp!\"</li><li>nếu T &gt; 12, hệ thống báo \"nhiệt độ quá cao!\"</li></ul>Bạn muốn dùng phân tích giá trị biên 3 điểm (3-point boundary value analysis – BVA) để kiểm chứng hành vi của thiết bị điều khiển. Một đầu vào kiểm thử là nhiệt độ (°C) do thiết bị cung cấp.<br>Tập đầu vào kiểm thử TỐI THIỂU nào đạt 100% độ bao phủ mong muốn?"
      },
      figure: null,
      options: [
        { key: "a", en: "11, 12, 13", vi: "11, 12, 13" },
        { key: "b", en: "10, 12, 14", vi: "10, 12, 14" },
        { key: "c", en: "10, 11, 12, 13, 14", vi: "10, 11, 12, 13, 14" },
        { key: "d", en: "10, 11, 13, 14", vi: "10, 11, 13, 14" }
      ],
      answer: ["c"],
      explain: {
        en: "There are three equivalence partitions: {..., 10, 11}, {12}, and {13, 14, ...}. The boundary values are 11, 12 and 13. In the three-point boundary value analysis for each boundary, we need to test the boundary and both its neighbors, so:<ul><li>for 11 we test 10, 11, 12</li><li>for 12 we test 11, 12, 13</li><li>for 13 we test 12, 13, 14</li></ul>Altogether we need to test 10, 11, 12, 13, and 14<br>Thus:<br>a) Is not correct<br>b) Is not correct<br>c) Is correct<br>d) Is not correct",
        vi: "Có ba phân vùng tương đương (equivalence partition): {..., 10, 11}, {12} và {13, 14, ...}. Các giá trị biên là 11, 12 và 13. Trong BVA 3 điểm, với mỗi biên ta cần kiểm thử chính giá trị biên và cả hai giá trị lân cận, nên:<ul><li>với 11 ta kiểm thử 10, 11, 12</li><li>với 12 ta kiểm thử 11, 12, 13</li><li>với 13 ta kiểm thử 12, 13, 14</li></ul>Tổng cộng cần kiểm thử 10, 11, 12, 13 và 14<br>Do đó:<br>a) Sai<br>b) Sai<br>c) Đúng<br>d) Sai"
      },
      tip: "Cách làm chắc chắn: liệt kê phân vùng, lấy mọi giá trị biên (cả 2 đầu mỗi phân vùng), rồi với 3-point BVA thêm hai hàng xóm của từng biên và loại trùng. Phân vùng chỉ có một giá trị (12) thì giá trị đó vừa là biên trên vừa là biên dưới."
    },
    {
      id: "A-A16", num: "A16", ch: 4, lo: "FL-4.3.2", k: "K2", pick: 1,
      q: {
        en: "Which of the following statements about branch testing is CORRECT?",
        vi: "Phát biểu nào sau đây về kiểm thử nhánh (branch testing) là ĐÚNG?"
      },
      figure: null,
      options: [
        { key: "a", en: "If a program includes only unconditional branches, then 100% branch coverage can be achieved without executing any test cases", vi: "Nếu chương trình chỉ có các nhánh không điều kiện, có thể đạt 100% độ bao phủ nhánh mà không cần thực thi test case nào" },
        { key: "b", en: "If the test cases exercise all unconditional branches in the code, then 100% branch coverage is achieved", vi: "Nếu các test case thực thi tất cả các nhánh không điều kiện trong mã thì đạt 100% độ bao phủ nhánh" },
        { key: "c", en: "If 100% statement coverage is achieved, then 100% branch coverage is also achieved", vi: "Nếu đạt 100% độ bao phủ câu lệnh (statement coverage) thì cũng đạt 100% độ bao phủ nhánh" },
        { key: "d", en: "If 100% branch coverage is achieved, then all decision outcomes in each decision statement in the code are exercised", vi: "Nếu đạt 100% độ bao phủ nhánh thì mọi kết quả quyết định (decision outcome) trong mỗi câu lệnh quyết định trong mã đều được thực thi" }
      ],
      answer: ["d"],
      explain: {
        en: "a) Is not correct. In this case one test case is still needed since there is at least one (unconditional) branch to be covered<br>b) Is not correct. Covering only unconditional branches does not imply covering all conditional branches<br>c) Is not correct. 100% branch coverage implies 100% statement coverage, not otherwise. For example, for an IF decision without the ELSE, one test is enough to achieve 100% statement coverage, but it only achieves 50% branch coverage<br>d) Is correct. Each decision outcome corresponds to a conditional branch, so 100% branch coverage implies 100% coverage of the decision outcomes",
        vi: "a) Sai. Trong trường hợp này vẫn cần một test case vì có ít nhất một nhánh (không điều kiện) cần được bao phủ<br>b) Sai. Chỉ bao phủ các nhánh không điều kiện không có nghĩa là bao phủ tất cả các nhánh có điều kiện<br>c) Sai. 100% độ bao phủ nhánh kéo theo 100% độ bao phủ câu lệnh, chứ không phải ngược lại. Ví dụ, với một quyết định IF không có ELSE, một test là đủ để đạt 100% bao phủ câu lệnh nhưng chỉ đạt 50% bao phủ nhánh<br>d) Đúng. Mỗi kết quả quyết định tương ứng với một nhánh có điều kiện, nên 100% bao phủ nhánh kéo theo 100% bao phủ các kết quả quyết định"
      },
      tip: "Branch coverage “mạnh hơn” statement coverage (subsumes), chiều ngược lại không đúng. Trường hợp kinh điển: IF không có ELSE — một test đi qua phần THEN đủ cho statement nhưng thiếu nhánh false."
    },
    {
      id: "A-A17", num: "A17", ch: 4, lo: "FL-4.4.3", k: "K2", pick: 1,
      q: {
        en: "You are testing a mobile application that allows customers to access and manage their bank accounts. You are running a test suite that involves evaluating each screen, and each field on each screen, against a general list of user interface best practices derived from a popular book on the topic that maximizes usability for such applications. Which of the following options BEST categorizes the test technique you are using?",
        vi: "Bạn đang kiểm thử một ứng dụng di động cho phép khách hàng truy cập và quản lý tài khoản ngân hàng của họ. Bạn đang chạy một bộ kiểm thử đánh giá từng màn hình, và từng trường trên mỗi màn hình, theo một danh sách chung các thực hành tốt nhất về giao diện người dùng, được rút ra từ một cuốn sách nổi tiếng về chủ đề tối đa hóa tính khả dụng (usability) cho loại ứng dụng này. Phương án nào phân loại TỐT NHẤT kỹ thuật kiểm thử bạn đang dùng?"
      },
      figure: null,
      options: [
        { key: "a", en: "Black-box", vi: "Hộp đen (black-box)" },
        { key: "b", en: "Exploratory", vi: "Khám phá (exploratory)" },
        { key: "c", en: "Checklist-based", vi: "Dựa trên danh sách kiểm tra (checklist-based)" },
        { key: "d", en: "Error guessing", vi: "Phỏng đoán lỗi (error guessing)" }
      ],
      answer: ["c"],
      explain: {
        en: "a) Is not correct. The book provides general guidance, and is not a formal requirements document, a specification, or a set of use cases, user stories, or business processes<br>b) Is not correct. While you could consider the list as a set of test charters, it more closely resembles the list of test conditions to be checked<br>c) Is correct. The list of user interface best practices is the list of test conditions to be systematically checked<br>d) Is not correct. The tests are not focused on failures that could occur, but rather on knowledge about what is important for the user, in terms of usability",
        vi: "a) Sai. Cuốn sách cung cấp hướng dẫn chung, không phải tài liệu yêu cầu chính thức, đặc tả, hay tập hợp use case, user story hoặc quy trình nghiệp vụ<br>b) Sai. Dù có thể coi danh sách này như một tập test charter, nó giống danh sách các test condition cần kiểm tra hơn<br>c) Đúng. Danh sách các thực hành tốt nhất về giao diện người dùng chính là danh sách test condition cần được kiểm tra một cách có hệ thống<br>d) Sai. Các bài kiểm thử không tập trung vào những failure có thể xảy ra, mà vào kiến thức về điều gì quan trọng với người dùng xét về usability"
      },
      tip: "Danh sách kinh nghiệm/heuristic/best practice dùng để rà soát có hệ thống = checklist-based. Error guessing thì xuất phát từ dự đoán lỗi có thể xảy ra, còn exploratory là học–thiết kế–thực thi đồng thời theo charter."
    },
    {
      id: "A-A18", num: "A18", ch: 4, lo: "FL-4.5.1", k: "K2", pick: 1,
      q: {
        en: "Which of the following BEST describe the collaborative approach to user story writing?",
        vi: "Phương án nào sau đây mô tả TỐT NHẤT cách tiếp cận cộng tác trong việc viết user story (collaborative user story writing)?"
      },
      figure: null,
      options: [
        { key: "a", en: "User stories are created by testers and developers and then accepted by business representatives", vi: "User story được tester và developer tạo ra, sau đó được đại diện nghiệp vụ chấp nhận" },
        { key: "b", en: "User stories are created by business representatives, developers, and testers together", vi: "User story được đại diện nghiệp vụ, developer và tester cùng nhau tạo ra" },
        { key: "c", en: "User stories are created by business representatives and verified by developers and testers", vi: "User story được đại diện nghiệp vụ tạo ra và được developer, tester kiểm tra xác nhận" },
        { key: "d", en: "User stories are created in a way that they are independent, negotiable, valuable, estimable, small, and testable", vi: "User story được tạo ra sao cho chúng độc lập, có thể thương lượng, có giá trị, ước lượng được, nhỏ và kiểm thử được" }
      ],
      answer: ["b"],
      explain: {
        en: "a) Is not correct. Collaborative user story writing means that all stakeholders create the user stories collaboratively, to obtain the shared vision<br>b) Is correct. Collaborative user story writing means that all stakeholders create the user stories collaboratively, to obtain the shared vision<br>c) Is not correct. Collaborative user story writing means that all stakeholders create the user stories collaboratively, to obtain the shared vision<br>d) Is not correct. This is the list of properties that each user story should have, not the description of the collaboration-based approach",
        vi: "a) Sai. Viết user story cộng tác nghĩa là tất cả các bên liên quan cùng nhau tạo user story để có được tầm nhìn chung<br>b) Đúng. Viết user story cộng tác nghĩa là tất cả các bên liên quan cùng nhau tạo user story để có được tầm nhìn chung<br>c) Sai. Viết user story cộng tác nghĩa là tất cả các bên liên quan cùng nhau tạo user story để có được tầm nhìn chung<br>d) Sai. Đây là danh sách các thuộc tính mà mỗi user story nên có (INVEST), không phải mô tả về cách tiếp cận dựa trên cộng tác"
      },
      tip: "Trên dự án Agile, các buổi “Three Amigos” (BA/PO, dev, tester) chính là hình thức viết user story cộng tác. INVEST là tiêu chí chất lượng của story, không phải cách cộng tác — đừng để bị lừa."
    },
    {
      id: "A-A19", num: "A19", ch: 5, lo: "FL-5.1.1", k: "K2", pick: 1,
      q: {
        en: "Consider the following part of a test plan.<br><i>Testing will be performed using component testing and component integration testing. The regulations require to demonstrate that 100% branch coverage is achieved for each component classified as critical.</i><br>Which part of the test plan does this part belong to?",
        vi: "Xem xét đoạn sau trong một kế hoạch kiểm thử (test plan).<br><i>Kiểm thử sẽ được thực hiện bằng kiểm thử thành phần (component testing) và kiểm thử tích hợp thành phần (component integration testing). Quy định pháp lý yêu cầu chứng minh đạt 100% độ bao phủ nhánh cho mỗi thành phần được phân loại là quan trọng (critical).</i><br>Đoạn này thuộc phần nào của kế hoạch kiểm thử?"
      },
      figure: null,
      options: [
        { key: "a", en: "Communication", vi: "Giao tiếp (communication)" },
        { key: "b", en: "Risk register", vi: "Sổ đăng ký rủi ro (risk register)" },
        { key: "c", en: "Context of testing", vi: "Bối cảnh kiểm thử (context of testing)" },
        { key: "d", en: "Test approach", vi: "Phương pháp tiếp cận kiểm thử (test approach)" }
      ],
      answer: ["d"],
      explain: {
        en: "a) Is not correct. The paragraph contains information on test levels and exit criteria, which are part of the test approach<br>b) Is not correct. The paragraph contains information on test levels and exit criteria, which are part of the test approach<br>c) Is not correct. The paragraph contains information on test levels and exit criteria, which are part of the test approach<br>d) Is correct. The paragraph contains information on test levels and exit criteria, which are part of the test approach",
        vi: "a) Sai. Đoạn văn chứa thông tin về các mức kiểm thử (test level) và tiêu chí kết thúc (exit criteria), vốn là một phần của test approach<br>b) Sai. Đoạn văn chứa thông tin về các mức kiểm thử và tiêu chí kết thúc, vốn là một phần của test approach<br>c) Sai. Đoạn văn chứa thông tin về các mức kiểm thử và tiêu chí kết thúc, vốn là một phần của test approach<br>d) Đúng. Đoạn văn chứa thông tin về các mức kiểm thử và tiêu chí kết thúc, vốn là một phần của test approach"
      },
      tip: "Theo syllabus, test approach gồm: test level, test type, kỹ thuật kiểm thử, sản phẩm bàn giao, tiêu chí đầu vào/kết thúc, mức độc lập, chỉ số, dữ liệu và môi trường kiểm thử. Thấy test level + yêu cầu độ bao phủ là nghĩ ngay đến test approach."
    },
    {
      id: "A-A20", num: "A20", ch: 5, lo: "FL-5.1.4", k: "K3", pick: 1,
      q: {
        en: "Your team uses planning poker to estimate the test effort for a newly required feature. There is a rule in your team that if there is no time to reach full agreement and the variation in the results is small, rules like \"accept the number with the most votes\" can be applied.<br>After two rounds, the consensus was not reached, so the third round was initiated. You can see the test estimation results in the table below.<br><table><tr><th></th><th colspan=\"7\">Team members' estimations</th></tr><tr><th>Round 1</th><td>21</td><td>2</td><td>5</td><td>34</td><td>13</td><td>8</td><td>2</td></tr><tr><th>Round 2</th><td>13</td><td>8</td><td>8</td><td>34</td><td>13</td><td>8</td><td>5</td></tr><tr><th>Round 3</th><td>13</td><td>8</td><td>13</td><td>13</td><td>13</td><td>13</td><td>8</td></tr></table>Which of the following is the BEST example of the next step?",
        vi: "Nhóm của bạn dùng planning poker để ước lượng công sức kiểm thử cho một tính năng mới được yêu cầu. Nhóm có quy tắc: nếu không có thời gian để đạt đồng thuận hoàn toàn và độ chênh lệch giữa các kết quả nhỏ, có thể áp dụng các quy tắc như \"chấp nhận con số được nhiều phiếu nhất\".<br>Sau hai vòng vẫn chưa đạt đồng thuận, nên vòng thứ ba được tiến hành. Kết quả ước lượng kiểm thử được thể hiện trong bảng dưới đây.<br><table><tr><th></th><th colspan=\"7\">Ước lượng của các thành viên</th></tr><tr><th>Vòng 1</th><td>21</td><td>2</td><td>5</td><td>34</td><td>13</td><td>8</td><td>2</td></tr><tr><th>Vòng 2</th><td>13</td><td>8</td><td>8</td><td>34</td><td>13</td><td>8</td><td>5</td></tr><tr><th>Vòng 3</th><td>13</td><td>8</td><td>13</td><td>13</td><td>13</td><td>13</td><td>8</td></tr></table>Phương án nào sau đây là ví dụ TỐT NHẤT cho bước tiếp theo?"
      },
      figure: null,
      options: [
        { key: "a", en: "The product owner has to step in and make a final decision", vi: "Product owner phải can thiệp và đưa ra quyết định cuối cùng" },
        { key: "b", en: "Accept 13 as the final test estimate as this has most of the votes", vi: "Chấp nhận 13 là ước lượng kiểm thử cuối cùng vì con số này được nhiều phiếu nhất" },
        { key: "c", en: "No further action is needed. Consensus has been reached", vi: "Không cần hành động gì thêm. Đã đạt được đồng thuận" },
        { key: "d", en: "Remove the new feature from the current release because consensus has not been reached", vi: "Loại tính năng mới khỏi bản phát hành hiện tại vì chưa đạt được đồng thuận" }
      ],
      answer: ["b"],
      explain: {
        en: "a) Is not correct. This should be a team activity and not overruled by one team member<br>b) Is correct. If test estimates are not the same, but the variation in the results is small, applying rules like \"accept the number with the most votes\" can be applied<br>c) Is not correct. There is no consensus yet as some say 13, others say 8<br>d) Is not correct. A feature should not be removed only because the team cannot agree on the test estimates",
        vi: "a) Sai. Đây phải là hoạt động của cả nhóm và không bị một thành viên đơn lẻ áp đặt<br>b) Đúng. Nếu các ước lượng không giống nhau nhưng độ chênh lệch nhỏ, có thể áp dụng các quy tắc như \"chấp nhận con số được nhiều phiếu nhất\"<br>c) Sai. Chưa có đồng thuận vì một số người chọn 13, số khác chọn 8<br>d) Sai. Không nên loại bỏ một tính năng chỉ vì nhóm không thống nhất được ước lượng kiểm thử"
      },
      tip: "Planning poker là kỹ thuật Wideband Delphi: ai chênh nhiều nhất giải thích lý do, rồi bỏ phiếu lại. Khi chênh lệch đã nhỏ (8 vs 13 là hai lá bài kề nhau), quy tắc đa số giúp nhóm chốt nhanh mà không tốn thêm vòng."
    },
    {
      id: "A-A21", num: "A21", ch: 5, lo: "FL-5.1.6", k: "K1", pick: 1,
      q: {
        en: "Which of the following is TRUE regarding the test pyramid?",
        vi: "Phát biểu nào sau đây là ĐÚNG về kim tự tháp kiểm thử (test pyramid)?"
      },
      figure: null,
      options: [
        { key: "a", en: "It emphasizes having far more tests at the lower test levels", vi: "Nó nhấn mạnh việc có nhiều kiểm thử hơn hẳn ở các mức kiểm thử thấp" },
        { key: "b", en: "It suggests that each low-level test checks a large part of the functionality", vi: "Nó gợi ý rằng mỗi kiểm thử ở mức thấp kiểm tra một phần lớn chức năng" },
        { key: "c", en: "It describes distribution of test types across the SDLC", vi: "Nó mô tả sự phân bổ các loại kiểm thử (test type) trong suốt SDLC" },
        { key: "d", en: "It has no impact on the construction of automated tests", vi: "Nó không có ảnh hưởng gì đến việc xây dựng các kiểm thử tự động" }
      ],
      answer: ["a"],
      explain: {
        en: "a) Is correct. The test pyramid emphasizes having a larger number of tests at the lower test levels<br>b) Is not correct. It is not true that a test on a lower level tests a larger piece of functionality. Tests are more atomic and oriented on a specific logic, so it is the opposite<br>c) Is not correct. Test pyramid shows how the number of tests is distributed across test levels<br>d) Is not correct. The test pyramid model supports the team in test automation",
        vi: "a) Đúng. Kim tự tháp kiểm thử nhấn mạnh việc có số lượng kiểm thử lớn hơn ở các mức kiểm thử thấp<br>b) Sai. Không đúng khi nói một kiểm thử ở mức thấp kiểm tra phần chức năng lớn hơn. Các kiểm thử ở mức thấp mang tính nguyên tử hơn và hướng vào một logic cụ thể, nên thực tế là ngược lại<br>c) Sai. Kim tự tháp kiểm thử thể hiện số lượng kiểm thử được phân bổ thế nào qua các mức kiểm thử (test level)<br>d) Sai. Mô hình kim tự tháp kiểm thử hỗ trợ nhóm trong tự động hóa kiểm thử"
      },
      tip: "Đáy kim tự tháp: nhiều unit test nhỏ, nhanh, rẻ; đỉnh: ít test end-to-end/UI chậm và dễ vỡ. Lưu ý bẫy “test type” vs “test level” — kim tự tháp nói về level, còn phân loại theo type là test quadrants."
    },
    {
      id: "A-A22", num: "A22", ch: 5, lo: "FL-5.2.1", k: "K1", pick: 1,
      q: {
        en: "During risk analysis the team considered the following risk: \"The system allows too high a discount for a customer\". The team estimated the risk impact to be very high.<br>What can one say about the risk likelihood?",
        vi: "Trong phân tích rủi ro, nhóm xem xét rủi ro sau: \"Hệ thống cho phép mức chiết khấu quá cao cho khách hàng\". Nhóm ước lượng tác động (impact) của rủi ro là rất cao.<br>Có thể nói gì về khả năng xảy ra (likelihood) của rủi ro?"
      },
      figure: null,
      options: [
        { key: "a", en: "It is also very high. High risk impact always implies high risk likelihood", vi: "Nó cũng rất cao. Tác động rủi ro cao luôn kéo theo khả năng xảy ra cao" },
        { key: "b", en: "It is very low. High risk impact always implies low risk likelihood", vi: "Nó rất thấp. Tác động rủi ro cao luôn kéo theo khả năng xảy ra thấp" },
        { key: "c", en: "One cannot say anything about risk likelihood. Risk impact and risk likelihood are independent.", vi: "Không thể nói gì về khả năng xảy ra. Tác động và khả năng xảy ra của rủi ro là độc lập với nhau." },
        { key: "d", en: "Risk likelihood is not important with such a high-risk impact. One does not need to define it.", vi: "Khả năng xảy ra không quan trọng khi tác động rủi ro cao như vậy. Không cần xác định nó." }
      ],
      answer: ["c"],
      explain: {
        en: "a) Is not correct. Risk impact and risk likelihood are independent<br>b) Is not correct. Risk impact and risk likelihood are independent<br>c) Is correct. Risk impact and risk likelihood are independent<br>d) Is not correct. We need both factors to calculate risk level",
        vi: "a) Sai. Tác động và khả năng xảy ra của rủi ro là độc lập với nhau<br>b) Sai. Tác động và khả năng xảy ra của rủi ro là độc lập với nhau<br>c) Đúng. Tác động và khả năng xảy ra của rủi ro là độc lập với nhau<br>d) Sai. Cần cả hai yếu tố để tính mức độ rủi ro (risk level)"
      },
      tip: "Mức rủi ro = khả năng xảy ra × tác động; hai yếu tố được đánh giá riêng. Khi làm risk workshop, hãy để người nắm kỹ thuật ước lượng likelihood và người nắm nghiệp vụ ước lượng impact."
    },
    {
      id: "A-A23", num: "A23", ch: 5, lo: "FL-5.2.2", k: "K2", pick: 1,
      q: {
        en: "The following list contains risks that have been identified for a new software product to be developed:<ol type=\"i\"><li>Management moves two experienced testers to another project</li><li>The system does not comply with security standards</li><li>System response time exceeds user requirements</li><li>Stakeholders have inaccurate expectations</li><li>Disabled people have problems when using the system</li></ol>Which of them are project risks?",
        vi: "Danh sách sau gồm các rủi ro đã được nhận diện cho một sản phẩm phần mềm mới sắp được phát triển:<ol type=\"i\"><li>Ban quản lý điều chuyển hai tester giàu kinh nghiệm sang dự án khác</li><li>Hệ thống không tuân thủ các tiêu chuẩn bảo mật</li><li>Thời gian phản hồi của hệ thống vượt quá yêu cầu của người dùng</li><li>Các bên liên quan có kỳ vọng không chính xác</li><li>Người khuyết tật gặp khó khăn khi sử dụng hệ thống</li></ol>Những rủi ro nào là rủi ro dự án (project risk)?"
      },
      figure: null,
      options: [
        { key: "a", en: "i, iv are project risks", vi: "i, iv là rủi ro dự án" },
        { key: "b", en: "iv, v are project risks", vi: "iv, v là rủi ro dự án" },
        { key: "c", en: "i, iii are project risks", vi: "i, iii là rủi ro dự án" },
        { key: "d", en: "ii, v are project risks", vi: "ii, v là rủi ro dự án" }
      ],
      answer: ["a"],
      explain: {
        en: "Consider:<br>i. It is a Project risk<br>ii. It is a Product risk<br>iii. It is a Product risk<br>iv. It is a Project risk<br>v. It is a Product risk<br>Thus:<br>a) Is correct<br>b) Is not correct<br>c) Is not correct<br>d) Is not correct",
        vi: "Xét:<br>i. Là rủi ro dự án (project risk)<br>ii. Là rủi ro sản phẩm (product risk)<br>iii. Là rủi ro sản phẩm<br>iv. Là rủi ro dự án<br>v. Là rủi ro sản phẩm<br>Do đó:<br>a) Đúng<br>b) Sai<br>c) Sai<br>d) Sai"
      },
      tip: "Rủi ro dự án liên quan đến quản lý và kiểm soát dự án (nhân sự, lịch, ngân sách, kỳ vọng các bên). Rủi ro sản phẩm liên quan đến đặc tính chất lượng của sản phẩm (bảo mật, hiệu năng, khả năng tiếp cận...)."
    },
    {
      id: "A-A24", num: "A24", ch: 5, lo: "FL-5.2.3", k: "K2", pick: 1,
      q: {
        en: "Which of the following is an example of how product risk analysis influences thoroughness and scope of testing?",
        vi: "Phương án nào sau đây là ví dụ về cách phân tích rủi ro sản phẩm (product risk analysis) ảnh hưởng đến mức độ kỹ lưỡng và phạm vi kiểm thử?"
      },
      figure: null,
      options: [
        { key: "a", en: "The test manager monitors and reports the level of all known risks on a daily basis so the stakeholders can make an informed decision on the release date", vi: "Test manager giám sát và báo cáo mức độ của mọi rủi ro đã biết hằng ngày để các bên liên quan có thể ra quyết định có cơ sở về ngày phát hành" },
        { key: "b", en: "One of the identified risks was \"Lack of support of open-source databases\", so the team decided to integrate the system with an open-source database", vi: "Một trong các rủi ro được nhận diện là \"Không hỗ trợ cơ sở dữ liệu mã nguồn mở\", nên nhóm quyết định tích hợp hệ thống với một cơ sở dữ liệu mã nguồn mở" },
        { key: "c", en: "During the quantitative risk analysis, the team estimated the total level of all identified risks and reported it as the total residual risk before testing", vi: "Trong quá trình phân tích rủi ro định lượng, nhóm ước tính tổng mức độ của mọi rủi ro đã nhận diện và báo cáo nó là tổng rủi ro tồn dư trước khi kiểm thử" },
        { key: "d", en: "Risk assessment revealed a very high level of performance risks, so it was decided to perform detailed performance efficiency testing early in the SDLC", vi: "Đánh giá rủi ro cho thấy mức rủi ro hiệu năng rất cao, nên đã quyết định thực hiện kiểm thử hiệu năng chi tiết sớm trong SDLC" }
      ],
      answer: ["d"],
      explain: {
        en: "a) Is not correct. This is an example of a risk monitoring activity, not risk analysis<br>b) Is not correct. This is an example of an architectural decision, not related with testing<br>c) Is not correct. This is an example of performing a quantitative risk analysis and is not related to thoroughness or scope of testing<br>d) Is correct. This shows how risk analysis impacts the thoroughness of testing (i.e., the level of detail)",
        vi: "a) Sai. Đây là ví dụ về hoạt động giám sát rủi ro (risk monitoring), không phải phân tích rủi ro<br>b) Sai. Đây là ví dụ về một quyết định kiến trúc, không liên quan đến kiểm thử<br>c) Sai. Đây là ví dụ về thực hiện phân tích rủi ro định lượng và không liên quan đến mức độ kỹ lưỡng hay phạm vi kiểm thử<br>d) Đúng. Điều này cho thấy phân tích rủi ro tác động đến mức độ kỹ lưỡng của kiểm thử (tức là mức độ chi tiết)"
      },
      tip: "Kết quả phân tích rủi ro sản phẩm quyết định: phạm vi test, test level/test type, kỹ thuật và độ bao phủ, công sức, thứ tự ưu tiên. Rủi ro cao → test kỹ hơn và sớm hơn."
    },
    {
      id: "A-A25", num: "A25", ch: 5, lo: "FL-5.3.1", k: "K1", pick: 2,
      q: {
        en: "Which TWO of the following options are common metrics used for reporting on the quality level of the test object?",
        vi: "HAI phương án nào sau đây là các chỉ số (metric) thường dùng để báo cáo về mức chất lượng của đối tượng kiểm thử (test object)?"
      },
      figure: null,
      options: [
        { key: "a", en: "Number of defects found during system testing", vi: "Số defect tìm thấy trong kiểm thử hệ thống" },
        { key: "b", en: "Total effort on test design divided by the number of designed test cases", vi: "Tổng công sức thiết kế kiểm thử chia cho số test case đã thiết kế" },
        { key: "c", en: "Number of executed test procedures", vi: "Số thủ tục kiểm thử (test procedure) đã thực thi" },
        { key: "d", en: "Number of defects found divided by the size of a work product", vi: "Số defect tìm thấy chia cho kích thước của một work product" },
        { key: "e", en: "Time needed to repair a defect", vi: "Thời gian cần để sửa một defect" }
      ],
      answer: ["a", "d"],
      explain: {
        en: "a) Is correct. The number of defects found is related to the test object quality<br>b) Is not correct. This is the measure of the test efficiency not the test object quality<br>c) Is not correct. The number of test cases executed does not tell us anything about the quality; test results might do<br>d) Is correct. defect density is related to the test object quality<br>e) Is not correct. Time to repair is a process metric. It does not tell us anything about the product quality",
        vi: "a) Đúng. Số defect tìm thấy liên quan đến chất lượng của đối tượng kiểm thử<br>b) Sai. Đây là thước đo hiệu suất kiểm thử (test efficiency), không phải chất lượng đối tượng kiểm thử<br>c) Sai. Số test case đã thực thi không cho biết gì về chất lượng; kết quả kiểm thử thì có thể<br>d) Đúng. Mật độ defect (defect density) liên quan đến chất lượng của đối tượng kiểm thử<br>e) Sai. Thời gian sửa lỗi là chỉ số quy trình. Nó không cho biết gì về chất lượng sản phẩm"
      },
      tip: "Phân biệt nhóm chỉ số: tiến độ (số test đã chạy), chất lượng sản phẩm (số defect, mật độ defect, tỷ lệ pass/fail), chất lượng/hiệu suất quy trình (thời gian sửa, công sức/test case). Chọn đúng nhóm theo đối tượng được hỏi."
    },
    {
      id: "A-A26", num: "A26", ch: 5, lo: "FL-5.3.2", k: "K2", pick: 1,
      q: {
        en: "Which of the following pieces of information contained in a test progress report is the LEAST useful for business representatives?",
        vi: "Thông tin nào sau đây trong báo cáo tiến độ kiểm thử (test progress report) là ÍT hữu ích NHẤT đối với đại diện nghiệp vụ?"
      },
      figure: null,
      options: [
        { key: "a", en: "Impediments to testing", vi: "Các trở ngại đối với kiểm thử" },
        { key: "b", en: "Branch coverage achieved", vi: "Độ bao phủ nhánh đã đạt được" },
        { key: "c", en: "Test progress", vi: "Tiến độ kiểm thử" },
        { key: "d", en: "New risks within the test cycle", vi: "Các rủi ro mới phát sinh trong chu kỳ kiểm thử" }
      ],
      answer: ["b"],
      explain: {
        en: "a) Is not correct. Impediments to testing can be high-level and business-related, so this is an important piece of information for business stakeholders<br>b) Is correct. Branch testing is a technical metric used by developers and technical test analysts. This information is of no interest to business representatives<br>c) Is not correct. Test progress is project related, so it may be useful for business representatives<br>d) Is not correct. Risks impact product quality, so it may be useful for business representatives",
        vi: "a) Sai. Các trở ngại đối với kiểm thử có thể ở mức cao và liên quan đến nghiệp vụ, nên đây là thông tin quan trọng với các bên liên quan phía nghiệp vụ<br>b) Đúng. Độ bao phủ nhánh là chỉ số kỹ thuật dành cho developer và technical test analyst. Thông tin này không được đại diện nghiệp vụ quan tâm<br>c) Sai. Tiến độ kiểm thử liên quan đến dự án, nên có thể hữu ích với đại diện nghiệp vụ<br>d) Sai. Rủi ro ảnh hưởng đến chất lượng sản phẩm, nên có thể hữu ích với đại diện nghiệp vụ"
      },
      tip: "Báo cáo phải may đo theo người đọc: lãnh đạo/nghiệp vụ cần tiến độ, rủi ro, trở ngại và khuyến nghị; số liệu kỹ thuật như code coverage dành cho đội phát triển."
    }
  ]
});
