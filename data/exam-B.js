(window.EXAM_SETS = window.EXAM_SETS || []).push({
  id: "B",
  title: { en: "Sample Exam B", vi: "Đề mẫu B" },
  version: "1.7",
  official: true,
  questions: [
    {
      id: "B-1", num: "1", ch: 1, lo: "FL-1.2.1", k: "K2", pick: 1,
      q: { en: "Which of the following is an example of why testing is necessary?",
           vi: "Điều nào sau đây là một ví dụ cho thấy vì sao kiểm thử là cần thiết?" },
      figure: null,
      options: [
        { key: "a", en: "Dynamic testing increases quality by causing test objects to fail in ways that could never be achieved by the users",
                    vi: "Kiểm thử động (dynamic testing) nâng cao chất lượng bằng cách làm cho đối tượng kiểm thử thất bại theo những cách mà người dùng không bao giờ có thể gây ra" },
        { key: "b", en: "Static testing is used by developers to identify failures in their code earlier than can be achieved through dynamic testing",
                    vi: "Kiểm thử tĩnh (static testing) được lập trình viên dùng để phát hiện các thất bại (failure) trong mã của họ sớm hơn so với kiểm thử động" },
        { key: "c", en: "Static analysis provides evidence to customers that the elements of the system that provide no outputs are fit for release",
                    vi: "Phân tích tĩnh (static analysis) cung cấp bằng chứng cho khách hàng rằng các thành phần của hệ thống không tạo ra đầu ra nào đã sẵn sàng để phát hành" },
        { key: "d", en: "Reviews increase the quality of requirements specifications and lead to fewer changes being needed in derived work products",
                    vi: "Review nâng cao chất lượng đặc tả yêu cầu và giúp giảm số thay đổi cần thực hiện trên các sản phẩm công việc phát sinh từ đó" }
      ],
      answer: ["d"],
      explain: {
        en: "a) Is not correct. It is often possible to use dynamic testing to cause a test object to fail in ways that could never be achieved by the users, such as by using fault injection. However, if the failure can never occur with real end users, then identifying it is not especially valuable as testing is ultimately aimed at improving the work product for the end users. Spending time testing for failures that cannot occur with real users is not an efficient use of a tester's time.<br>b) Is not correct. Static testing in the form of static analysis is used by developers to identify defects in their code earlier than can be achieved through dynamic testing. Note, however, that static testing (and static analysis) is used to detect defects, not failures, which are found by dynamic testing. Thus it is the use of the term ‘failures’ that makes this an incorrect option.<br>c) Is not correct. Static analysis directly detects defects in code, and this is normally information for the developer, not the customer.<br>d) Is correct. Reviews are a form of static testing that can be applied from the very start of the software development lifecycle and are used to find defects that can be removed before subsequent development activities waste effort on faulty requirements. If the defects are not detected and removed early on, then when the defect is found in derived work products, such as the design and code, the requirements will need to be changed.",
        vi: "a) Sai. Kiểm thử động thường có thể làm đối tượng kiểm thử thất bại theo những cách người dùng không bao giờ gặp, chẳng hạn bằng kỹ thuật tiêm lỗi (fault injection). Tuy nhiên, nếu thất bại đó không bao giờ xảy ra với người dùng thực thì việc phát hiện nó không mấy giá trị, vì xét cho cùng kiểm thử nhằm cải thiện sản phẩm cho người dùng cuối. Dành thời gian tìm những thất bại không thể xảy ra với người dùng thực là cách dùng thời gian của tester không hiệu quả.<br>b) Sai. Kiểm thử tĩnh dưới dạng phân tích tĩnh được lập trình viên dùng để phát hiện defect trong mã sớm hơn so với kiểm thử động. Nhưng lưu ý: kiểm thử tĩnh (và phân tích tĩnh) phát hiện defect, không phải failure — failure được phát hiện bằng kiểm thử động. Chính việc dùng từ “failure” khiến phương án này sai.<br>c) Sai. Phân tích tĩnh phát hiện trực tiếp defect trong mã, và đây thường là thông tin dành cho lập trình viên chứ không phải cho khách hàng.<br>d) Đúng. Review là một hình thức kiểm thử tĩnh có thể áp dụng ngay từ đầu vòng đời phát triển phần mềm, dùng để tìm các defect và loại bỏ chúng trước khi các hoạt động phát triển tiếp theo lãng phí công sức trên những yêu cầu sai. Nếu defect không được phát hiện và loại bỏ sớm, thì khi defect được tìm thấy ở các sản phẩm phát sinh như thiết kế và mã, yêu cầu sẽ phải thay đổi."
      },
      tip: "Bẫy kinh điển: kiểm thử tĩnh tìm <b>defect</b>, kiểm thử động mới gây ra <b>failure</b>. Trong dự án thực, review requirement sớm là khoản đầu tư rẻ nhất để tránh làm lại thiết kế và code."
    },
    {
      id: "B-2", num: "2", ch: 1, lo: "FL-1.2.2", k: "K1", pick: 1,
      q: { en: "Which of the following statements about quality assurance (QA) and/or quality control (QC) is correct?",
           vi: "Phát biểu nào sau đây về đảm bảo chất lượng (quality assurance – QA) và/hoặc kiểm soát chất lượng (quality control – QC) là đúng?" },
      figure: null,
      options: [
        { key: "a", en: "QA is performed as part of testing", vi: "QA được thực hiện như một phần của kiểm thử" },
        { key: "b", en: "Testing is performed as part of QC", vi: "Kiểm thử được thực hiện như một phần của QC" },
        { key: "c", en: "Testing is another term for QC", vi: "Kiểm thử là tên gọi khác của QC" },
        { key: "d", en: "Testing is performed as part of QA", vi: "Kiểm thử được thực hiện như một phần của QA" }
      ],
      answer: ["b"],
      explain: {
        en: "a) Is not correct. QA concentrates on process improvement and implementation, using a preventive approach to avoid errors and defects, while testing is a form of QC that is used to detect defects.<br>b) Is correct. QC aims to achieve appropriate levels of quality by focusing on identifying and correcting product defects. Testing is a significant part of QC and helps to uncover these defects.<br>c) Is not correct. Although testing is a significant part of QC and helps to uncover defects, other (non-testing) techniques utilized in QC include formal methods like model checking and proof of correctness, as well as simulation and prototyping.<br>d) Is not correct. QA concentrates on process improvement and implementation, using a preventive approach to avoid errors and defects, while testing is a form of QC that is used to detect defects.",
        vi: "a) Sai. QA tập trung vào việc triển khai và cải tiến quy trình, theo cách tiếp cận phòng ngừa để tránh lỗi (error) và defect; còn kiểm thử là một hình thức QC dùng để phát hiện defect.<br>b) Đúng. QC nhằm đạt mức chất lượng phù hợp bằng cách tập trung xác định và khắc phục defect của sản phẩm. Kiểm thử là một phần quan trọng của QC và giúp phát hiện các defect này.<br>c) Sai. Dù kiểm thử là phần quan trọng của QC, QC còn dùng các kỹ thuật khác (không phải kiểm thử) như phương pháp hình thức (kiểm tra mô hình – model checking, chứng minh tính đúng đắn), mô phỏng và làm prototype.<br>d) Sai. QA tập trung vào triển khai và cải tiến quy trình theo hướng phòng ngừa; kiểm thử là một hình thức QC dùng để phát hiện defect."
      },
      tip: "Nhớ nhanh: QA = quy trình, phòng ngừa; QC = sản phẩm, phát hiện. Kiểm thử thuộc QC nhưng không đồng nghĩa với QC."
    },
    {
      id: "B-3", num: "3", ch: 1, lo: "FL-1.3.1", k: "K2", pick: 1,
      q: { en: "One of the ‘principles of testing’ states that exhaustive testing is impossible. Which of the following is an example of addressing this principle in practice?",
           vi: "Một trong các “nguyên tắc kiểm thử” cho rằng kiểm thử toàn bộ (exhaustive testing) là không thể. Điều nào sau đây là ví dụ về việc áp dụng nguyên tắc này trong thực tế?" },
      figure: null,
      options: [
        { key: "a", en: "Creating test cases that cover every possible specified output", vi: "Tạo các test case bao phủ mọi đầu ra được đặc tả có thể có" },
        { key: "b", en: "Documenting all possible test input variations and prioritizing these based on importance", vi: "Ghi lại tất cả các biến thể đầu vào kiểm thử có thể có và ưu tiên chúng theo mức độ quan trọng" },
        { key: "c", en: "Starting testing as early as possible with reviews and other static testing approaches", vi: "Bắt đầu kiểm thử càng sớm càng tốt bằng review và các cách tiếp cận kiểm thử tĩnh khác" },
        { key: "d", en: "Using equivalence partitioning and boundary value analysis to generate test cases", vi: "Sử dụng phân vùng tương đương (equivalence partitioning) và phân tích giá trị biên (boundary value analysis) để tạo test case" }
      ],
      answer: ["d"],
      explain: {
        en: "The ‘exhaustive testing is impossible’ principle is concerned with the fact that it is not feasible to test every possible variation of inputs in all different circumstances, except in trivial cases. Instead, testing utilizes test techniques, test case prioritization, and risk-based testing to sample from the set of possibilities and focus test efforts.<br>a) Is not correct. The principle states that it is not feasible to test everything except in trivial cases. Testing everything would require testing every possible variation of inputs in all different circumstances, which is generally infeasible as there will be a practically infinite number of possibilities. Testing every possible expected result will not address this problem as the relationship between inputs and expected results can be different for each test object. Sometimes there may be a practically infinite number of possible expected results (e.g., when there are several variables representing real numbers), whereas at other times there may be just two expected results, such as with a single variable that can be either true or false.<br>b) Is not correct. The principle states that it is not feasible to test every possible variation of inputs in all different circumstances. This is because for non-trivial systems there is a practically infinite number. Therefore, in practice, documenting all possible input variations would be impractical as it would take an infinite length of time.<br>c) Is not correct. Starting testing as early as possible with reviews and other static testing approaches will not address the problem of there being too many possible test cases. The ‘early testing saves time and money’ principle is concerned with fixing defects early on to prevent the occurrence of subsequent defects in derived work products, thereby reducing costs and the likelihood of failures.<br>d) Is correct. The use of equivalence partitioning and boundary value analysis to generate test cases is one way to address the principle as these test techniques provide a systematic way to derive a finite subset of all possible test cases.",
        vi: "Nguyên tắc “kiểm thử toàn bộ là không thể” nói rằng không khả thi để kiểm thử mọi biến thể đầu vào trong mọi hoàn cảnh, trừ các trường hợp tầm thường. Thay vào đó, kiểm thử dùng kỹ thuật kiểm thử, ưu tiên test case và kiểm thử dựa trên rủi ro (risk-based testing) để lấy mẫu từ tập khả năng và tập trung nỗ lực kiểm thử.<br>a) Sai. Nguyên tắc nói rằng không thể kiểm thử mọi thứ trừ trường hợp tầm thường. Kiểm thử mọi thứ đòi hỏi kiểm thử mọi biến thể đầu vào trong mọi hoàn cảnh, điều thường không khả thi vì số khả năng gần như vô hạn. Kiểm thử mọi kết quả mong đợi có thể có không giải quyết được vấn đề, vì quan hệ giữa đầu vào và kết quả mong đợi khác nhau ở mỗi đối tượng kiểm thử. Đôi khi số kết quả mong đợi gần như vô hạn (ví dụ nhiều biến kiểu số thực), đôi khi chỉ có hai (ví dụ một biến true/false).<br>b) Sai. Nguyên tắc nói rằng không khả thi để kiểm thử mọi biến thể đầu vào trong mọi hoàn cảnh, vì với hệ thống không tầm thường số biến thể gần như vô hạn. Do đó trên thực tế, việc ghi lại tất cả biến thể đầu vào là không khả thi vì sẽ mất thời gian vô hạn.<br>c) Sai. Bắt đầu kiểm thử sớm bằng review và kiểm thử tĩnh không giải quyết vấn đề có quá nhiều test case khả dĩ. Nguyên tắc “kiểm thử sớm tiết kiệm thời gian và tiền bạc” liên quan đến việc sửa defect sớm để ngăn defect phát sinh ở các sản phẩm công việc sau đó, qua đó giảm chi phí và khả năng xảy ra failure.<br>d) Đúng. Dùng phân vùng tương đương và phân tích giá trị biên để tạo test case là một cách áp dụng nguyên tắc này, vì các kỹ thuật này cung cấp cách có hệ thống để chọn ra một tập con hữu hạn từ tất cả test case có thể có."
      },
      tip: "Khi gặp câu hỏi về “exhaustive testing is impossible”, hãy tìm đáp án nói về kỹ thuật kiểm thử, ưu tiên hoặc risk-based — đó là cách “lấy mẫu” thông minh. Đáp án nói về kiểm thử sớm thuộc nguyên tắc khác."
    },
    {
      id: "B-4", num: "4", ch: 1, lo: "FL-1.4.1", k: "K2", pick: 1,
      q: { en: "Which test activity involves working with test data requirements, test conditions, test environment requirements and test cases?",
           vi: "Hoạt động kiểm thử nào liên quan đến làm việc với yêu cầu dữ liệu kiểm thử, điều kiện kiểm thử (test condition), yêu cầu môi trường kiểm thử và test case?" },
      figure: null,
      options: [
        { key: "a", en: "Test design", vi: "Thiết kế kiểm thử (test design)" },
        { key: "b", en: "Test execution", vi: "Thực thi kiểm thử (test execution)" },
        { key: "c", en: "Test analysis", vi: "Phân tích kiểm thử (test analysis)" },
        { key: "d", en: "Test implementation", vi: "Triển khai kiểm thử (test implementation)" }
      ],
      answer: ["a"],
      explain: {
        en: "a) Is correct. Test design involves using test conditions to create test cases and other necessary testware, such as test data requirements and test charters for exploratory testing. Test environment requirements are also specified, including the necessary infrastructure and tools.<br>b) Is not correct. Test execution involves executing test cases (as part of test procedures), however it does not directly cover the other testware mentioned in the question, such as test data requirements, test environment requirements and test conditions.<br>c) Is not correct. Test analysis is used to identify the features that require testing. The test basis is analyzed and defined as test conditions, which are then prioritized along with related risks. While this activity involves working with test conditions, it does not cover the other testware mentioned in the question, such as test data requirements, test environment requirements and test cases.<br>d) Is not correct. Test implementation includes the generation of test procedures, such as manual and automated test scripts, which are created from test cases and may be assembled into test suites. Test procedures are prioritized and arranged in a test execution schedule. Test data is created, and the test environment built, and its set up verified. While this activity involves explicitly working with test cases, and may use test data requirements and test environment requirements to create test data and the test environment, it does not cover test conditions.",
        vi: "a) Đúng. Thiết kế kiểm thử dùng các test condition để tạo test case và các testware cần thiết khác, như yêu cầu dữ liệu kiểm thử và test charter cho kiểm thử khám phá. Yêu cầu môi trường kiểm thử cũng được xác định, bao gồm hạ tầng và công cụ cần thiết.<br>b) Sai. Thực thi kiểm thử là chạy các test case (trong các test procedure), nhưng không trực tiếp bao gồm các testware khác nêu trong câu hỏi như yêu cầu dữ liệu, yêu cầu môi trường và test condition.<br>c) Sai. Phân tích kiểm thử dùng để xác định các tính năng cần kiểm thử. Cơ sở kiểm thử (test basis) được phân tích và định nghĩa thành test condition, sau đó được ưu tiên cùng các rủi ro liên quan. Hoạt động này có làm việc với test condition nhưng không bao gồm yêu cầu dữ liệu, yêu cầu môi trường và test case.<br>d) Sai. Triển khai kiểm thử bao gồm tạo test procedure (script thủ công và tự động) từ test case, có thể gộp thành test suite; các test procedure được ưu tiên và sắp xếp vào lịch thực thi. Dữ liệu kiểm thử được tạo, môi trường kiểm thử được dựng và kiểm tra. Hoạt động này làm việc với test case và có thể dùng yêu cầu dữ liệu/môi trường, nhưng không bao gồm test condition."
      },
      tip: "Phân biệt bằng câu hỏi: analysis = “test cái gì” (test condition); design = “test như thế nào” (test case, yêu cầu data/môi trường); implementation = “đã sẵn sàng chạy chưa” (procedure, data thật, môi trường thật)."
    },
    {
      id: "B-5", num: "5", ch: 1, lo: "FL-1.4.2", k: "K2", pick: 1,
      q: { en: "Which of the following is MOST likely to impact how testing is performed for a given test object?",
           vi: "Yếu tố nào sau đây CÓ KHẢ NĂNG NHẤT ảnh hưởng đến cách thức kiểm thử được thực hiện cho một đối tượng kiểm thử cụ thể?" },
      figure: null,
      options: [
        { key: "a", en: "The average level of experience of the organization's marketing team", vi: "Mức kinh nghiệm trung bình của đội marketing trong tổ chức" },
        { key: "b", en: "The knowledge of users that a new system is being developed for them", vi: "Việc người dùng biết rằng một hệ thống mới đang được phát triển cho họ" },
        { key: "c", en: "The number of years' experience of the members of the test team", vi: "Số năm kinh nghiệm của các thành viên đội kiểm thử" },
        { key: "d", en: "The end user's organizational structure for a commercial music streaming application", vi: "Cơ cấu tổ chức của người dùng cuối đối với một ứng dụng nghe nhạc trực tuyến thương mại" }
      ],
      answer: ["c"],
      explain: {
        en: "a) Is not correct. The organization's marketing team is unlikely to perform much testing (although in some organizations they may be involved with acceptance testing), so their average level of experience (most of which would be in marketing) is not likely to impact how testing is performed for a given test object.<br>b) Is not correct. The level of knowledge of users that a new system is being built for them is unlikely to affect how testing is performed. Any user involvement that could affect how testing is performed is more likely to be as a result of decisions made by the testers, customer and project manager.<br>c) Is correct. The number of years' experience of the members of the performance efficiency testing team will help to determine the capabilities and knowledge (e.g., of different tools and defect types) that the team members will apply when they are testing.<br>d) Is not correct. The organizational structure of the different end users (who may be varied) will change between users. So, it may not even be known when the application is being tested, and the end user's organizational structure can thus have little effect on how the testing is performed.",
        vi: "a) Sai. Đội marketing hiếm khi thực hiện nhiều kiểm thử (dù ở một số tổ chức họ có thể tham gia kiểm thử chấp nhận), nên mức kinh nghiệm trung bình của họ (chủ yếu về marketing) khó ảnh hưởng đến cách kiểm thử một đối tượng cụ thể.<br>b) Sai. Việc người dùng biết hệ thống mới đang được xây dựng cho họ khó ảnh hưởng đến cách kiểm thử. Sự tham gia của người dùng có ảnh hưởng đến kiểm thử thường là kết quả của quyết định từ tester, khách hàng và quản lý dự án.<br>c) Đúng. Số năm kinh nghiệm của các thành viên đội kiểm thử hiệu năng (performance efficiency) giúp xác định năng lực và kiến thức (ví dụ về các công cụ và loại defect) mà họ sẽ áp dụng khi kiểm thử.<br>d) Sai. Cơ cấu tổ chức của các người dùng cuối (vốn đa dạng) khác nhau giữa từng người dùng, thậm chí có thể không được biết khi ứng dụng đang được kiểm thử, nên hầu như không ảnh hưởng đến cách kiểm thử."
      },
      tip: "Bối cảnh kiểm thử (test context) gồm stakeholder, kỹ năng và kinh nghiệm của đội, domain, ràng buộc kỹ thuật, ngân sách, lịch… Thực tế, một đội ít kinh nghiệm cần quy trình và tài liệu chi tiết hơn so với đội lão luyện."
    },
    {
      id: "B-6", num: "6", ch: 1, lo: "FL-1.4.4", k: "K2", pick: 1,
      q: { en: "Which of the following statements is a CORRECT example of the value of traceability?",
           vi: "Phát biểu nào sau đây là ví dụ ĐÚNG về giá trị của truy vết (traceability)?" },
      figure: null,
      options: [
        { key: "a", en: "Traceability between the mitigated risks and test cases that passed provides a means of determining the level of residual risk",
                    vi: "Truy vết giữa các rủi ro đã được giảm thiểu và các test case đã pass cung cấp cách xác định mức rủi ro còn lại (residual risk)" },
        { key: "b", en: "Traceability between user requirements and test results provides a means of measuring project progress against business goals",
                    vi: "Truy vết giữa yêu cầu người dùng và kết quả kiểm thử cung cấp cách đo tiến độ dự án so với mục tiêu kinh doanh" },
        { key: "c", en: "Traceability between testers and test cases that failed provides a means of determining the skill level of the testers",
                    vi: "Truy vết giữa tester và các test case bị fail cung cấp cách xác định trình độ kỹ năng của tester" },
        { key: "d", en: "Traceability between the identified risks and written test conditions provides a means of determining which risks are worth testing",
                    vi: "Truy vết giữa các rủi ro đã xác định và các test condition đã viết cung cấp cách xác định rủi ro nào đáng để kiểm thử" }
      ],
      answer: ["b"],
      explain: {
        en: "a) Is not correct. Traceability between the mitigated risks and test cases that passed provides little information, because to be mitigated (by testing) the risks would need to have a corresponding test case that passed. To be able to assess residual risk, traceability between all risks and test results needs to be available, so that the risks that do not have a corresponding passing test can be identified as the residual risks.<br>b) Is correct. Traceability between user requirements and test results provides an indication of which user requirements have been tested and so provides a means of measuring project progress (in the context of testing) against business goals.<br>c) Is not correct. It is not clear that test cases that failed provide an indication of tester's skills any more than test cases that passed. It would partly depend on the test objective (e.g., building confidence or causing failures). Also, such measurement of testers based on test cases that passed and failed can be counter-productive as it could cause the testers to optimize their testing based on that metric rather than the test objective.<br>d) Is not correct. Traceability between the identified risks and written test conditions provides a means of determining which further test conditions need to be written. Determining which risks are worth testing is part of risk management, and risk mitigation in particular.",
        vi: "a) Sai. Truy vết giữa rủi ro đã giảm thiểu và test case đã pass cung cấp rất ít thông tin, vì để được coi là đã giảm thiểu (bằng kiểm thử) thì rủi ro phải có test case tương ứng đã pass. Để đánh giá rủi ro còn lại, cần truy vết giữa tất cả rủi ro và kết quả kiểm thử, nhờ đó các rủi ro không có test pass tương ứng được xác định là rủi ro còn lại.<br>b) Đúng. Truy vết giữa yêu cầu người dùng và kết quả kiểm thử cho biết yêu cầu nào đã được kiểm thử, nên là phương tiện đo tiến độ dự án (trong bối cảnh kiểm thử) so với mục tiêu kinh doanh.<br>c) Sai. Không rõ là test case fail phản ánh kỹ năng tester hơn test case pass; điều đó phụ thuộc một phần vào mục tiêu kiểm thử (ví dụ tạo sự tin tưởng hay gây ra failure). Hơn nữa, đo tester dựa trên số test pass/fail có thể phản tác dụng vì khiến tester tối ưu theo chỉ số đó thay vì theo mục tiêu kiểm thử.<br>d) Sai. Truy vết giữa rủi ro đã xác định và test condition đã viết giúp xác định cần viết thêm test condition nào. Việc xác định rủi ro nào đáng kiểm thử thuộc quản lý rủi ro, cụ thể là giảm thiểu rủi ro."
      },
      tip: "Ma trận truy vết requirement – test result là công cụ báo cáo tiến độ mạnh nhất với business: nó trả lời “bao nhiêu yêu cầu đã được kiểm chứng”. Đừng bao giờ dùng số test fail để đánh giá con người."
    },
    {
      id: "B-7", num: "7", ch: 1, lo: "FL-1.5.1", k: "K2", pick: 1,
      q: { en: "Which of the following is MOST likely to be an example of a tester using a generic skill when testing?",
           vi: "Điều nào sau đây CÓ KHẢ NĂNG NHẤT là ví dụ về việc tester sử dụng một kỹ năng chung (generic skill) khi kiểm thử?" },
      figure: null,
      options: [
        { key: "a", en: "The tester's deep knowledge of a variety of computer games meant that they got on well with one of the developers who was also into gaming",
                    vi: "Hiểu biết sâu về nhiều trò chơi máy tính giúp tester thân thiết với một lập trình viên cũng mê game" },
        { key: "b", en: "The tester was a former pilot and was better able to understand the acceptance criteria for the helicopter control system",
                    vi: "Tester từng là phi công nên hiểu rõ hơn tiêu chí chấp nhận (acceptance criteria) của hệ thống điều khiển trực thăng" },
        { key: "c", en: "The tester previously worked as a programmer and used their skills in this area to better communicate with the business analysts",
                    vi: "Tester từng làm lập trình viên và dùng kỹ năng này để giao tiếp tốt hơn với các business analyst" },
        { key: "d", en: "The tester was very careful not to make mistakes when they methodically generated test cases prior to starting their exploratory testing session",
                    vi: "Tester rất cẩn thận để không mắc lỗi khi tạo test case một cách có phương pháp trước khi bắt đầu phiên kiểm thử khám phá" }
      ],
      answer: ["b"],
      explain: {
        en: "a) Is not correct. Strong communication skills, active listening, and teamwork abilities enable a tester to interact effectively with all stakeholders, however a deep knowledge of a variety of computer games that allowed them to get on well with one developer is not an example of a generic skill useful to testers.<br>b) Is correct. Domain knowledge that can be used to understand and communicate with end-users and business representatives is one of the generic skills required by testers. A tester with experience as a pilot would make them better able to appreciate the acceptance criteria for the helicopter control system.<br>c) Is not correct. Although programming skills could be considered as technical knowledge which can increase efficiency when utilizing some test tools, it is unlikely that these skills would improve their communication with business analysts.<br>d) Is not correct. Although thoroughness, attention to detail, curiosity, and a methodical approach to identifying hard-to-find defects are all useful generic skills for testers, it is doubtful they would be generating test cases prior to starting exploratory testing. This is because one of the main tenets of exploratory testing is that the test cases are generated during the testing, not scripted in advance.",
        vi: "a) Sai. Kỹ năng giao tiếp tốt, lắng nghe chủ động và làm việc nhóm giúp tester tương tác hiệu quả với mọi stakeholder, nhưng hiểu biết sâu về game giúp hợp cạ với một lập trình viên không phải là kỹ năng chung hữu ích cho tester.<br>b) Đúng. Kiến thức nghiệp vụ (domain knowledge) giúp hiểu và giao tiếp với người dùng cuối và đại diện kinh doanh là một trong các kỹ năng chung cần có của tester. Kinh nghiệm làm phi công giúp tester hiểu rõ hơn tiêu chí chấp nhận của hệ thống điều khiển trực thăng.<br>c) Sai. Kỹ năng lập trình có thể coi là kiến thức kỹ thuật giúp dùng một số công cụ kiểm thử hiệu quả hơn, nhưng khó có khả năng cải thiện giao tiếp với business analyst.<br>d) Sai. Sự kỹ lưỡng, chú ý chi tiết, tò mò và cách tiếp cận có phương pháp để tìm defect khó là các kỹ năng chung hữu ích, nhưng khó có chuyện tester tạo test case trước khi kiểm thử khám phá, vì một nguyên lý chính của kiểm thử khám phá là test được tạo ra trong khi kiểm thử, không viết sẵn từ trước."
      },
      tip: "Domain knowledge là “vũ khí” thường bị đánh giá thấp: tester hiểu nghiệp vụ (ngân hàng, y tế, hàng không…) sẽ đặt câu hỏi đúng chỗ và tìm ra defect mà người chỉ đọc spec bỏ qua."
    },
    {
      id: "B-8", num: "8", ch: 1, lo: "FL-1.5.2", k: "K1", pick: 1,
      q: { en: "Which of the following is an advantage of the whole-team approach?",
           vi: "Điều nào sau đây là một lợi ích của cách tiếp cận toàn đội (whole-team approach)?" },
      figure: null,
      options: [
        { key: "a", en: "It allows team members to take on any role at any time", vi: "Cho phép thành viên đảm nhận bất kỳ vai trò nào vào bất kỳ lúc nào" },
        { key: "b", en: "It only needs a single team to support the complete development project", vi: "Chỉ cần một đội duy nhất cho toàn bộ dự án phát triển" },
        { key: "c", en: "It embeds business representatives alongside developers in the same team", vi: "Đưa đại diện kinh doanh vào cùng một đội với lập trình viên" },
        { key: "d", en: "It generates a team synergy that benefits the entire project", vi: "Tạo ra sức mạnh cộng hưởng của đội, mang lại lợi ích cho toàn dự án" }
      ],
      answer: ["d"],
      explain: {
        en: "a) Is not correct. The whole-team approach allows any team member with the requisite skills and knowledge to undertake any task, however that does not mean that team members can take on any role at any time. Typically, they only take on roles in which they are competent, and there is no suggestion that every team member can do every role.<br>b) Is not correct. The whole-team approach applies to how a single team (typically in Agile software development) works; it does not cover how multiple teams are supposed to work on larger projects, and it does not suggest that only one ‘whole’ team is needed for a complete project.<br>c) Is not correct. The whole-team approach does not expect every team member to be involved in every important decision. For instance, there is no need for the business representative (i.e., the Product Owner) to be involved in every technical decision that does not affect the business outcome and implementing such an approach would unnecessarily slow down the team's progress.<br>d) Is correct. By leveraging the diverse skill sets of each team member most effectively, the whole-team approach fosters superior team dynamics, promotes robust communication and collaboration, and generates a team synergy that benefits the entire project.",
        vi: "a) Sai. Cách tiếp cận toàn đội cho phép bất kỳ thành viên nào có đủ kỹ năng và kiến thức đảm nhận bất kỳ công việc nào, nhưng không có nghĩa là ai cũng có thể nhận bất kỳ vai trò nào vào bất kỳ lúc nào. Thông thường họ chỉ đảm nhận vai trò mà mình đủ năng lực.<br>b) Sai. Cách tiếp cận toàn đội áp dụng cho cách một đội (thường trong phát triển Agile) làm việc; nó không đề cập cách nhiều đội phối hợp trong dự án lớn, cũng không ngụ ý chỉ cần một đội “toàn diện” cho cả dự án.<br>c) Sai. Cách tiếp cận toàn đội không đòi hỏi mọi thành viên tham gia mọi quyết định quan trọng. Ví dụ, đại diện kinh doanh (Product Owner) không cần tham gia mọi quyết định kỹ thuật không ảnh hưởng kết quả kinh doanh; làm vậy chỉ làm chậm đội một cách không cần thiết.<br>d) Đúng. Bằng cách tận dụng hiệu quả nhất các bộ kỹ năng đa dạng của từng thành viên, cách tiếp cận toàn đội thúc đẩy động lực nhóm tốt, tăng cường giao tiếp và hợp tác, tạo ra sức mạnh cộng hưởng có lợi cho toàn dự án."
      },
      tip: "Whole-team = chất lượng là trách nhiệm của cả đội, không phải chỉ của tester. Trên thực tế, tester trong đội Agile nên tham gia refinement, góp ý acceptance criteria và pair với dev."
    },
    {
      id: "B-9", num: "9", ch: 2, lo: "FL-2.1.1", k: "K2", pick: 1,
      q: { en: "Which of the following statements about the chosen software development lifecycle is CORRECT?",
           vi: "Phát biểu nào sau đây về vòng đời phát triển phần mềm (SDLC) được chọn là ĐÚNG?" },
      figure: null,
      options: [
        { key: "a", en: "If agile software development is used, automation of system tests replaces the need for regression testing",
                    vi: "Nếu dùng phát triển phần mềm Agile, tự động hóa kiểm thử hệ thống sẽ thay thế nhu cầu kiểm thử hồi quy" },
        { key: "b", en: "If a sequential development model is used, then the dynamic testing is typically restricted to later in the lifecycle",
                    vi: "Nếu dùng mô hình phát triển tuần tự (sequential), kiểm thử động thường chỉ diễn ra ở giai đoạn sau của vòng đời" },
        { key: "c", en: "If an iterative development model is used, then component testing is typically performed manually by developers",
                    vi: "Nếu dùng mô hình phát triển lặp (iterative), kiểm thử thành phần (component testing) thường được lập trình viên thực hiện thủ công" },
        { key: "d", en: "If an incremental development model is used, then static testing is done in early increments and dynamic testing in later increments",
                    vi: "Nếu dùng mô hình phát triển tăng dần (incremental), kiểm thử tĩnh được làm ở các increment đầu và kiểm thử động ở các increment sau" }
      ],
      answer: ["b"],
      explain: {
        en: "a) Is not correct. In agile software development, deliverables are produced in each iteration, and the frequent delivery of increments necessitates extensive regression testing. Although some (or all) of this regression testing may be automated, the regression testing (automated or not) cannot be replaced by automation of system tests.<br>b) Is correct. If a sequential development model is used, then early in the software development lifecycle no code is available for execution, and so during this time static testing (e.g., reviews) is performed. Later in the lifecycle, when code is available for execution, dynamic testing is possible. Note, however, that preparation for dynamic testing will often occur early in any software development lifecycle.<br>c) Is not correct. If an iterative development model, like agile software development, is used, then component tests may well be used for regression testing for each iteration. In which case, there is a strong argument for automating these component tests, which will have to be run frequently, and there is unlikely to be a strong argument for developers performing these component tests manually.<br>d) Is not correct. In most incremental development models, deliverables are produced in each increment, requiring both static testing and dynamic testing at all test levels for each increment delivered.",
        vi: "a) Sai. Trong phát triển Agile, mỗi iteration đều tạo ra sản phẩm bàn giao, và việc bàn giao increment thường xuyên đòi hỏi kiểm thử hồi quy (regression testing) rộng. Dù một phần (hoặc toàn bộ) kiểm thử hồi quy có thể được tự động hóa, kiểm thử hồi quy (tự động hay không) không thể bị thay thế bằng việc tự động hóa kiểm thử hệ thống.<br>b) Đúng. Với mô hình tuần tự, giai đoạn đầu vòng đời chưa có mã để chạy nên chỉ thực hiện kiểm thử tĩnh (ví dụ review). Về sau, khi có mã chạy được, mới có thể kiểm thử động. Tuy nhiên, việc chuẩn bị cho kiểm thử động thường diễn ra sớm trong bất kỳ vòng đời nào.<br>c) Sai. Với mô hình lặp như Agile, kiểm thử thành phần rất có thể được dùng làm kiểm thử hồi quy ở mỗi iteration. Khi đó có lý do mạnh để tự động hóa chúng vì phải chạy thường xuyên, và khó có lý do để lập trình viên chạy thủ công.<br>d) Sai. Trong hầu hết mô hình tăng dần, mỗi increment đều tạo ra sản phẩm bàn giao, đòi hỏi cả kiểm thử tĩnh lẫn kiểm thử động ở mọi cấp độ kiểm thử cho mỗi increment."
      },
      tip: "Trong mô hình V/Waterfall, tester vẫn bận ngay từ đầu: review tài liệu và chuẩn bị test, chỉ có việc chạy test là phải đợi code. Đừng nhầm “dynamic testing muộn” với “tester vào muộn”."
    },
    {
      id: "B-10", num: "10", ch: 2, lo: "FL-2.1.2", k: "K1", pick: 1,
      q: { en: "Which of the following is a good testing practice that applies to all software development lifecycles?",
           vi: "Điều nào sau đây là một thực hành kiểm thử tốt áp dụng cho mọi vòng đời phát triển phần mềm?" },
      figure: null,
      options: [
        { key: "a", en: "Testers should review work products as part of the next development phase", vi: "Tester nên review sản phẩm công việc như một phần của giai đoạn phát triển kế tiếp" },
        { key: "b", en: "Testers should review work products as soon as drafts are available", vi: "Tester nên review sản phẩm công việc ngay khi có bản nháp" },
        { key: "c", en: "Testers should review work products before test analysis and test design begin", vi: "Tester nên review sản phẩm công việc trước khi bắt đầu phân tích và thiết kế kiểm thử" },
        { key: "d", en: "Testers should review work products immediately after they are published", vi: "Tester nên review sản phẩm công việc ngay sau khi chúng được phát hành" }
      ],
      answer: ["b"],
      explain: {
        en: "a) Is not correct. Testers should review work products as soon as drafts are available to enable early testing as part of a shift-left approach. If they waited until the next development phase, then unnecessary development (and test) work could be started on unreviewed, flawed work products.<br>b) Is correct. Testers should review work products as soon as drafts are available to enable early testing as part of a shift-left approach.<br>c) Is not correct. Testers typically review work products that form the test basis as part of test analysis, not before test analysis and test design.<br>d) Is not correct. Testers should review work products as soon as drafts are available to enable early testing as part of the shift-left approach. Waiting until they are published means that any defects that could be found by tester's review will be in the published document.",
        vi: "a) Sai. Tester nên review sản phẩm công việc ngay khi có bản nháp để kiểm thử sớm theo cách tiếp cận dịch trái (shift-left). Nếu đợi đến giai đoạn phát triển kế tiếp, công việc phát triển (và kiểm thử) không cần thiết có thể đã bắt đầu dựa trên sản phẩm chưa review và có lỗi.<br>b) Đúng. Tester nên review sản phẩm công việc ngay khi có bản nháp để kiểm thử sớm theo shift-left.<br>c) Sai. Tester thường review các sản phẩm tạo nên test basis như một phần của phân tích kiểm thử, chứ không phải trước phân tích và thiết kế kiểm thử.<br>d) Sai. Tester nên review ngay khi có bản nháp. Đợi đến khi phát hành nghĩa là các defect lẽ ra tester có thể phát hiện sẽ nằm trong tài liệu đã phát hành."
      },
      tip: "Trên dự án, hãy xin quyền đọc bản nháp spec/user story sớm — một comment ở bản draft rẻ hơn rất nhiều so với một bug report sau khi code xong."
    },
    {
      id: "B-11", num: "11", ch: 2, lo: "FL-2.1.3", k: "K1", pick: 1,
      q: { en: "Which of the following is an example of a test-first approach to development?",
           vi: "Điều nào sau đây là ví dụ về cách tiếp cận phát triển viết test trước (test-first)?" },
      figure: null,
      options: [
        { key: "a", en: "Test-Driven Development", vi: "Test-Driven Development (phát triển hướng kiểm thử)" },
        { key: "b", en: "Coverage-Driven Development", vi: "Coverage-Driven Development" },
        { key: "c", en: "Quality-Driven Development", vi: "Quality-Driven Development" },
        { key: "d", en: "Feature-Driven Development", vi: "Feature-Driven Development" }
      ],
      answer: ["a"],
      explain: {
        en: "a) Is correct. Test-Driven Development (TDD) is a well-known example of a test-first approach to development.<br>b) Is not correct. Coverage-Driven Development is not a correct example of a test-first approach to development.<br>c) Is not correct. Quality-Driven Development is not a correct example of a test-first approach to development.<br>d) Is not correct. Feature-Driven Development is not an example of a test-first approach to development, but is, instead, an agile software development methodology based around delivering features (as opposed to user stories in Scrum).",
        vi: "a) Đúng. Test-Driven Development (TDD) là ví dụ nổi tiếng về cách tiếp cận test-first.<br>b) Sai. Coverage-Driven Development không phải là ví dụ đúng của test-first.<br>c) Sai. Quality-Driven Development không phải là ví dụ đúng của test-first.<br>d) Sai. Feature-Driven Development không phải là test-first mà là một phương pháp phát triển Agile dựa trên việc bàn giao các tính năng (feature), thay vì user story như trong Scrum."
      },
      tip: "Ba cách tiếp cận test-first trong syllabus: TDD, ATDD và BDD. Thấy tên “…-Driven Development” khác thì cảnh giác — đó thường là phương án gây nhiễu."
    },
    {
      id: "B-12", num: "12", ch: 2, lo: "FL-2.1.4", k: "K2", pick: 1,
      q: { en: "Which of the following statements about DevOps is CORRECT?",
           vi: "Phát biểu nào sau đây về DevOps là ĐÚNG?" },
      figure: null,
      options: [
        { key: "a", en: "To speed up releases, continuous integration is used to encourage developers to submit code quickly without the need to complete component testing",
                    vi: "Để tăng tốc phát hành, tích hợp liên tục (continuous integration) được dùng để khuyến khích lập trình viên đưa code lên nhanh mà không cần hoàn thành kiểm thử thành phần" },
        { key: "b", en: "To be able to update and release systems on a more frequent basis, many automated regression tests are required to reduce the risk of regression",
                    vi: "Để có thể cập nhật và phát hành hệ thống thường xuyên hơn, cần nhiều kiểm thử hồi quy tự động để giảm rủi ro hồi quy" },
        { key: "c", en: "To treat both developers and operations equally, the testers will allocate more effort to release testing by operations using a shift-right approach",
                    vi: "Để đối xử công bằng giữa phát triển và vận hành, tester sẽ dành nhiều công sức hơn cho kiểm thử phát hành do bộ phận vận hành thực hiện theo cách tiếp cận dịch phải (shift-right)" },
        { key: "d", en: "To create increased synergy between testers, developers and operations, the testing must become fully automated with no manual testing",
                    vi: "Để tăng sức cộng hưởng giữa tester, lập trình viên và vận hành, kiểm thử phải được tự động hóa hoàn toàn, không còn kiểm thử thủ công" }
      ],
      answer: ["b"],
      explain: {
        en: "a) Is not correct. DevOps enhances testing in several ways, such as by providing fast feedback on code quality, automated regression testing that minimizes regression risk, and promoting a shift-left approach with high-quality code submission and component tests. This is largely provided through continuous integration, where the developers submit component (unit) tests with their new code, which must pass for the code to be admitted to the build. Therefore, developers do need to complete component testing.<br>b) Is correct. DevOps enhances testing in several ways, such as by providing fast feedback on code quality, automated regression testing that minimizes regression risk, and promoting a shift-left approach with high-quality code submission and component tests.<br>c) Is not correct. DevOps enhances testing in several ways, such as by providing fast feedback on code quality, automated regression testing that minimizes regression risk, and promoting a shift-left approach with high-quality code submission and component tests. Testers do not attempt to treat developers and operations equally by spending more time on release testing, although a shift-right approach to testing (testing in production) may well be used.<br>d) Is not correct. Automated processes like continuous integration/continuous delivery (CI/CD) in DevOps facilitate stable test environments and reduce the need for manual testing, however, there is a risk of overlooking the importance of manual testing, especially from a user's perspective.",
        vi: "a) Sai. DevOps hỗ trợ kiểm thử theo nhiều cách: phản hồi nhanh về chất lượng code, kiểm thử hồi quy tự động giảm thiểu rủi ro hồi quy, thúc đẩy shift-left với việc đưa code chất lượng cao kèm kiểm thử thành phần. Điều này chủ yếu thực hiện qua tích hợp liên tục, nơi lập trình viên đưa kiểm thử thành phần (unit test) cùng code mới, và các test này phải pass thì code mới được đưa vào build. Vì vậy lập trình viên vẫn phải hoàn thành kiểm thử thành phần.<br>b) Đúng. DevOps hỗ trợ kiểm thử qua phản hồi nhanh về chất lượng code, kiểm thử hồi quy tự động giảm thiểu rủi ro hồi quy, và thúc đẩy shift-left với code chất lượng cao kèm kiểm thử thành phần.<br>c) Sai. Tester không cố “đối xử công bằng” giữa phát triển và vận hành bằng cách dành thêm thời gian cho kiểm thử phát hành, dù cách tiếp cận shift-right (kiểm thử trên môi trường production) hoàn toàn có thể được dùng.<br>d) Sai. Các quy trình tự động như CI/CD trong DevOps giúp môi trường kiểm thử ổn định và giảm nhu cầu kiểm thử thủ công, nhưng có rủi ro xem nhẹ tầm quan trọng của kiểm thử thủ công, đặc biệt từ góc nhìn người dùng."
      },
      tip: "Release càng nhanh thì bộ regression tự động trong pipeline càng là “lưới an toàn” bắt buộc. Nhưng đáp án chứa từ tuyệt đối như “fully automated, no manual testing” gần như luôn sai."
    },
    {
      id: "B-13", num: "13", ch: 2, lo: "FL-2.2.1", k: "K2", pick: 1,
      q: { en: "Which of the following is MOST likely to be performed as part of system testing?",
           vi: "Hoạt động nào sau đây CÓ KHẢ NĂNG NHẤT được thực hiện trong kiểm thử hệ thống (system testing)?" },
      figure: null,
      options: [
        { key: "a", en: "Security testing of a credit management system by an independent test team", vi: "Kiểm thử bảo mật của một hệ thống quản lý tín dụng do một đội kiểm thử độc lập thực hiện" },
        { key: "b", en: "Testing the interface of a currency exchange system with an external banking system", vi: "Kiểm thử giao diện giữa hệ thống trao đổi ngoại tệ và một hệ thống ngân hàng bên ngoài" },
        { key: "c", en: "Beta testing of a remote learning system by courseware developers", vi: "Kiểm thử beta một hệ thống học từ xa do các nhà phát triển học liệu thực hiện" },
        { key: "d", en: "Testing interactions between the user interface and database of a human resources system", vi: "Kiểm thử tương tác giữa giao diện người dùng và cơ sở dữ liệu của một hệ thống nhân sự" }
      ],
      answer: ["a"],
      explain: {
        en: "a) Is correct. System testing examines the behavior and capabilities of the complete system and covers non-functional testing of quality characteristics, which includes security testing. This type of testing is often performed by an independent test team based on system specifications.<br>b) Is not correct. System integration testing examines the interfaces with other systems and external services.<br>c) Is not correct. Beta testing is a type of acceptance testing performed at an external site by roles outside the development organization.<br>d) Is not correct. Component integration testing involves testing the (interfaces and) interactions between components of a system, such as the user interface and database.",
        vi: "a) Đúng. Kiểm thử hệ thống xem xét hành vi và khả năng của toàn bộ hệ thống, bao gồm kiểm thử phi chức năng các đặc tính chất lượng như bảo mật. Loại kiểm thử này thường do đội kiểm thử độc lập thực hiện dựa trên đặc tả hệ thống.<br>b) Sai. Kiểm thử tích hợp hệ thống (system integration testing) xem xét giao diện với các hệ thống khác và dịch vụ bên ngoài.<br>c) Sai. Kiểm thử beta là một dạng kiểm thử chấp nhận, được thực hiện tại địa điểm bên ngoài bởi những vai trò ngoài tổ chức phát triển.<br>d) Sai. Kiểm thử tích hợp thành phần (component integration testing) kiểm thử (giao diện và) tương tác giữa các thành phần của một hệ thống, ví dụ giữa giao diện người dùng và cơ sở dữ liệu."
      },
      tip: "Mẹo phân loại: giao tiếp với hệ thống bên ngoài = system integration; giữa các thành phần bên trong = component integration; toàn bộ hệ thống, kể cả phi chức năng như bảo mật = system testing."
    },
    {
      id: "B-14", num: "14", ch: 2, lo: "FL-2.2.3", k: "K2", pick: 1,
      q: { en: "Which of the following statements is CORRECT?", vi: "Phát biểu nào sau đây là ĐÚNG?" },
      figure: null,
      options: [
        { key: "a", en: "Regression tests increase in number as the project progresses, whereas the number of confirmation tests decreases as the project progresses",
                    vi: "Số kiểm thử hồi quy tăng dần theo tiến trình dự án, trong khi số kiểm thử xác nhận (confirmation test) giảm dần" },
        { key: "b", en: "Regression tests are created and run when the test object is fixed, whereas confirmation tests are run whenever the test object is enhanced",
                    vi: "Kiểm thử hồi quy được tạo và chạy khi đối tượng kiểm thử được sửa lỗi, còn kiểm thử xác nhận được chạy mỗi khi đối tượng kiểm thử được nâng cấp" },
        { key: "c", en: "Regression testing is concerned with checking that the operational environment remains unchanged, whereas confirmation testing is concerned with testing changes to the test object",
                    vi: "Kiểm thử hồi quy nhằm kiểm tra môi trường vận hành không thay đổi, còn kiểm thử xác nhận nhằm kiểm thử các thay đổi trên đối tượng kiểm thử" },
        { key: "d", en: "Regression testing is concerned with adverse effects in unchanged code, whereas confirmation testing is concerned with testing changed code",
                    vi: "Kiểm thử hồi quy quan tâm đến tác động bất lợi lên phần code không thay đổi, còn kiểm thử xác nhận quan tâm đến việc kiểm thử phần code đã thay đổi" }
      ],
      answer: ["d"],
      explain: {
        en: "a) Is not correct. Regression tests increase in number as the project progresses, as new regression tests are typically required as changes are made to the system. Similarly, the number of confirmation tests also typically increases as the project progresses as new confirmation tests are needed for each fix made to a system.<br>b) Is not correct. It is the other way round. Confirmation tests are created and run when the test object is fixed, and regression tests are (ideally) run whenever the test object is enhanced (changed).<br>c) Is not correct. Confirmation testing verifies that a defect has been fixed correctly and so is concerned with testing changes to the test object. However, regression testing ensures that changes (including changes to the operational environment) do not have negative effects on unchanged software and so does not check that the operational environment remains unchanged.<br>d) Is correct. Regression testing ensures that changes do not have negative effects on unchanged software. Confirmation testing verifies that a defect has been fixed – and so is concerned with changed code.",
        vi: "a) Sai. Số kiểm thử hồi quy tăng theo tiến trình dự án vì mỗi thay đổi thường cần thêm test hồi quy. Tương tự, số kiểm thử xác nhận cũng thường tăng vì mỗi bản sửa lỗi cần test xác nhận mới.<br>b) Sai. Ngược lại mới đúng: kiểm thử xác nhận được tạo và chạy khi đối tượng kiểm thử được sửa lỗi, còn kiểm thử hồi quy (lý tưởng) được chạy mỗi khi đối tượng kiểm thử được nâng cấp (thay đổi).<br>c) Sai. Kiểm thử xác nhận kiểm chứng defect đã được sửa đúng, nên quan tâm đến thay đổi của đối tượng kiểm thử. Còn kiểm thử hồi quy đảm bảo các thay đổi (kể cả thay đổi môi trường vận hành) không gây ảnh hưởng tiêu cực lên phần mềm không thay đổi; nó không kiểm tra rằng môi trường vận hành giữ nguyên.<br>d) Đúng. Kiểm thử hồi quy đảm bảo thay đổi không gây ảnh hưởng tiêu cực lên phần mềm không thay đổi. Kiểm thử xác nhận kiểm chứng defect đã được sửa – tức là quan tâm đến phần code đã thay đổi."
      },
      tip: "Confirmation = “bug này đã hết chưa?”; Regression = “sửa bug này có làm hỏng chỗ khác không?”. Khi verify bug fix trên dự án, luôn làm cả hai."
    },
    {
      id: "B-15", num: "15", ch: 3, lo: "FL-3.1.3", k: "K2", pick: 1,
      q: { en: "Which of the following is an example of a defect that can be found by static testing but NOT by dynamic testing?",
           vi: "Điều nào sau đây là ví dụ về một defect có thể được phát hiện bằng kiểm thử tĩnh nhưng KHÔNG thể phát hiện bằng kiểm thử động?" },
      figure: null,
      options: [
        { key: "a", en: "Lack of usability provided through the user interface", vi: "Giao diện người dùng thiếu tính khả dụng (usability)" },
        { key: "b", en: "Code with no path that reaches it", vi: "Đoạn code không có đường thực thi nào đi tới (unreachable code)" },
        { key: "c", en: "Poor response times for most of the expected users", vi: "Thời gian phản hồi kém đối với phần lớn người dùng dự kiến" },
        { key: "d", en: "Required features that are not implemented in the code", vi: "Các tính năng được yêu cầu nhưng chưa được hiện thực trong code" }
      ],
      answer: ["b"],
      explain: {
        en: "a) Is not correct. A lack of usability provided through the user interface can be detected through a review using a suitable checklist, but the lack of usability can also be identified by getting several typical users to dynamically test the user interface and provide feedback on its usability.<br>b) Is correct. A code review can detect code that cannot be reached by any path, however dynamic tests can only exercise reachable code and cannot determine that code cannot be reached without running every possible combination of inputs and input states, which is impractical for real code.<br>c) Is not correct. Poor response times for most of the expected users are difficult to determine without executing the code (i.e., by static testing), so in this situation dynamic testing could find a defect, but static testing is unlikely to find it.<br>d) Is not correct. A review of the code by someone who is aware of the required features could detect that the required features had not been implemented in the code, and dynamic testing could also be used to determine that these required features had not been implemented.",
        vi: "a) Sai. Thiếu tính khả dụng của giao diện có thể phát hiện qua review với checklist phù hợp, nhưng cũng có thể phát hiện bằng cách cho một số người dùng điển hình kiểm thử động giao diện và phản hồi.<br>b) Đúng. Review code có thể phát hiện đoạn code không đường nào đi tới được, còn kiểm thử động chỉ chạy được code có thể đi tới và không thể kết luận một đoạn code là không thể đi tới nếu không chạy mọi tổ hợp đầu vào và trạng thái — điều bất khả thi với code thực tế.<br>c) Sai. Thời gian phản hồi kém cho phần lớn người dùng khó xác định nếu không chạy code (tức là bằng kiểm thử tĩnh), nên ở đây kiểm thử động có thể tìm ra defect còn kiểm thử tĩnh thì khó.<br>d) Sai. Người review code nắm rõ các tính năng yêu cầu có thể phát hiện tính năng chưa được hiện thực, và kiểm thử động cũng có thể phát hiện điều này."
      },
      tip: "Các defect “đặc sản” của kiểm thử tĩnh: unreachable code, biến không dùng, vi phạm coding standard, lỗ hổng bảo mật trong code, lỗi trong tài liệu. Công cụ static analysis trong CI bắt các lỗi này gần như miễn phí."
    },
    {
      id: "B-16", num: "16", ch: 3, lo: "FL-3.2.1", k: "K1", pick: 1,
      q: { en: "Which of the following is a benefit of early and frequent stakeholder feedback?",
           vi: "Điều nào sau đây là lợi ích của việc nhận phản hồi sớm và thường xuyên từ stakeholder?" },
      figure: null,
      options: [
        { key: "a", en: "Managers are aware of which developers are less productive", vi: "Quản lý biết được lập trình viên nào kém năng suất hơn" },
        { key: "b", en: "It allows project managers to prioritize their stakeholder interactions", vi: "Giúp quản lý dự án ưu tiên các tương tác với stakeholder" },
        { key: "c", en: "It facilitates early communication of potential quality issues", vi: "Tạo điều kiện truyền đạt sớm các vấn đề chất lượng tiềm ẩn" },
        { key: "d", en: "End users better understand why the delivery of the work product is delayed", vi: "Người dùng cuối hiểu rõ hơn vì sao việc bàn giao sản phẩm bị chậm" }
      ],
      answer: ["c"],
      explain: {
        en: "a) Is not correct. The feedback is from stakeholders (e.g., business representatives and end users), not from developers, so this feedback is not likely to inform managers which developers are more or less productive.<br>b) Is not correct. Early and frequent feedback from stakeholders is not used by project managers to prioritize how they interact with the different stakeholders.<br>c) Is correct. Obtaining feedback from stakeholders early and often in the software development process can be highly beneficial as it facilitates early communication of potential quality issues, can prevent misunderstandings about requirements, and ensures that any changes in stakeholder requirements are understood and implemented sooner.<br>d) Is not correct. Early and frequent feedback can prevent the development of a product that does not meet stakeholder needs, and results in costly rework and missed deadlines, so, ideally there should be no delay. Also, the feedback is from stakeholders (not to them), which includes the end users, so the end users providing feedback will not aid the end users' understanding.",
        vi: "a) Sai. Phản hồi đến từ stakeholder (ví dụ đại diện kinh doanh và người dùng cuối), không phải từ lập trình viên, nên khó cho quản lý biết lập trình viên nào năng suất hơn hay kém hơn.<br>b) Sai. Phản hồi sớm và thường xuyên từ stakeholder không được quản lý dự án dùng để ưu tiên cách họ tương tác với các stakeholder.<br>c) Đúng. Nhận phản hồi sớm và thường xuyên từ stakeholder rất có lợi: giúp truyền đạt sớm các vấn đề chất lượng tiềm ẩn, ngăn hiểu lầm về yêu cầu, và đảm bảo các thay đổi yêu cầu được hiểu và hiện thực sớm hơn.<br>d) Sai. Phản hồi sớm và thường xuyên giúp tránh xây dựng sản phẩm không đáp ứng nhu cầu stakeholder (dẫn đến làm lại tốn kém và trễ hạn), nên lý tưởng là không có chậm trễ. Hơn nữa, phản hồi đi từ stakeholder (không phải đến họ), nên việc người dùng cuối đưa phản hồi không giúp chính họ hiểu thêm."
      },
      tip: "Demo sprint, review prototype, UAT sớm… đều là kênh phản hồi sớm. Vấn đề chất lượng phát hiện ở buổi demo rẻ hơn nhiều so với phát hiện sau go-live."
    },
    {
      id: "B-17", num: "17", ch: 3, lo: "FL-3.2.2", k: "K2", pick: 1,
      q: { en: "Given the following task descriptions:<ol><li>The quality characteristics to be evaluated and the exit criteria are selected</li><li>Everyone has access to the work product</li><li>Anomalies are identified in the work product</li><li>Anomalies are discussed</li></ol>And the following review activities:<ol type=\"A\"><li>Individual review</li><li>Review initiation</li><li>Planning</li><li>Communication and analysis</li></ol>Which of the following BEST matches the task descriptions and activities?",
           vi: "Cho các mô tả công việc sau:<ol><li>Các đặc tính chất lượng cần đánh giá và tiêu chí kết thúc (exit criteria) được lựa chọn</li><li>Mọi người đều có quyền truy cập sản phẩm công việc</li><li>Các bất thường (anomaly) được xác định trong sản phẩm công việc</li><li>Các bất thường được thảo luận</li></ol>Và các hoạt động review sau:<ol type=\"A\"><li>Review cá nhân (individual review)</li><li>Khởi động review (review initiation)</li><li>Lập kế hoạch (planning)</li><li>Trao đổi và phân tích (communication and analysis)</li></ol>Phương án nào sau đây ghép ĐÚNG NHẤT các mô tả công việc với hoạt động?" },
      figure: null,
      options: [
        { key: "a", en: "1B, 2C, 3D, 4A", vi: "1B, 2C, 3D, 4A" },
        { key: "b", en: "1B, 2D, 3C, 4A", vi: "1B, 2D, 3C, 4A" },
        { key: "c", en: "1C, 2A, 3B, 4D", vi: "1C, 2A, 3B, 4D" },
        { key: "d", en: "1C, 2B, 3A, 4D", vi: "1C, 2B, 3A, 4D" }
      ],
      answer: ["d"],
      explain: {
        en: "Considering each of the listed task descriptions:<br>1. The quality characteristics to be evaluated and the exit criteria are selected – (Planning (C): Defining the review scope, purpose, work product to be reviewed, quality characteristics to be evaluated, areas of focus, exit criteria, supporting information such as standards, effort, and timeframes.)<br>2. Everyone has access to the work product – (Review initiation (B): Ensuring all participants have access to the work product and necessary resources, and clarifying their roles and responsibilities.)<br>3. Anomalies are identified in the work product – (Individual review (A): Evaluating the work product's quality, identifying and logging anomalies, recommendations, and questions using review techniques like checklist-based reviewing and scenario-based reviewing.)<br>4. Anomalies are analyzed and discussed – (Communication and analysis (D): Analyzing and discussing each anomaly, determining its status, ownership, and required actions, and making review decisions, normally in a meeting. This could include determining the need for a follow-up review.)<br>Thus:<br>a) Is not correct<br>b) Is not correct<br>c) Is not correct<br>d) Is correct. The correct match is: 1C, 2B, 3A, 4D",
        vi: "Xét từng mô tả công việc:<br>1. Chọn đặc tính chất lượng cần đánh giá và tiêu chí kết thúc – (Lập kế hoạch (C): xác định phạm vi, mục đích review, sản phẩm cần review, đặc tính chất lượng cần đánh giá, trọng tâm, tiêu chí kết thúc, thông tin hỗ trợ như tiêu chuẩn, công sức và khung thời gian.)<br>2. Mọi người đều có quyền truy cập sản phẩm – (Khởi động review (B): đảm bảo mọi người tham gia có quyền truy cập sản phẩm và tài nguyên cần thiết, làm rõ vai trò và trách nhiệm.)<br>3. Xác định các bất thường trong sản phẩm – (Review cá nhân (A): đánh giá chất lượng sản phẩm, xác định và ghi nhận bất thường, khuyến nghị và câu hỏi bằng các kỹ thuật review như dựa trên checklist hay dựa trên kịch bản.)<br>4. Phân tích và thảo luận các bất thường – (Trao đổi và phân tích (D): phân tích, thảo luận từng bất thường, xác định trạng thái, người chịu trách nhiệm và hành động cần làm, đưa ra quyết định review, thường trong một cuộc họp; có thể bao gồm quyết định cần review lại hay không.)<br>Do đó:<br>a) Sai<br>b) Sai<br>c) Sai<br>d) Đúng. Ghép đúng là: 1C, 2B, 3A, 4D"
      },
      tip: "Thứ tự 5 hoạt động review: Planning → Review initiation → Individual review → Communication and analysis → Fixing and reporting. Nhớ thứ tự là loại được ngay phần lớn phương án sai."
    },
    {
      id: "B-18", num: "18", ch: 3, lo: "FL-3.2.3", k: "K1", pick: 1,
      q: { en: "Given the following roles in reviews:<ol><li>Scribe</li><li>Review leader</li><li>Facilitator</li><li>Manager</li></ol>And the following responsibilities in reviews:<ol type=\"A\"><li>Ensures the effective running of review meetings and the setting up a safe review environment</li><li>Records review information, such as decisions and new anomalies found during the review meeting</li><li>Decides what is to be reviewed and provides resources, such as staff and time for the review</li><li>Takes overall responsibility for the review such as organizing when and where the review will take place</li></ol>Which of the following BEST matches the roles and responsibilities?",
           vi: "Cho các vai trò sau trong review:<ol><li>Thư ký (scribe)</li><li>Trưởng nhóm review (review leader)</li><li>Người điều phối (facilitator)</li><li>Quản lý (manager)</li></ol>Và các trách nhiệm sau trong review:<ol type=\"A\"><li>Đảm bảo các cuộc họp review diễn ra hiệu quả và tạo môi trường review an toàn</li><li>Ghi lại thông tin review, như các quyết định và bất thường mới phát hiện trong cuộc họp review</li><li>Quyết định những gì cần review và cung cấp nguồn lực như nhân sự và thời gian cho review</li><li>Chịu trách nhiệm tổng thể về review, như tổ chức thời gian và địa điểm review</li></ol>Phương án nào sau đây ghép ĐÚNG NHẤT vai trò với trách nhiệm?" },
      figure: null,
      options: [
        { key: "a", en: "1A, 2B, 3D, 4C", vi: "1A, 2B, 3D, 4C" },
        { key: "b", en: "1A, 2C, 3B, 4D", vi: "1A, 2C, 3B, 4D" },
        { key: "c", en: "1B, 2D, 3A, 4C", vi: "1B, 2D, 3A, 4C" },
        { key: "d", en: "1B, 2D, 3C, 4A", vi: "1B, 2D, 3C, 4A" }
      ],
      answer: ["c"],
      explain: {
        en: "Considering each of the listed roles:<br>1. Scribe (or Recorder) – responsible for gathering feedback from reviewers and documenting review information, such as decisions made, and any new anomalies identified during the review meeting. (Records review information, such as decisions and new anomalies found during the review meeting – B)<br>2. Review Leader – responsible for overseeing the review process, such as selecting the review team members, scheduling review meetings, and ensuring that the review is completed successfully. (Takes overall responsibility for the review such as organizing when and where the review will take place – D)<br>3. Facilitator (or Moderator) – responsible for ensuring that the review meetings run effectively, including managing time, mediating discussions, and creating a safe environment where everyone can voice their opinions freely. (Ensures the effective running of review meetings and the setting up of a safe review environment – A)<br>4. Manager – responsible for deciding what needs to be reviewed and allocating resources, such as staff and time, for the review. (Decides what is to be reviewed and provides resources, such as staff and time for the review – C)<br>Thus:<br>a) Is not correct<br>b) Is not correct<br>c) Is correct. The correct match is: 1B, 2D, 3A, 4C<br>d) Is not correct",
        vi: "Xét từng vai trò:<br>1. Thư ký (scribe/recorder) – thu thập phản hồi từ người review và ghi lại thông tin review như quyết định đã đưa ra và các bất thường mới phát hiện trong cuộc họp. (B)<br>2. Trưởng nhóm review – giám sát quá trình review, như chọn thành viên, lên lịch họp review và đảm bảo review hoàn thành thành công. (Chịu trách nhiệm tổng thể, tổ chức thời gian và địa điểm – D)<br>3. Người điều phối (facilitator/moderator) – đảm bảo các cuộc họp review diễn ra hiệu quả: quản lý thời gian, hòa giải thảo luận, tạo môi trường an toàn để mọi người tự do phát biểu. (A)<br>4. Quản lý – quyết định cần review gì và phân bổ nguồn lực như nhân sự, thời gian cho review. (C)<br>Do đó:<br>a) Sai<br>b) Sai<br>c) Đúng. Ghép đúng là: 1B, 2D, 3A, 4C<br>d) Sai"
      },
      tip: "Dễ nhầm nhất là review leader và facilitator: leader lo “tổ chức” review tổng thể, facilitator lo “cuộc họp” chạy trơn tru. Manager quyết định review cái gì và cấp nguồn lực."
    },
    {
      id: "B-19", num: "19", ch: 4, lo: "FL-4.1.1", k: "K2", pick: 1,
      q: { en: "Which of the following statements BEST describes the difference between decision table testing and branch testing?",
           vi: "Phát biểu nào sau đây mô tả ĐÚNG NHẤT sự khác biệt giữa kiểm thử bảng quyết định (decision table testing) và kiểm thử nhánh (branch testing)?" },
      figure: null,
      options: [
        { key: "a", en: "In decision table testing, the test cases are derived from the decision statements in the code. In branch testing, the test cases are derived from knowledge of the control flow of the test object.",
                    vi: "Trong kiểm thử bảng quyết định, test case được suy ra từ các câu lệnh quyết định trong code. Trong kiểm thử nhánh, test case được suy ra từ hiểu biết về luồng điều khiển của đối tượng kiểm thử." },
        { key: "b", en: "In decision table testing, the test cases are derived from the specification that describes the business logic. In branch testing the test cases are based on anticipation of potential defects in the source code.",
                    vi: "Trong kiểm thử bảng quyết định, test case được suy ra từ đặc tả mô tả logic nghiệp vụ. Trong kiểm thử nhánh, test case dựa trên việc dự đoán các defect tiềm ẩn trong mã nguồn." },
        { key: "c", en: "In decision table testing, the test cases are derived from knowledge of the control flow of the test object. In branch testing, test cases are derived from the specification that describes the business logic.",
                    vi: "Trong kiểm thử bảng quyết định, test case được suy ra từ hiểu biết về luồng điều khiển của đối tượng kiểm thử. Trong kiểm thử nhánh, test case được suy ra từ đặc tả mô tả logic nghiệp vụ." },
        { key: "d", en: "In decision table testing, the test cases are independent of how the software is implemented. In branch testing, test cases can be created only after the design or implementation of the code.",
                    vi: "Trong kiểm thử bảng quyết định, test case độc lập với cách phần mềm được hiện thực. Trong kiểm thử nhánh, test case chỉ có thể được tạo sau khi đã thiết kế hoặc hiện thực code." }
      ],
      answer: ["d"],
      explain: {
        en: "a) Is not correct. Decision table testing is a black-box test technique, not a white-box test technique – the test cases are not based on the decisions in the source code. In branch testing, the test cases are derived from knowledge of the control flow of the test object.<br>b) Is not correct. Anticipation of potential defects is used in error guessing (an experience-based test technique), not in branch testing (a white-box test technique). In decision table testing, the test cases are derived from the specification that describes the business logic.<br>c) Is not correct. If a test case is based on the knowledge of the control flow of the test object, it is a white-box test technique. Decision table testing is typically based on an analysis of business logic, so it is a black-box test technique. In branch testing, test cases are not derived from the specification – this would make it a black-box test technique. Branch testing is a white-box test technique, where test cases are derived based on the source code structure.<br>d) Is correct. Decision table testing is a black-box test technique, so it is based on an analysis of the specified behavior of the test object without reference to its internal structure. Therefore, the test cases are independent of how the software is implemented. Branch testing is a white-box test technique, so test cases are based on an analysis of the test object's internal structure and processing. As the test cases are dependent on how the software is designed and coded, they can only be created after the design or implementation of the test object.",
        vi: "a) Sai. Kiểm thử bảng quyết định là kỹ thuật hộp đen (black-box), không phải hộp trắng (white-box) – test case không dựa trên các quyết định trong mã nguồn. Trong kiểm thử nhánh, test case được suy ra từ hiểu biết về luồng điều khiển của đối tượng kiểm thử.<br>b) Sai. Dự đoán defect tiềm ẩn là cách của phỏng đoán lỗi (error guessing – kỹ thuật dựa trên kinh nghiệm), không phải kiểm thử nhánh (kỹ thuật hộp trắng). Trong kiểm thử bảng quyết định, test case được suy ra từ đặc tả mô tả logic nghiệp vụ.<br>c) Sai. Test case dựa trên hiểu biết về luồng điều khiển là kỹ thuật hộp trắng. Kiểm thử bảng quyết định thường dựa trên phân tích logic nghiệp vụ nên là kỹ thuật hộp đen. Trong kiểm thử nhánh, test case không suy ra từ đặc tả – nếu vậy nó sẽ là kỹ thuật hộp đen. Kiểm thử nhánh là kỹ thuật hộp trắng, test case dựa trên cấu trúc mã nguồn.<br>d) Đúng. Kiểm thử bảng quyết định là kỹ thuật hộp đen, dựa trên phân tích hành vi được đặc tả mà không tham chiếu cấu trúc bên trong, nên test case độc lập với cách hiện thực phần mềm. Kiểm thử nhánh là kỹ thuật hộp trắng, dựa trên phân tích cấu trúc và xử lý bên trong; vì phụ thuộc vào cách thiết kế và viết code nên test case chỉ có thể tạo sau khi đã thiết kế hoặc hiện thực đối tượng kiểm thử."
      },
      tip: "Hộp đen dựa vào đặc tả nên có thể viết test trước khi có code; hộp trắng dựa vào cấu trúc code nên phải chờ thiết kế/code. Đây là hệ quả thực tế quan trọng khi lập kế hoạch."
    },
    {
      id: "B-20", num: "20", ch: 4, lo: "FL-4.2.1", k: "K3", pick: 1,
      q: { en: "Customers of the TestWash car wash chain have cards with a record of the number of washes they have bought so far. The initial value is 0. After entering the car wash, the system increases the number on the card by one. This value represents the number of the current wash. Based on this number the system decides what discount the customer is entitled to.<br><br>For every tenth wash the system gives a 10% discount, and for every twentieth wash, the system gives a further 40% discount (i.e., a 50% discount in total).<br><br>Which of the following sets of input data (understood as the numbers of the current wash) achieves the highest equivalence partition coverage?",
           vi: "Khách hàng của chuỗi rửa xe TestWash có thẻ ghi số lần rửa xe đã mua. Giá trị ban đầu là 0. Khi xe vào trạm rửa, hệ thống tăng số trên thẻ thêm một. Giá trị này là số thứ tự của lần rửa hiện tại. Dựa trên số này, hệ thống quyết định mức giảm giá khách hàng được hưởng.<br><br>Cứ mỗi lần rửa thứ mười, hệ thống giảm 10%, và mỗi lần rửa thứ hai mươi, hệ thống giảm thêm 40% (tức tổng cộng giảm 50%).<br><br>Tập dữ liệu đầu vào nào sau đây (hiểu là số thứ tự của lần rửa hiện tại) đạt độ bao phủ phân vùng tương đương (equivalence partition coverage) cao nhất?" },
      figure: null,
      options: [
        { key: "a", en: "19, 20, 30", vi: "19, 20, 30" },
        { key: "b", en: "11, 12, 20", vi: "11, 12, 20" },
        { key: "c", en: "1, 10, 50", vi: "1, 10, 50" },
        { key: "d", en: "10, 29, 30, 31", vi: "10, 29, 30, 31" }
      ],
      answer: ["a"],
      explain: {
        en: "a) Is correct. 19 covers the “no discount” partition, 20 covers the “50% discount” partition, and 30 covers the “10% discount” partition. These three values cover all three of the valid equivalence partitions.<br>b) Is not correct. 11 and 12 cover the “no discount” partition, while 20 covers the “50% discount” partition, so covering two of the three valid equivalence partitions.<br>c) Is not correct. 1 covers the “no discount” partition, while 10 and 50 cover the “10% discount” partition. The “50% discount” partition is not covered, so overall two of the three valid equivalence partitions are covered.<br>d) Is not correct. 29 and 31 cover the “no discount” partition, while 10 and 30 cover the “10% discount” partition. The “50% discount” partition is not covered, so overall two of the three valid equivalence partitions are covered.",
        vi: "a) Đúng. 19 thuộc phân vùng “không giảm giá”, 20 thuộc phân vùng “giảm 50%”, 30 thuộc phân vùng “giảm 10%”. Ba giá trị này bao phủ cả ba phân vùng tương đương hợp lệ.<br>b) Sai. 11 và 12 thuộc phân vùng “không giảm giá”, 20 thuộc “giảm 50%”, nên chỉ bao phủ hai trong ba phân vùng hợp lệ.<br>c) Sai. 1 thuộc “không giảm giá”, 10 và 50 thuộc “giảm 10%”. Phân vùng “giảm 50%” không được bao phủ, nên chỉ đạt hai trong ba phân vùng.<br>d) Sai. 29 và 31 thuộc “không giảm giá”, 10 và 30 thuộc “giảm 10%”. Phân vùng “giảm 50%” không được bao phủ, nên chỉ đạt hai trong ba phân vùng."
      },
      tip: "Bẫy: 50 là bội của 10 nhưng không phải bội của 20, nên chỉ giảm 10%. Phân vùng ở đây không phải là khoảng liên tục mà là tập “bội của 20”, “bội của 10 nhưng không của 20”, “còn lại”."
    },
    {
      id: "B-21", num: "21", ch: 4, lo: "FL-4.2.2", k: "K3", pick: 1,
      q: { en: "You are testing a form that verifies the correctness of the length of the password given as input. The form accepts a password with the correct length and rejects a password that is too short or too long. The password length is correct if it has between 6 and 12 characters inclusive. Otherwise, it is considered incorrect.<br><br>At first, the form is empty (password length = 0). You apply boundary value analysis to the “password length” variable.<br><br>Your set of test cases achieves 100% 2-value boundary value coverage. The team decided that due to the high risk of this component, test cases should be added to ensure 100% 3-value boundary value coverage.<br><br>Which additional password lengths should be tested to achieve this?",
           vi: "Bạn đang kiểm thử một biểu mẫu kiểm tra độ dài mật khẩu được nhập vào. Biểu mẫu chấp nhận mật khẩu có độ dài đúng và từ chối mật khẩu quá ngắn hoặc quá dài. Độ dài đúng là từ 6 đến 12 ký tự (bao gồm cả hai đầu). Ngoài ra đều được coi là không đúng.<br><br>Ban đầu biểu mẫu trống (độ dài mật khẩu = 0). Bạn áp dụng phân tích giá trị biên cho biến “độ dài mật khẩu”.<br><br>Bộ test case của bạn đạt 100% độ bao phủ giá trị biên 2 giá trị (2-value BVA). Do thành phần này có rủi ro cao, nhóm quyết định bổ sung test case để đạt 100% độ bao phủ giá trị biên 3 giá trị (3-value BVA).<br><br>Cần kiểm thử thêm những độ dài mật khẩu nào để đạt được điều này?" },
      figure: null,
      options: [
        { key: "a", en: "4, 5, 13, 14", vi: "4, 5, 13, 14" },
        { key: "b", en: "7, 11", vi: "7, 11" },
        { key: "c", en: "1, 5, 13", vi: "1, 5, 13" },
        { key: "d", en: "1, 4, 7, 11, 14", vi: "1, 4, 7, 11, 14" }
      ],
      answer: ["d"],
      explain: {
        en: "The domain for the password length has three equivalence partitions:<br>• passwords too short {0, 1, ..., 4, 5}<br>• passwords OK {6, 7, ..., 11, 12}<br>• passwords too long {13, 14, ...}<br>To achieve full coverage for 3-value BVA we need to test the following values: 0, 1, 4, 5, 6, 7, 11, 12, 13, 14.<br>Since 2-value BVA is already covered, this means that we have already tested the passwords of length: 0, 5, 6, 12 and 13.<br>This means that the additional lengths that need to be covered to move from 2-value to 3-value are: 1, 4, 7, 11 and 14.<br>Thus:<br>a) Is not correct<br>b) Is not correct<br>c) Is not correct<br>d) Is correct",
        vi: "Miền giá trị độ dài mật khẩu có ba phân vùng tương đương:<br>• quá ngắn {0, 1, ..., 4, 5}<br>• hợp lệ {6, 7, ..., 11, 12}<br>• quá dài {13, 14, ...}<br>Để đạt bao phủ đầy đủ 3-value BVA cần kiểm thử các giá trị: 0, 1, 4, 5, 6, 7, 11, 12, 13, 14.<br>Vì 2-value BVA đã được bao phủ, các độ dài đã kiểm thử là: 0, 5, 6, 12 và 13.<br>Vậy các độ dài cần bổ sung để chuyển từ 2-value sang 3-value là: 1, 4, 7, 11 và 14.<br>Do đó:<br>a) Sai<br>b) Sai<br>c) Sai<br>d) Đúng"
      },
      tip: "Đừng quên biên dưới 0 của miền (form trống): 0 là một giá trị biên nên 3-value cần thêm 1. Với 3-value BVA, mỗi biên kéo theo cả hai láng giềng của nó."
    },
    {
      id: "B-22", num: "22", ch: 4, lo: "FL-4.2.3", k: "K3", pick: 1,
      q: { en: "The following decision table contains the rules for determining the risk of atherosclerosis.<br><br>You designed the test cases with the following input data:<br>TC1: Cholesterol = 125 mg/dl, Blood pressure = 141 mm Hg<br>TC2: Cholesterol = 200 mg/dl, Blood pressure = 201 mm Hg<br>TC3: Cholesterol = 124 mg/dl, Blood pressure = 201 mm Hg<br>TC4: Cholesterol = 109 mg/dl, Blood pressure = 200 mm Hg<br>TC5: Cholesterol = 201 mg/dl, Blood pressure = 140 mm Hg<br><br>What is the decision table coverage achieved by these test cases?",
           vi: "Bảng quyết định sau chứa các quy tắc xác định nguy cơ xơ vữa động mạch.<br><br>Bạn đã thiết kế các test case với dữ liệu đầu vào sau:<br>TC1: Cholesterol = 125 mg/dl, Huyết áp = 141 mm Hg<br>TC2: Cholesterol = 200 mg/dl, Huyết áp = 201 mm Hg<br>TC3: Cholesterol = 124 mg/dl, Huyết áp = 201 mm Hg<br>TC4: Cholesterol = 109 mg/dl, Huyết áp = 200 mm Hg<br>TC5: Cholesterol = 201 mg/dl, Huyết áp = 140 mm Hg<br><br>Các test case này đạt độ bao phủ bảng quyết định (decision table coverage) bao nhiêu?" },
      figure: {
        en: "<table><tr><th></th><th>Rule 1</th><th>Rule 2</th><th>Rule 3</th><th>Rule 4</th><th>Rule 5</th></tr><tr><th colspan=\"6\">Conditions</th></tr><tr><td>Cholesterol (mg/dl)</td><td>&le; 124</td><td>&le; 124</td><td>125 – 200</td><td>125 – 200</td><td>&ge; 201</td></tr><tr><td>Blood pressure (mm Hg)</td><td>&le; 140</td><td>&gt; 140</td><td>&le; 140</td><td>&gt; 140</td><td>–</td></tr><tr><th colspan=\"6\">Action</th></tr><tr><td>Risk level</td><td>very low</td><td>low</td><td>medium</td><td>high</td><td>very high</td></tr></table>",
        vi: "<table><tr><th></th><th>Quy tắc 1</th><th>Quy tắc 2</th><th>Quy tắc 3</th><th>Quy tắc 4</th><th>Quy tắc 5</th></tr><tr><th colspan=\"6\">Điều kiện</th></tr><tr><td>Cholesterol (mg/dl)</td><td>&le; 124</td><td>&le; 124</td><td>125 – 200</td><td>125 – 200</td><td>&ge; 201</td></tr><tr><td>Huyết áp (mm Hg)</td><td>&le; 140</td><td>&gt; 140</td><td>&le; 140</td><td>&gt; 140</td><td>–</td></tr><tr><th colspan=\"6\">Hành động</th></tr><tr><td>Mức nguy cơ</td><td>rất thấp</td><td>thấp</td><td>trung bình</td><td>cao</td><td>rất cao</td></tr></table>"
      },
      options: [
        { key: "a", en: "40%", vi: "40%" },
        { key: "b", en: "60%", vi: "60%" },
        { key: "c", en: "80%", vi: "80%" },
        { key: "d", en: "100%", vi: "100%" }
      ],
      answer: ["b"],
      explain: {
        en: "There are five columns in the decision table. Each test case covers one of them.<br>TC1 and TC2 both cover Rule 4<br>TC3 and TC4 both cover Rule 2<br>TC5 covers Rule 5<br>So, these five test cases cover three out of five columns, achieving a coverage of (3/5)*100% = 60%. Therefore, option b) is the CORRECT option.<br>Thus:<br>a) Is not correct<br>b) Is correct<br>c) Is not correct<br>d) Is not correct",
        vi: "Bảng quyết định có năm cột. Mỗi test case bao phủ một cột.<br>TC1 và TC2 cùng bao phủ Quy tắc 4<br>TC3 và TC4 cùng bao phủ Quy tắc 2<br>TC5 bao phủ Quy tắc 5<br>Vậy năm test case này bao phủ ba trên năm cột, đạt (3/5)*100% = 60%. Do đó phương án b) là ĐÚNG.<br>Do đó:<br>a) Sai<br>b) Đúng<br>c) Sai<br>d) Sai"
      },
      tip: "Coverage tính theo số cột (rule) khả thi được chạm tới, không phải số test case. Hãy map từng TC vào cột rồi đếm cột khác nhau — test trùng cột không tăng coverage."
    },
    {
      id: "B-23", num: "23", ch: 4, lo: "FL-4.2.4", k: "K3", pick: 1,
      q: { en: "A storage system can store up to three elements and is modeled by the following state transition diagram. The variable N represents the number of currently stored elements.<br><br>Which of the following test cases, represented as sequences of events, achieves the highest level of valid transitions coverage?",
           vi: "Một hệ thống lưu trữ có thể chứa tối đa ba phần tử và được mô hình hóa bằng sơ đồ chuyển trạng thái (state transition diagram) dưới đây. Biến N biểu thị số phần tử đang được lưu.<br><br>Test case nào sau đây, biểu diễn dưới dạng chuỗi sự kiện, đạt mức bao phủ các chuyển trạng thái hợp lệ (valid transitions coverage) cao nhất?" },
      figure: {
        en: "<pre>States: START, NOT FULL, FULL  (initial state: START)\n\nSTART    --Add / N := 1-------------------&gt; NOT FULL\nNOT FULL --Add [N &lt; 2] / N := N + 1-------&gt; NOT FULL\nNOT FULL --Remove [N &gt; 0] / N := N – 1----&gt; NOT FULL\nNOT FULL --Add [N = 2] / N := N + 1-------&gt; FULL\nFULL     --Remove / N := N – 1------------&gt; NOT FULL</pre>",
        vi: "<pre>Trạng thái: START, NOT FULL, FULL  (trạng thái đầu: START)\n\nSTART    --Add / N := 1-------------------&gt; NOT FULL\nNOT FULL --Add [N &lt; 2] / N := N + 1-------&gt; NOT FULL\nNOT FULL --Remove [N &gt; 0] / N := N – 1----&gt; NOT FULL\nNOT FULL --Add [N = 2] / N := N + 1-------&gt; FULL\nFULL     --Remove / N := N – 1------------&gt; NOT FULL</pre>"
      },
      options: [
        { key: "a", en: "Add, Remove, Add, Add, Add", vi: "Add, Remove, Add, Add, Add" },
        { key: "b", en: "Add, Add, Add, Add, Remove, Remove", vi: "Add, Add, Add, Add, Remove, Remove" },
        { key: "c", en: "Add, Add, Add, Remove, Remove", vi: "Add, Add, Add, Remove, Remove" },
        { key: "d", en: "Add, Add, Add, Remove, Add", vi: "Add, Add, Add, Remove, Add" }
      ],
      answer: ["c"],
      explain: {
        en: "Let us refer to the transitions as E1, ..., E5: E1 = START → NOT FULL (Add), E2 = NOT FULL → NOT FULL (Add [N &lt; 2]), E3 = NOT FULL → NOT FULL (Remove [N &gt; 0]), E4 = NOT FULL → FULL (Add [N = 2]), E5 = FULL → NOT FULL (Remove). The variable N denotes the number of elements currently stored. Each “Add” event increases it by 1, and each “Remove” event decreases it by 1. Notice, that when the “Add” event occurs while being in the NOT FULL state, the state changes to FULL only if N=2. If N&lt;2, the system stays in the NOT FULL state. If N=0, no “Remove” action is possible. Similarly, if N=3, no “Add” action is possible.<br>Test a) can be written as E1, E3, E3, E2, E4 (so covers 4 out of 5 valid transitions, achieving 80% valid transitions coverage). [Editor's note: tracing N, the sequence is actually E1, E3, E2, E2, E4 – the result, 4 of 5 transitions (80%), is the same.]<br>Test b) is infeasible, because after the first three “Add” actions the system is in the FULL state and there is no valid transition going from FULL triggered by the “Add” event. After the first three transitions only 60% of valid transitions coverage is achieved.<br>Test c) can be written as E1, E2, E4, E5, E3 (so covers 5 out of 5 valid transitions, achieving 100% valid transitions coverage).<br>Test d) can be written as E1, E2, E4, E5, E4 (so covers 4 out of 5 valid transitions, achieving 80% valid transitions coverage).<br>Thus:<br>a) Is not correct<br>b) Is not correct<br>c) Is correct<br>d) Is not correct",
        vi: "Gọi các chuyển trạng thái là E1, ..., E5: E1 = START → NOT FULL (Add), E2 = NOT FULL → NOT FULL (Add [N &lt; 2]), E3 = NOT FULL → NOT FULL (Remove [N &gt; 0]), E4 = NOT FULL → FULL (Add [N = 2]), E5 = FULL → NOT FULL (Remove). Biến N là số phần tử đang lưu. Mỗi sự kiện “Add” tăng N thêm 1, mỗi sự kiện “Remove” giảm N đi 1. Lưu ý: khi “Add” xảy ra ở trạng thái NOT FULL, hệ thống chỉ chuyển sang FULL nếu N=2; nếu N&lt;2 thì vẫn ở NOT FULL. Nếu N=0 thì không thể “Remove”; tương tự nếu N=3 thì không thể “Add”.<br>Test a) có thể viết là E1, E3, E3, E2, E4 (bao phủ 4/5 chuyển trạng thái hợp lệ, đạt 80%). [Ghi chú biên tập: lần theo giá trị N, chuỗi thực tế là E1, E3, E2, E2, E4 – kết quả vẫn là 4/5 chuyển trạng thái (80%).]<br>Test b) không khả thi, vì sau ba lần “Add” đầu tiên hệ thống ở trạng thái FULL và không có chuyển trạng thái hợp lệ nào từ FULL với sự kiện “Add”. Sau ba chuyển trạng thái đầu chỉ đạt 60%.<br>Test c) có thể viết là E1, E2, E4, E5, E3 (bao phủ 5/5, đạt 100%).<br>Test d) có thể viết là E1, E2, E4, E5, E4 (bao phủ 4/5, đạt 80%).<br>Do đó:<br>a) Sai<br>b) Sai<br>c) Đúng<br>d) Sai"
      },
      tip: "Với sơ đồ có guard condition, luôn lần theo giá trị biến (ở đây N) từng bước; cùng một sự kiện có thể kích hoạt các chuyển trạng thái khác nhau. Gạch tên từng transition đã đi qua để đếm coverage."
    },
    {
      id: "B-24", num: "24", ch: 4, lo: "FL-4.3.1", k: "K2", pick: 1,
      q: { en: "You run two test cases, T1 and T2, on the same code. Test T1 achieved 40% statement coverage and test T2 achieved 65% statement coverage.<br><br>Which of the following sentences must be necessarily true?",
           vi: "Bạn chạy hai test case T1 và T2 trên cùng một đoạn code. T1 đạt 40% độ bao phủ câu lệnh (statement coverage) và T2 đạt 65%.<br><br>Câu nào sau đây chắc chắn phải đúng?" },
      figure: null,
      options: [
        { key: "a", en: "The test suite composed of tests T1 and T2 achieves 105% statement coverage", vi: "Bộ test gồm T1 và T2 đạt 105% độ bao phủ câu lệnh" },
        { key: "b", en: "There exists at least one statement that must have been executed by both T1 and T2", vi: "Tồn tại ít nhất một câu lệnh đã được thực thi bởi cả T1 và T2" },
        { key: "c", en: "At least 5% of the statements in the code that was tested are non-executable", vi: "Ít nhất 5% số câu lệnh trong đoạn code được kiểm thử là không thể thực thi" },
        { key: "d", en: "The test suite composed of tests T1 and T2 achieves full branch coverage", vi: "Bộ test gồm T1 và T2 đạt bao phủ nhánh (branch coverage) đầy đủ" }
      ],
      answer: ["b"],
      explain: {
        en: "a) Is not correct. Coverage is always defined as the percentage of the covered elements. Therefore, it cannot exceed 100%.<br>b) Is correct. If the statements executed by T1 and T2 were disjoint, the coverage of the test suite {T1, T2} would be 105%, which is impossible (see answer a). Therefore, at least 5% of executable statements must have been executed by both T1 and T2.<br>c) Is not correct. Statement coverage does not tell us anything about the number of non-executable statements in the code.<br>d) Is not correct. Even if a test suite achieves full statement coverage, this does not imply achieving full branch coverage.",
        vi: "a) Sai. Độ bao phủ luôn được định nghĩa là tỷ lệ phần trăm các phần tử được bao phủ, nên không thể vượt quá 100%.<br>b) Đúng. Nếu tập câu lệnh do T1 và T2 thực thi rời nhau thì bộ test {T1, T2} sẽ đạt 105%, điều không thể (xem a). Vì vậy ít nhất 5% số câu lệnh thực thi được đã được cả T1 và T2 chạy qua.<br>c) Sai. Độ bao phủ câu lệnh không cho biết gì về số câu lệnh không thể thực thi trong code.<br>d) Sai. Ngay cả khi bộ test đạt bao phủ câu lệnh đầy đủ, điều đó cũng không đảm bảo bao phủ nhánh đầy đủ."
      },
      tip: "Nguyên lý chuồng bồ câu: 40% + 65% &gt; 100% nên chắc chắn có phần giao. Nhớ thêm: 100% branch coverage kéo theo 100% statement coverage, nhưng chiều ngược lại thì không."
    },
    {
      id: "B-25", num: "25", ch: 4, lo: "FL-4.3.2", k: "K2", pick: 1,
      q: { en: "Let the branch coverage metric be defined as BCov = (X / Y) * 100%.<br><br>What do X and Y represent in this formula?",
           vi: "Cho chỉ số bao phủ nhánh được định nghĩa là BCov = (X / Y) * 100%.<br><br>X và Y trong công thức này biểu thị gì?" },
      figure: null,
      options: [
        { key: "a", en: "X = number of decision outcomes exercised by the test cases<br>Y = total number of decision outcomes in the code",
                    vi: "X = số kết quả quyết định (decision outcome) được các test case thực thi<br>Y = tổng số kết quả quyết định trong code" },
        { key: "b", en: "X = number of conditional branches exercised by the test cases<br>Y = total number of branches in the code",
                    vi: "X = số nhánh có điều kiện được các test case thực thi<br>Y = tổng số nhánh trong code" },
        { key: "c", en: "X = number of branches exercised by the test cases<br>Y = total number of branches in the code",
                    vi: "X = số nhánh được các test case thực thi<br>Y = tổng số nhánh trong code" },
        { key: "d", en: "X = number of conditional branches exercised by the test cases<br>Y = total number of decision outcomes in the code",
                    vi: "X = số nhánh có điều kiện được các test case thực thi<br>Y = tổng số kết quả quyết định trong code" }
      ],
      answer: ["c"],
      explain: {
        en: "Branch testing is a white-box test technique in which the coverage items are branches. A branch is a transfer of control between two nodes in the control flow graph, which shows the possible sequences in which source code statements are executed in the test object. Each transfer of control can be either unconditional (i.e., straight-line code) or conditional (i.e., a decision outcome). Coverage is measured as the number of branches exercised by the test cases divided by the total number of branches, and is expressed as a percentage.<br>Thus:<br>a) Is not correct. A decision outcome is a conditional branch. For branch testing, X counts not only conditional, but also unconditional branches.<br>b) Is not correct. Branch coverage counts not only conditional, but also unconditional branches.<br>c) Is correct. Branch coverage is measured as the number of branches exercised by the test cases divided by the total number of branches, and is expressed as a percentage.<br>d) Is not correct. Both X and Y count only conditional branches and do not take into account the unconditional branches.",
        vi: "Kiểm thử nhánh là kỹ thuật hộp trắng trong đó các phần tử bao phủ (coverage item) là các nhánh. Một nhánh là sự chuyển điều khiển giữa hai nút trong đồ thị luồng điều khiển (control flow graph) – đồ thị thể hiện các trình tự có thể có mà câu lệnh mã nguồn được thực thi. Mỗi lần chuyển điều khiển có thể là không điều kiện (code tuần tự) hoặc có điều kiện (một kết quả quyết định). Độ bao phủ được đo bằng số nhánh được test case thực thi chia cho tổng số nhánh, biểu diễn dưới dạng phần trăm.<br>Do đó:<br>a) Sai. Kết quả quyết định là một nhánh có điều kiện. Với kiểm thử nhánh, X đếm cả nhánh có điều kiện lẫn không điều kiện.<br>b) Sai. Bao phủ nhánh đếm cả nhánh có điều kiện lẫn không điều kiện.<br>c) Đúng. Bao phủ nhánh = số nhánh được test case thực thi chia cho tổng số nhánh, tính theo phần trăm.<br>d) Sai. Cả X và Y chỉ đếm nhánh có điều kiện, bỏ qua các nhánh không điều kiện."
      },
      tip: "Syllabus v4 định nghĩa branch gồm cả nhánh không điều kiện, khác với “decision coverage” cũ. Câu hỏi công thức luôn yêu cầu tử số và mẫu số cùng loại phần tử."
    },
    {
      id: "B-26", num: "26", ch: 4, lo: "FL-4.4.2", k: "K2", pick: 2,
      q: { en: "Which TWO of the following statements provide the BEST rationale for using exploratory testing?",
           vi: "HAI phát biểu nào sau đây là lý do XÁC ĐÁNG NHẤT để sử dụng kiểm thử khám phá (exploratory testing)?" },
      figure: null,
      options: [
        { key: "a", en: "Testers have not been allocated enough time for test design and test execution", vi: "Tester không được phân bổ đủ thời gian cho thiết kế và thực thi kiểm thử" },
        { key: "b", en: "The existing test strategy requires that testers use formal, black-box test techniques", vi: "Chiến lược kiểm thử hiện tại yêu cầu tester sử dụng các kỹ thuật kiểm thử hộp đen hình thức" },
        { key: "c", en: "The specification is written in a formal language that can be processed by a tool", vi: "Đặc tả được viết bằng ngôn ngữ hình thức mà công cụ có thể xử lý được" },
        { key: "d", en: "Testers are the members of an agile team and have good programming skills", vi: "Tester là thành viên của một đội Agile và có kỹ năng lập trình tốt" },
        { key: "e", en: "Testers are experienced in the business domain and have good analytical skills", vi: "Tester có kinh nghiệm về nghiệp vụ và có kỹ năng phân tích tốt" }
      ],
      answer: ["a", "e"],
      explain: {
        en: "Exploratory testing is useful when there are few or inadequate specifications or there is significant time pressure on the testing. Exploratory testing is also useful to complement other more formal test techniques. Exploratory testing will be more effective if the tester is experienced, has domain knowledge and has a high degree of essential skills, like analytical skills, curiosity and creativeness.<br>Thus:<br>a) Is correct. Exploratory testing is useful when there are few or inadequate specifications or there is significant time pressure on the testing.<br>b) Is not correct. Exploratory testing is not a black-box test technique.<br>c) Is not correct. Exploratory testing is useful when the specifications are poorly written.<br>d) Is not correct. Programming skills have nothing to do with exploratory testing in principle.<br>e) Is correct. Exploratory testing will be more effective if the tester is experienced, has domain knowledge and has a high degree of essential skills, like analytical skills, curiosity and creativeness.",
        vi: "Kiểm thử khám phá hữu ích khi đặc tả ít hoặc không đầy đủ, hoặc khi kiểm thử chịu áp lực thời gian lớn. Nó cũng hữu ích để bổ sung cho các kỹ thuật kiểm thử hình thức hơn. Kiểm thử khám phá hiệu quả hơn nếu tester có kinh nghiệm, có kiến thức nghiệp vụ và có các kỹ năng thiết yếu như phân tích, tò mò và sáng tạo.<br>Do đó:<br>a) Đúng. Kiểm thử khám phá hữu ích khi đặc tả ít/không đầy đủ hoặc áp lực thời gian lớn.<br>b) Sai. Kiểm thử khám phá không phải kỹ thuật kiểm thử hộp đen.<br>c) Sai. Kiểm thử khám phá hữu ích khi đặc tả được viết kém (không phải khi đặc tả hình thức, xử lý được bằng công cụ).<br>d) Sai. Về nguyên tắc, kỹ năng lập trình không liên quan đến kiểm thử khám phá.<br>e) Đúng. Kiểm thử khám phá hiệu quả hơn nếu tester có kinh nghiệm, kiến thức nghiệp vụ và kỹ năng phân tích, tò mò, sáng tạo."
      },
      tip: "Exploratory phát huy tác dụng khi spec yếu, thời gian gấp và tester giỏi nghiệp vụ. Trên dự án nên dùng session-based với test charter để có thể báo cáo và lặp lại được."
    },
    {
      id: "B-27", num: "27", ch: 4, lo: "FL-4.4.3", k: "K2", pick: 1,
      q: { en: "Which of the following BEST fits as an element of the checklist used in checklist-based testing?",
           vi: "Mục nào sau đây PHÙ HỢP NHẤT làm một phần tử của checklist dùng trong kiểm thử dựa trên checklist (checklist-based testing)?" },
      figure: null,
      options: [
        { key: "a", en: "“The developer made an error when implementing the code”", vi: "“Lập trình viên đã mắc lỗi khi viết code”" },
        { key: "b", en: "“The achieved statement coverage exceeds 85%”", vi: "“Độ bao phủ câu lệnh đạt được vượt quá 85%”" },
        { key: "c", en: "“The program works correctly regarding functional and non-functional requirements”", vi: "“Chương trình hoạt động đúng với các yêu cầu chức năng và phi chức năng”" },
        { key: "d", en: "“The error messages are written in language that the user can understand”", vi: "“Thông báo lỗi được viết bằng ngôn ngữ mà người dùng có thể hiểu”" }
      ],
      answer: ["d"],
      explain: {
        en: "a) Is not correct. Checklists should contain test conditions to be verified. This is an example of an error, not a test condition; even if the tester was able to deduce some potential test conditions from the examples of errors, this error description is too general.<br>b) Is not correct. Checklists should not contain items that are better suited as exit criteria. This is an example of an exit criterion.<br>c) Is not correct. Checklists should not contain items that are too general. This is a very general item, which practically describes a test objective.<br>d) Is correct. This is an example of a test condition that can be checked by a human.",
        vi: "a) Sai. Checklist nên chứa các test condition cần kiểm chứng. Đây là ví dụ về một lỗi (error), không phải test condition; ngay cả khi tester suy ra được vài test condition từ ví dụ lỗi, mô tả này vẫn quá chung chung.<br>b) Sai. Checklist không nên chứa các mục phù hợp hơn với vai trò tiêu chí kết thúc. Đây là một ví dụ về exit criterion.<br>c) Sai. Checklist không nên chứa các mục quá chung chung. Mục này rất chung, thực chất mô tả một mục tiêu kiểm thử.<br>d) Đúng. Đây là ví dụ về một test condition mà con người có thể kiểm tra."
      },
      tip: "Một mục checklist tốt phải cụ thể, kiểm tra được và tốt nhất là ở dạng câu hỏi/khẳng định có thể trả lời Có/Không. Mục quá chung (“chạy đúng”) hay là chỉ số (coverage) đều không phù hợp."
    },
    {
      id: "B-28", num: "28", ch: 4, lo: "FL-4.5.2", k: "K2", pick: 1,
      q: { en: "Consider the following acceptance criteria for a user story written from the perspective of an online store owner.<br><br><i>Given that the user is logged in and on the homepage,<br>When the user clicks on the “Add Item” button,<br>Then the “Create Item” form should appear,<br>And the user should be able to input a name and price for the new item.</i><br><br>In what format is this acceptance criteria written?",
           vi: "Xét các tiêu chí chấp nhận sau cho một user story được viết từ góc nhìn của chủ cửa hàng trực tuyến.<br><br><i>Given that the user is logged in and on the homepage,<br>When the user clicks on the “Add Item” button,<br>Then the “Create Item” form should appear,<br>And the user should be able to input a name and price for the new item.</i><br>(Giả sử người dùng đã đăng nhập và đang ở trang chủ, Khi người dùng bấm nút “Add Item”, Thì biểu mẫu “Create Item” phải xuất hiện, Và người dùng phải nhập được tên và giá cho mặt hàng mới.)<br><br>Tiêu chí chấp nhận này được viết theo định dạng nào?" },
      figure: null,
      options: [
        { key: "a", en: "Rule-oriented", vi: "Hướng quy tắc (rule-oriented)" },
        { key: "b", en: "Scenario-oriented", vi: "Hướng kịch bản (scenario-oriented)" },
        { key: "c", en: "Product-oriented", vi: "Hướng sản phẩm (product-oriented)" },
        { key: "d", en: "Process-oriented", vi: "Hướng quy trình (process-oriented)" }
      ],
      answer: ["b"],
      explain: {
        en: "a) Is not correct. The rule-oriented format includes formats like bullet point verification lists or tabulated forms of input-output mappings, explicitly showing the rules to be followed. Given/When/Then is a scenario-oriented format because it describes a scenario to be verified.<br>b) Is correct. This is a Given/When/Then format, which is scenario-oriented.<br>c) Is not correct. There is no “product-oriented” format of acceptance criteria.<br>d) Is not correct. There is no “process-oriented” format of acceptance criteria.",
        vi: "a) Sai. Định dạng hướng quy tắc gồm danh sách kiểm tra dạng gạch đầu dòng hoặc bảng ánh xạ đầu vào – đầu ra, thể hiện rõ các quy tắc cần tuân theo. Given/When/Then là định dạng hướng kịch bản vì nó mô tả một kịch bản cần kiểm chứng.<br>b) Đúng. Đây là định dạng Given/When/Then, thuộc loại hướng kịch bản.<br>c) Sai. Không có định dạng tiêu chí chấp nhận nào gọi là “hướng sản phẩm”.<br>d) Sai. Không có định dạng tiêu chí chấp nhận nào gọi là “hướng quy trình”."
      },
      tip: "Hai định dạng acceptance criteria trong syllabus: scenario-oriented (Given/When/Then, dùng nhiều trong BDD) và rule-oriented (checklist, bảng input-output). Given/When/Then có thể chuyển gần như trực tiếp thành test tự động."
    },
    {
      id: "B-29", num: "29", ch: 4, lo: "FL-4.5.3", k: "K3", pick: 1,
      q: { en: "Your team analyzes the following user story in order to define the acceptance criteria:<br><br><i>As a registered customer, I want to be able to view my previous orders on the company's website, so that I can keep track of my purchases.</i><br><br>Which of the following test cases will NOT be relevant for this user story?",
           vi: "Đội của bạn phân tích user story sau để xác định tiêu chí chấp nhận:<br><br><i>Là một khách hàng đã đăng ký, tôi muốn xem được các đơn hàng trước đây của mình trên website của công ty, để tôi có thể theo dõi các lần mua hàng.</i><br><br>Test case nào sau đây sẽ KHÔNG liên quan đến user story này?" },
      figure: null,
      options: [
        { key: "a", en: "Input: the customer logs into their account on the website and clicks the “see order history” button<br>Expected result: the system shows a list of all the customer's previous orders, including the date, order number, and total cost",
                    vi: "Đầu vào: khách hàng đăng nhập tài khoản trên website và bấm nút “see order history”<br>Kết quả mong đợi: hệ thống hiển thị danh sách tất cả đơn hàng trước đây của khách hàng, gồm ngày, số đơn hàng và tổng tiền" },
        { key: "b", en: "Input: the customer clicks on an order from the order list<br>Expected result: the system displays the individual items purchased, along with their prices and quantities",
                    vi: "Đầu vào: khách hàng bấm vào một đơn hàng trong danh sách đơn hàng<br>Kết quả mong đợi: hệ thống hiển thị từng mặt hàng đã mua cùng giá và số lượng" },
        { key: "c", en: "Input: the customer clicks “Sort ascending” button on the order history screen<br>Expected result: the system shows the order history sorted by order number in ascending order",
                    vi: "Đầu vào: khách hàng bấm nút “Sort ascending” trên màn hình lịch sử đơn hàng<br>Kết quả mong đợi: hệ thống hiển thị lịch sử đơn hàng sắp xếp tăng dần theo số đơn hàng" },
        { key: "d", en: "Input: an unregistered customer registers as a new customer with a valid e-mail address that does not already exist in the customer database<br>Expected result: the system accepts the registration and creates the account",
                    vi: "Đầu vào: một khách hàng chưa đăng ký đăng ký làm khách hàng mới với địa chỉ e-mail hợp lệ chưa tồn tại trong cơ sở dữ liệu khách hàng<br>Kết quả mong đợi: hệ thống chấp nhận đăng ký và tạo tài khoản" }
      ],
      answer: ["d"],
      explain: {
        en: "a) Is not correct. The test case is related to viewing previous orders in the order history.<br>b) Is not correct. The test case is related to viewing previous orders.<br>c) Is not correct. The test case is related to viewing previous orders in the order history.<br>d) Is correct. The test case is related to the registration process, which is not discussed in the user story. The user story is about viewing previous orders.",
        vi: "a) Sai. Test case này liên quan đến việc xem các đơn hàng trước trong lịch sử đơn hàng.<br>b) Sai. Test case này liên quan đến việc xem các đơn hàng trước.<br>c) Sai. Test case này liên quan đến việc xem các đơn hàng trước trong lịch sử đơn hàng.<br>d) Đúng. Test case này liên quan đến quy trình đăng ký, vốn không được đề cập trong user story. User story nói về việc xem các đơn hàng trước đây."
      },
      tip: "Trong ATDD, test phải bám sát phạm vi user story. “Registered customer” chỉ là tiền điều kiện, không phải chức năng cần kiểm thử — việc đăng ký thuộc một story khác."
    },
    {
      id: "B-30", num: "30", ch: 5, lo: "FL-5.1.3", k: "K2", pick: 1,
      q: { en: "Your team follows the process that uses the DevOps delivery pipeline. The first three steps of this process are:<br>(1) Code development<br>(2) Submit code into a version control system and merge it into the “test” branch<br>(3) Perform component testing for the submitted code<br><br>Which of the following is BEST suited to be the entry criterion for step (2) of this pipeline?",
           vi: "Đội của bạn làm theo quy trình sử dụng pipeline bàn giao DevOps. Ba bước đầu tiên của quy trình là:<br>(1) Phát triển code<br>(2) Đưa code vào hệ thống quản lý phiên bản và merge vào nhánh “test”<br>(3) Thực hiện kiểm thử thành phần cho code đã đưa lên<br><br>Điều nào sau đây PHÙ HỢP NHẤT làm tiêu chí đầu vào (entry criterion) cho bước (2) của pipeline này?" },
      figure: null,
      options: [
        { key: "a", en: "Static analysis returns no high severity warnings for the submitted code", vi: "Phân tích tĩnh không trả về cảnh báo mức độ nghiêm trọng cao nào cho code được đưa lên" },
        { key: "b", en: "System version control reports no conflicts when merging code into the “test” branch", vi: "Hệ thống quản lý phiên bản không báo xung đột khi merge code vào nhánh “test”" },
        { key: "c", en: "Component tests are compiled and ready to be executed", vi: "Các kiểm thử thành phần đã được biên dịch và sẵn sàng thực thi" },
        { key: "d", en: "Statement coverage is at least 80%", vi: "Độ bao phủ câu lệnh đạt ít nhất 80%" }
      ],
      answer: ["a"],
      explain: {
        en: "a) Is correct. This is something that can (and should) be checked before the code is submitted to version control.<br>b) Is not correct. This is something that can be checked after step (2) is performed, because merge conflict reporting can be done after the code is submitted and merged.<br>c) Is not correct. This fits better as the entry criterion for step (3).<br>d) Is not correct. This fits better as the exit criterion for step (3).",
        vi: "a) Đúng. Đây là điều có thể (và nên) được kiểm tra trước khi code được đưa vào hệ thống quản lý phiên bản.<br>b) Sai. Điều này chỉ kiểm tra được sau khi thực hiện bước (2), vì báo cáo xung đột merge chỉ có sau khi code được đưa lên và merge.<br>c) Sai. Điều này phù hợp hơn làm tiêu chí đầu vào cho bước (3).<br>d) Sai. Điều này phù hợp hơn làm tiêu chí kết thúc cho bước (3)."
      },
      tip: "Entry criterion phải kiểm tra được TRƯỚC khi bước đó bắt đầu. Trên thực tế, static analysis (lint, SonarQube) thường được đặt làm pre-commit hook hoặc quality gate trước khi merge."
    },
    {
      id: "B-31", num: "31", ch: 5, lo: "FL-5.1.4", k: "K3", pick: 1,
      q: { en: "You want to estimate the test effort for the new project using estimation based on ratios. You calculate the test-to-development effort ratio using averaged data for both development effort and test effort from four historical projects similar to the new one. The table shows this historical data.<br><br>The estimated development effort for the new project is $800,000. What is your estimate of the test effort in this project?",
           vi: "Bạn muốn ước lượng công sức kiểm thử cho dự án mới bằng phương pháp ước lượng dựa trên tỷ lệ (estimation based on ratios). Bạn tính tỷ lệ công sức kiểm thử trên công sức phát triển dựa trên số liệu trung bình của cả công sức phát triển và kiểm thử từ bốn dự án lịch sử tương tự dự án mới. Bảng dưới đây là dữ liệu lịch sử đó.<br><br>Công sức phát triển ước lượng cho dự án mới là $800,000. Ước lượng của bạn về công sức kiểm thử cho dự án này là bao nhiêu?" },
      figure: {
        en: "<table><tr><th>Project</th><th>Development effort ($)</th><th>Test effort ($)</th></tr><tr><td>P1</td><td>800,000</td><td>40,000</td></tr><tr><td>P2</td><td>1,200,000</td><td>130,000</td></tr><tr><td>P3</td><td>600,000</td><td>70,000</td></tr><tr><td>P4</td><td>1,000,000</td><td>120,000</td></tr></table>",
        vi: "<table><tr><th>Dự án</th><th>Công sức phát triển ($)</th><th>Công sức kiểm thử ($)</th></tr><tr><td>P1</td><td>800,000</td><td>40,000</td></tr><tr><td>P2</td><td>1,200,000</td><td>130,000</td></tr><tr><td>P3</td><td>600,000</td><td>70,000</td></tr><tr><td>P4</td><td>1,000,000</td><td>120,000</td></tr></table>"
      },
      options: [
        { key: "a", en: "$40,000", vi: "$40,000" },
        { key: "b", en: "$80,000", vi: "$80,000" },
        { key: "c", en: "$81,250", vi: "$81,250" },
        { key: "d", en: "$82,500", vi: "$82,500" }
      ],
      answer: ["b"],
      explain: {
        en: "The average development effort is $900,000 and the average test effort is $90,000 (calculated from the four projects).<br>The average test-to-development effort ratio is 1:10 ($90,000 : $900,000), which means that historically, on average, the test effort is 10% of the development effort.<br>So if the development effort is estimated to be $800,000, the estimated test effort is estimated as: 10% * $800,000 = 0.1 * $800,000 = $80,000.<br>Thus:<br>a) Is not correct<br>b) Is correct<br>c) Is not correct<br>d) Is not correct",
        vi: "Công sức phát triển trung bình là $900,000 và công sức kiểm thử trung bình là $90,000 (tính từ bốn dự án).<br>Tỷ lệ trung bình kiểm thử : phát triển là 1:10 ($90,000 : $900,000), nghĩa là trong lịch sử, công sức kiểm thử trung bình bằng 10% công sức phát triển.<br>Vậy nếu công sức phát triển ước lượng là $800,000 thì công sức kiểm thử ước lượng là: 10% * $800,000 = 0.1 * $800,000 = $80,000.<br>Do đó:<br>a) Sai<br>b) Đúng<br>c) Sai<br>d) Sai"
      },
      tip: "Bẫy tính toán: đề yêu cầu tỷ lệ của các giá trị TRUNG BÌNH (tổng test / tổng dev), không phải trung bình của các tỷ lệ từng dự án (sẽ ra $81,250 – phương án c)."
    },
    {
      id: "B-32", num: "32", ch: 5, lo: "FL-5.1.5", k: "K3", pick: 1,
      q: { en: "You are testing a web application that allows users to SEARCH for products, VIEW product details, ADD products to a shopping cart, and place an ORDER.<br><br>You have prepared the following seven test cases, all of which you want to execute. The tests should be executed in the best order, based on test priority.<br><br>You also identified the following logical dependencies between test cases:<br>• SEARCH functionality must be tested before VIEW functionality can be tested.<br>• VIEW functionality must be tested before ADD functionality.<br>• ADD functionality must be tested before ORDER functionality.<br><br>Which test case should be executed as the fourth one?",
           vi: "Bạn đang kiểm thử một ứng dụng web cho phép người dùng TÌM KIẾM (SEARCH) sản phẩm, XEM (VIEW) chi tiết sản phẩm, THÊM (ADD) sản phẩm vào giỏ hàng và ĐẶT HÀNG (ORDER).<br><br>Bạn đã chuẩn bị bảy test case dưới đây và muốn thực thi tất cả. Các test cần được thực thi theo thứ tự tốt nhất, dựa trên độ ưu tiên kiểm thử.<br><br>Bạn cũng xác định các phụ thuộc logic sau giữa các test case:<br>• Chức năng SEARCH phải được kiểm thử trước khi có thể kiểm thử VIEW.<br>• Chức năng VIEW phải được kiểm thử trước ADD.<br>• Chức năng ADD phải được kiểm thử trước ORDER.<br><br>Test case nào nên được thực thi ở vị trí thứ tư?" },
      figure: {
        en: "<table><tr><th>Test</th><th></th><th>Priority (1 = higher priority)</th></tr><tr><td>TC1</td><td>SEARCH for product A</td><td>4</td></tr><tr><td>TC2</td><td>SEARCH for product B</td><td>4</td></tr><tr><td>TC3</td><td>VIEW product A details</td><td>3</td></tr><tr><td>TC4</td><td>VIEW product B details</td><td>2</td></tr><tr><td>TC5</td><td>ADD product A to a shopping cart</td><td>3</td></tr><tr><td>TC6</td><td>ADD product B to a shopping cart</td><td>1</td></tr><tr><td>TC7</td><td>place an ORDER</td><td>5</td></tr></table>",
        vi: "<table><tr><th>Test</th><th></th><th>Độ ưu tiên (1 = ưu tiên cao hơn)</th></tr><tr><td>TC1</td><td>SEARCH (tìm kiếm) sản phẩm A</td><td>4</td></tr><tr><td>TC2</td><td>SEARCH (tìm kiếm) sản phẩm B</td><td>4</td></tr><tr><td>TC3</td><td>VIEW (xem) chi tiết sản phẩm A</td><td>3</td></tr><tr><td>TC4</td><td>VIEW (xem) chi tiết sản phẩm B</td><td>2</td></tr><tr><td>TC5</td><td>ADD (thêm) sản phẩm A vào giỏ hàng</td><td>3</td></tr><tr><td>TC6</td><td>ADD (thêm) sản phẩm B vào giỏ hàng</td><td>1</td></tr><tr><td>TC7</td><td>ORDER (đặt hàng)</td><td>5</td></tr></table>"
      },
      options: [
        { key: "a", en: "TC3", vi: "TC3" },
        { key: "b", en: "TC1", vi: "TC1" },
        { key: "c", en: "TC7", vi: "TC7" },
        { key: "d", en: "TC2", vi: "TC2" }
      ],
      answer: ["b"],
      explain: {
        en: "The logical dependencies mean that for each product you have to run SEARCH → VIEW → ADD before running ORDER. You can add more products (using the same flow), before you run ORDER.<br>Based on this, TC1 or TC2 must be executed first, otherwise no progress can be made.<br>The first priority should be given to VIEW and ADD product B, as its test cases (TC6, TC4) are assigned with higher priority.<br>So, the first 3 tests to execute are TC2 → TC4 → TC6.<br>Now we need to consider whether to run TC7 and then the entire flow for product A or run the TCs for product A first. If TC7 has lower priority than the other tests, they should be tested first.<br>Therefore, the entire flow should be: TC2 → TC4 → TC6 → TC1 → TC3 → TC5 → TC7<br>a) Is not correct. TC1 must be executed before TC3.<br>b) Is correct.<br>c) Is not correct. As shown above, TC7 is the last to be executed.<br>d) Is not correct. Product B must be executed before product A.",
        vi: "Các phụ thuộc logic nghĩa là với mỗi sản phẩm phải chạy SEARCH → VIEW → ADD trước khi chạy ORDER. Có thể thêm nhiều sản phẩm (theo cùng luồng) trước khi chạy ORDER.<br>Do đó TC1 hoặc TC2 phải chạy đầu tiên, nếu không thì không thể tiến hành tiếp.<br>Ưu tiên trước hết dành cho VIEW và ADD sản phẩm B, vì các test case của nó (TC6, TC4) có độ ưu tiên cao hơn.<br>Vậy 3 test đầu tiên là TC2 → TC4 → TC6.<br>Tiếp theo cần cân nhắc chạy TC7 rồi đến toàn bộ luồng của sản phẩm A, hay chạy các TC của sản phẩm A trước. Vì TC7 có độ ưu tiên thấp hơn các test khác nên các test kia được chạy trước.<br>Vậy toàn bộ trình tự là: TC2 → TC4 → TC6 → TC1 → TC3 → TC5 → TC7<br>a) Sai. TC1 phải chạy trước TC3.<br>b) Đúng.<br>c) Sai. Như trên, TC7 được chạy cuối cùng.<br>d) Sai. Sản phẩm B phải được thực hiện trước sản phẩm A."
      },
      tip: "Khi sắp lịch thực thi: phụ thuộc logic là ràng buộc cứng, ưu tiên là tiêu chí mềm. Hãy chọn test “mở khóa” được chuỗi có ưu tiên cao nhất trước, dù bản thân test đó ưu tiên thấp (TC2)."
    },
    {
      id: "B-33", num: "33", ch: 5, lo: "FL-5.1.7", k: "K2", pick: 1,
      q: { en: "According to the testing quadrants model, which of the following falls into quadrant Q1 (“technology facing” and “support the team”)?",
           vi: "Theo mô hình góc phần tư kiểm thử (testing quadrants), loại kiểm thử nào sau đây thuộc góc phần tư Q1 (“hướng công nghệ” – technology facing và “hỗ trợ đội” – support the team)?" },
      figure: null,
      options: [
        { key: "a", en: "Usability testing", vi: "Kiểm thử tính khả dụng (usability testing)" },
        { key: "b", en: "Functional testing", vi: "Kiểm thử chức năng (functional testing)" },
        { key: "c", en: "User acceptance testing", vi: "Kiểm thử chấp nhận người dùng (user acceptance testing)" },
        { key: "d", en: "Component integration testing", vi: "Kiểm thử tích hợp thành phần (component integration testing)" }
      ],
      answer: ["d"],
      explain: {
        en: "a) Is not correct. Usability testing is business facing testing that critiques the product (Q3).<br>b) Is not correct. Functional testing is business facing testing (Q2).<br>c) Is not correct. User acceptance testing is business facing testing that critiques the product (Q3).<br>d) Is correct. Component integration testing is technology facing testing that supports the team (guides the development) (Q1).",
        vi: "a) Sai. Kiểm thử tính khả dụng là kiểm thử hướng nghiệp vụ, đánh giá sản phẩm (Q3).<br>b) Sai. Kiểm thử chức năng là kiểm thử hướng nghiệp vụ (Q2).<br>c) Sai. Kiểm thử chấp nhận người dùng là kiểm thử hướng nghiệp vụ, đánh giá sản phẩm (Q3).<br>d) Đúng. Kiểm thử tích hợp thành phần là kiểm thử hướng công nghệ, hỗ trợ đội (định hướng phát triển) (Q1)."
      },
      tip: "Nhớ nhanh: Q1 = component & component integration test (tự động); Q2 = functional, story test, prototype; Q3 = exploratory, usability, UAT (thủ công); Q4 = smoke và các test phi chức năng (thường tự động)."
    },
    {
      id: "B-34", num: "34", ch: 5, lo: "FL-5.2.4", k: "K2", pick: 1,
      q: { en: "Given the following risks:<ol><li>Ineffective loop implementation causes long system responses</li><li>Consumers change their preferences</li><li>Flooding of the server room</li><li>Patients above a certain age receive inaccurate reports</li></ol>And the following mitigation activities:<ol type=\"A\"><li>Risk acceptance</li><li>Testing for performance efficiency</li><li>Using boundary value analysis as the test technique</li><li>Risk transfer</li></ol>Which of the following BEST matches the risks with the mitigation activities?",
           vi: "Cho các rủi ro sau:<ol><li>Vòng lặp được hiện thực kém hiệu quả gây ra thời gian phản hồi hệ thống dài</li><li>Người tiêu dùng thay đổi sở thích</li><li>Phòng máy chủ bị ngập nước</li><li>Bệnh nhân trên một độ tuổi nhất định nhận được báo cáo không chính xác</li></ol>Và các hoạt động giảm thiểu sau:<ol type=\"A\"><li>Chấp nhận rủi ro (risk acceptance)</li><li>Kiểm thử hiệu năng (performance efficiency)</li><li>Sử dụng phân tích giá trị biên làm kỹ thuật kiểm thử</li><li>Chuyển giao rủi ro (risk transfer)</li></ol>Phương án nào sau đây ghép ĐÚNG NHẤT rủi ro với hoạt động giảm thiểu?" },
      figure: null,
      options: [
        { key: "a", en: "1C, 2D, 3A, 4B", vi: "1C, 2D, 3A, 4B" },
        { key: "b", en: "1B, 2D, 3A, 4C", vi: "1B, 2D, 3A, 4C" },
        { key: "c", en: "1B, 2A, 3D, 4C", vi: "1B, 2A, 3D, 4C" },
        { key: "d", en: "1C, 2A, 3D, 4B", vi: "1C, 2A, 3D, 4B" }
      ],
      answer: ["c"],
      explain: {
        en: "Considering each of the listed risks and their mitigations:<br>1. Long system responses (1) can be tested in performance testing (B)<br>2. Changes in consumers' preferences (2) are usually out of our control, so usually we accept this risk (A)<br>3. Flooding of the server room (3) can cause significant loss, so we should transfer the risk, e.g., by buying an insurance policy (D)<br>4. That patients above a certain age receive inaccurate reports (4) suggests a potential boundary problem, which can be effectively detected with test techniques like BVA (C)<br>Thus:<br>a) Is not correct<br>b) Is not correct<br>c) Is correct. The correct combinations of risk and mitigation are: 1B, 2A, 3D and 4C<br>d) Is not correct",
        vi: "Xét từng rủi ro và biện pháp giảm thiểu:<br>1. Thời gian phản hồi dài (1) có thể được kiểm tra bằng kiểm thử hiệu năng (B)<br>2. Thay đổi sở thích của người tiêu dùng (2) thường nằm ngoài tầm kiểm soát, nên thường chấp nhận rủi ro này (A)<br>3. Ngập phòng máy chủ (3) có thể gây tổn thất lớn, nên cần chuyển giao rủi ro, ví dụ mua bảo hiểm (D)<br>4. Bệnh nhân trên một độ tuổi nhận báo cáo sai (4) gợi ý một vấn đề về biên, có thể phát hiện hiệu quả bằng kỹ thuật như BVA (C)<br>Do đó:<br>a) Sai<br>b) Sai<br>c) Đúng. Ghép đúng là: 1B, 2A, 3D và 4C<br>d) Sai"
      },
      tip: "Các phản ứng với rủi ro: giảm thiểu bằng kiểm thử, chấp nhận, chuyển giao (bảo hiểm, hợp đồng), kế hoạch dự phòng. Cụm “trên một độ tuổi nhất định” là tín hiệu rõ của lỗi biên."
    },
    {
      id: "B-35", num: "35", ch: 5, lo: "FL-5.3.1", k: "K1", pick: 1,
      q: { en: "Which of the following is a product quality metric?", vi: "Chỉ số nào sau đây là chỉ số chất lượng sản phẩm (product quality metric)?" },
      figure: null,
      options: [
        { key: "a", en: "Mean time to failure", vi: "Thời gian trung bình đến khi xảy ra failure (mean time to failure)" },
        { key: "b", en: "Number of defects found", vi: "Số defect được tìm thấy" },
        { key: "c", en: "Requirements coverage", vi: "Độ bao phủ yêu cầu (requirements coverage)" },
        { key: "d", en: "Defect detection percentage", vi: "Tỷ lệ phát hiện defect (defect detection percentage)" }
      ],
      answer: ["a"],
      explain: {
        en: "a) Is correct. Product quality metrics measure quality characteristics. Mean time to failure measures maturity, so it is a product quality metric.<br>b) Is not correct. This is an example of a defect metric, not a product quality metric.<br>c) Is not correct. This is an example of a coverage metric, not a product quality metric.<br>d) Is not correct. This is an example of a defect metric, not a product quality metric.",
        vi: "a) Đúng. Chỉ số chất lượng sản phẩm đo các đặc tính chất lượng. Thời gian trung bình đến failure đo độ trưởng thành (maturity), nên là chỉ số chất lượng sản phẩm.<br>b) Sai. Đây là ví dụ về chỉ số defect, không phải chỉ số chất lượng sản phẩm.<br>c) Sai. Đây là ví dụ về chỉ số bao phủ, không phải chỉ số chất lượng sản phẩm.<br>d) Sai. Đây là ví dụ về chỉ số defect, không phải chỉ số chất lượng sản phẩm."
      },
      tip: "Syllabus chia metric thành: tiến độ dự án, tiến độ kiểm thử, chất lượng sản phẩm, defect, rủi ro, coverage, chi phí. Chất lượng sản phẩm = đo đặc tính của sản phẩm (availability, MTTF, response time…), không phải đo hoạt động kiểm thử."
    },
    {
      id: "B-36", num: "36", ch: 5, lo: "FL-5.3.3", k: "K2", pick: 1,
      q: { en: "You are a member of a test team located in North America, developing a product for a client located in Europe. The team is agile and follows the DevOps approach and uses a continuous integration/continuous delivery pipeline.<br><br>Which of the following is the LEAST effective way to communicate test progress to the customer?",
           vi: "Bạn là thành viên một đội kiểm thử ở Bắc Mỹ, đang phát triển sản phẩm cho một khách hàng ở châu Âu. Đội làm Agile, theo cách tiếp cận DevOps và sử dụng pipeline tích hợp liên tục/bàn giao liên tục (CI/CD).<br><br>Cách nào sau đây KÉM HIỆU QUẢ NHẤT để truyền đạt tiến độ kiểm thử cho khách hàng?" },
      figure: null,
      options: [
        { key: "a", en: "Face-to-face", vi: "Gặp mặt trực tiếp" },
        { key: "b", en: "Dashboards", vi: "Dashboard" },
        { key: "c", en: "Email", vi: "Email" },
        { key: "d", en: "Video conferencing", vi: "Họp trực tuyến qua video" }
      ],
      answer: ["a"],
      explain: {
        en: "a) Is correct. The client is in a different location and time zone, so it may be difficult to communicate face-to-face.<br>b) Is not correct. Dashboards are usually available to any user at any time, so the difference in time zones will not be as much of a hindrance to communication as verbal, face-to-face communication.<br>c) Is not correct. Although the time difference between Europe and America is several hours, and this may cause some inconvenience, it's certainly not as great as with communicating face-to-face.<br>d) Is not correct. Video conferencing tools are a convenient means of communication. Although communication between Europe and America during working hours usually requires one party to connect in the very early or very late hours, this is not as much of an inconvenience as verbal, face-to-face communication.",
        vi: "a) Đúng. Khách hàng ở địa điểm và múi giờ khác, nên gặp mặt trực tiếp có thể rất khó khăn.<br>b) Sai. Dashboard thường luôn sẵn có cho mọi người dùng vào bất kỳ lúc nào, nên chênh lệch múi giờ không cản trở nhiều như giao tiếp trực tiếp bằng lời.<br>c) Sai. Dù chênh lệch giờ giữa châu Âu và châu Mỹ là vài tiếng và có thể gây bất tiện, mức bất tiện chắc chắn không lớn bằng gặp mặt trực tiếp.<br>d) Sai. Họp video là phương tiện giao tiếp tiện lợi. Dù giao tiếp giữa châu Âu và châu Mỹ trong giờ làm việc thường buộc một bên phải kết nối rất sớm hoặc rất muộn, điều này vẫn không bất tiện bằng gặp mặt trực tiếp."
      },
      tip: "Chọn kênh báo cáo theo bối cảnh: khoảng cách địa lý, múi giờ, mức độ khẩn cấp. Với đội phân tán dùng CI/CD, dashboard cập nhật tự động là kênh hiệu quả nhất."
    },
    {
      id: "B-37", num: "37", ch: 5, lo: "FL-5.4.1", k: "K2", pick: 1,
      q: { en: "Which of the following BEST describes an example of how configuration management (CM) supports testing?",
           vi: "Điều nào sau đây mô tả ĐÚNG NHẤT một ví dụ về cách quản lý cấu hình (configuration management – CM) hỗ trợ kiểm thử?" },
      figure: null,
      options: [
        { key: "a", en: "Having the version number of the environment, the CM tool can retrieve the version numbers of libraries, stubs and drivers used in that environment",
                    vi: "Khi có số phiên bản của môi trường, công cụ CM có thể truy xuất số phiên bản của các thư viện, stub và driver được dùng trong môi trường đó" },
        { key: "b", en: "Having a record of the values of the inputs, the CM tool can execute the test cases for these configurations and calculate the coverage",
                    vi: "Khi có bản ghi các giá trị đầu vào, công cụ CM có thể thực thi test case cho các cấu hình này và tính độ bao phủ" },
        { key: "c", en: "Having data about the date of purchase of a software license, the CM tool automatically generates information about the fact that the product license is coming to an end",
                    vi: "Khi có dữ liệu về ngày mua giấy phép phần mềm, công cụ CM tự động thông báo rằng giấy phép sản phẩm sắp hết hạn" },
        { key: "d", en: "Having the version number of the test case, the CM tool can automatically generate test data for this test case",
                    vi: "Khi có số phiên bản của test case, công cụ CM có thể tự động tạo dữ liệu kiểm thử cho test case đó" }
      ],
      answer: ["a"],
      explain: {
        en: "a) Is correct. For a complex configuration item (e.g., a test environment), configuration management (CM) records the items it consists of, their relationships, and versions.<br>b) Is not correct. CM tools do not execute test cases and do not calculate coverage.<br>c) Is not correct. A CM tool is not a licensed management tool.<br>d) Is not correct. CM tools do not generate test data.",
        vi: "a) Đúng. Với một phần tử cấu hình phức tạp (ví dụ một môi trường kiểm thử), quản lý cấu hình ghi lại các thành phần cấu thành, quan hệ giữa chúng và phiên bản của chúng.<br>b) Sai. Công cụ CM không thực thi test case và không tính độ bao phủ.<br>c) Sai. Công cụ CM không phải công cụ quản lý giấy phép.<br>d) Sai. Công cụ CM không tạo dữ liệu kiểm thử."
      },
      tip: "Giá trị thực tế của CM với tester: tái tạo được chính xác môi trường đã xảy ra failure (đúng build, đúng thư viện, đúng stub). Thiếu nó, bug “không tái hiện được” sẽ rất nhiều."
    },
    {
      id: "B-38", num: "38", ch: 5, lo: "FL-5.5.1", k: "K3", pick: 1,
      q: { en: "You are testing a sort function that gets a set of numbers as input and returns the same set of numbers sorted in ascending order. The log from the test execution looks as follows.<br><br><pre>Environment configuration: sort function build 2.002.2182, test case set: TCS-3, # of TCs: 5\nTest run ID: 736\nStart 12:43:21.003\n12:43:21.003 Execution of TC1. Input: 3.              Output: 3.          Result: passed\n12:43:21.003 Execution of TC2. Input: 3 11 6 5.        Output: 3 5 6 11.   Result: passed\n12:43:21.004 Execution of TC3. Input: 8 7 3 7 1.       Output: 1 3 7 8.    Result: failed\n12:43:21.005 Execution of TC4. Input: -2 -2 -2 -3 -3.  Output: -3 -2.      Result: failed\n12:43:21.005 Execution of TC5. Input: 0 -2 0 3 4 4.    Output: -2 0 3 4.   Result: failed\nEnd 12:43:21.005\nTotal time of test cycle: 0:00:00.002</pre>Which of the following provides the BEST description of the failure that can be used in a defect report?",
           vi: "Bạn đang kiểm thử một hàm sắp xếp nhận vào một tập số và trả về chính tập số đó được sắp xếp tăng dần. Log thực thi kiểm thử như sau.<br><br><pre>Environment configuration: sort function build 2.002.2182, test case set: TCS-3, # of TCs: 5\nTest run ID: 736\nStart 12:43:21.003\n12:43:21.003 Execution of TC1. Input: 3.              Output: 3.          Result: passed\n12:43:21.003 Execution of TC2. Input: 3 11 6 5.        Output: 3 5 6 11.   Result: passed\n12:43:21.004 Execution of TC3. Input: 8 7 3 7 1.       Output: 1 3 7 8.    Result: failed\n12:43:21.005 Execution of TC4. Input: -2 -2 -2 -3 -3.  Output: -3 -2.      Result: failed\n12:43:21.005 Execution of TC5. Input: 0 -2 0 3 4 4.    Output: -2 0 3 4.   Result: failed\nEnd 12:43:21.005\nTotal time of test cycle: 0:00:00.002</pre>Phương án nào sau đây mô tả failure TỐT NHẤT để dùng trong báo cáo defect (defect report)?" },
      figure: null,
      options: [
        { key: "a", en: "The system fails to sort several sets of numbers. Reference: TC3, TC4, TC5.", vi: "Hệ thống không sắp xếp được một số tập số. Tham chiếu: TC3, TC4, TC5." },
        { key: "b", en: "The system seems to disregard duplicates while sorting. Reference: TC3, TC4, TC5.", vi: "Hệ thống dường như bỏ qua các phần tử trùng lặp khi sắp xếp. Tham chiếu: TC3, TC4, TC5." },
        { key: "c", en: "The system fails to sort negative numbers. Reference: TC4, TC5.", vi: "Hệ thống không sắp xếp được số âm. Tham chiếu: TC4, TC5." },
        { key: "d", en: "TC3, TC4 and TC5 have defects (duplicate input data) and should be corrected.", vi: "TC3, TC4 và TC5 có defect (dữ liệu đầu vào trùng lặp) và cần được sửa." }
      ],
      answer: ["b"],
      explain: {
        en: "a) Is not correct. While the sentence is true, it does not provide much value for the developer.<br>b) Is correct. From the test results it seems that the system ignores duplicates and sorts the list disregarding the repetitions. This is probably the cause of failures in TC3, TC4, TC5. Such information may help the developer to find the defect and fix it more efficiently.<br>c) Is not correct. The system does not fail in sorting negative numbers. The problem is rather in disregarding duplicates.<br>d) Is not correct. The test cases TC3, TC4 and TC5 fail, but we aren't aware that the test cases have any defects.",
        vi: "a) Sai. Câu này đúng nhưng không mang lại nhiều giá trị cho lập trình viên.<br>b) Đúng. Từ kết quả kiểm thử, có vẻ hệ thống bỏ qua các phần tử trùng lặp và sắp xếp mà không tính các lần lặp lại. Đây có lẽ là nguyên nhân gây failure ở TC3, TC4, TC5. Thông tin này giúp lập trình viên tìm và sửa defect hiệu quả hơn.<br>c) Sai. Hệ thống không thất bại khi sắp xếp số âm; vấn đề nằm ở việc bỏ qua phần tử trùng lặp.<br>d) Sai. Các test case TC3, TC4 và TC5 fail, nhưng không có cơ sở nào cho thấy bản thân các test case có defect."
      },
      tip: "Defect report tốt phải chỉ ra mẫu chung (pattern) của failure, không chỉ liệt kê test fail. Hãy so sánh test pass và fail để tìm điểm khác biệt — ở đây chỉ các test có giá trị trùng mới fail."
    },
    {
      id: "B-39", num: "39", ch: 6, lo: "FL-6.1.1", k: "K2", pick: 1,
      q: { en: "Given the following descriptions:<ol><li>Support workflow tracking</li><li>Facilitate communication</li><li>Virtual machines</li><li>Support reviews</li></ol>And the following test tool categories:<ol type=\"A\"><li>Static testing tools</li><li>Tools supporting scalability and deployment standardization</li><li>DevOps tools</li><li>Collaboration tools</li></ol>Which of the following BEST matches the descriptions and categories?",
           vi: "Cho các mô tả sau:<ol><li>Hỗ trợ theo dõi luồng công việc (workflow tracking)</li><li>Tạo điều kiện giao tiếp</li><li>Máy ảo (virtual machine)</li><li>Hỗ trợ review</li></ol>Và các nhóm công cụ kiểm thử sau:<ol type=\"A\"><li>Công cụ kiểm thử tĩnh</li><li>Công cụ hỗ trợ khả năng mở rộng và chuẩn hóa triển khai</li><li>Công cụ DevOps</li><li>Công cụ cộng tác</li></ol>Phương án nào sau đây ghép ĐÚNG NHẤT mô tả với nhóm công cụ?" },
      figure: null,
      options: [
        { key: "a", en: "1A, 2B, 3C, 4D", vi: "1A, 2B, 3C, 4D" },
        { key: "b", en: "1B, 2D, 3C, 4A", vi: "1B, 2D, 3C, 4A" },
        { key: "c", en: "1C, 2D, 3B, 4A", vi: "1C, 2D, 3B, 4A" },
        { key: "d", en: "1D, 2C, 3A, 4B", vi: "1D, 2C, 3A, 4B" }
      ],
      answer: ["c"],
      explain: {
        en: "Considering each of the listed tool categories and their descriptions:<br>A. Static testing tools – support the tester in performing reviews and static analysis (4)<br>B. Tools supporting scalability and deployment standardization – For example, virtual machines, containerization tools (3)<br>C. DevOps tools – support the DevOps delivery pipeline, workflow tracking, automated build process(es), continuous integration/continuous delivery (CI/CD) (1)<br>D. Collaboration tools – facilitate communication (2)<br>Thus:<br>a) Is not correct<br>b) Is not correct<br>c) Is correct. The correct match is: 1C, 2D, 3B, 4A<br>d) Is not correct",
        vi: "Xét từng nhóm công cụ và mô tả tương ứng:<br>A. Công cụ kiểm thử tĩnh – hỗ trợ tester thực hiện review và phân tích tĩnh (4)<br>B. Công cụ hỗ trợ khả năng mở rộng và chuẩn hóa triển khai – ví dụ máy ảo, công cụ container hóa (3)<br>C. Công cụ DevOps – hỗ trợ pipeline bàn giao DevOps, theo dõi luồng công việc, quy trình build tự động, CI/CD (1)<br>D. Công cụ cộng tác – tạo điều kiện giao tiếp (2)<br>Do đó:<br>a) Sai<br>b) Sai<br>c) Đúng. Ghép đúng là: 1C, 2D, 3B, 4A<br>d) Sai"
      },
      tip: "Liên hệ công cụ thật: Jenkins/GitLab CI = DevOps; Slack/Teams/Confluence = cộng tác; Docker/VM = mở rộng và chuẩn hóa triển khai; SonarQube/công cụ review = kiểm thử tĩnh."
    },
    {
      id: "B-40", num: "40", ch: 6, lo: "FL-6.2.1", k: "K1", pick: 1,
      q: { en: "Which of the following is MOST likely to be a benefit of test automation?", vi: "Điều nào sau đây CÓ KHẢ NĂNG NHẤT là một lợi ích của tự động hóa kiểm thử (test automation)?" },
      figure: null,
      options: [
        { key: "a", en: "It provides coverage measures that are too complicated for humans to derive", vi: "Cung cấp các số đo độ bao phủ quá phức tạp để con người tự tính" },
        { key: "b", en: "It shares responsibility for the testing with the tool vendor", vi: "Chia sẻ trách nhiệm kiểm thử với nhà cung cấp công cụ" },
        { key: "c", en: "It removes the need for critical thinking when analyzing test results", vi: "Loại bỏ nhu cầu tư duy phản biện khi phân tích kết quả kiểm thử" },
        { key: "d", en: "It generates test cases from an analysis of the program code", vi: "Tạo test case từ việc phân tích mã chương trình" }
      ],
      answer: ["a"],
      explain: {
        en: "a) Is correct. Test automation can provide measures that are too complicated for humans to derive, such as white-box testing coverage measures for all but the most trivial code.<br>b) Is not correct. By using test tools, the responsibility for the testing is NOT shared with the tool vendor as the vendor is not involved in the testing, and it is the tester's responsibility. The only possible responsibility that could be assigned to the tool vendor is if the tool fails to work as expected and provides incorrect test results.<br>c) Is not correct. Testers still need to apply critical thinking when analyzing anomalies in the test results to determine their likely cause.<br>d) Is not correct. Neither testers nor tools can generate test cases simply from an analysis of the program code as the code is the implementation and provides no information on the expected results, which will need to come from another part of the test basis, such as the design specification.",
        vi: "a) Đúng. Tự động hóa kiểm thử có thể cung cấp các số đo quá phức tạp để con người tự tính, như số đo độ bao phủ hộp trắng cho mọi đoạn code trừ những đoạn tầm thường nhất.<br>b) Sai. Dùng công cụ kiểm thử KHÔNG chia sẻ trách nhiệm kiểm thử với nhà cung cấp công cụ, vì họ không tham gia kiểm thử; trách nhiệm thuộc về tester. Trách nhiệm duy nhất có thể quy cho nhà cung cấp là khi công cụ hoạt động sai và cho kết quả kiểm thử không chính xác.<br>c) Sai. Tester vẫn cần tư duy phản biện khi phân tích các bất thường trong kết quả kiểm thử để xác định nguyên nhân có thể.<br>d) Sai. Cả tester lẫn công cụ đều không thể tạo test case chỉ từ phân tích mã chương trình, vì code là phần hiện thực và không cho biết kết quả mong đợi — kết quả mong đợi phải lấy từ phần khác của test basis, như đặc tả thiết kế."
      },
      tip: "Lợi ích automation: nhanh, lặp lại nhất quán, đo coverage khách quan, giải phóng tester khỏi việc nhàm chán. Rủi ro: kỳ vọng phi thực tế, phụ thuộc vendor, chi phí bảo trì script — và không bao giờ thay thế tư duy của tester."
    }
  ]
});
