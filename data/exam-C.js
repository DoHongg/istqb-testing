(window.EXAM_SETS = window.EXAM_SETS || []).push({
  id: "C",
  title: { en: "Sample Exam C", vi: "Đề mẫu C" },
  version: "1.6",
  official: true,
  questions: [
    {
      id: "C-1", num: "1", ch: 1, lo: "FL-1.1.1", k: "K1", pick: 1,
      q: { en: "Which of the following is a typical test objective?",
           vi: "Điều nào sau đây là một mục tiêu kiểm thử (test objective) điển hình?" },
      figure: null,
      options: [
        { key: "a", en: "Validating that documented requirements are met", vi: "Xác nhận (validate) rằng các yêu cầu đã được tài liệu hóa được đáp ứng" },
        { key: "b", en: "Causing failures and identifying defects", vi: "Gây ra lỗi vận hành (failure) và nhận diện các khiếm khuyết (defect)" },
        { key: "c", en: "Initiating errors and identifying root causes", vi: "Tạo ra các sai sót (error) và nhận diện nguyên nhân gốc rễ (root cause)" },
        { key: "d", en: "Verifying the test object meets user expectations", vi: "Kiểm tra xác minh (verify) rằng đối tượng kiểm thử đáp ứng kỳ vọng của người dùng" }
      ],
      answer: ["b"],
      explain: {
        en: "a) Is not correct. Validating that documented requirements are met is incorrect as validation is concerned with meeting user requirements and expectations, while verification is concerned with meeting specified requirements, so this would be correct if we replaced ‘validating’ with ‘verifying’<br>b) Is correct. Causing failures and identifying defects is probably the most common objective of dynamic testing<br>c) Is not correct. Initiating errors and identifying root causes is incorrect because testers do not initiate errors, they try to cause failures. Errors are typically made by developers (and cannot really be initiated) and result in defects, which testers attempt to identify either directly through static testing or indirectly through failures with dynamic testing. Identifying root causes is useful but is part of debugging, which is a separate activity from testing<br>d) Is not correct. Verifying the test object meets user expectations is incorrect as verification is concerned with checking specified (documented) requirements are met, while validation is concerned with meeting user requirements and expectations, so this would be correct if we replaced ‘verifying’ with ‘validating’",
        vi: "a) Sai. “Xác nhận rằng các yêu cầu đã tài liệu hóa được đáp ứng” là không đúng vì xác nhận (validation) liên quan đến việc đáp ứng yêu cầu và kỳ vọng của người dùng, còn kiểm tra xác minh (verification) liên quan đến việc đáp ứng các yêu cầu đã được đặc tả; phát biểu này sẽ đúng nếu thay ‘xác nhận’ bằng ‘xác minh’<br>b) Đúng. Gây ra failure và nhận diện defect có lẽ là mục tiêu phổ biến nhất của kiểm thử động (dynamic testing)<br>c) Sai. Tester không tạo ra sai sót (error), họ cố gắng gây ra failure. Error thường do lập trình viên mắc phải (và không thể thực sự “tạo ra”) và dẫn đến defect; tester cố gắng nhận diện defect hoặc trực tiếp qua kiểm thử tĩnh (static testing), hoặc gián tiếp qua failure trong kiểm thử động. Nhận diện nguyên nhân gốc rễ là hữu ích nhưng thuộc về gỡ lỗi (debugging), một hoạt động tách biệt với kiểm thử<br>d) Sai. Verification liên quan đến việc kiểm tra các yêu cầu đã đặc tả (đã tài liệu hóa) được đáp ứng, còn validation liên quan đến việc đáp ứng yêu cầu và kỳ vọng của người dùng; phát biểu này sẽ đúng nếu thay ‘xác minh’ bằng ‘xác nhận’"
      },
      tip: "Bẫy kinh điển: đề cố tình hoán đổi verification và validation. Nhớ nhanh: verification = “làm đúng theo spec”, validation = “làm ra đúng thứ người dùng cần”."
    },
    {
      id: "C-2", num: "2", ch: 1, lo: "FL-1.1.2", k: "K2", pick: 1,
      q: { en: "Which of the following statements BEST describes the difference between testing and debugging?",
           vi: "Phát biểu nào sau đây mô tả ĐÚNG NHẤT sự khác biệt giữa kiểm thử (testing) và gỡ lỗi (debugging)?" },
      figure: null,
      options: [
        { key: "a", en: "Testing causes failures while debugging fixes failures", vi: "Kiểm thử gây ra failure, còn gỡ lỗi sửa các failure" },
        { key: "b", en: "Testing is a negative activity while debugging is a positive activity", vi: "Kiểm thử là hoạt động tiêu cực, còn gỡ lỗi là hoạt động tích cực" },
        { key: "c", en: "Testing determines that defects exist while debugging removes defects", vi: "Kiểm thử xác định rằng defect tồn tại, còn gỡ lỗi loại bỏ defect" },
        { key: "d", en: "Testing finds the cause of defects while debugging fixes the cause of defects", vi: "Kiểm thử tìm ra nguyên nhân của defect, còn gỡ lỗi sửa nguyên nhân của defect" }
      ],
      answer: ["c"],
      explain: {
        en: "a) Is not correct. Dynamic testing does cause failures (from which defects can then be located and fixed). However, debugging is concerned with locating defects and fixing these defects. Therefore, debugging does not fix failures<br>b) Is not correct. Both testing and debugging contribute to improving the quality of the test object, so both should be considered positively. Debugging is generally considered to be a positive activity as it is fixing something. Dynamic testing does involve intentionally causing the test object to fail, which is why some people consider it a negative activity, but that is a very narrow view (and not one typically held by testers). Both positive and negative test cases are possible. Positive test cases check that the test object correctly performs what it is supposed to do, while negative testing checks that the test object does not do what it is not supposed to do<br>c) Is correct. Testing determines that defects exist either directly through observation of the defect in reviews (or by a tool in static analysis), or indirectly by causing a failure in dynamic testing. Debugging is a separate activity from testing (normally performed by developers) and is concerned with locating defects (only for dynamic testing) and fixing the defects<br>d) Is not correct. The causes of defects are typically human errors. Testing finds defects either directly through static testing, or indirectly by causing failures in dynamic testing, and debugging fixes defects. So, testing does not find the cause of defects and debugging does not fix the causes of defects",
        vi: "a) Sai. Kiểm thử động đúng là gây ra failure (từ đó có thể định vị và sửa defect). Tuy nhiên, gỡ lỗi liên quan đến việc định vị defect và sửa các defect đó. Do vậy, gỡ lỗi không sửa failure<br>b) Sai. Cả kiểm thử và gỡ lỗi đều góp phần nâng cao chất lượng của đối tượng kiểm thử, nên cả hai đều nên được nhìn nhận tích cực. Gỡ lỗi thường được coi là tích cực vì nó sửa chữa một điều gì đó. Kiểm thử động có chủ ý làm cho đối tượng kiểm thử bị lỗi, đó là lý do một số người coi đây là hoạt động tiêu cực, nhưng đó là góc nhìn rất hẹp (và tester thường không nghĩ vậy). Có thể có cả test case tích cực (positive) lẫn tiêu cực (negative). Test case tích cực kiểm tra đối tượng thực hiện đúng điều nó phải làm, còn kiểm thử tiêu cực kiểm tra đối tượng không làm điều nó không được phép làm<br>c) Đúng. Kiểm thử xác định defect tồn tại hoặc trực tiếp qua việc quan sát defect trong review (hoặc bằng công cụ trong phân tích tĩnh), hoặc gián tiếp bằng cách gây ra failure trong kiểm thử động. Gỡ lỗi là hoạt động tách biệt với kiểm thử (thường do lập trình viên thực hiện), liên quan đến việc định vị defect (chỉ với kiểm thử động) và sửa defect<br>d) Sai. Nguyên nhân của defect thường là sai sót của con người (error). Kiểm thử tìm ra defect trực tiếp qua kiểm thử tĩnh hoặc gián tiếp qua failure trong kiểm thử động, còn gỡ lỗi sửa defect. Vì vậy, kiểm thử không tìm nguyên nhân của defect và gỡ lỗi không sửa nguyên nhân của defect"
      },
      tip: "Chuỗi error → defect → failure là chìa khóa: tester làm lộ failure/defect, developer gỡ lỗi để định vị và sửa defect. Trên dự án, tester ghi lại bước tái hiện thật rõ để rút ngắn thời gian debugging."
    },
    {
      id: "C-3", num: "3", ch: 1, lo: "FL-1.3.1", k: "K2", pick: 1,
      q: { en: "The ‘absence-of-defects fallacy’ is one of the principles of testing. Which of the following is an example of addressing this principle in practice?",
           vi: "‘Ngụy biện không có defect’ (absence-of-defects fallacy) là một trong các nguyên tắc kiểm thử. Điều nào sau đây là ví dụ về việc áp dụng nguyên tắc này trong thực tế?" },
      figure: null,
      options: [
        { key: "a", en: "Explaining that it is not possible for testing to show the absence of defects", vi: "Giải thích rằng kiểm thử không thể chứng minh sự vắng mặt của defect" },
        { key: "b", en: "Supporting the end users to perform acceptance testing", vi: "Hỗ trợ người dùng cuối thực hiện kiểm thử chấp nhận (acceptance testing)" },
        { key: "c", en: "Ensuring that no implementation defects remain in the delivered system", vi: "Đảm bảo không còn defect triển khai nào trong hệ thống được bàn giao" },
        { key: "d", en: "Modifying tests that cause no failures to ensure few defects remain", vi: "Sửa đổi các test không gây ra failure để đảm bảo còn lại ít defect" }
      ],
      answer: ["b"],
      explain: {
        en: "The ‘absence-of-defects fallacy’ is concerned with the idea that ensuring correctness in accordance with the requirements (i.e., verifying the absence of implementation defects) does not guarantee user satisfaction with the system. To address this it is also necessary to validate that the system meets users’ needs and expectations, fulfills business objectives, and outperforms competing systems.<br>a) Is not correct. The ‘testing shows the presence, not the absence of defects’ principle explains that while testing can detect the existence of defects in the test object, it is not possible to demonstrate that there are no defects and, therefore, guarantee its correctness. Therefore, explaining that it is not possible for testing to show the absence of defects would partially address this principle, not the ‘absence-of-defects’ fallacy<br>b) Is correct. By supporting the end user to perform acceptance testing it should be possible to validate that the system meets users’ needs and expectations<br>c) Is not correct. It is not possible to ensure that no implementation defects remain in the delivered system as the ‘testing shows the presence, not the absence of defects’ principle explains that while testing can detect the existence of defects in the test object, it is not possible to demonstrate that there are no defects and, therefore, guarantee its correctness<br>d) Is not correct. Modifying tests that cause no failures to ensure few defects remain is one way to address the ‘tests wear out’ principle. This principle is concerned with the idea that repeating identical tests on unaltered code is unlikely to uncover novel defects and therefore, modifying tests may be essential. This will not validate that the system meets users’ needs and expectations",
        vi: "‘Ngụy biện không có defect’ đề cập đến ý tưởng rằng việc đảm bảo tính đúng đắn theo yêu cầu (tức là xác minh không còn defect triển khai) không đảm bảo người dùng hài lòng với hệ thống. Để xử lý điều này, cần phải xác nhận (validate) rằng hệ thống đáp ứng nhu cầu và kỳ vọng của người dùng, đạt mục tiêu kinh doanh và vượt trội hơn các hệ thống cạnh tranh.<br>a) Sai. Nguyên tắc ‘kiểm thử cho thấy sự hiện diện của defect, không phải sự vắng mặt’ giải thích rằng kiểm thử có thể phát hiện defect tồn tại trong đối tượng kiểm thử nhưng không thể chứng minh không có defect, và do đó không thể đảm bảo tính đúng đắn. Vì vậy, giải thích điều này chỉ áp dụng một phần nguyên tắc đó, không phải ngụy biện ‘không có defect’<br>b) Đúng. Bằng cách hỗ trợ người dùng cuối thực hiện kiểm thử chấp nhận, có thể xác nhận rằng hệ thống đáp ứng nhu cầu và kỳ vọng của người dùng<br>c) Sai. Không thể đảm bảo không còn defect triển khai nào trong hệ thống được bàn giao, vì theo nguyên tắc ‘kiểm thử cho thấy sự hiện diện của defect, không phải sự vắng mặt’, kiểm thử không thể chứng minh không có defect và do đó không thể đảm bảo tính đúng đắn<br>d) Sai. Sửa đổi các test không gây ra failure là một cách áp dụng nguyên tắc ‘test bị mòn’ (tests wear out). Nguyên tắc này cho rằng lặp lại các test giống hệt trên mã không thay đổi khó có khả năng phát hiện defect mới, nên việc sửa đổi test có thể là cần thiết. Điều này không xác nhận được hệ thống đáp ứng nhu cầu và kỳ vọng của người dùng"
      },
      tip: "Phần mềm “không bug” vẫn có thể thất bại nếu làm sai thứ người dùng cần. Trên dự án, hãy kéo người dùng thật hoặc PO vào UAT sớm thay vì chỉ đếm số bug đã đóng."
    },
    {
      id: "C-4", num: "4", ch: 1, lo: "FL-1.4.1", k: "K2", pick: 2,
      q: { en: "Which of the following test activities are MOST likely to involve the application of boundary value analysis and equivalence partitioning?",
           vi: "Những hoạt động kiểm thử nào sau đây CÓ KHẢ NĂNG NHẤT liên quan đến việc áp dụng phân tích giá trị biên (boundary value analysis) và phân vùng tương đương (equivalence partitioning)?" },
      figure: null,
      options: [
        { key: "a", en: "Test implementation", vi: "Triển khai kiểm thử (test implementation)" },
        { key: "b", en: "Test design", vi: "Thiết kế kiểm thử (test design)" },
        { key: "c", en: "Test execution", vi: "Thực thi kiểm thử (test execution)" },
        { key: "d", en: "Test monitoring", vi: "Giám sát kiểm thử (test monitoring)" },
        { key: "e", en: "Test analysis", vi: "Phân tích kiểm thử (test analysis)" }
      ],
      answer: ["b", "e"],
      explain: {
        en: "Given the following description of test analysis: To identify the features that require testing, the test basis is analyzed and defined as test conditions, which are then prioritized along with related risks. The systematic identification of test conditions as coverage items often involves using test techniques both during test analysis and as part of the test design activity.<br>From the above description, it can be seen that test techniques are often used in the test analysis and test design activities. Boundary value analysis and equivalence partitioning are test techniques.<br>a) Is not correct. Test implementation is not likely to involve the use of test techniques as it is mostly concerned with assembling test cases into test procedures, while test techniques create test cases<br>b) Is correct. Test design is likely to involve the use of test techniques to create test cases from test conditions and coverage items<br>c) Is not correct. Test execution is not likely to involve the use of test techniques as it is mostly concerned with executing test procedures (and so test cases), while test techniques create test cases<br>d) Is not correct. Test monitoring is not likely to involve the use of test techniques. Test monitoring is mostly concerned with ongoing checks to ensure the plan is being followed, while test techniques create test cases<br>e) Is correct. Test analysis is likely to involve the use of test techniques to identify test conditions",
        vi: "Theo mô tả về phân tích kiểm thử: để xác định các tính năng cần kiểm thử, cơ sở kiểm thử (test basis) được phân tích và định nghĩa thành các điều kiện kiểm thử (test condition), sau đó được ưu tiên hóa cùng với các rủi ro liên quan. Việc nhận diện có hệ thống các điều kiện kiểm thử thành các hạng mục bao phủ (coverage item) thường sử dụng kỹ thuật kiểm thử cả trong phân tích kiểm thử và trong thiết kế kiểm thử.<br>Từ mô tả trên, có thể thấy kỹ thuật kiểm thử thường được dùng trong hoạt động phân tích và thiết kế kiểm thử. Phân tích giá trị biên và phân vùng tương đương là các kỹ thuật kiểm thử.<br>a) Sai. Triển khai kiểm thử ít có khả năng sử dụng kỹ thuật kiểm thử vì chủ yếu liên quan đến việc ghép các test case thành thủ tục kiểm thử (test procedure), trong khi kỹ thuật kiểm thử tạo ra test case<br>b) Đúng. Thiết kế kiểm thử có khả năng dùng kỹ thuật kiểm thử để tạo test case từ điều kiện kiểm thử và hạng mục bao phủ<br>c) Sai. Thực thi kiểm thử ít có khả năng sử dụng kỹ thuật kiểm thử vì chủ yếu liên quan đến việc chạy các thủ tục kiểm thử (và do đó các test case), trong khi kỹ thuật kiểm thử tạo ra test case<br>d) Sai. Giám sát kiểm thử ít có khả năng sử dụng kỹ thuật kiểm thử. Giám sát kiểm thử chủ yếu là kiểm tra liên tục để đảm bảo kế hoạch được tuân thủ, còn kỹ thuật kiểm thử tạo ra test case<br>e) Đúng. Phân tích kiểm thử có khả năng dùng kỹ thuật kiểm thử để nhận diện các điều kiện kiểm thử"
      },
      tip: "Câu chọn HAI đáp án: phân tích (“test cái gì”) và thiết kế (“test như thế nào”) là nơi kỹ thuật kiểm thử phát huy. Thực tế, tester thường xác định partition ngay khi đọc yêu cầu rồi mới chọn giá trị cụ thể khi viết test case."
    },
    {
      id: "C-5", num: "5", ch: 1, lo: "FL-1.4.3", k: "K2", pick: 1,
      q: { en: "Given the following testware:<ol><li>Coverage items</li><li>Change requests</li><li>Test execution schedule</li><li>Prioritized test conditions</li></ol>And the following test activities<ol type=\"A\"><li>Test analysis</li><li>Test design</li><li>Test implementation</li><li>Test completion</li></ol>Which of the following BEST shows the testware produced by the activities?",
           vi: "Cho các sản phẩm kiểm thử (testware) sau:<ol><li>Hạng mục bao phủ (coverage item)</li><li>Yêu cầu thay đổi (change request)</li><li>Lịch thực thi kiểm thử (test execution schedule)</li><li>Điều kiện kiểm thử đã được ưu tiên hóa</li></ol>Và các hoạt động kiểm thử sau<ol type=\"A\"><li>Phân tích kiểm thử</li><li>Thiết kế kiểm thử</li><li>Triển khai kiểm thử</li><li>Hoàn tất kiểm thử (test completion)</li></ol>Phương án nào sau đây thể hiện ĐÚNG NHẤT testware được tạo ra bởi các hoạt động?" },
      figure: null,
      options: [
        { key: "a", en: "1B, 2D, 3C, 4A", vi: "1B, 2D, 3C, 4A" },
        { key: "b", en: "1B, 2D, 3A, 4C", vi: "1B, 2D, 3A, 4C" },
        { key: "c", en: "1D, 2C, 3A, 4B", vi: "1D, 2C, 3A, 4B" },
        { key: "d", en: "1D, 2C, 3B, 4A", vi: "1D, 2C, 3B, 4A" }
      ],
      answer: ["a"],
      explain: {
        en: "Considering each of the listed test activities and their output testware:<br>A. Test analysis - prioritized test conditions (4) (e.g., acceptance criteria), and defect reports for defects identified in the test basis<br>B. Test design - prioritized test cases, test charters, coverage items (1), test data requirements, and test environment requirements<br>C. Test implementation - test procedures, automated test scripts, test suites, test data, test execution schedule (3), and test environment elements such as stubs, drivers, simulators, and service virtualizations<br>D. Test completion - test completion report, documented lessons learned, action items for improvement, and change requests (2) (as product backlog items)<br>Thus:<br>a) Is correct. The correct match is: 1B, 2D, 3C, 4A<br>b) Is not correct<br>c) Is not correct<br>d) Is not correct",
        vi: "Xét từng hoạt động kiểm thử và testware đầu ra:<br>A. Phân tích kiểm thử - điều kiện kiểm thử đã ưu tiên hóa (4) (ví dụ: tiêu chí chấp nhận), và báo cáo defect cho các defect tìm thấy trong test basis<br>B. Thiết kế kiểm thử - test case đã ưu tiên hóa, test charter, hạng mục bao phủ (1), yêu cầu dữ liệu kiểm thử và yêu cầu môi trường kiểm thử<br>C. Triển khai kiểm thử - thủ tục kiểm thử, script kiểm thử tự động, bộ kiểm thử (test suite), dữ liệu kiểm thử, lịch thực thi kiểm thử (3), và các thành phần môi trường kiểm thử như stub, driver, trình giả lập (simulator) và ảo hóa dịch vụ (service virtualization)<br>D. Hoàn tất kiểm thử - báo cáo hoàn tất kiểm thử, bài học kinh nghiệm được ghi lại, các hạng mục hành động cải tiến, và yêu cầu thay đổi (2) (dưới dạng hạng mục product backlog)<br>Do đó:<br>a) Đúng. Ghép đúng là: 1B, 2D, 3C, 4A<br>b) Sai<br>c) Sai<br>d) Sai"
      },
      tip: "Mẹo ghi nhớ: phân tích → test condition; thiết kế → test case và coverage item; triển khai → procedure, script, data, lịch chạy; hoàn tất → báo cáo, bài học, change request. Với câu ghép cặp, chỉ cần chắc 1–2 cặp là loại được hầu hết phương án."
    },
    {
      id: "C-6", num: "6", ch: 1, lo: "FL-1.4.5", k: "K2", pick: 1,
      q: { en: "Which of the following statements about the different testing roles is MOST likely to be CORRECT?",
           vi: "Phát biểu nào sau đây về các vai trò kiểm thử khác nhau CÓ KHẢ NĂNG ĐÚNG NHẤT?" },
      figure: null,
      options: [
        { key: "a", en: "In Agile software development, the test management role is the primary responsibility of the team, while the testing role is primarily the responsibility of a single individual from outside the team", vi: "Trong phát triển phần mềm Agile, vai trò quản lý kiểm thử là trách nhiệm chính của nhóm, còn vai trò kiểm thử chủ yếu là trách nhiệm của một cá nhân duy nhất từ bên ngoài nhóm" },
        { key: "b", en: "The testing role is primarily responsible for test monitoring and test control, while the test management role is primarily responsible for test planning and test completion", vi: "Vai trò kiểm thử chịu trách nhiệm chính về giám sát và kiểm soát kiểm thử, còn vai trò quản lý kiểm thử chịu trách nhiệm chính về lập kế hoạch và hoàn tất kiểm thử" },
        { key: "c", en: "In Agile software development, test management activities that span multiple teams are handled by a test manager outside the team, while some test management tasks are handled by the team itself", vi: "Trong phát triển phần mềm Agile, các hoạt động quản lý kiểm thử trải dài trên nhiều nhóm được xử lý bởi một test manager bên ngoài nhóm, còn một số nhiệm vụ quản lý kiểm thử do chính nhóm đảm nhận" },
        { key: "d", en: "The test management role is primarily responsible for test analysis and test design, while the testing role is primarily responsible for test implementation and test execution", vi: "Vai trò quản lý kiểm thử chịu trách nhiệm chính về phân tích và thiết kế kiểm thử, còn vai trò kiểm thử chịu trách nhiệm chính về triển khai và thực thi kiểm thử" }
      ],
      answer: ["c"],
      explain: {
        en: "a) Is not correct. Although it is correct to say that in Agile software development, some of the test management tasks may be handled by the Agile team itself, the testing role is not primarily the responsibility of a single individual from outside the team. Instead the testing is more likely to be performed by various team members following the whole-team approach<br>b) Is not correct. The test management role primarily involves activities related to test planning, test monitoring and test control, and test completion. So, although this statement is partially correct, it is wrong to say that the testing role is primarily responsible for test monitoring and test control<br>c) Is correct. In Agile software development, some of the test management tasks may be handled by the Agile team itself. However, for test activities that span multiple teams within an organization, test managers outside of the development team may perform these tasks<br>d) Is not correct. The test management role primarily involves activities related to test planning, test monitoring and test control, and test completion, while the testing role is primarily responsible for the technical and engineering aspects of testing, such as test analysis, test design, test implementation, and test execution. Thus the test management role is not normally responsible for test analysis and test design, although it is correct to say that the testing role is primarily responsible for test implementation and test execution",
        vi: "a) Sai. Đúng là trong Agile, một số nhiệm vụ quản lý kiểm thử có thể do chính nhóm Agile đảm nhận, nhưng vai trò kiểm thử không phải chủ yếu là trách nhiệm của một cá nhân duy nhất từ bên ngoài nhóm. Thay vào đó, kiểm thử thường do nhiều thành viên trong nhóm thực hiện theo cách tiếp cận toàn nhóm (whole-team approach)<br>b) Sai. Vai trò quản lý kiểm thử chủ yếu bao gồm các hoạt động liên quan đến lập kế hoạch, giám sát và kiểm soát, và hoàn tất kiểm thử. Vì vậy, dù phát biểu đúng một phần, nói rằng vai trò kiểm thử chịu trách nhiệm chính về giám sát và kiểm soát kiểm thử là sai<br>c) Đúng. Trong Agile, một số nhiệm vụ quản lý kiểm thử có thể do chính nhóm Agile đảm nhận. Tuy nhiên, với các hoạt động kiểm thử trải dài trên nhiều nhóm trong tổ chức, test manager bên ngoài nhóm phát triển có thể thực hiện các nhiệm vụ này<br>d) Sai. Vai trò quản lý kiểm thử chủ yếu bao gồm lập kế hoạch, giám sát và kiểm soát, và hoàn tất kiểm thử, còn vai trò kiểm thử chịu trách nhiệm chính về các khía cạnh kỹ thuật như phân tích, thiết kế, triển khai và thực thi kiểm thử. Do đó vai trò quản lý kiểm thử thường không chịu trách nhiệm phân tích và thiết kế kiểm thử, dù nói vai trò kiểm thử chịu trách nhiệm chính về triển khai và thực thi là đúng"
      },
      tip: "Vai trò khác chức danh: trong Scrum, đội tự lo phần lớn việc quản lý kiểm thử, còn phần phối hợp liên đội (release, môi trường chung, chiến lược) thường cần một test manager/test lead bên ngoài."
    },
    {
      id: "C-7", num: "7", ch: 1, lo: "FL-1.5.2", k: "K1", pick: 1,
      q: { en: "Which of the following is an advantage of the whole-team approach?",
           vi: "Điều nào sau đây là một lợi ích của cách tiếp cận toàn nhóm (whole-team approach)?" },
      figure: null,
      options: [
        { key: "a", en: "Teams with no testers", vi: "Nhóm không có tester" },
        { key: "b", en: "Improved team dynamics", vi: "Cải thiện sự gắn kết và tương tác trong nhóm (team dynamics)" },
        { key: "c", en: "Specialist team members", vi: "Thành viên nhóm mang tính chuyên biệt" },
        { key: "d", en: "Larger team sizes", vi: "Quy mô nhóm lớn hơn" }
      ],
      answer: ["b"],
      explain: {
        en: "a) Is not correct. In the whole-team approach, testers play a vital role by sharing their testing expertise with the team and guiding product development. They collaborate with other team members to achieve the desired quality levels and work with business representatives to create acceptance tests. Testers also partner with developers to determine the optimal test strategy and test automation approaches<br>b) Is correct. By leveraging the diverse skill sets of each team member most effectively, the whole-team approach fosters superior team dynamics, promotes robust communication and collaboration, and generates a synergistic effect that benefits the entire project<br>c) Is not correct. The whole-team approach allows any team member with the requisite skills and knowledge to undertake any task, thus specialist team members are not an advantage of this approach<br>d) Is not correct. There is no specific guidance on the optimum size of teams using the whole-team approach, and there is no suggestion that larger teams are better",
        vi: "a) Sai. Trong cách tiếp cận toàn nhóm, tester đóng vai trò quan trọng khi chia sẻ chuyên môn kiểm thử với nhóm và định hướng phát triển sản phẩm. Họ cộng tác với các thành viên khác để đạt mức chất lượng mong muốn và làm việc với đại diện nghiệp vụ để tạo acceptance test. Tester cũng phối hợp với developer để xác định chiến lược kiểm thử và cách tiếp cận tự động hóa tối ưu<br>b) Đúng. Bằng cách tận dụng hiệu quả nhất bộ kỹ năng đa dạng của từng thành viên, cách tiếp cận toàn nhóm thúc đẩy sự gắn kết nhóm tốt hơn, tăng cường giao tiếp và cộng tác, và tạo ra hiệu ứng cộng hưởng có lợi cho toàn dự án<br>c) Sai. Cách tiếp cận toàn nhóm cho phép bất kỳ thành viên nào có kỹ năng và kiến thức cần thiết đảm nhận bất kỳ nhiệm vụ nào, do đó thành viên chuyên biệt không phải là lợi ích của cách tiếp cận này<br>d) Sai. Không có hướng dẫn cụ thể về quy mô tối ưu của nhóm theo cách tiếp cận toàn nhóm, và không có gợi ý nào rằng nhóm lớn hơn thì tốt hơn"
      },
      tip: "Whole-team không có nghĩa là bỏ tester; chất lượng là trách nhiệm chung, còn tester đóng vai trò dẫn dắt chuyên môn. Đáp án “không cần tester” là bẫy hay gặp."
    },
    {
      id: "C-8", num: "8", ch: 1, lo: "FL-1.5.3", k: "K2", pick: 1,
      q: { en: "Which of the following statements about the independence of testing is CORRECT?",
           vi: "Phát biểu nào sau đây về tính độc lập của kiểm thử (independence of testing) là ĐÚNG?" },
      figure: null,
      options: [
        { key: "a", en: "Independent testers will find defects due to their different technical perspective from developers, but their independence may lead to an adversarial relationship with the developers", vi: "Tester độc lập sẽ tìm ra defect nhờ góc nhìn kỹ thuật khác với developer, nhưng sự độc lập của họ có thể dẫn đến quan hệ đối đầu với developer" },
        { key: "b", en: "Developers' familiarity with their own code means they only find a few defects in it, however their shared software background with testers means these defects would also be found by the testers", vi: "Việc developer quen thuộc với mã của chính mình khiến họ chỉ tìm được ít defect trong đó, tuy nhiên nền tảng phần mềm chung với tester nghĩa là các defect này cũng sẽ được tester tìm ra" },
        { key: "c", en: "Independent testing requires testers who are outside the developer's team and ideally from outside the organization, however these testers find it difficult to understand the application domain", vi: "Kiểm thử độc lập đòi hỏi tester ở bên ngoài nhóm phát triển và lý tưởng là từ bên ngoài tổ chức, tuy nhiên các tester này gặp khó khăn trong việc hiểu lĩnh vực nghiệp vụ của ứng dụng" },
        { key: "d", en: "Testers from outside the developer's team are more independent than testers from within the team, but the testers from within the team are more likely to be blamed for delays in product release", vi: "Tester từ bên ngoài nhóm phát triển độc lập hơn tester trong nhóm, nhưng tester trong nhóm dễ bị đổ lỗi hơn cho việc chậm phát hành sản phẩm" }
      ],
      answer: ["a"],
      explain: {
        en: "a) Is correct. The primary benefit of independence of testing is that testers are more likely to identify different types of failures and defects compared to developers, due to their varied backgrounds, technical viewpoints, and potential biases, including cognitive bias. However, the main disadvantage of independence of testing is that testers may become isolated from the development team, leading to communication problems, a lack of collaboration, and potentially an adversarial relationship, with testers being blamed for delays and bottlenecks in the release process<br>b) Is not correct. A developer's familiarity with the code does not mean that they rarely find defects in it, instead this familiarity means they can efficiently find many defects in their own code. And, rather than developers and testers having a shared background, developers having a different background to testers is normally cited as the reason that testers and developers find different kinds of defects<br>c) Is not correct. Testing can be performed at different levels of independence, ranging from no independence for the author to very high independence for testers from outside the organization. In most projects, multiple levels of independence are utilized, with developers performing component testing and component integration testing, the test team performing system testing and system integration testing, and business representatives performing acceptance testing. So, testers can be in the developer's team and do not need to come from outside the organization. Knowledge of the application domain will change from case to case and is not dependent on the level of independence<br>d) Is not correct. Testing can be performed at different levels of independence, ranging from no independence for the author to very high independence for testers from outside the organization, with testers from outside the developer's team generally more independent than testers from within the team. However, there is more reason to believe that testers from outside the team are likely to be more isolated from the developers and so are more likely to be blamed for delays in product release",
        vi: "a) Đúng. Lợi ích chính của kiểm thử độc lập là tester có khả năng nhận diện các loại failure và defect khác với developer, nhờ nền tảng, góc nhìn kỹ thuật và các thiên kiến tiềm ẩn khác nhau, bao gồm thiên kiến nhận thức (cognitive bias). Tuy nhiên, nhược điểm chính là tester có thể bị tách biệt khỏi nhóm phát triển, dẫn đến vấn đề giao tiếp, thiếu cộng tác và có thể là quan hệ đối đầu, với việc tester bị đổ lỗi cho sự chậm trễ và tắc nghẽn trong quy trình phát hành<br>b) Sai. Việc developer quen thuộc với mã không có nghĩa là họ hiếm khi tìm được defect; ngược lại, sự quen thuộc này giúp họ tìm được nhiều defect trong mã của mình một cách hiệu quả. Và thay vì có nền tảng chung, việc developer có nền tảng khác với tester mới thường được nêu là lý do tester và developer tìm được các loại defect khác nhau<br>c) Sai. Kiểm thử có thể được thực hiện ở các mức độ độc lập khác nhau, từ không độc lập (chính tác giả) đến độc lập rất cao (tester từ bên ngoài tổ chức). Trong hầu hết dự án, nhiều mức độc lập được sử dụng: developer thực hiện kiểm thử thành phần (component testing) và kiểm thử tích hợp thành phần, nhóm kiểm thử thực hiện kiểm thử hệ thống và kiểm thử tích hợp hệ thống, còn đại diện nghiệp vụ thực hiện kiểm thử chấp nhận. Vì vậy tester có thể ở trong nhóm phát triển và không cần đến từ bên ngoài tổ chức. Kiến thức về lĩnh vực nghiệp vụ thay đổi theo từng trường hợp và không phụ thuộc vào mức độ độc lập<br>d) Sai. Tester từ bên ngoài nhóm phát triển nhìn chung độc lập hơn tester trong nhóm. Tuy nhiên, có nhiều lý do hơn để tin rằng chính tester bên ngoài nhóm mới dễ bị tách biệt khỏi developer và do đó dễ bị đổ lỗi hơn cho việc chậm phát hành sản phẩm"
      },
      tip: "Độc lập càng cao thì góc nhìn càng mới nhưng càng dễ “xa cách”. Thực tế, giữ kênh giao tiếp thường xuyên (daily, bug triage chung) để hưởng lợi ích độc lập mà không thành đối đầu."
    },
    {
      id: "C-9", num: "9", ch: 2, lo: "FL-2.1.2", k: "K1", pick: 1,
      q: { en: "Which of the following is a good testing practice that applies to all software development lifecycles?",
           vi: "Điều nào sau đây là thực hành kiểm thử tốt áp dụng cho mọi vòng đời phát triển phần mềm (SDLC)?" },
      figure: null,
      options: [
        { key: "a", en: "For each test level, there is a corresponding development level", vi: "Với mỗi mức kiểm thử (test level), có một mức phát triển tương ứng" },
        { key: "b", en: "For each test objective, there is a corresponding development objective", vi: "Với mỗi mục tiêu kiểm thử, có một mục tiêu phát triển tương ứng" },
        { key: "c", en: "For every test activity, there is a corresponding user activity", vi: "Với mọi hoạt động kiểm thử, có một hoạt động người dùng tương ứng" },
        { key: "d", en: "For every development activity, there is a corresponding test activity", vi: "Với mọi hoạt động phát triển, có một hoạt động kiểm thử tương ứng" }
      ],
      answer: ["d"],
      explain: {
        en: "a) Is not correct. Quality control applies to all development activities, meaning that every software development activity has a corresponding test activity. However, here we are attempting to equate test levels with development levels, and, although we know what is meant by ‘test levels’, there is no common understanding of the term ‘development level’<br>b) Is not correct. Every software development activity has a corresponding test activity; however test objectives are quite different. For instance, there might be a test objective of ensuring that a test object adheres to a contractual requirement that a certain type of testing must be performed before delivery. In this case there is no reason for there to be a corresponding development objective<br>c) Is not correct. Quality control applies to all development activities, meaning that every software development activity has a corresponding test activity. However, the same symmetry does not apply to testing and user activities. For instance, for some systems it is difficult to even identify the end users. Also, some test activities are focused on developers (e.g., testing for ease of maintainability), which has no user aspect to it<br>d) Is correct. Quality control applies to all development activities, meaning that every software development activity has a corresponding test activity",
        vi: "a) Sai. Kiểm soát chất lượng áp dụng cho mọi hoạt động phát triển, nghĩa là mọi hoạt động phát triển phần mềm đều có hoạt động kiểm thử tương ứng. Tuy nhiên ở đây lại đang đánh đồng mức kiểm thử với “mức phát triển”, và dù ta hiểu ‘mức kiểm thử’ là gì, không có cách hiểu chung nào về thuật ngữ ‘mức phát triển’<br>b) Sai. Mọi hoạt động phát triển phần mềm đều có hoạt động kiểm thử tương ứng; nhưng mục tiêu kiểm thử thì khá khác. Ví dụ, có thể có mục tiêu kiểm thử là đảm bảo đối tượng kiểm thử tuân thủ yêu cầu hợp đồng rằng một loại kiểm thử nhất định phải được thực hiện trước khi bàn giao. Khi đó không có lý do gì phải có một mục tiêu phát triển tương ứng<br>c) Sai. Mọi hoạt động phát triển có hoạt động kiểm thử tương ứng, nhưng sự đối xứng này không áp dụng giữa kiểm thử và hoạt động của người dùng. Ví dụ, với một số hệ thống, thậm chí khó xác định được người dùng cuối. Ngoài ra, một số hoạt động kiểm thử hướng tới developer (ví dụ kiểm thử khả năng bảo trì), không có khía cạnh người dùng nào<br>d) Đúng. Kiểm soát chất lượng áp dụng cho mọi hoạt động phát triển, nghĩa là mọi hoạt động phát triển phần mềm đều có hoạt động kiểm thử tương ứng"
      },
      tip: "Câu K1 thuộc lòng: syllabus nêu ba thực hành tốt áp dụng mọi SDLC — mỗi hoạt động phát triển có hoạt động kiểm thử tương ứng, mỗi mức kiểm thử có mục tiêu riêng, và phân tích/thiết kế bắt đầu sớm ngay khi có sản phẩm phát triển tương ứng (kèm review tài liệu sớm)."
    },
    {
      id: "C-10", num: "10", ch: 2, lo: "FL-2.1.3", k: "K1", pick: 1,
      q: { en: "Which of the following is an example of a test-first approach to development?",
           vi: "Điều nào sau đây là một ví dụ về cách tiếp cận phát triển ưu tiên kiểm thử trước (test-first)?" },
      figure: null,
      options: [
        { key: "a", en: "Component Test-Driven Development", vi: "Phát triển hướng kiểm thử thành phần (Component Test-Driven Development)" },
        { key: "b", en: "Integration Test-Driven Development", vi: "Phát triển hướng kiểm thử tích hợp (Integration Test-Driven Development)" },
        { key: "c", en: "System Test-Driven Development", vi: "Phát triển hướng kiểm thử hệ thống (System Test-Driven Development)" },
        { key: "d", en: "Acceptance Test-Driven Development", vi: "Phát triển hướng kiểm thử chấp nhận (Acceptance Test-Driven Development)" }
      ],
      answer: ["d"],
      explain: {
        en: "a) Is not correct. Component Test-Driven Development is not a correct example of a test-first approach to development<br>b) Is not correct. Integration Test-Driven Development is not a correct example of a test-first approach to development<br>c) Is not correct. System Test-Driven Development is not a correct example of a test-first approach to development<br>d) Is correct. Acceptance Test-Driven Development (ATDD) is a well-known example of a test-first approach to development",
        vi: "a) Sai. Component Test-Driven Development không phải là ví dụ đúng về cách tiếp cận test-first<br>b) Sai. Integration Test-Driven Development không phải là ví dụ đúng về cách tiếp cận test-first<br>c) Sai. System Test-Driven Development không phải là ví dụ đúng về cách tiếp cận test-first<br>d) Đúng. Acceptance Test-Driven Development (ATDD) là ví dụ nổi tiếng về cách tiếp cận phát triển test-first"
      },
      tip: "Syllabus chỉ nêu ba cách test-first: TDD, ATDD và BDD. Các tên “nghe hợp lý” như Component/System TDD là phương án gây nhiễu."
    },
    {
      id: "C-11", num: "11", ch: 2, lo: "FL-2.1.5", k: "K2", pick: 1,
      q: { en: "Which of the following provides the BEST description of shift-left?",
           vi: "Phương án nào sau đây mô tả ĐÚNG NHẤT về shift-left?" },
      figure: null,
      options: [
        { key: "a", en: "When agreed by the developers, manual activities on the left-hand side of the test process are automated to support the principle of ‘early testing saves time and money’", vi: "Khi được developer đồng ý, các hoạt động thủ công ở phía bên trái của quy trình kiểm thử được tự động hóa để hỗ trợ nguyên tắc ‘kiểm thử sớm tiết kiệm thời gian và tiền bạc’" },
        { key: "b", en: "Where cost-effective, test activities are moved earlier in the software development lifecycle (SDLC) to reduce the total cost of quality by reducing the number of defects found later in the SDLC", vi: "Khi có hiệu quả về chi phí, các hoạt động kiểm thử được đưa lên sớm hơn trong vòng đời phát triển phần mềm (SDLC) nhằm giảm tổng chi phí chất lượng bằng cách giảm số defect bị phát hiện muộn trong SDLC" },
        { key: "c", en: "When they have spare time available, testers are required to automate tests for regression testing, starting with component tests and component integration tests", vi: "Khi có thời gian rảnh, tester được yêu cầu tự động hóa các test cho kiểm thử hồi quy, bắt đầu với kiểm thử thành phần và kiểm thử tích hợp thành phần" },
        { key: "d", en: "When available, testers are trained to perform tasks early in the SDLC to allow more test activities to be automated later in the SDLC", vi: "Khi có điều kiện, tester được đào tạo để thực hiện các nhiệm vụ sớm trong SDLC nhằm cho phép tự động hóa nhiều hoạt động kiểm thử hơn ở giai đoạn sau của SDLC" }
      ],
      answer: ["b"],
      explain: {
        en: "a) Is not correct. Practices involved in shift left are aimed at implementing more test activities in the early phases of the software development life cycle (SDLC), portraying the SDLC as moving from left to right. There is no such thing as the left-hand side of the test process<br>b) Is correct. Shift left emphasizes the importance of starting testing earlier in the SDLC. Implementing shift left testing necessitates additional training, and increased effort and costs during the early phases of the SDLC, nevertheless, overall savings should be higher<br>c) Is not correct. Although automated component tests and component integration tests for regression testing are generally valuable, the creation of these tests is normally the responsibility of the developers, and if a continuous integration/continuous delivery (CI/CD) approach is followed, then these tests will have been submitted with the code. In some situations the tester may automate tests for regression testing, and sometimes even for component tests and component integration tests, however this is not part of shift left which moves testing earlier in the SDLC<br>d) Is not correct. Training testers to perform tasks early in the SDLC would support a shift left approach by emphasizing the importance of starting testing earlier in the SDLC. However, automating more test activities to be performed later in the SDLC is not part of shift-left",
        vi: "a) Sai. Các thực hành shift-left nhằm thực hiện nhiều hoạt động kiểm thử hơn ở các giai đoạn đầu của SDLC, khi hình dung SDLC đi từ trái sang phải. Không có khái niệm “phía bên trái của quy trình kiểm thử”<br>b) Đúng. Shift-left nhấn mạnh tầm quan trọng của việc bắt đầu kiểm thử sớm hơn trong SDLC. Áp dụng shift-left đòi hỏi đào tạo thêm, tăng công sức và chi phí ở các giai đoạn đầu, nhưng tổng mức tiết kiệm sẽ cao hơn<br>c) Sai. Dù các test thành phần và tích hợp thành phần tự động cho hồi quy nhìn chung có giá trị, việc tạo các test này thường là trách nhiệm của developer, và nếu theo cách tiếp cận tích hợp liên tục/chuyển giao liên tục (CI/CD) thì các test này đã được nộp cùng với mã. Trong một số tình huống tester có thể tự động hóa test hồi quy, đôi khi cả test thành phần và tích hợp thành phần, nhưng điều này không phải là shift-left — vốn là đưa kiểm thử lên sớm hơn trong SDLC<br>d) Sai. Đào tạo tester thực hiện nhiệm vụ sớm trong SDLC sẽ hỗ trợ shift-left. Tuy nhiên, tự động hóa thêm các hoạt động kiểm thử được thực hiện ở giai đoạn sau của SDLC không phải là một phần của shift-left"
      },
      tip: "Shift-left = làm kiểm thử sớm hơn (review yêu cầu, viết test trước code, chạy CI, phân tích tĩnh), chấp nhận tốn công ở đầu để tiết kiệm tổng thể. Cụm “where cost-effective” là chi tiết đắt giá trong đáp án đúng."
    },
    {
      id: "C-12", num: "12", ch: 2, lo: "FL-2.1.6", k: "K2", pick: 1,
      q: { en: "Which of the following is LEAST likely to occur as a result of a retrospective?",
           vi: "Điều nào sau đây ÍT có khả năng xảy ra NHẤT như là kết quả của một buổi retrospective (họp cải tiến)?" },
      figure: null,
      options: [
        { key: "a", en: "The quality of future test objects improves by identifying improvements in development practices", vi: "Chất lượng của các đối tượng kiểm thử trong tương lai được cải thiện nhờ nhận diện các cải tiến trong thực hành phát triển" },
        { key: "b", en: "Test efficiency improves by speeding up the configuration of test environments through automation", vi: "Hiệu suất kiểm thử được cải thiện nhờ tăng tốc cấu hình môi trường kiểm thử thông qua tự động hóa" },
        { key: "c", en: "End users' understanding of the development and test processes is improved", vi: "Sự hiểu biết của người dùng cuối về quy trình phát triển và kiểm thử được cải thiện" },
        { key: "d", en: "Automated test scripts are enhanced through feedback from developers", vi: "Các script kiểm thử tự động được cải tiến nhờ phản hồi từ developer" }
      ],
      answer: ["c"],
      explain: {
        en: "a) Is not correct. One of the purposes of retrospectives is to identify potential process improvements, which, if put into practice, should result in the quality of future outputs of the development process (test objects) being higher. So, this is likely to occur as a result of a retrospective<br>b) Is not correct. A benefit of retrospectives for testing includes increased test efficiency through process improvements. So, this is likely to occur as a result of a retrospective<br>c) Is correct. Participants at retrospectives typically include testers, developers, architects, product owners, and business analysts, but end users are rarely invited or attend these meetings – and they are also unlikely to receive any reports from these meetings. So, it is very unlikely that they will learn and understand more about the development and test processes through retrospectives<br>d) Is not correct. A benefit of retrospectives for testing includes improved quality of testware (including automated test scripts) through joint reviews with developers. So, this is likely to occur as a result of a retrospective",
        vi: "a) Sai. Một mục đích của retrospective là nhận diện các cải tiến quy trình tiềm năng; nếu được áp dụng, chất lượng đầu ra tương lai của quy trình phát triển (đối tượng kiểm thử) sẽ cao hơn. Vì vậy điều này có khả năng xảy ra<br>b) Sai. Một lợi ích của retrospective đối với kiểm thử là tăng hiệu suất kiểm thử nhờ cải tiến quy trình. Vì vậy điều này có khả năng xảy ra<br>c) Đúng. Người tham gia retrospective thường gồm tester, developer, kiến trúc sư, product owner và business analyst, nhưng người dùng cuối hiếm khi được mời hoặc tham dự – và họ cũng khó có thể nhận được báo cáo nào từ các buổi họp này. Do đó rất khó có khả năng họ hiểu thêm về quy trình phát triển và kiểm thử qua retrospective<br>d) Sai. Một lợi ích của retrospective đối với kiểm thử là cải thiện chất lượng testware (bao gồm script kiểm thử tự động) nhờ review chung với developer. Vì vậy điều này có khả năng xảy ra"
      },
      tip: "Câu hỏi phủ định (LEAST likely) — đọc chậm. Retrospective là việc nội bộ của đội; hãy tự hỏi “ai có mặt trong phòng?” để loại phương án."
    },
    {
      id: "C-13", num: "13", ch: 2, lo: "FL-2.2.1", k: "K2", pick: 1,
      q: { en: "Which of the following test levels is MOST likely being performed if the testing is focused on validation and is not being performed by testers?",
           vi: "Mức kiểm thử nào sau đây CÓ KHẢ NĂNG NHẤT đang được thực hiện nếu kiểm thử tập trung vào xác nhận (validation) và không do tester thực hiện?" },
      figure: null,
      options: [
        { key: "a", en: "Component testing", vi: "Kiểm thử thành phần (component testing)" },
        { key: "b", en: "Component integration testing", vi: "Kiểm thử tích hợp thành phần (component integration testing)" },
        { key: "c", en: "System integration testing", vi: "Kiểm thử tích hợp hệ thống (system integration testing)" },
        { key: "d", en: "Acceptance testing", vi: "Kiểm thử chấp nhận (acceptance testing)" }
      ],
      answer: ["d"],
      explain: {
        en: "a) Is not correct. Component testing (also called unit testing) involves testing individual components in isolation and is mostly verification against a specification, rather than validation against user needs. However, this testing is not normally performed by testers, as developers usually carry out this testing in their development environment<br>b) Is not correct. Component integration testing involves testing the interfaces and interactions between components and is mostly verification against a specification, rather than validation against user needs. However, this testing is not normally performed by testers, as developers usually carry out this testing<br>c) Is not correct. System integration testing examines the interfaces with other systems and external services and is mostly verification against a specification, rather than validation against user needs. This type of testing is also most often performed by testers<br>d) Is correct. Acceptance testing focuses on validating that the system meets the user's business needs and is ready for deployment. Ideally, this testing is carried out by the end users",
        vi: "a) Sai. Kiểm thử thành phần (còn gọi là unit testing) kiểm thử từng thành phần riêng lẻ một cách cô lập và chủ yếu là xác minh (verification) theo đặc tả, chứ không phải xác nhận theo nhu cầu người dùng. Dù vậy, kiểm thử này thường không do tester thực hiện, vì developer thường làm trong môi trường phát triển của họ<br>b) Sai. Kiểm thử tích hợp thành phần kiểm thử giao diện và tương tác giữa các thành phần, chủ yếu là xác minh theo đặc tả chứ không phải xác nhận theo nhu cầu người dùng. Dù vậy, kiểm thử này thường không do tester thực hiện, vì developer thường đảm nhận<br>c) Sai. Kiểm thử tích hợp hệ thống kiểm tra giao diện với các hệ thống khác và dịch vụ bên ngoài, chủ yếu là xác minh theo đặc tả chứ không phải xác nhận theo nhu cầu người dùng. Loại kiểm thử này cũng thường do tester thực hiện<br>d) Đúng. Kiểm thử chấp nhận tập trung xác nhận rằng hệ thống đáp ứng nhu cầu nghiệp vụ của người dùng và sẵn sàng triển khai. Lý tưởng nhất là do người dùng cuối thực hiện"
      },
      tip: "Hai manh mối cùng lúc: “validation” và “không phải tester”. Component/CIT đúng là không do tester làm, nhưng chúng là verification — chỉ acceptance testing thỏa cả hai."
    },
    {
      id: "C-14", num: "14", ch: 2, lo: "FL-2.2.3", k: "K2", pick: 1,
      q: { en: "The navigation system software has been updated due to it suggesting routes that break traffic laws, such as driving the wrong way down one-way streets. Which of the following BEST describes the testing that will be performed?",
           vi: "Phần mềm hệ thống dẫn đường đã được cập nhật vì nó gợi ý các tuyến đường vi phạm luật giao thông, chẳng hạn như đi ngược chiều vào đường một chiều. Phương án nào sau đây mô tả ĐÚNG NHẤT việc kiểm thử sẽ được thực hiện?" },
      figure: null,
      options: [
        { key: "a", en: "Only confirmation testing", vi: "Chỉ kiểm thử xác nhận sửa lỗi (confirmation testing)" },
        { key: "b", en: "Confirmation testing then regression testing", vi: "Kiểm thử xác nhận sửa lỗi rồi đến kiểm thử hồi quy (regression testing)" },
        { key: "c", en: "Only regression testing", vi: "Chỉ kiểm thử hồi quy" },
        { key: "d", en: "Regression testing then confirmation testing", vi: "Kiểm thử hồi quy rồi đến kiểm thử xác nhận sửa lỗi" }
      ],
      answer: ["b"],
      explain: {
        en: "a) Is not correct. Confirmation testing to check that the updates have resulted in a correct implementation is necessary, however, it would then be sensible to perform regression testing to ensure that no defects have been introduced or uncovered in unchanged areas of the system<br>b) Is correct. Confirmation testing will check that the updates have resulted in a correct implementation, and then regression testing will be used to ensure that no defects have been introduced or uncovered in unchanged areas of the system<br>c) Is not correct. Regression testing should be used to ensure that no defects have been introduced or uncovered in unchanged areas of the system when the update was made, however it is also necessary to perform confirmation testing that will check that the updates have resulted in a correct implementation<br>d) Is not correct. Confirmation testing will check that the updates have resulted in a correct implementation, and regression testing will be used to ensure that no defects have been introduced or uncovered in unchanged areas of the system. However, when performed (i.e., when an update needs to be tested), confirmation testing precedes regression testing",
        vi: "a) Sai. Kiểm thử xác nhận sửa lỗi để kiểm tra bản cập nhật đã được triển khai đúng là cần thiết, nhưng sau đó nên thực hiện kiểm thử hồi quy để đảm bảo không có defect nào được đưa vào hoặc bị lộ ra ở các phần không thay đổi của hệ thống<br>b) Đúng. Kiểm thử xác nhận sửa lỗi sẽ kiểm tra bản cập nhật đã được triển khai đúng, sau đó kiểm thử hồi quy được dùng để đảm bảo không có defect nào được đưa vào hoặc bị lộ ra ở các phần không thay đổi của hệ thống<br>c) Sai. Kiểm thử hồi quy nên được dùng để đảm bảo không có defect mới ở các phần không thay đổi, nhưng cũng cần thực hiện kiểm thử xác nhận sửa lỗi để kiểm tra bản cập nhật đã được triển khai đúng<br>d) Sai. Cả hai loại đều cần, nhưng khi thực hiện (tức là khi cần kiểm thử một bản cập nhật), kiểm thử xác nhận sửa lỗi đi trước kiểm thử hồi quy"
      },
      tip: "Thứ tự hợp lý: xác nhận bản sửa chạy đúng trước, rồi mới chạy hồi quy. Nếu bản sửa còn lỗi thì chạy cả bộ hồi quy cũng phí công."
    },
    {
      id: "C-15", num: "15", ch: 3, lo: "FL-3.1.3", k: "K2", pick: 1,
      q: { en: "Given the following example defects:<ol type=\"i\"><li>Two different parts of the design specification disagree due to the complexity of the design</li><li>A response time is too long and so makes users lose patience</li><li>A path in the code cannot be reached during execution</li><li>A variable is declared but never subsequently used in the program</li><li>The amount of memory needed by the program to generate a report is too high</li></ol>Which of the following BEST identifies example defects that could be found by static testing (rather than dynamic testing)?",
           vi: "Cho các ví dụ defect sau:<ol type=\"i\"><li>Hai phần khác nhau của đặc tả thiết kế mâu thuẫn nhau do thiết kế phức tạp</li><li>Thời gian phản hồi quá lâu khiến người dùng mất kiên nhẫn</li><li>Một đường đi trong mã không thể được thực thi tới</li><li>Một biến được khai báo nhưng sau đó không bao giờ được sử dụng trong chương trình</li><li>Lượng bộ nhớ chương trình cần để tạo một báo cáo quá cao</li></ol>Phương án nào sau đây xác định ĐÚNG NHẤT các defect có thể tìm thấy bằng kiểm thử tĩnh (static testing) (thay vì kiểm thử động)?" },
      figure: null,
      options: [
        { key: "a", en: "ii, v", vi: "ii, v" },
        { key: "b", en: "iii, v", vi: "iii, v" },
        { key: "c", en: "i, ii, iv", vi: "i, ii, iv" },
        { key: "d", en: "i, iii, iv", vi: "i, iii, iv" }
      ],
      answer: ["d"],
      explain: {
        en: "Considering each of the listed example defects:<br>i. Two different parts of the design specification disagree due to the complexity of the design – this is an example of a specification defect, which includes inconsistencies, ambiguities, contradictions, omissions, inaccuracies, and duplications, which can most easily be found by static testing<br>ii. A response time is too long and so makes users lose patience – this is an example of a response time defect, which can only be detected in practice by executing the program and measuring the response time, which can most easily be found by dynamic testing<br>iii. A path in the code cannot be reached during execution - this is an example of a coding defect, which includes variables with undefined values, undeclared variables, duplicated or unreachable code, and excessive code complexity, which can most easily be found by static testing<br>iv. A variable is declared but never subsequently used in the program - this is an example of a coding defect, which includes variables with undefined values, undeclared variables, duplicated or unreachable code, and excessive code complexity, which can most easily be found by static testing<br>v. The amount of memory needed by the program to generate a report is too high – this is an example of a performance defect, which can only be detected in practice by executing the program and measuring the memory used, which can most easily be found by dynamic testing<br>Thus:<br>a) Is not correct<br>b) Is not correct<br>c) Is not correct<br>d) Is correct. The correct match for static testing is i, iii, and iv",
        vi: "Xét từng defect:<br>i. Hai phần của đặc tả thiết kế mâu thuẫn nhau – đây là defect đặc tả, gồm sự không nhất quán, mơ hồ, mâu thuẫn, thiếu sót, thiếu chính xác và trùng lặp, dễ tìm nhất bằng kiểm thử tĩnh<br>ii. Thời gian phản hồi quá lâu – đây là defect về thời gian phản hồi, trên thực tế chỉ phát hiện được khi chạy chương trình và đo thời gian phản hồi, dễ tìm nhất bằng kiểm thử động<br>iii. Một đường đi trong mã không thể thực thi tới – đây là defect mã nguồn, gồm biến có giá trị không xác định, biến chưa khai báo, mã trùng lặp hoặc không thể truy cập (unreachable), và độ phức tạp mã quá mức, dễ tìm nhất bằng kiểm thử tĩnh<br>iv. Biến được khai báo nhưng không bao giờ được dùng – đây là defect mã nguồn (cùng nhóm như trên), dễ tìm nhất bằng kiểm thử tĩnh<br>v. Lượng bộ nhớ để tạo báo cáo quá cao – đây là defect hiệu năng, trên thực tế chỉ phát hiện được khi chạy chương trình và đo bộ nhớ sử dụng, dễ tìm nhất bằng kiểm thử động<br>Do đó:<br>a) Sai<br>b) Sai<br>c) Sai<br>d) Đúng. Các defect tìm bằng kiểm thử tĩnh là i, iii và iv"
      },
      tip: "Quy tắc nhanh: thứ gì cần “đo khi chạy” (thời gian, bộ nhớ, tải) là kiểm thử động; mâu thuẫn tài liệu, mã chết, biến thừa là đất của review và công cụ phân tích tĩnh (linter, SonarQube)."
    },
    {
      id: "C-16", num: "16", ch: 3, lo: "FL-3.2.1", k: "K1", pick: 1,
      q: { en: "Which of the following is a benefit of early and frequent stakeholder feedback?",
           vi: "Điều nào sau đây là lợi ích của việc nhận phản hồi sớm và thường xuyên từ các bên liên quan (stakeholder)?" },
      figure: null,
      options: [
        { key: "a", en: "Changes to requirements are understood and implemented earlier", vi: "Các thay đổi về yêu cầu được hiểu và triển khai sớm hơn" },
        { key: "b", en: "It ensures business stakeholders understand user requirements", vi: "Nó đảm bảo các bên liên quan nghiệp vụ hiểu yêu cầu của người dùng" },
        { key: "c", en: "It allows product owners to change their requirements as often as they want", vi: "Nó cho phép product owner thay đổi yêu cầu thường xuyên tùy ý" },
        { key: "d", en: "End users are told which requirements will not be implemented prior to release", vi: "Người dùng cuối được thông báo những yêu cầu nào sẽ không được triển khai trước khi phát hành" }
      ],
      answer: ["a"],
      explain: {
        en: "a) Is correct. Obtaining feedback from stakeholders early and often in the software development process can be highly beneficial. It facilitates early communication of potential quality issues, can prevent misunderstandings about requirements, and ensures that any changes in stakeholder requirements are understood and implemented sooner<br>b) Is not correct. The feedback is from stakeholders, so providing feedback is unlikely to improve their understanding of their own user requirements<br>c) Is not correct. Obtaining feedback from stakeholders early and often in the software development process can be highly beneficial. It facilitates early communication of potential quality issues, can prevent misunderstandings about requirements, and ensures that any changes in stakeholder requirements are understood and implemented sooner. However, because changes in requirements can be understood and implemented sooner, it does not mean that unlimited changes to requirements are encouraged<br>d) Is not correct. The feedback is from stakeholders and does not cover communication to them. Communications with end users could include telling them about which requirements will not be implemented prior to release, but ideally this should not happen at all",
        vi: "a) Đúng. Nhận phản hồi từ stakeholder sớm và thường xuyên trong quá trình phát triển rất có lợi. Nó giúp truyền đạt sớm các vấn đề chất lượng tiềm ẩn, có thể ngăn ngừa hiểu lầm về yêu cầu, và đảm bảo mọi thay đổi yêu cầu của stakeholder được hiểu và triển khai sớm hơn<br>b) Sai. Phản hồi đến từ stakeholder, nên việc họ đưa ra phản hồi khó có thể làm tăng hiểu biết của họ về chính yêu cầu người dùng của họ<br>c) Sai. Nhận phản hồi sớm và thường xuyên rất có lợi, giúp các thay đổi yêu cầu được hiểu và triển khai sớm hơn. Tuy nhiên, điều đó không có nghĩa là khuyến khích thay đổi yêu cầu không giới hạn<br>d) Sai. Phản hồi là từ stakeholder, không bao gồm việc truyền đạt tới họ. Giao tiếp với người dùng cuối có thể gồm việc thông báo yêu cầu nào sẽ không được triển khai trước khi phát hành, nhưng lý tưởng là điều này hoàn toàn không nên xảy ra"
      },
      tip: "Chú ý chiều của luồng thông tin: feedback đi TỪ stakeholder đến đội. Demo cuối sprint là cách thực tế nhất để bắt thay đổi yêu cầu sớm khi chi phí sửa còn thấp."
    },
    {
      id: "C-17", num: "17", ch: 3, lo: "FL-3.2.4", k: "K2", pick: 1,
      q: { en: "Given the following review types:<ol><li>Technical review</li><li>Informal review</li><li>Inspection</li><li>Walkthrough</li></ol>And the following descriptions:<ol type=\"A\"><li>Includes objectives such as gaining consensus, generating new ideas, and motivating authors to improve</li><li>Includes objectives such as educating reviewers, gaining consensus, generating new ideas and detecting potential defects</li><li>The main objective is detecting potential defects and it requires metrics collection to support process improvement</li><li>The main objective is detecting potential defects and it generates no formal documented output</li></ol>Which of the following BEST matches the review types and the descriptions?",
           vi: "Cho các loại review sau:<ol><li>Review kỹ thuật (technical review)</li><li>Review không chính thức (informal review)</li><li>Thanh tra (inspection)</li><li>Walkthrough</li></ol>Và các mô tả sau:<ol type=\"A\"><li>Bao gồm các mục tiêu như đạt đồng thuận, tạo ý tưởng mới và thúc đẩy tác giả cải thiện</li><li>Bao gồm các mục tiêu như đào tạo người review, đạt đồng thuận, tạo ý tưởng mới và phát hiện defect tiềm ẩn</li><li>Mục tiêu chính là phát hiện defect tiềm ẩn và yêu cầu thu thập số liệu (metrics) để hỗ trợ cải tiến quy trình</li><li>Mục tiêu chính là phát hiện defect tiềm ẩn và không tạo ra đầu ra được tài liệu hóa chính thức</li></ol>Phương án nào sau đây ghép ĐÚNG NHẤT loại review với mô tả?" },
      figure: null,
      options: [
        { key: "a", en: "1A, 2B, 3C, 4D", vi: "1A, 2B, 3C, 4D" },
        { key: "b", en: "1A, 2D, 3C, 4B", vi: "1A, 2D, 3C, 4B" },
        { key: "c", en: "1B, 2C, 3D, 4A", vi: "1B, 2C, 3D, 4A" },
        { key: "d", en: "1C, 2D, 3A, 4B", vi: "1C, 2D, 3A, 4B" }
      ],
      answer: ["b"],
      explain: {
        en: "Considering each of the listed review types:<br>1. Technical review - This type of review is performed by technically qualified reviewers and led by a moderator. The objectives are to gain consensus and make decisions on technical problems while also evaluating quality and building confidence in the work product, generating new ideas, motivating and enabling authors to improve, and detecting anomalies<br>2. Informal review - The main objective is to detect anomalies. The process is not defined and does not require formal documented output<br>3. Inspection - This is the most formal review type, and it follows the complete generic review process. The primary objective is to find the most anomalies, and other objectives include evaluating quality and building confidence in the work product, motivating and enabling authors to improve, and collecting metrics that can be used to enhance the software development lifecycle (SDLC), including the inspection process. The author cannot act as the review leader or scribe<br>4. Walkthrough - Led by the author, this type of review serves various objectives such as evaluating quality and building confidence in the work product, educating reviewers, gaining consensus, generating new ideas, motivating and enabling authors to improve, and detecting anomalies. Reviewers might perform an individual review before the walkthrough, but this is not mandatory<br>A. Includes objectives such as gaining consensus, generating new ideas, and motivating authors to improve<br>B. Includes objectives such as educating reviewers, gaining consensus, generating new ideas and detecting anomalies<br>C. The main objective is detecting anomalies and it requires metrics collection to support process improvement<br>D. The main objective is detecting anomalies and it generates no formal documented output<br>Thus:<br>a) Is not correct<br>b) Is correct.<br>c) Is not correct<br>d) Is not correct",
        vi: "Xét từng loại review:<br>1. Review kỹ thuật - do những người review có chuyên môn kỹ thuật thực hiện và do một người điều phối (moderator) dẫn dắt. Mục tiêu là đạt đồng thuận và ra quyết định về các vấn đề kỹ thuật, đồng thời đánh giá chất lượng và tạo niềm tin vào sản phẩm, tạo ý tưởng mới, thúc đẩy và giúp tác giả cải thiện, và phát hiện bất thường (anomaly)<br>2. Review không chính thức - mục tiêu chính là phát hiện bất thường. Quy trình không được định nghĩa và không yêu cầu đầu ra được tài liệu hóa chính thức<br>3. Inspection - là loại review chính thức nhất, tuân theo đầy đủ quy trình review chung. Mục tiêu chính là tìm được nhiều bất thường nhất; các mục tiêu khác gồm đánh giá chất lượng và tạo niềm tin vào sản phẩm, thúc đẩy và giúp tác giả cải thiện, và thu thập số liệu có thể dùng để cải tiến SDLC, bao gồm cả quy trình inspection. Tác giả không được làm trưởng nhóm review hay thư ký<br>4. Walkthrough - do tác giả dẫn dắt, phục vụ nhiều mục tiêu như đánh giá chất lượng và tạo niềm tin vào sản phẩm, đào tạo người review, đạt đồng thuận, tạo ý tưởng mới, thúc đẩy và giúp tác giả cải thiện, và phát hiện bất thường. Người review có thể review cá nhân trước buổi walkthrough nhưng không bắt buộc<br>A. Mục tiêu như đạt đồng thuận, tạo ý tưởng mới và thúc đẩy tác giả cải thiện<br>B. Mục tiêu như đào tạo người review, đạt đồng thuận, tạo ý tưởng mới và phát hiện bất thường<br>C. Mục tiêu chính là phát hiện bất thường và yêu cầu thu thập số liệu để hỗ trợ cải tiến quy trình<br>D. Mục tiêu chính là phát hiện bất thường và không tạo đầu ra được tài liệu hóa chính thức<br>Do đó:<br>a) Sai<br>b) Đúng.<br>c) Sai<br>d) Sai"
      },
      tip: "Từ khóa nhận diện: “metrics” → inspection; “educating reviewers” / tác giả dẫn dắt → walkthrough; “không có output chính thức” → informal; “consensus, quyết định kỹ thuật” → technical review."
    },
    {
      id: "C-18", num: "18", ch: 3, lo: "FL-3.2.5", k: "K1", pick: 1,
      q: { en: "Which of the following is a factor that contributes to a successful review?",
           vi: "Điều nào sau đây là một yếu tố góp phần vào thành công của review?" },
      figure: null,
      options: [
        { key: "a", en: "Ensure management participate as reviewers", vi: "Đảm bảo cấp quản lý tham gia với tư cách người review" },
        { key: "b", en: "Split large work products into smaller parts", vi: "Chia các sản phẩm công việc lớn thành các phần nhỏ hơn" },
        { key: "c", en: "Set reviewer evaluation as an objective", vi: "Đặt việc đánh giá người review làm một mục tiêu" },
        { key: "d", en: "Plan to cover one document per review", vi: "Lên kế hoạch xử lý trọn một tài liệu trong mỗi buổi review" }
      ],
      answer: ["b"],
      explain: {
        en: "a) Is not correct. To ensure successful reviews, it is important to secure management's support for the review process. However that does not mean that they should participate as reviewers<br>b) Is correct. To ensure successful reviews, it's important to break the work product into parts that are small enough to be reviewed in a reasonable timescale to prevent reviewers from losing focus during individual reviews or review meetings<br>c) Is not correct. To ensure successful reviews, it's important to clearly define objectives and measurable exit criteria, without evaluating participants<br>d) Is not correct. To ensure successful reviews, it's important to break down the review into smaller chunks to prevent reviewers from losing focus during individual reviews or review meetings. So you should not plan to cover one document per review",
        vi: "a) Sai. Để review thành công, cần có sự ủng hộ của cấp quản lý cho quy trình review. Tuy nhiên điều đó không có nghĩa là họ nên tham gia với tư cách người review<br>b) Đúng. Để review thành công, cần chia sản phẩm công việc thành các phần đủ nhỏ để review trong khoảng thời gian hợp lý, tránh người review mất tập trung trong review cá nhân hoặc trong buổi họp review<br>c) Sai. Để review thành công, cần xác định rõ mục tiêu và tiêu chí kết thúc (exit criteria) đo lường được, không đánh giá người tham gia<br>d) Sai. Để review thành công, cần chia nhỏ việc review để tránh người review mất tập trung. Vì vậy không nên lên kế hoạch xử lý trọn một tài liệu trong mỗi buổi review"
      },
      tip: "Review 50 trang một lúc thì người review chỉ “lướt”. Thực tế, chia nhỏ theo chương hoặc theo pull request nhỏ, và không biến review thành công cụ chấm điểm con người."
    },
    {
      id: "C-19", num: "19", ch: 4, lo: "FL-4.1.1", k: "K2", pick: 1,
      q: { en: "What is the MAIN difference between black-box test techniques and experience-based test techniques?",
           vi: "Sự khác biệt CHÍNH giữa kỹ thuật kiểm thử hộp đen (black-box) và kỹ thuật kiểm thử dựa trên kinh nghiệm (experience-based) là gì?" },
      figure: null,
      options: [
        { key: "a", en: "The test object", vi: "Đối tượng kiểm thử" },
        { key: "b", en: "The test level at which the test technique is used", vi: "Mức kiểm thử mà kỹ thuật kiểm thử được sử dụng" },
        { key: "c", en: "The test basis", vi: "Cơ sở kiểm thử (test basis)" },
        { key: "d", en: "The software development lifecycle (SDLC) in which the test technique can be used", vi: "Vòng đời phát triển phần mềm (SDLC) mà kỹ thuật kiểm thử có thể được sử dụng" }
      ],
      answer: ["c"],
      explain: {
        en: "a) Is not correct. In most cases both black-box test techniques and experience-based test techniques can be used for the same test objects<br>b) Is not correct. Both black-box test techniques and experience-based test techniques can be used at all test levels<br>c) Is correct. Black-box test techniques (also known as specification-based techniques) are based on an analysis of the specified behavior of the test object without reference to its internal structure. So, the test basis is usually a specification. Experience-based test techniques effectively use the knowledge and experience of testers for the design and implementation of test cases. This means that the tester, when designing tests, may not use the specification at all<br>d) Is not correct. Experience-based test techniques can detect defects that may be missed using black-box (and white-box) test techniques. Hence, experience-based test techniques are complementary to black-box test techniques and white-box test techniques and both black-box test techniques and experience-based test techniques can be used in all SDLCs",
        vi: "a) Sai. Trong hầu hết trường hợp, cả kỹ thuật hộp đen và kỹ thuật dựa trên kinh nghiệm đều có thể dùng cho cùng các đối tượng kiểm thử<br>b) Sai. Cả hai loại kỹ thuật đều có thể dùng ở mọi mức kiểm thử<br>c) Đúng. Kỹ thuật hộp đen (còn gọi là kỹ thuật dựa trên đặc tả) dựa trên phân tích hành vi đã được đặc tả của đối tượng kiểm thử mà không tham chiếu đến cấu trúc bên trong. Vì vậy test basis thường là một đặc tả. Kỹ thuật dựa trên kinh nghiệm tận dụng kiến thức và kinh nghiệm của tester để thiết kế và triển khai test case. Nghĩa là khi thiết kế test, tester có thể hoàn toàn không dùng đặc tả<br>d) Sai. Kỹ thuật dựa trên kinh nghiệm có thể phát hiện defect bị bỏ sót bởi kỹ thuật hộp đen (và hộp trắng). Do đó chúng bổ trợ cho kỹ thuật hộp đen và hộp trắng, và cả kỹ thuật hộp đen lẫn dựa trên kinh nghiệm đều có thể dùng trong mọi SDLC"
      },
      tip: "Ba họ kỹ thuật được phân biệt bởi nguồn đầu vào: đặc tả (hộp đen), cấu trúc mã (hộp trắng), kinh nghiệm tester (experience-based). Hỏi “dựa vào cái gì để ra test?” là ra đáp án."
    },
    {
      id: "C-20", num: "20", ch: 4, lo: "FL-4.2.1", k: "K3", pick: 1,
      q: { en: "You are testing a PIN validator, which accepts valid PINs and rejects invalid PINs. A PIN is a sequence of digits. A PIN is valid if it consists of four digits, which are not all the same digit. You have identified the following valid equivalence partitions:<br><br><b>Variable: PIN code length</b><ul><li>The partition \"length correct\" - four-digit PINs</li><li>The partition \"length incorrect\" - PINs with length other than 4</li></ul><b>Variable: Number of different digits</b><ul><li>The partition \"number of different digits correct\" - PINs with at least two different digits</li><li>The partition \"number of different digits incorrect\" - PINs with all digits being the same</li></ul>Which of the following is the BEST set of input test data to cover the identified equivalence partitions?",
           vi: "Bạn đang kiểm thử một bộ kiểm tra mã PIN, chấp nhận PIN hợp lệ và từ chối PIN không hợp lệ. PIN là một chuỗi chữ số. PIN hợp lệ nếu gồm bốn chữ số và các chữ số không giống hệt nhau. Bạn đã xác định các phân vùng tương đương (equivalence partition) sau:<br><br><b>Biến: Độ dài mã PIN</b><ul><li>Phân vùng \"độ dài đúng\" - PIN bốn chữ số</li><li>Phân vùng \"độ dài sai\" - PIN có độ dài khác 4</li></ul><b>Biến: Số lượng chữ số khác nhau</b><ul><li>Phân vùng \"số chữ số khác nhau đúng\" - PIN có ít nhất hai chữ số khác nhau</li><li>Phân vùng \"số chữ số khác nhau sai\" - PIN có tất cả chữ số giống nhau</li></ul>Bộ dữ liệu đầu vào nào sau đây là TỐT NHẤT để bao phủ các phân vùng tương đương đã xác định?" },
      figure: null,
      options: [
        { key: "a", en: "12, 1111, 1234, 12345", vi: "12, 1111, 1234, 12345" },
        { key: "b", en: "1, 123, 1111, 1234", vi: "1, 123, 1111, 1234" },
        { key: "c", en: "11, 12, 1111, 12345", vi: "11, 12, 1111, 12345" },
        { key: "d", en: "123, 1222, 12345", vi: "123, 1222, 12345" }
      ],
      answer: ["a"],
      explain: {
        en: "a) Is correct.<br>• Value \"12\" covers \"length incorrect, too few digits\"<br>• Value \"1111\" covers \"length correct\" and \"number of different digits incorrect\"<br>• Value \"1234\" again covers \"length correct\" and \"number of different digits correct\"<br>• Value \"12345\" covers \"length incorrect, too many digits\"<br>b) Is not correct. All partitions are covered, however it only covers the lower side of \"length incorrect\"<br>c) Is not correct. There are no value covering \"correct PIN\"<br>d) Is not correct. There are no value covering \"number of different digits\"",
        vi: "a) Đúng.<br>• Giá trị \"12\" bao phủ \"độ dài sai, quá ít chữ số\"<br>• Giá trị \"1111\" bao phủ \"độ dài đúng\" và \"số chữ số khác nhau sai\"<br>• Giá trị \"1234\" lại bao phủ \"độ dài đúng\" và \"số chữ số khác nhau đúng\"<br>• Giá trị \"12345\" bao phủ \"độ dài sai, quá nhiều chữ số\"<br>b) Sai. Tất cả phân vùng đều được bao phủ, nhưng chỉ bao phủ phía dưới (quá ngắn) của \"độ dài sai\"<br>c) Sai. Không có giá trị nào bao phủ \"PIN đúng\"<br>d) Sai. Không có giá trị nào bao phủ \"số chữ số khác nhau\" (thiếu trường hợp tất cả chữ số giống nhau)"
      },
      tip: "Phân vùng “độ dài sai” thực chất gồm hai phía (quá ngắn và quá dài) được xử lý có thể khác nhau, nên tester giỏi luôn thử cả hai. Khi nhiều phương án cùng “đủ”, chọn phương án bao phủ đầy đủ ý nghĩa nhất."
    },
    {
      id: "C-21", num: "21", ch: 4, lo: "FL-4.2.2", k: "K3", pick: 1,
      q: { en: "A developer was asked to implement the following business rule:<br><br><code>INPUT: value (integer number)<br>IF (value ≤ 100 OR value ≥ 200) THEN write “value incorrect”<br>ELSE write “value OK”</code><br><br>You design the test cases using 2-value boundary value analysis.<br>Which of the following sets of test inputs achieves the greatest coverage?",
           vi: "Một developer được yêu cầu triển khai quy tắc nghiệp vụ sau:<br><br><code>INPUT: value (integer number)<br>IF (value ≤ 100 OR value ≥ 200) THEN write “value incorrect”<br>ELSE write “value OK”</code><br><br>Bạn thiết kế test case bằng phân tích giá trị biên 2 giá trị (2-value boundary value analysis).<br>Bộ giá trị đầu vào nào sau đây đạt độ bao phủ cao nhất?" },
      figure: null,
      options: [
        { key: "a", en: "100, 150, 200, 201", vi: "100, 150, 200, 201" },
        { key: "b", en: "99, 100, 200, 201", vi: "99, 100, 200, 201" },
        { key: "c", en: "98, 99, 100, 101", vi: "98, 99, 100, 101" },
        { key: "d", en: "101, 150, 199, 200", vi: "101, 150, 199, 200" }
      ],
      answer: ["d"],
      explain: {
        en: "The equivalence partitions are: {..., 99, 100}, {101, 102, ..., 198, 199}, {200, 201, ...}.<br>Thus, there are 4 boundary values, which are: 100, 101, 199 and 200.<br>In 2-value BVA, for each boundary value there are two coverage items (the boundary value and its closest neighbor belonging to the adjacent partition). As the closest neighbors are also boundary values in the adjacent partition, then there are just four coverage items.<br>Thus:<br>a) Is not correct. Only 100 and 200 are valid coverage items for 2-value BVA, so we achieve 50% coverage<br>b) Is not correct. Only 100 and 200 are valid coverage items for 2-value BVA, so we achieve 50% coverage<br>c) Is not correct. Only 100 and 101 are valid coverage items for 2-value BVA, so we achieve 50% coverage<br>d) Is correct. 101, 199 and 200 are valid coverage items for 2-value BVA, so we achieve 75% coverage",
        vi: "Các phân vùng tương đương là: {..., 99, 100}, {101, 102, ..., 198, 199}, {200, 201, ...}.<br>Do đó có 4 giá trị biên: 100, 101, 199 và 200.<br>Trong BVA 2 giá trị, mỗi giá trị biên có hai hạng mục bao phủ (chính giá trị biên và giá trị lân cận gần nhất thuộc phân vùng kề bên). Vì các giá trị lân cận gần nhất cũng chính là giá trị biên của phân vùng kề bên, nên chỉ có bốn hạng mục bao phủ.<br>Do đó:<br>a) Sai. Chỉ 100 và 200 là hạng mục bao phủ hợp lệ của BVA 2 giá trị, đạt 50% độ bao phủ<br>b) Sai. Chỉ 100 và 200 là hạng mục bao phủ hợp lệ, đạt 50% độ bao phủ<br>c) Sai. Chỉ 100 và 101 là hạng mục bao phủ hợp lệ, đạt 50% độ bao phủ<br>d) Đúng. 101, 199 và 200 là hạng mục bao phủ hợp lệ, đạt 75% độ bao phủ"
      },
      tip: "Luôn viết các phân vùng ra trước, chú ý ≤ và ≥ để xác định biên chính xác. Câu hỏi “coverage cao nhất” không đòi 100% — chỉ cần đếm số biên mỗi phương án chạm tới."
    },
    {
      id: "C-22", num: "22", ch: 4, lo: "FL-4.2.3", k: "K3", pick: 1,
      q: { en: "You are working on a project to develop a system to analyze driving test results. You have been asked to design test cases based on the following decision table.<br><br>What test data will show that there are contradictory rules in the decision table?",
           vi: "Bạn đang tham gia dự án phát triển hệ thống phân tích kết quả thi sát hạch lái xe. Bạn được yêu cầu thiết kế test case dựa trên bảng quyết định (decision table) sau.<br><br>Dữ liệu kiểm thử nào sẽ cho thấy bảng quyết định có các quy tắc mâu thuẫn nhau?" },
      figure: {
        en: "<table><thead><tr><th></th><th>R1</th><th>R2</th><th>R3</th></tr></thead><tbody><tr><td>C1: First attempt at the exam?</td><td>-</td><td>-</td><td>F</td></tr><tr><td>C2: Theoretical exam passed?</td><td>T</td><td>F</td><td>-</td></tr><tr><td>C3: Practical exam passed?</td><td>T</td><td>-</td><td>F</td></tr><tr><td>Issue a driving license?</td><td>X</td><td></td><td></td></tr><tr><td>Request additional driving lessons?</td><td></td><td></td><td>X</td></tr><tr><td>Request to take the exam again?</td><td></td><td>X</td><td></td></tr></tbody></table>",
        vi: "<table><thead><tr><th></th><th>R1</th><th>R2</th><th>R3</th></tr></thead><tbody><tr><td>C1: Thi lần đầu?</td><td>-</td><td>-</td><td>F</td></tr><tr><td>C2: Đỗ lý thuyết?</td><td>T</td><td>F</td><td>-</td></tr><tr><td>C3: Đỗ thực hành?</td><td>T</td><td>-</td><td>F</td></tr><tr><td>Cấp giấy phép lái xe?</td><td>X</td><td></td><td></td></tr><tr><td>Yêu cầu học lái thêm?</td><td></td><td></td><td>X</td></tr><tr><td>Yêu cầu thi lại?</td><td></td><td>X</td><td></td></tr></tbody></table>"
      },
      options: [
        { key: "a", en: "C1 = T, C2 = T, C3 = F", vi: "C1 = T, C2 = T, C3 = F" },
        { key: "b", en: "C1 = T, C2 = F, C3 = T", vi: "C1 = T, C2 = F, C3 = T" },
        { key: "c", en: "C1 = T, C2 = T, C3 = T and C1 = F, C2 = T, C3 = T", vi: "C1 = T, C2 = T, C3 = T và C1 = F, C2 = T, C3 = T" },
        { key: "d", en: "C1 = F, C2 = F, C3 = F", vi: "C1 = F, C2 = F, C3 = F" }
      ],
      answer: ["d"],
      explain: {
        en: "a) Is not correct. The combination (T, T, F) does not match any rule. This is an example of omission, not a contradiction<br>b) Is not correct. The combination (T, F, T) matches only one column, R2, so there is no contradiction<br>c) Is not correct. Both combinations (T, T, T) and (F, T, T) match only one column, R1, so there is no contradiction<br>d) Is correct. The combination (F, F, F) matches both R2 and R3, but R2 and R3 have different actions, so this shows a contradiction between R2 and R3.",
        vi: "a) Sai. Tổ hợp (T, T, F) không khớp với quy tắc nào. Đây là ví dụ về sự thiếu sót (omission), không phải mâu thuẫn<br>b) Sai. Tổ hợp (T, F, T) chỉ khớp với một cột là R2, nên không có mâu thuẫn<br>c) Sai. Cả hai tổ hợp (T, T, T) và (F, T, T) đều chỉ khớp với một cột là R1, nên không có mâu thuẫn<br>d) Đúng. Tổ hợp (F, F, F) khớp với cả R2 và R3, nhưng R2 và R3 có hành động khác nhau, nên điều này cho thấy mâu thuẫn giữa R2 và R3."
      },
      tip: "Dấu “-” (không quan trọng) là nơi sinh mâu thuẫn: một tổ hợp khớp hai cột có hành động khác nhau là contradiction, không khớp cột nào là omission. Review bảng quyết định theo cách này giúp bắt lỗi yêu cầu trước khi code."
    },
    {
      id: "C-23", num: "23", ch: 4, lo: "FL-4.2.4", k: "K3", pick: 1,
      q: { en: "You are designing test cases based on the following state transition diagram:<br><br>What is the MINIMUM number of test cases required to achieve 100% valid transitions coverage?",
           vi: "Bạn đang thiết kế test case dựa trên sơ đồ chuyển trạng thái (state transition diagram) sau:<br><br>Số test case TỐI THIỂU cần thiết để đạt 100% bao phủ chuyển trạng thái hợp lệ (valid transitions coverage) là bao nhiêu?" },
      figure: {
        en: "<pre>START        --Room request--> REQUESTING\nREQUESTING   --Not available--> WAITING LIST\nREQUESTING   --Available-->     CONFIRMED\nWAITING LIST --Available-->     CONFIRMED\nWAITING LIST --Cancel-->        END\nCONFIRMED    --Pay-->           END</pre>",
        vi: "<pre>START        --Room request--> REQUESTING\nREQUESTING   --Not available--> WAITING LIST\nREQUESTING   --Available-->     CONFIRMED\nWAITING LIST --Available-->     CONFIRMED\nWAITING LIST --Cancel-->        END\nCONFIRMED    --Pay-->           END\n\n(Room request = yêu cầu đặt phòng; Available / Not available = còn / hết phòng;\n WAITING LIST = danh sách chờ; Cancel = hủy; Pay = thanh toán)</pre>"
      },
      options: [
        { key: "a", en: "3", vi: "3" },
        { key: "b", en: "2", vi: "2" },
        { key: "c", en: "5", vi: "5" },
        { key: "d", en: "6", vi: "6" }
      ],
      answer: ["a"],
      explain: {
        en: "The following three transitions:<br>\"REQUESTING -> CONFIRMED\"<br>\"WAITING LIST -> CONFIRMED\"<br>\"WAITING LIST -> END\"<br>cannot appear in the same test case, which suggests that at least three test cases are required. All the other transitions can appear in combination with one or more of these three transitions, so we need a minimum of three test cases. In fact, only three sequences are possible:<br>TC1: START (Room request) → REQUESTING (Available) → CONFIRMED (Pay) → END<br>TC2: START (Room request) → REQUESTING (Not available) → WAITING LIST (Available) → CONFIRMED (Pay) → END<br>TC3: START (Room request) → REQUESTING (Not available) → WAITING LIST (Cancel) → END<br>Thus:<br>a) Is correct<br>b) Is not correct<br>c) Is not correct<br>d) Is not correct",
        vi: "Ba chuyển trạng thái sau:<br>\"REQUESTING -> CONFIRMED\"<br>\"WAITING LIST -> CONFIRMED\"<br>\"WAITING LIST -> END\"<br>không thể xuất hiện trong cùng một test case, cho thấy cần ít nhất ba test case. Tất cả các chuyển trạng thái khác đều có thể kết hợp với một hoặc nhiều trong ba chuyển trạng thái này, nên cần tối thiểu ba test case. Thực tế chỉ có ba chuỗi khả dĩ:<br>TC1: START (Room request) → REQUESTING (Available) → CONFIRMED (Pay) → END<br>TC2: START (Room request) → REQUESTING (Not available) → WAITING LIST (Available) → CONFIRMED (Pay) → END<br>TC3: START (Room request) → REQUESTING (Not available) → WAITING LIST (Cancel) → END<br>Do đó:<br>a) Đúng<br>b) Sai<br>c) Sai<br>d) Sai"
      },
      tip: "Mẹo tính nhanh: tìm các chuyển trạng thái “loại trừ nhau” (không thể cùng nằm trên một đường đi từ START đến END) — số lượng của chúng là cận dưới số test case. Sơ đồ không có vòng lặp thì đếm số đường đi là xong."
    },
    {
      id: "C-24", num: "24", ch: 4, lo: "FL-4.3.2", k: "K2", pick: 1,
      q: { en: "You want to apply branch testing to the code represented by the following control flow graph.<br><br>How many coverage items do you need to test?",
           vi: "Bạn muốn áp dụng kiểm thử nhánh (branch testing) cho đoạn mã được biểu diễn bằng đồ thị luồng điều khiển (control flow graph) sau.<br><br>Bạn cần kiểm thử bao nhiêu hạng mục bao phủ (coverage item)?" },
      figure: {
        en: "<pre>Control flow graph (7 nodes; numbering added for reference):\n\n  N1 --> N2\n  N2 --> N3      (N2 and N3 form a loop)\n  N3 --> N2\n  N2 --> N4\n  N4 --> N5\n  N4 --> N6\n  N5 --> N7\n  N6 --> N7</pre>",
        vi: "<pre>Đồ thị luồng điều khiển (7 nút; đánh số để tham chiếu):\n\n  N1 --> N2\n  N2 --> N3      (N2 và N3 tạo thành vòng lặp)\n  N3 --> N2\n  N2 --> N4\n  N4 --> N5\n  N4 --> N6\n  N5 --> N7\n  N6 --> N7</pre>"
      },
      options: [
        { key: "a", en: "2", vi: "2" },
        { key: "b", en: "4", vi: "4" },
        { key: "c", en: "8", vi: "8" },
        { key: "d", en: "7", vi: "7" }
      ],
      answer: ["c"],
      explain: {
        en: "In branch testing the coverage items are branches, which are represented by the edges of a control flow graph. There are 8 edges in the control flow graph.<br>Thus:<br>a) Is not correct<br>b) Is not correct<br>c) Is correct<br>d) Is not correct",
        vi: "Trong kiểm thử nhánh, hạng mục bao phủ là các nhánh, được biểu diễn bằng các cạnh của đồ thị luồng điều khiển. Đồ thị có 8 cạnh.<br>Do đó:<br>a) Sai<br>b) Sai<br>c) Đúng<br>d) Sai"
      },
      tip: "Theo syllabus v4, nhánh = mọi cạnh của CFG (cả nhánh có điều kiện lẫn không điều kiện), nên chỉ việc đếm mũi tên. Đừng nhầm với chỉ đếm các nhánh quyết định (decision outcomes) như syllabus cũ."
    },
    {
      id: "C-25", num: "25", ch: 4, lo: "FL-4.3.3", k: "K2", pick: 1,
      q: { en: "How can white-box testing be useful in support of black-box testing?",
           vi: "Kiểm thử hộp trắng (white-box testing) có thể hữu ích như thế nào trong việc hỗ trợ kiểm thử hộp đen?" },
      figure: null,
      options: [
        { key: "a", en: "White-box coverage measures can help testers evaluate black-box tests in terms of the code coverage achieved by these black-box tests", vi: "Các thước đo bao phủ hộp trắng có thể giúp tester đánh giá các test hộp đen theo độ bao phủ mã mà các test này đạt được" },
        { key: "b", en: "White-box coverage analysis can help testers identify unreachable fragments of the source code", vi: "Phân tích bao phủ hộp trắng có thể giúp tester nhận diện các đoạn mã nguồn không thể thực thi tới" },
        { key: "c", en: "Branch testing subsumes black-box test techniques, so achieving full branch coverage guarantees achieving full coverage of any black-box technique", vi: "Kiểm thử nhánh bao hàm (subsume) các kỹ thuật hộp đen, nên đạt bao phủ nhánh đầy đủ đảm bảo đạt bao phủ đầy đủ của mọi kỹ thuật hộp đen" },
        { key: "d", en: "White-box test techniques can provide coverage items for black-box techniques", vi: "Kỹ thuật kiểm thử hộp trắng có thể cung cấp hạng mục bao phủ cho các kỹ thuật hộp đen" }
      ],
      answer: ["a"],
      explain: {
        en: "a) Is correct. Performing only black-box testing does not provide a measure of actual code coverage. White-box coverage measures provide an objective measurement of coverage and provide the necessary information to allow additional tests to be generated to increase this coverage, and subsequently increase confidence in the code<br>b) Is not correct. This statement is correct, but it has nothing to do with black-box testing<br>c) Is not correct. In general there are no relationships between white-box test techniques and black-box test techniques<br>d) Is not correct. White-box test techniques are used to design tests based on the test object itself, while black-box test techniques are used to design tests based on the specification. Therefore, there is no relation between coverage items derived from these two types of test techniques",
        vi: "a) Đúng. Chỉ thực hiện kiểm thử hộp đen thì không đo được độ bao phủ mã thực tế. Thước đo bao phủ hộp trắng cung cấp phép đo khách quan về độ bao phủ và thông tin cần thiết để tạo thêm test nhằm tăng độ bao phủ, từ đó tăng niềm tin vào mã<br>b) Sai. Phát biểu này đúng, nhưng không liên quan gì đến kiểm thử hộp đen<br>c) Sai. Nhìn chung không có mối quan hệ (bao hàm) nào giữa kỹ thuật hộp trắng và kỹ thuật hộp đen<br>d) Sai. Kỹ thuật hộp trắng dùng để thiết kế test dựa trên chính đối tượng kiểm thử, còn kỹ thuật hộp đen dựa trên đặc tả. Vì vậy không có quan hệ giữa các hạng mục bao phủ được rút ra từ hai loại kỹ thuật này"
      },
      tip: "Cách làm thực tế: chạy bộ test hộp đen/E2E với công cụ đo coverage (JaCoCo, Istanbul) để thấy vùng mã chưa được chạm tới, rồi bổ sung test. Phương án b đúng về nội dung nhưng lạc đề — bẫy quen thuộc."
    },
    {
      id: "C-26", num: "26", ch: 4, lo: "FL-4.4.1", k: "K2", pick: 1,
      q: { en: "Consider the following list:<ul><li>Correct input not accepted</li><li>Incorrect input accepted</li><li>Wrong output format</li><li>Division by zero</li></ul>What test technique is MOST PROBABLY used by the tester who uses this list when performing testing?",
           vi: "Xét danh sách sau:<ul><li>Đầu vào đúng không được chấp nhận</li><li>Đầu vào sai lại được chấp nhận</li><li>Định dạng đầu ra sai</li><li>Chia cho không</li></ul>Tester sử dụng danh sách này khi kiểm thử CÓ KHẢ NĂNG CAO NHẤT đang dùng kỹ thuật kiểm thử nào?" },
      figure: null,
      options: [
        { key: "a", en: "Exploratory testing", vi: "Kiểm thử thăm dò (exploratory testing)" },
        { key: "b", en: "Fault attack", vi: "Tấn công lỗi (fault attack)" },
        { key: "c", en: "Checklist-based testing", vi: "Kiểm thử dựa trên checklist (checklist-based testing)" },
        { key: "d", en: "Boundary value analysis", vi: "Phân tích giá trị biên" }
      ],
      answer: ["b"],
      explain: {
        en: "a) Is not correct. Exploratory testing uses test charters, not a list of possible defects/failures. Although exploratory testing can incorporate the use of other test techniques, in this case a fault attack is the most likely option<br>b) Is correct. This is a list of possible failures. Fault attacks are a methodical approach to the implementation of error guessing and require the tester to create or acquire a list of possible errors, defects and failures, and to design tests that will identify defects associated with the errors, expose the defects, or cause the failures<br>c) Is not correct. The tester is using a checklist of items to support their testing. Both error guessing and checklist-based testing use such lists, however, the list here is of possible failures, not test conditions, and so the MOST PROBABLE test technique is fault attack, which focuses on errors, defects and failures<br>d) Is not correct. BVA is based on an analysis of boundary values of equivalence partitions. The above list does not mention equivalence partitions or their boundaries",
        vi: "a) Sai. Kiểm thử thăm dò dùng test charter, không phải danh sách các defect/failure có thể xảy ra. Dù kiểm thử thăm dò có thể kết hợp các kỹ thuật khác, trong trường hợp này fault attack là phương án khả dĩ nhất<br>b) Đúng. Đây là danh sách các failure có thể xảy ra. Fault attack là cách tiếp cận có phương pháp để thực hiện đoán lỗi (error guessing), yêu cầu tester tạo hoặc thu thập danh sách các error, defect và failure có thể xảy ra, rồi thiết kế test để nhận diện defect liên quan đến các error đó, làm lộ defect hoặc gây ra failure<br>c) Sai. Tester đang dùng một danh sách để hỗ trợ kiểm thử. Cả error guessing và checklist-based testing đều dùng danh sách như vậy, nhưng danh sách ở đây là các failure có thể xảy ra, không phải điều kiện kiểm thử, nên kỹ thuật CÓ KHẢ NĂNG NHẤT là fault attack, vốn tập trung vào error, defect và failure<br>d) Sai. BVA dựa trên phân tích giá trị biên của phân vùng tương đương. Danh sách trên không đề cập phân vùng tương đương hay biên của chúng"
      },
      tip: "Phân biệt nội dung danh sách: danh sách “những thứ có thể hỏng” → fault attack (error guessing); danh sách “những điều kiện cần kiểm tra” → checklist-based. Thực tế, tester kỳ cựu thường có sẵn “attack list” riêng cho form nhập liệu."
    },
    {
      id: "C-27", num: "27", ch: 4, lo: "FL-4.4.3", k: "K2", pick: 1,
      q: { en: "Which of the following BEST describes how using checklist-based testing can result in increased coverage?",
           vi: "Phương án nào sau đây mô tả ĐÚNG NHẤT việc sử dụng kiểm thử dựa trên checklist có thể làm tăng độ bao phủ như thế nào?" },
      figure: null,
      options: [
        { key: "a", en: "Checklist items can be defined at a sufficiently low level of detail, so the tester can implement and execute detailed test cases based on these items", vi: "Các mục checklist có thể được định nghĩa ở mức chi tiết đủ thấp, để tester có thể triển khai và thực thi các test case chi tiết dựa trên chúng" },
        { key: "b", en: "Checklists can be automated, so each time an automated test execution covers the checklist items, it results in additional coverage", vi: "Checklist có thể được tự động hóa, nên mỗi lần chạy test tự động bao phủ các mục checklist sẽ tạo thêm độ bao phủ" },
        { key: "c", en: "Each checklist item should be tested separately and independently, so the elements cover different areas of the software", vi: "Mỗi mục checklist nên được kiểm thử riêng biệt và độc lập, để các phần tử bao phủ các khu vực khác nhau của phần mềm" },
        { key: "d", en: "Two testers designing and executing tests based on the same high-level checklist items will typically perform the testing in slightly different ways", vi: "Hai tester thiết kế và thực thi test dựa trên cùng các mục checklist mức cao thường sẽ kiểm thử theo những cách hơi khác nhau" }
      ],
      answer: ["d"],
      explain: {
        en: "a) Is not correct. Although it is true that the tester can implement and execute detailed test cases based on the checklist, it does not explain how this would result in increased coverage<br>b) Is not correct. Checklist items should not be automated. But even if they are, the automated test scripts always execute the tests in the same way, which usually does not result in increased coverage<br>c) Is not correct. It is true that each checklist item should be tested separately and independently. But this impacts the test execution order and does not impact the achieved coverage, and so does not result in increased coverage<br>d) Is correct. If the checklists are high-level, some variability in the actual testing is likely to occur, resulting in potentially greater coverage but less repeatability. If two testers follow a checklist of high-level items, each of them may use different test data, test steps, etc. This way, one tester will probably cover some areas not covered by the other tester and this will result in increased coverage",
        vi: "a) Sai. Dù đúng là tester có thể triển khai và thực thi test case chi tiết dựa trên checklist, điều này không giải thích được tại sao độ bao phủ tăng<br>b) Sai. Các mục checklist không nên được tự động hóa. Mà kể cả nếu có, script tự động luôn chạy test theo cùng một cách, thường không làm tăng độ bao phủ<br>c) Sai. Đúng là mỗi mục checklist nên được kiểm thử riêng biệt và độc lập. Nhưng điều này ảnh hưởng đến thứ tự thực thi chứ không ảnh hưởng đến độ bao phủ đạt được, nên không làm tăng độ bao phủ<br>d) Đúng. Nếu checklist ở mức cao, việc kiểm thử thực tế sẽ có sự biến thiên, có thể dẫn đến độ bao phủ lớn hơn nhưng kém lặp lại được (repeatability) hơn. Nếu hai tester theo cùng một checklist mức cao, mỗi người có thể dùng dữ liệu, các bước khác nhau... Như vậy một tester có thể bao phủ những vùng mà người kia không bao phủ, dẫn đến tăng độ bao phủ"
      },
      tip: "Đánh đổi cần nhớ: checklist mức cao → nhiều biến thiên, tăng coverage nhưng giảm khả năng lặp lại. Luân phiên người chạy checklist hồi quy là mẹo rẻ tiền để “làm mới” góc nhìn."
    },
    {
      id: "C-28", num: "28", ch: 4, lo: "FL-4.5.2", k: "K2", pick: 1,
      q: { en: "Which of the following provides the BEST example of a scenario-oriented acceptance criterion?",
           vi: "Phương án nào sau đây là ví dụ TỐT NHẤT về một tiêu chí chấp nhận hướng kịch bản (scenario-oriented acceptance criterion)?" },
      figure: null,
      options: [
        { key: "a", en: "The application must allow users to delete their account and all associated data upon request", vi: "Ứng dụng phải cho phép người dùng xóa tài khoản và toàn bộ dữ liệu liên quan khi có yêu cầu" },
        { key: "b", en: "When a customer adds an item to their cart and proceeds to checkout, they should be prompted to log in or create an account if they haven't already done so", vi: "Khi khách hàng thêm một sản phẩm vào giỏ hàng và tiến hành thanh toán, họ cần được nhắc đăng nhập hoặc tạo tài khoản nếu chưa làm" },
        { key: "c", en: "<code>IF (contain(product(23).Name, cart.products())) THEN return FALSE</code>", vi: "<code>IF (contain(product(23).Name, cart.products())) THEN return FALSE</code>" },
        { key: "d", en: "The website must comply with the ICT Accessibility 508 Standards and ensure that all content is accessible to users with disabilities", vi: "Website phải tuân thủ Tiêu chuẩn Trợ năng ICT 508 và đảm bảo mọi nội dung đều có thể tiếp cận được bởi người dùng khuyết tật" }
      ],
      answer: ["b"],
      explain: {
        en: "a) Is not correct. This acceptance criterion describes what rules or regulations the system must adhere to (in this case, the right to be forgotten). This is an example of a rule-oriented acceptance criterion<br>b) Is correct. This acceptance criterion describes an example scenario that must be realized by the system. This is an example of a scenario-oriented acceptance criterion<br>c) Is not correct. This sentence looks more like a line of code that implements some business rule. Acceptance criteria should be written in collaboration with business representatives, and therefore should be written in language they understand. This sentence will most likely be unintelligible to these stakeholders<br>d) Is not correct. This acceptance criterion describes what rules or regulations the system must adhere to and how compliance will be ensured. Therefore, this is an example of a rule-oriented acceptance criterion, not a scenario-based acceptance criterion",
        vi: "a) Sai. Tiêu chí này mô tả quy tắc hoặc quy định mà hệ thống phải tuân thủ (ở đây là quyền được lãng quên). Đây là ví dụ về tiêu chí chấp nhận hướng quy tắc (rule-oriented)<br>b) Đúng. Tiêu chí này mô tả một kịch bản ví dụ mà hệ thống phải hiện thực hóa. Đây là ví dụ về tiêu chí chấp nhận hướng kịch bản<br>c) Sai. Câu này trông giống một dòng mã triển khai quy tắc nghiệp vụ hơn. Tiêu chí chấp nhận nên được viết với sự cộng tác của đại diện nghiệp vụ, do đó cần viết bằng ngôn ngữ họ hiểu. Câu này nhiều khả năng sẽ khó hiểu với các stakeholder này<br>d) Sai. Tiêu chí này mô tả quy tắc hoặc quy định hệ thống phải tuân thủ và cách đảm bảo tuân thủ. Vì vậy đây là tiêu chí hướng quy tắc, không phải hướng kịch bản"
      },
      tip: "Hướng kịch bản thường có dạng “Khi… thì…” (Given/When/Then); hướng quy tắc là danh sách “hệ thống phải…”. Viết AC dạng kịch bản giúp chuyển thẳng thành test BDD/ATDD."
    },
    {
      id: "C-29", num: "29", ch: 4, lo: "FL-4.5.3", k: "K3", pick: 1,
      q: { en: "You are using acceptance test-driven development and designing test cases based on the following user story:<br><br><i>As a Regular or Special user, I want to be able to use my electronic floor card, to access specific floors.</i><br><br>Acceptance Criteria:<br>AC1: Regular users have access to floors 1 to 3<br>AC2: Floor 4 is only accessible to Special users<br>AC3: Special users have all the access rights of Regular users<br><br>Which test case is the MOST reasonable one to test AC3?",
           vi: "Bạn đang áp dụng phát triển hướng kiểm thử chấp nhận (ATDD) và thiết kế test case dựa trên user story sau:<br><br><i>Là người dùng Thường (Regular) hoặc Đặc biệt (Special), tôi muốn có thể dùng thẻ tầng điện tử của mình để vào các tầng nhất định.</i><br><br>Tiêu chí chấp nhận:<br>AC1: Người dùng Thường được vào các tầng 1 đến 3<br>AC2: Tầng 4 chỉ người dùng Đặc biệt mới được vào<br>AC3: Người dùng Đặc biệt có mọi quyền truy cập của người dùng Thường<br><br>Test case nào HỢP LÝ NHẤT để kiểm thử AC3?" },
      figure: null,
      options: [
        { key: "a", en: "Check that a Regular user can access floors 1 and 3", vi: "Kiểm tra người dùng Thường có thể vào tầng 1 và 3" },
        { key: "b", en: "Check that a Regular user cannot access floor 4", vi: "Kiểm tra người dùng Thường không thể vào tầng 4" },
        { key: "c", en: "Check that a Special user can access floor 5", vi: "Kiểm tra người dùng Đặc biệt có thể vào tầng 5" },
        { key: "d", en: "Check that a Special user can access floors 1, 2 and 3", vi: "Kiểm tra người dùng Đặc biệt có thể vào các tầng 1, 2 và 3" }
      ],
      answer: ["d"],
      explain: {
        en: "a) Is not correct. We want to check that Special users have the rights of Regular users, so we need to test access rights for a Special user, not for a Regular user<br>b) Is not correct. We want to check that Special users have the rights of Regular users, so we need to test access rights for a Special user, not for a Regular user<br>c) Is not correct. There is no floor 5 described in the acceptance criteria. The test cases should not extend the scope of the user story. But even if we would like to perform negative testing, this test is not directly related to AC3<br>d) Is correct. This is the way we can check if a Special user can access floors which are accessible to a Regular user",
        vi: "a) Sai. Ta muốn kiểm tra người dùng Đặc biệt có quyền của người dùng Thường, nên cần kiểm thử quyền truy cập của người dùng Đặc biệt, không phải người dùng Thường<br>b) Sai. Cùng lý do: cần kiểm thử quyền của người dùng Đặc biệt, không phải người dùng Thường<br>c) Sai. Tiêu chí chấp nhận không mô tả tầng 5. Test case không nên mở rộng phạm vi của user story. Mà kể cả nếu muốn kiểm thử tiêu cực, test này cũng không liên quan trực tiếp đến AC3<br>d) Đúng. Đây là cách kiểm tra người dùng Đặc biệt có thể vào các tầng mà người dùng Thường được vào"
      },
      tip: "Trong ATDD, mỗi test phải truy vết rõ về đúng AC đang xét và không vượt phạm vi story. Xác định chủ thể của AC (ở đây là người dùng Đặc biệt) trước khi chọn test."
    },
    {
      id: "C-30", num: "30", ch: 5, lo: "FL-5.1.1", k: "K2", pick: 1,
      q: { en: "Which of the following is NOT a purpose of a test plan?",
           vi: "Điều nào sau đây KHÔNG phải là mục đích của kế hoạch kiểm thử (test plan)?" },
      figure: null,
      options: [
        { key: "a", en: "To define test data and expected results for component tests and component integration tests", vi: "Định nghĩa dữ liệu kiểm thử và kết quả mong đợi cho kiểm thử thành phần và kiểm thử tích hợp thành phần" },
        { key: "b", en: "To define as exit criteria from the component test level that \"100% statement coverage and 100% branch coverage must be achieved\"", vi: "Định nghĩa tiêu chí kết thúc của mức kiểm thử thành phần là \"phải đạt 100% bao phủ câu lệnh và 100% bao phủ nhánh\"" },
        { key: "c", en: "To describe what fields the test progress report shall contain and what should be the form of this report", vi: "Mô tả báo cáo tiến độ kiểm thử phải gồm những trường nào và có hình thức ra sao" },
        { key: "d", en: "To explain why system integration testing will be excluded from testing, although the test strategy requires this test level", vi: "Giải thích vì sao kiểm thử tích hợp hệ thống sẽ bị loại khỏi phạm vi, dù chiến lược kiểm thử yêu cầu mức kiểm thử này" }
      ],
      answer: ["a"],
      explain: {
        en: "a) Is correct. The test plan may include test data requirements (as part of the test approach), but not the detailed test data for test cases. Test data is part of the test cases, not the test plan. Also, it is usually impossible to define such data when the test plan is created, because it is not exactly known what the components will look like<br>b) Is not correct. One of the purposes of a test plan is to help ensure that test activities will meet the established criteria, by including entry criteria and exit criteria. The code coverage criteria are an example of such criteria for the component test level<br>c) Is not correct. Documentation templates are typical content of a test plan. This helps to facilitate communication between the stakeholders by defining a standard way of communicating or reporting<br>d) Is not correct. One of the purposes of a test plan is to demonstrate that testing will adhere to the existing test policy and test strategy, or to explain why the testing will deviate from them. This is an example of explaining the deviation, regarding the test levels that will be (or will not be) followed",
        vi: "a) Đúng. Kế hoạch kiểm thử có thể gồm yêu cầu về dữ liệu kiểm thử (như một phần của cách tiếp cận kiểm thử), nhưng không gồm dữ liệu kiểm thử chi tiết cho từng test case. Dữ liệu kiểm thử là một phần của test case, không phải của test plan. Ngoài ra, thường không thể định nghĩa dữ liệu như vậy khi lập test plan vì chưa biết chính xác các thành phần sẽ trông như thế nào<br>b) Sai. Một mục đích của test plan là giúp đảm bảo các hoạt động kiểm thử đáp ứng tiêu chí đã đặt ra, bằng cách đưa vào tiêu chí bắt đầu (entry criteria) và tiêu chí kết thúc (exit criteria). Tiêu chí bao phủ mã là ví dụ về tiêu chí như vậy cho mức kiểm thử thành phần<br>c) Sai. Mẫu tài liệu (documentation template) là nội dung điển hình của test plan. Điều này giúp thuận lợi cho giao tiếp giữa các stakeholder bằng cách định nghĩa cách giao tiếp hoặc báo cáo chuẩn<br>d) Sai. Một mục đích của test plan là chứng minh việc kiểm thử sẽ tuân thủ chính sách và chiến lược kiểm thử hiện có, hoặc giải thích vì sao sẽ đi chệch khỏi chúng. Đây là ví dụ giải thích sự sai lệch đó về các mức kiểm thử sẽ (hoặc không) được thực hiện"
      },
      tip: "Test plan ở mức “chiến thuật”: phạm vi, cách tiếp cận, tiêu chí, rủi ro, lịch, mẫu báo cáo — không đi vào dữ liệu từng test case. Câu hỏi NOT: tìm phương án quá chi tiết."
    },
    {
      id: "C-31", num: "31", ch: 5, lo: "FL-5.1.4", k: "K3", pick: 1,
      q: { en: "At the beginning of each iteration, the team estimates the amount of work (in person-days) they will need to complete during the iteration. Let E(n) be the estimated amount of work for iteration n, and let A(n) be the actual amount of work done in iteration n. From the third iteration, the team uses the following estimation model based on extrapolation:<br><br><b>E(n) = (3 × A(n−1) + A(n−2)) / 4</b><br><br>The graph shows the estimated and actual amount of work for the first four iterations.<br><br>What is the estimated amount of work for iteration #5?",
           vi: "Đầu mỗi vòng lặp (iteration), nhóm ước lượng khối lượng công việc (tính bằng ngày-người) cần hoàn thành trong vòng lặp đó. Gọi E(n) là khối lượng ước lượng cho vòng lặp n, và A(n) là khối lượng thực tế đã làm trong vòng lặp n. Từ vòng lặp thứ ba, nhóm dùng mô hình ước lượng dựa trên ngoại suy (extrapolation) sau:<br><br><b>E(n) = (3 × A(n−1) + A(n−2)) / 4</b><br><br>Biểu đồ thể hiện khối lượng ước lượng và thực tế của bốn vòng lặp đầu tiên.<br><br>Khối lượng công việc ước lượng cho vòng lặp #5 là bao nhiêu?" },
      figure: {
        en: "<p><b>Estimated and actual effort (in person-days)</b> — bar chart, values read from the graph:</p><table><thead><tr><th></th><th>Iteration #1</th><th>Iteration #2</th><th>Iteration #3</th><th>Iteration #4</th></tr></thead><tbody><tr><td>Estimated</td><td>8</td><td>7</td><td>10.75</td><td>9</td></tr><tr><td>Actual</td><td>7</td><td>12</td><td>8</td><td>6</td></tr></tbody></table>",
        vi: "<p><b>Công sức ước lượng và thực tế (ngày-người)</b> — biểu đồ cột, giá trị đọc từ biểu đồ:</p><table><thead><tr><th></th><th>Vòng lặp #1</th><th>Vòng lặp #2</th><th>Vòng lặp #3</th><th>Vòng lặp #4</th></tr></thead><tbody><tr><td>Ước lượng (Estimated)</td><td>8</td><td>7</td><td>10.75</td><td>9</td></tr><tr><td>Thực tế (Actual)</td><td>7</td><td>12</td><td>8</td><td>6</td></tr></tbody></table>"
      },
      options: [
        { key: "a", en: "10.5 person-days", vi: "10.5 ngày-người" },
        { key: "b", en: "8.25 person-days", vi: "8.25 ngày-người" },
        { key: "c", en: "6.5 person-days", vi: "6.5 ngày-người" },
        { key: "d", en: "9.4 person-days", vi: "9.4 ngày-người" }
      ],
      answer: ["c"],
      explain: {
        en: "From the graph we have:<br>A(4)=6 and A(3)=8 (the last two gray boxes).<br>From the formula we obtain:<br>E(5) = (3*A(4) + A(3)) / 4 = (3*6+8) / 4 = 26 / 4 = 6.5 person-days.<br>Thus:<br>a) Is not correct<br>b) Is not correct<br>c) Is correct<br>d) Is not correct",
        vi: "Từ biểu đồ ta có:<br>A(4)=6 và A(3)=8 (hai cột màu xám cuối cùng — giá trị thực tế).<br>Áp dụng công thức:<br>E(5) = (3*A(4) + A(3)) / 4 = (3*6+8) / 4 = 26 / 4 = 6.5 ngày-người.<br>Do đó:<br>a) Sai<br>b) Sai<br>c) Đúng<br>d) Sai"
      },
      tip: "Bẫy: dùng nhầm giá trị ước lượng (E) thay vì thực tế (A). Mô hình ngoại suy luôn dựa trên dữ liệu thực tế đã đo được, giống cách đội Scrum dùng velocity thực của các sprint trước."
    },
    {
      id: "C-32", num: "32", ch: 5, lo: "FL-5.1.5", k: "K3", pick: 1,
      q: { en: "You are preparing a test execution schedule for executing seven test cases TC 1 to TC 7.<br>The following figure includes the priorities of these test cases (1=highest priority, 3 = lowest priority).<br>The figure also shows the dependencies between test cases using arrows. For instance, the arrow from TC 4 to TC 5 means that TC 5 can only be executed if TC 4 was previously executed.<br><br>Which test case should be executed sixth?",
           vi: "Bạn đang lập lịch thực thi kiểm thử cho bảy test case từ TC 1 đến TC 7.<br>Hình sau thể hiện độ ưu tiên của các test case (1 = ưu tiên cao nhất, 3 = ưu tiên thấp nhất).<br>Hình cũng thể hiện sự phụ thuộc giữa các test case bằng mũi tên. Ví dụ, mũi tên từ TC 4 đến TC 5 nghĩa là TC 5 chỉ có thể được thực thi nếu TC 4 đã được thực thi trước đó.<br><br>Test case nào nên được thực thi thứ sáu?" },
      figure: {
        en: "<table><thead><tr><th>Test case</th><th>Priority</th></tr></thead><tbody><tr><td>TC 1</td><td>2</td></tr><tr><td>TC 2</td><td>3</td></tr><tr><td>TC 3</td><td>2</td></tr><tr><td>TC 4</td><td>2</td></tr><tr><td>TC 5</td><td>1</td></tr><tr><td>TC 6</td><td>3</td></tr><tr><td>TC 7</td><td>1</td></tr></tbody></table><pre>Dependencies (A --> B: B can run only after A):\n  TC 1 --> TC 2\n  TC 2 --> TC 5\n  TC 4 --> TC 5\n  TC 4 --> TC 7\n  TC 5 --> TC 6\n  (TC 3 has no dependencies)</pre>",
        vi: "<table><thead><tr><th>Test case</th><th>Độ ưu tiên</th></tr></thead><tbody><tr><td>TC 1</td><td>2</td></tr><tr><td>TC 2</td><td>3</td></tr><tr><td>TC 3</td><td>2</td></tr><tr><td>TC 4</td><td>2</td></tr><tr><td>TC 5</td><td>1</td></tr><tr><td>TC 6</td><td>3</td></tr><tr><td>TC 7</td><td>1</td></tr></tbody></table><pre>Phụ thuộc (A --> B: B chỉ chạy được sau A):\n  TC 1 --> TC 2\n  TC 2 --> TC 5\n  TC 4 --> TC 5\n  TC 4 --> TC 7\n  TC 5 --> TC 6\n  (TC 3 không có phụ thuộc)</pre>"
      },
      options: [
        { key: "a", en: "TC 3", vi: "TC 3" },
        { key: "b", en: "TC 5", vi: "TC 5" },
        { key: "c", en: "TC 6", vi: "TC 6" },
        { key: "d", en: "TC 2", vi: "TC 2" }
      ],
      answer: ["a"],
      explain: {
        en: "We want to run test cases according to their priorities, but we also need to consider the dependencies.<br>If we only consider priorities, we want to first run TC 5 and TC 7 (highest priority), then TC 1, TC 3, and TC 4, and finally TC 2 and TC 6 (lowest priority).<br>However, in order to run TC 7, we need to first run TC 4.<br>In order to run TC 5, we need to run TC 4 and TC 2, but TC 2 is blocked by TC 1, which should be run prior to TC 2.<br>So, in order to run priority 1 test cases as early as possible, the first five test cases should be: TC 4 - TC 7 - TC 1 - TC 2 - TC 5.<br>Next, we need to run TC 3, because it has higher priority than TC 6.<br>Thus the full schedule will be TC 4 – TC 7 – TC 1 – TC 2 – TC 5 – TC 3 – TC 6.<br>So, the sixth test case will be TC 3.<br>Thus:<br>a) Is correct<br>b) Is not correct<br>c) Is not correct<br>d) Is not correct",
        vi: "Ta muốn chạy test case theo độ ưu tiên, nhưng cũng phải xét đến phụ thuộc.<br>Nếu chỉ xét độ ưu tiên, ta muốn chạy TC 5 và TC 7 trước (ưu tiên cao nhất), sau đó TC 1, TC 3, TC 4, và cuối cùng TC 2 và TC 6 (ưu tiên thấp nhất).<br>Tuy nhiên, để chạy TC 7, phải chạy TC 4 trước.<br>Để chạy TC 5, phải chạy TC 4 và TC 2, nhưng TC 2 bị chặn bởi TC 1, nên TC 1 phải chạy trước TC 2.<br>Vì vậy, để chạy các test case ưu tiên 1 sớm nhất có thể, năm test case đầu tiên là: TC 4 - TC 7 - TC 1 - TC 2 - TC 5.<br>Tiếp theo chạy TC 3 vì nó có ưu tiên cao hơn TC 6.<br>Lịch đầy đủ: TC 4 – TC 7 – TC 1 – TC 2 – TC 5 – TC 3 – TC 6.<br>Vậy test case thứ sáu là TC 3.<br>Do đó:<br>a) Đúng<br>b) Sai<br>c) Sai<br>d) Sai"
      },
      tip: "Cách làm: lần lượt lấy test ưu tiên cao nhất, kéo theo toàn bộ “tiền điều kiện” của nó, rồi mới sang mức ưu tiên kế. Viết hẳn lịch đầy đủ ra nháp để tránh đếm nhầm vị trí."
    },
    {
      id: "C-33", num: "33", ch: 5, lo: "FL-5.1.6", k: "K1", pick: 1,
      q: { en: "What does the test pyramid model show?",
           vi: "Mô hình kim tự tháp kiểm thử (test pyramid) thể hiện điều gì?" },
      figure: null,
      options: [
        { key: "a", en: "That tests may have different priorities", vi: "Các test có thể có độ ưu tiên khác nhau" },
        { key: "b", en: "That tests may have different granularity", vi: "Các test có thể có độ chi tiết (granularity) khác nhau" },
        { key: "c", en: "That tests may require different coverage criteria", vi: "Các test có thể đòi hỏi tiêu chí bao phủ khác nhau" },
        { key: "d", en: "That tests may depend on other tests", vi: "Các test có thể phụ thuộc vào các test khác" }
      ],
      answer: ["b"],
      explain: {
        en: "a) Is not correct. The test pyramid model does not provide information about test priorities<br>b) Is correct. The test pyramid model shows that different tests have different levels of granularity<br>c) Is not correct. The test pyramid model is independent of coverage criteria<br>d) Is not correct. Test pyramid model does not show any relations between different tests",
        vi: "a) Sai. Mô hình kim tự tháp kiểm thử không cung cấp thông tin về độ ưu tiên của test<br>b) Đúng. Mô hình kim tự tháp kiểm thử cho thấy các test khác nhau có mức độ chi tiết khác nhau<br>c) Sai. Mô hình kim tự tháp kiểm thử độc lập với tiêu chí bao phủ<br>d) Sai. Mô hình kim tự tháp kiểm thử không thể hiện mối quan hệ nào giữa các test"
      },
      tip: "Đáy kim tự tháp: nhiều test nhỏ, nhanh, cô lập (unit); đỉnh: ít test lớn, chậm, end-to-end. Trên dự án, “kim tự tháp ngược” (quá nhiều UI test) là dấu hiệu bộ automation sẽ chậm và dễ vỡ."
    },
    {
      id: "C-34", num: "34", ch: 5, lo: "FL-5.1.7", k: "K2", pick: 1,
      q: { en: "What is the relationship between the testing quadrants, test levels and test types?",
           vi: "Mối quan hệ giữa các góc phần tư kiểm thử (testing quadrants), mức kiểm thử và loại kiểm thử là gì?" },
      figure: null,
      options: [
        { key: "a", en: "Testing quadrants represent particular combinations of test levels and test types, defining their location in the software development lifecycle", vi: "Các góc phần tư kiểm thử biểu diễn các tổ hợp cụ thể của mức kiểm thử và loại kiểm thử, xác định vị trí của chúng trong vòng đời phát triển phần mềm" },
        { key: "b", en: "Testing quadrants describe the degree of granularity of individual test types performed at each test level", vi: "Các góc phần tư kiểm thử mô tả mức độ chi tiết của từng loại kiểm thử được thực hiện ở mỗi mức kiểm thử" },
        { key: "c", en: "Testing quadrants assign the test types that can be performed to the test levels", vi: "Các góc phần tư kiểm thử gán các loại kiểm thử có thể thực hiện cho các mức kiểm thử" },
        { key: "d", en: "Testing quadrants group test levels and test types by several criteria such as targeting specific stakeholders", vi: "Các góc phần tư kiểm thử nhóm các mức kiểm thử và loại kiểm thử theo một số tiêu chí, chẳng hạn như hướng tới những stakeholder cụ thể" }
      ],
      answer: ["d"],
      explain: {
        en: "a) Is not correct. Testing quadrants group test levels and test types separately according to several criteria. They do not represent any combinations of test levels and test types and they are not related to any location within a software development lifecycle. Both test levels and test types are treated separately in the testing quadrants model<br>b) Is not correct. Testing quadrants group test levels and test types according to several criteria. They do not describe the degree of granularity of individual test types performed at each test level. Such a model, regarding the test levels, is called the test pyramid<br>c) Is not correct. The statement is wrong, because in general any test type can be performed at any test level<br>d) Is correct. The testing quadrants group test levels, test types, test activities, test techniques and work products in Agile software development. In this model, tests can be business facing or technology facing. Tests can support the team (i.e., guide the development) or critique the product (i.e., measure its behavior against expectations). The combination of these two viewpoints determines the four quadrants",
        vi: "a) Sai. Các góc phần tư kiểm thử nhóm mức kiểm thử và loại kiểm thử một cách riêng rẽ theo một số tiêu chí. Chúng không biểu diễn tổ hợp nào của mức và loại kiểm thử, và không liên quan đến vị trí nào trong SDLC. Cả mức kiểm thử và loại kiểm thử đều được xem xét riêng biệt trong mô hình này<br>b) Sai. Các góc phần tư nhóm mức và loại kiểm thử theo một số tiêu chí, không mô tả mức độ chi tiết của từng loại kiểm thử ở mỗi mức. Mô hình như vậy, xét theo mức kiểm thử, gọi là kim tự tháp kiểm thử<br>c) Sai. Phát biểu này sai, vì nhìn chung bất kỳ loại kiểm thử nào cũng có thể thực hiện ở bất kỳ mức kiểm thử nào<br>d) Đúng. Các góc phần tư kiểm thử nhóm các mức kiểm thử, loại kiểm thử, hoạt động kiểm thử, kỹ thuật kiểm thử và sản phẩm công việc trong phát triển phần mềm Agile. Trong mô hình này, test có thể hướng nghiệp vụ (business facing) hoặc hướng công nghệ (technology facing). Test có thể hỗ trợ nhóm (định hướng phát triển) hoặc phản biện sản phẩm (đo hành vi so với kỳ vọng). Tổ hợp hai góc nhìn này tạo ra bốn góc phần tư"
      },
      tip: "Nhớ hai trục: business-facing vs technology-facing, và support the team vs critique the product. Đừng nhầm quadrants (phân nhóm theo mục đích/đối tượng) với pyramid (độ chi tiết)."
    },
    {
      id: "C-35", num: "35", ch: 5, lo: "FL-5.2.3", k: "K2", pick: 1,
      q: { en: "Which of the following is an example of how product risk analysis may influence the thoroughness and scope of testing?",
           vi: "Điều nào sau đây là ví dụ về cách phân tích rủi ro sản phẩm (product risk analysis) có thể ảnh hưởng đến mức độ kỹ lưỡng và phạm vi kiểm thử?" },
      figure: null,
      options: [
        { key: "a", en: "Continuous risk monitoring allows us to identify an emerging risk as soon as possible", vi: "Giám sát rủi ro liên tục cho phép nhận diện rủi ro mới phát sinh sớm nhất có thể" },
        { key: "b", en: "Risk identification allows us to implement risk mitigation activities and reduce the risk level", vi: "Nhận diện rủi ro cho phép triển khai các hoạt động giảm thiểu rủi ro và hạ mức rủi ro" },
        { key: "c", en: "The assessed risk level helps us to select the rigor of testing", vi: "Mức rủi ro đã được đánh giá giúp lựa chọn mức độ nghiêm ngặt (rigor) của kiểm thử" },
        { key: "d", en: "Risk analysis allows us to derive coverage items", vi: "Phân tích rủi ro cho phép rút ra các hạng mục bao phủ" }
      ],
      answer: ["c"],
      explain: {
        en: "a) Is not correct. Risk monitoring is part of risk control, not risk analysis<br>b) Is not correct. Risk identification itself does not allow us to implement risk mitigation activities. The mitigating actions are defined during the risk control phase<br>c) Is correct. This is an example of how risk analysis influences the thoroughness and scope of testing<br>d) Is not correct. Coverage items are derived using test techniques, not through risk analysis",
        vi: "a) Sai. Giám sát rủi ro là một phần của kiểm soát rủi ro (risk control), không phải phân tích rủi ro<br>b) Sai. Bản thân việc nhận diện rủi ro không cho phép triển khai các hoạt động giảm thiểu. Các hành động giảm thiểu được xác định trong giai đoạn kiểm soát rủi ro<br>c) Đúng. Đây là ví dụ về cách phân tích rủi ro ảnh hưởng đến mức độ kỹ lưỡng và phạm vi kiểm thử<br>d) Sai. Hạng mục bao phủ được rút ra bằng kỹ thuật kiểm thử, không phải qua phân tích rủi ro"
      },
      tip: "Phân tích rủi ro = nhận diện + đánh giá; kiểm soát rủi ro = giảm thiểu + giám sát. Trên dự án, rủi ro cao → kỹ thuật chặt hơn, coverage cao hơn, review kỹ hơn; rủi ro thấp → test nhẹ hơn."
    },
    {
      id: "C-36", num: "36", ch: 5, lo: "FL-5.3.2", k: "K2", pick: 1,
      q: { en: "Which of the following activities in the test process makes the MOST use of test progress reports?",
           vi: "Hoạt động nào sau đây trong quy trình kiểm thử sử dụng báo cáo tiến độ kiểm thử (test progress report) NHIỀU NHẤT?" },
      figure: null,
      options: [
        { key: "a", en: "Test design", vi: "Thiết kế kiểm thử" },
        { key: "b", en: "Test completion", vi: "Hoàn tất kiểm thử" },
        { key: "c", en: "Test analysis", vi: "Phân tích kiểm thử" },
        { key: "d", en: "Test planning", vi: "Lập kế hoạch kiểm thử" }
      ],
      answer: ["b"],
      explain: {
        en: "a) Is not correct. Test progress reports are mostly used during test monitoring and test control, and test completion, not during test design<br>b) Is correct. A test completion report is prepared during test completion, when a project, test level, or test type is complete and when, ideally, its exit criteria have been met. This report uses information from test progress reports and other data<br>c) Is not correct. Test progress reports are mostly used during test monitoring and test control, and test completion, not during test analysis<br>d) Is not correct. Test progress reports are most used during test monitoring and test control, and test completion, not during test planning",
        vi: "a) Sai. Báo cáo tiến độ kiểm thử chủ yếu được dùng trong giám sát và kiểm soát kiểm thử, và hoàn tất kiểm thử, không phải trong thiết kế kiểm thử<br>b) Đúng. Báo cáo hoàn tất kiểm thử được lập trong giai đoạn hoàn tất kiểm thử, khi một dự án, mức kiểm thử hoặc loại kiểm thử đã xong và lý tưởng là tiêu chí kết thúc đã đạt. Báo cáo này sử dụng thông tin từ các báo cáo tiến độ kiểm thử và dữ liệu khác<br>c) Sai. Báo cáo tiến độ chủ yếu dùng trong giám sát và kiểm soát, và hoàn tất kiểm thử, không phải trong phân tích kiểm thử<br>d) Sai. Báo cáo tiến độ chủ yếu dùng trong giám sát và kiểm soát, và hoàn tất kiểm thử, không phải trong lập kế hoạch kiểm thử"
      },
      tip: "Giám sát và kiểm soát không có trong phương án, nên chọn hoạt động còn lại dùng báo cáo tiến độ: hoàn tất kiểm thử. Lưu báo cáo tiến độ định kỳ đầy đủ thì viết test completion report sẽ nhẹ hơn nhiều."
    },
    {
      id: "C-37", num: "37", ch: 5, lo: "FL-5.4.1", k: "K2", pick: 1,
      q: { en: "Which of the following is NOT an example of how configuration management supports testing?",
           vi: "Điều nào sau đây KHÔNG phải là ví dụ về cách quản lý cấu hình (configuration management) hỗ trợ kiểm thử?" },
      figure: null,
      options: [
        { key: "a", en: "All commits to the repository are uniquely identified and version controlled", vi: "Mọi commit vào repository đều được định danh duy nhất và được quản lý phiên bản" },
        { key: "b", en: "All changes in the test environment elements are tracked", vi: "Mọi thay đổi của các thành phần môi trường kiểm thử đều được theo dõi" },
        { key: "c", en: "All requirement specifications are referenced unambiguously in test plans", vi: "Mọi đặc tả yêu cầu đều được tham chiếu rõ ràng, không mơ hồ trong các test plan" },
        { key: "d", en: "All identified defects have an assigned status", vi: "Mọi defect đã phát hiện đều được gán trạng thái" }
      ],
      answer: ["d"],
      explain: {
        en: "a) Is not correct. When a user reports a software failure, thanks to the unique identification of commits, it is possible to reassemble the files from the software version which was used by the user (as well as the corresponding versions of the test scripts) and thus reproduce the failure and locate the defect faster<br>b) Is not correct. If a change to the test environment causes unexpected issues during testing, configuration management allows testers to roll back to a previous version of the environment. This ensures that testing can continue without being affected by the change<br>c) Is not correct. Configuration management ensures that all identified documentation (e.g., requirement specifications) and software items are referenced unambiguously in test documentation (e.g., test plans)<br>d) Is correct. This is ensured by defect management, not by the configuration management process",
        vi: "a) Sai. Khi người dùng báo một failure, nhờ commit được định danh duy nhất, có thể dựng lại các tệp của đúng phiên bản phần mềm người dùng đã dùng (cùng các phiên bản tương ứng của script kiểm thử), từ đó tái hiện failure và định vị defect nhanh hơn<br>b) Sai. Nếu một thay đổi trong môi trường kiểm thử gây ra sự cố bất ngờ, quản lý cấu hình cho phép tester quay lui về phiên bản môi trường trước đó, đảm bảo việc kiểm thử tiếp tục mà không bị ảnh hưởng<br>c) Sai. Quản lý cấu hình đảm bảo mọi tài liệu đã định danh (ví dụ đặc tả yêu cầu) và các hạng mục phần mềm được tham chiếu rõ ràng trong tài liệu kiểm thử (ví dụ test plan)<br>d) Đúng. Điều này được đảm bảo bởi quản lý defect (defect management), không phải bởi quy trình quản lý cấu hình"
      },
      tip: "Quản lý cấu hình xoay quanh định danh, phiên bản, baseline và truy vết của các hạng mục; vòng đời trạng thái của bug thuộc quản lý defect. Thực tế: luôn ghi build/commit vào bug report để dev tái hiện đúng phiên bản."
    },
    {
      id: "C-38", num: "38", ch: 5, lo: "FL-5.5.1", k: "K3", pick: 1,
      q: { en: "Consider the following defect report for a web-based shopping application:<br><br>Application: WebShop v0.99<br>Defect: Login button not working<br>Steps to Reproduce:<ol><li>Launch the website</li><li>Click on the login button</li></ol>Expected result: The user should be redirected to the login page.<br>Actual result: The login button does not respond when clicked.<br>Severity: High<br>Priority: Urgent<br><br>What is the MOST important information that is missing from this defect report?",
           vi: "Xét báo cáo defect sau cho một ứng dụng mua sắm trên web:<br><br>Application: WebShop v0.99<br>Defect: Login button not working (Nút đăng nhập không hoạt động)<br>Steps to Reproduce (Các bước tái hiện):<ol><li>Launch the website (Mở website)</li><li>Click on the login button (Nhấn nút đăng nhập)</li></ol>Expected result (Kết quả mong đợi): Người dùng được chuyển đến trang đăng nhập.<br>Actual result (Kết quả thực tế): Nút đăng nhập không phản hồi khi nhấn.<br>Severity (Mức độ nghiêm trọng): High<br>Priority (Độ ưu tiên): Urgent<br><br>Thông tin QUAN TRỌNG NHẤT còn thiếu trong báo cáo defect này là gì?" },
      figure: null,
      options: [
        { key: "a", en: "Name of the tester and date", vi: "Tên tester và ngày" },
        { key: "b", en: "Test environment elements and their version numbers", vi: "Các thành phần môi trường kiểm thử và số phiên bản của chúng" },
        { key: "c", en: "Identification of the test object", vi: "Định danh đối tượng kiểm thử" },
        { key: "d", en: "Impact on the interests of stakeholders", vi: "Tác động đến lợi ích của các bên liên quan" }
      ],
      answer: ["b"],
      explain: {
        en: "a) Is not correct. This is important, but not as important as test environment elements<br>b) Is correct. The important thing that is missing is the identification of the browser and device used for the testing. The browser and device information are important because such a defect can be browser- or device-specific. For example, a login button may work fine on one browser (or one version of a specific browser) but not on another. Therefore, the browser and device information can help the developers to reproduce the issue and find the root cause of the problem more quickly<br>c) Is not correct. The test object is identified (WebShop v0.99)<br>d) Is not correct. The impact is included – this is severity (high)",
        vi: "a) Sai. Thông tin này quan trọng, nhưng không quan trọng bằng các thành phần môi trường kiểm thử<br>b) Đúng. Điều quan trọng còn thiếu là định danh trình duyệt và thiết bị dùng để kiểm thử. Thông tin này quan trọng vì defect như vậy có thể chỉ xảy ra trên một trình duyệt hoặc thiết bị cụ thể. Ví dụ, nút đăng nhập có thể hoạt động tốt trên một trình duyệt (hoặc một phiên bản của trình duyệt) nhưng không hoạt động trên trình duyệt khác. Do đó, thông tin trình duyệt và thiết bị giúp developer tái hiện vấn đề và tìm nguyên nhân gốc rễ nhanh hơn<br>c) Sai. Đối tượng kiểm thử đã được định danh (WebShop v0.99)<br>d) Sai. Tác động đã có – đó chính là mức độ nghiêm trọng (high)"
      },
      tip: "Với lỗi web/mobile, thiếu trình duyệt/thiết bị/OS và phiên bản thì dev gần như chắc chắn trả lời “không tái hiện được”. Hãy đưa môi trường vào template bug bắt buộc."
    },
    {
      id: "C-39", num: "39", ch: 6, lo: "FL-6.1.1", k: "K2", pick: 1,
      q: { en: "Tools from which of the following categories help with the organization of test cases, detected defects and configuration management?",
           vi: "Công cụ thuộc nhóm nào sau đây hỗ trợ việc tổ chức test case, defect đã phát hiện và quản lý cấu hình?" },
      figure: null,
      options: [
        { key: "a", en: "Test execution and coverage tools", vi: "Công cụ thực thi kiểm thử và đo độ bao phủ" },
        { key: "b", en: "Test design and implementation tools", vi: "Công cụ thiết kế và triển khai kiểm thử" },
        { key: "c", en: "Defect management tools", vi: "Công cụ quản lý defect" },
        { key: "d", en: "Test management tools", vi: "Công cụ quản lý kiểm thử (test management tools)" }
      ],
      answer: ["d"],
      explain: {
        en: "a) Is not correct. Test execution and coverage tools facilitate the automated execution of test cases and the measurement of the coverage achieved by running those test cases. However, these tools do not help with the organization of defects and configuration management<br>b) Is not correct. Test design and test implementation tools facilitate the generation of test cases, test data and test procedures, but they do not help with the organization of defects and configuration management<br>c) Is not correct. Defect management tools are used to manage defects but are not testing tools and are not used to organize test cases or configuration management<br>d) Is correct. Test management tools increase the test process efficiency by facilitating the management of the software development lifecycle (SDLC), requirements, tests, defects, and configuration management",
        vi: "a) Sai. Công cụ thực thi và đo bao phủ hỗ trợ chạy tự động test case và đo độ bao phủ đạt được. Tuy nhiên chúng không hỗ trợ tổ chức defect và quản lý cấu hình<br>b) Sai. Công cụ thiết kế và triển khai kiểm thử hỗ trợ tạo test case, dữ liệu kiểm thử và thủ tục kiểm thử, nhưng không hỗ trợ tổ chức defect và quản lý cấu hình<br>c) Sai. Công cụ quản lý defect dùng để quản lý defect nhưng không phải công cụ kiểm thử và không dùng để tổ chức test case hay quản lý cấu hình<br>d) Đúng. Công cụ quản lý kiểm thử tăng hiệu suất quy trình kiểm thử bằng cách hỗ trợ quản lý SDLC, yêu cầu, test, defect và quản lý cấu hình"
      },
      tip: "Câu hỏi liệt kê ba thứ cùng lúc (test case, defect, cấu hình) → chọn nhóm công cụ “bao trùm” là test management (ví dụ Jira + Xray/Zephyr, TestRail tích hợp)."
    },
    {
      id: "C-40", num: "40", ch: 6, lo: "FL-6.2.1", k: "K1", pick: 1,
      q: { en: "Which of the following is MOST likely to be a benefit of test automation?",
           vi: "Điều nào sau đây CÓ KHẢ NĂNG NHẤT là một lợi ích của tự động hóa kiểm thử (test automation)?" },
      figure: null,
      options: [
        { key: "a", en: "The capability of generating test cases without access to the test basis", vi: "Khả năng tạo test case mà không cần truy cập test basis" },
        { key: "b", en: "The achievement of increased coverage through more objective assessment", vi: "Đạt độ bao phủ cao hơn nhờ đánh giá khách quan hơn" },
        { key: "c", en: "The increase in test execution times available with higher processing power", vi: "Tăng thời gian thực thi kiểm thử nhờ năng lực xử lý cao hơn" },
        { key: "d", en: "The prevention of human errors through greater consistency and repeatability", vi: "Ngăn ngừa sai sót của con người nhờ tính nhất quán và khả năng lặp lại cao hơn" }
      ],
      answer: ["d"],
      explain: {
        en: "a) Is not correct. ‘The capability of generating test cases without access to the test basis’ is not possible. The generation of test cases by either testers or tools requires access to the test basis<br>b) Is not correct. ‘The achievement of increased coverage through more objective assessment’ is not a direct benefit of test automation. Test automation will provide more objective assessment of coverage, however that objective assessment will not increase the coverage. Only by using the results of the coverage to write further test cases can the coverage possibly be increased<br>c) Is not correct. ‘The increase in test execution times available with higher processing power’ is a contradictory statement as higher processing power would normally reduce execution times, and increased execution times are not a benefit as the testing would take longer<br>d) Is correct. The prevention of human errors through greater consistency and repeatability is a benefit of test automation as test automation cannot suffer from human errors. For instance, it means that tests are consistently derived from requirements, test data is created in a systematic manner, and tests are executed by a tool in the same order with the same frequency",
        vi: "a) Sai. ‘Khả năng tạo test case mà không cần truy cập test basis’ là không thể. Việc tạo test case, dù bởi tester hay công cụ, đều cần truy cập test basis<br>b) Sai. ‘Đạt độ bao phủ cao hơn nhờ đánh giá khách quan hơn’ không phải là lợi ích trực tiếp của tự động hóa. Tự động hóa giúp đánh giá độ bao phủ khách quan hơn, nhưng bản thân việc đánh giá đó không làm tăng độ bao phủ. Chỉ khi dùng kết quả đo bao phủ để viết thêm test case thì độ bao phủ mới có thể tăng<br>c) Sai. ‘Tăng thời gian thực thi kiểm thử nhờ năng lực xử lý cao hơn’ là phát biểu mâu thuẫn, vì năng lực xử lý cao hơn thường làm giảm thời gian thực thi, và thời gian thực thi tăng không phải là lợi ích vì kiểm thử sẽ lâu hơn<br>d) Đúng. Ngăn ngừa sai sót của con người nhờ tính nhất quán và khả năng lặp lại là lợi ích của tự động hóa, vì công cụ không mắc sai sót kiểu con người. Ví dụ, test được rút ra nhất quán từ yêu cầu, dữ liệu kiểm thử được tạo có hệ thống, và test được công cụ thực thi theo cùng thứ tự với cùng tần suất"
      },
      tip: "Lợi ích cốt lõi của automation: nhất quán, lặp lại được, nhanh, đo lường khách quan. Đọc kỹ từng chữ — phương án c cài chữ “increase” làm sai nghĩa hoàn toàn."
    }
  ]
});
