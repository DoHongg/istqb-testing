(window.EXAM_SETS = window.EXAM_SETS || []).push({
  id: "D",
  title: { en: "Sample Exam D", vi: "Đề mẫu D" },
  version: "1.5",
  official: true,
  questions: [
    {
      id: "D-1", num: "1", ch: 1, lo: "FL-1.1.1", k: "K1", pick: 1,
      q: { en: "Which of the following is a typical test objective?",
           vi: "Điều nào sau đây là một mục tiêu kiểm thử (test objective) điển hình?" },
      figure: null,
      options: [
        { key: "a", en: "Finding and fixing defects in the test object", vi: "Tìm và sửa các defect trong đối tượng kiểm thử (test object)" },
        { key: "b", en: "Maintaining effective communications with developers", vi: "Duy trì giao tiếp hiệu quả với lập trình viên" },
        { key: "c", en: "Validating that legal requirements have been met", vi: "Xác nhận (validate) rằng các yêu cầu pháp lý đã được đáp ứng" },
        { key: "d", en: "Building confidence in the quality of the test object", vi: "Xây dựng niềm tin vào chất lượng của đối tượng kiểm thử" }
      ],
      answer: ["d"],
      explain: {
        en: "a) Is not correct. Finding and fixing defects in the test object is not a typical test objective as although identifying defects is an objective of testing, fixing defects is not a test activity<br>b) Is not correct. Maintaining effective communications with developers is not a typical test objective although it is useful in achieving other objectives of testing, such as providing stakeholders with information that enables them to make informed decisions. It is not a primary reason for performing testing<br>c) Is not correct. Validating that legal requirements have been met is not a typical test objective because validation is concerned with checking whether the system meets users' and other stakeholders' needs in its operational environment. Checking that legal requirements have been met is a form of verification<br>d) Is correct. Building confidence in the quality of the test object is achieved by executing tests that passed",
        vi: "a) Không đúng. Tìm và sửa defect trong đối tượng kiểm thử không phải là mục tiêu kiểm thử điển hình: tuy phát hiện defect là một mục tiêu của kiểm thử, nhưng sửa defect không phải là hoạt động kiểm thử<br>b) Không đúng. Duy trì giao tiếp hiệu quả với lập trình viên không phải là mục tiêu kiểm thử điển hình, dù nó hữu ích để đạt các mục tiêu khác của kiểm thử, chẳng hạn cung cấp cho các bên liên quan thông tin giúp họ ra quyết định có cơ sở. Đó không phải lý do chính để thực hiện kiểm thử<br>c) Không đúng. Xác nhận rằng các yêu cầu pháp lý đã được đáp ứng không phải là mục tiêu kiểm thử điển hình, vì xác nhận (validation) liên quan đến việc kiểm tra hệ thống có đáp ứng nhu cầu của người dùng và các bên liên quan khác trong môi trường vận hành hay không. Kiểm tra việc đáp ứng các yêu cầu pháp lý là một dạng kiểm định (verification)<br>d) Đúng. Niềm tin vào chất lượng của đối tượng kiểm thử được xây dựng thông qua việc thực thi các test đạt (passed)"
      },
      tip: "Bẫy kinh điển: “sửa defect” là việc của lập trình viên (debugging), không phải mục tiêu kiểm thử. Khi gặp đáp án nhắc đến “fixing”, gần như chắc chắn đó là phương án sai."
    },
    {
      id: "D-2", num: "2", ch: 1, lo: "FL-1.2.3", k: "K2", pick: 1,
      q: { en: "A designer documents a design for a user interface that does not suitably address disabled users because the designer is tired. The programmer implements the user interface in line with the design but as they are working under severe time pressure, they do not include suitable exception handling in their program code for bonus calculations. When the operational system is used, complaints are made by some disabled users about the interface and the company is subsequently fined by the relevant regulatory authority. No one notices that bonus calculations are sometimes incorrect.<br><br>Which of the following statements is CORRECT?",
           vi: "Một nhà thiết kế, do mệt mỏi, đã lập tài liệu thiết kế giao diện người dùng không đáp ứng phù hợp cho người khuyết tật. Lập trình viên hiện thực giao diện đúng theo thiết kế, nhưng vì làm việc dưới áp lực thời gian rất lớn nên đã không đưa xử lý ngoại lệ phù hợp vào mã chương trình tính tiền thưởng. Khi hệ thống đi vào vận hành, một số người dùng khuyết tật phàn nàn về giao diện và sau đó công ty bị cơ quan quản lý có thẩm quyền phạt. Không ai nhận ra rằng việc tính tiền thưởng đôi khi bị sai.<br><br>Phát biểu nào sau đây là ĐÚNG?" },
      figure: null,
      options: [
        { key: "a", en: "The miscalculation of bonuses is a defect that occasionally occurs", vi: "Việc tính sai tiền thưởng là một defect thỉnh thoảng xảy ra" },
        { key: "b", en: "The fine received for failing to address some disabled users is a failure", vi: "Khoản phạt nhận được do không đáp ứng một số người dùng khuyết tật là một sự cố (failure)" },
        { key: "c", en: "The programmer working under severe time pressure is a root cause", vi: "Việc lập trình viên làm việc dưới áp lực thời gian rất lớn là một nguyên nhân gốc (root cause)" },
        { key: "d", en: "The design of the user interface includes a designer error", vi: "Thiết kế giao diện người dùng có chứa một lỗi (error) của nhà thiết kế" }
      ],
      answer: ["c"],
      explain: {
        en: "a) Is not correct. The miscalculation of bonuses is a failure by the system, not a defect<br>b) Is not correct. The system not suitably supporting disabled users is a failure which eventually results in a fine, but the fine itself is not a failure (it appears to be the correct functioning of the regulatory system)<br>c) Is correct. The error is made by the programmer and this mistake is caused by them working under severe time pressure, which is the root cause of the subsequent defect<br>d) Is not correct. The poor design of the user interface, which does not suitably address disabled users, is a design defect caused by the designer error. Thus the design of the user interface includes a design defect not a designer error",
        vi: "a) Không đúng. Việc tính sai tiền thưởng là một sự cố (failure) của hệ thống, không phải một defect<br>b) Không đúng. Việc hệ thống không hỗ trợ phù hợp người dùng khuyết tật là một failure, rốt cuộc dẫn đến khoản phạt; nhưng bản thân khoản phạt không phải là failure (đó có vẻ là sự vận hành đúng của hệ thống quản lý)<br>c) Đúng. Lỗi (error) do lập trình viên gây ra, và sai sót này bắt nguồn từ việc họ làm việc dưới áp lực thời gian rất lớn – đó là nguyên nhân gốc (root cause) của defect sau đó<br>d) Không đúng. Thiết kế giao diện kém, không đáp ứng phù hợp người khuyết tật, là một defect thiết kế do lỗi của nhà thiết kế gây ra. Vì vậy thiết kế giao diện chứa một defect thiết kế chứ không phải một lỗi (error) của nhà thiết kế"
      },
      tip: "Nhớ chuỗi: root cause (mệt mỏi, áp lực thời gian) → error (hành động sai của con người) → defect (nằm trong work product) → failure (biểu hiện khi chạy). Error nằm ở con người, defect nằm trong sản phẩm; hậu quả kinh doanh như khoản phạt không phải là failure."
    },
    {
      id: "D-3", num: "3", ch: 1, lo: "FL-1.3.1", k: "K2", pick: 1,
      q: { en: "Test conditions are being used by testers to generate test cases and execute tests. Even though the test conditions remain the same, the test cases are varied each time. Which of the following ‘principles of testing’ is being addressed through the variation of test cases?",
           vi: "Các tester đang dùng điều kiện kiểm thử (test condition) để sinh test case và thực thi test. Dù các test condition giữ nguyên, các test case được thay đổi mỗi lần. Việc thay đổi test case này đang giải quyết “nguyên tắc kiểm thử” nào sau đây?" },
      figure: null,
      options: [
        { key: "a", en: "Tests wear out", vi: "Test bị mòn (tests wear out)" },
        { key: "b", en: "Absence-of-defects fallacy", vi: "Ngộ nhận về việc không có defect (absence-of-defects fallacy)" },
        { key: "c", en: "Early testing saves time and money", vi: "Kiểm thử sớm tiết kiệm thời gian và chi phí" },
        { key: "d", en: "Defects cluster together", vi: "Defect tập trung thành cụm" }
      ],
      answer: ["a"],
      explain: {
        en: "a) Is correct. The ‘tests wear out’ principle is concerned with the idea that repeating identical tests on unaltered code is unlikely to uncover novel defects and therefore, modifying tests may be essential. By using test conditions to generate new tests each time, the tests will not be identical and the risk of the tests wearing out is reduced<br>b) Is not correct. The ‘absence-of-defects fallacy’ principle is concerned with ensuring that users' needs are fulfilled even if lots of testing is done and no defects are found (i.e., validation is also necessary). The use of test conditions to generate test cases and execute tests does not directly address this concern<br>c) Is not correct. The ‘early testing saves time and money’ principle is concerned with fixing defects early on to prevent the occurrence of subsequent defects in derived work products, thereby reducing costs and the likelihood of failures. This is typically addressed by starting testing (both static and dynamic) as early as possible, but this is not addressed by using test conditions to generate test cases and execute tests<br>d) Is not correct. The ‘Defects cluster together’ principle is concerned with the distribution of defects in a system, which typically follows a Pareto distribution. The use of test conditions to generate test cases and execute tests does not address this concern, which is typically addressed by risk-based testing",
        vi: "a) Đúng. Nguyên tắc “test bị mòn” cho rằng lặp lại các test giống hệt nhau trên mã không thay đổi khó phát hiện được defect mới, do đó việc sửa đổi test có thể là cần thiết. Khi dùng test condition để sinh test mới mỗi lần, các test sẽ không giống hệt nhau và rủi ro test bị mòn giảm đi<br>b) Không đúng. Nguyên tắc “ngộ nhận về việc không có defect” nhằm bảo đảm nhu cầu người dùng được đáp ứng ngay cả khi đã kiểm thử nhiều mà không tìm thấy defect (tức là cũng cần xác nhận – validation). Việc dùng test condition để sinh test case và thực thi test không trực tiếp giải quyết mối quan tâm này<br>c) Không đúng. Nguyên tắc “kiểm thử sớm tiết kiệm thời gian và chi phí” liên quan đến việc sửa defect sớm để ngăn phát sinh defect tiếp theo trong các work product dẫn xuất, qua đó giảm chi phí và khả năng xảy ra failure. Nguyên tắc này thường được giải quyết bằng cách bắt đầu kiểm thử (cả tĩnh và động) càng sớm càng tốt, chứ không phải bằng việc dùng test condition để sinh test case và thực thi test<br>d) Không đúng. Nguyên tắc “defect tập trung thành cụm” liên quan đến sự phân bố defect trong hệ thống, thường theo phân phối Pareto. Việc dùng test condition để sinh test case và thực thi test không giải quyết mối quan tâm này; nó thường được giải quyết bằng kiểm thử dựa trên rủi ro (risk-based testing)"
      },
      tip: "Trong thực tế, bộ regression chạy mãi một bộ dữ liệu sẽ “mòn” dần. Thay đổi dữ liệu test, thêm test mới hoặc dùng dữ liệu ngẫu nhiên có kiểm soát giúp bộ test vẫn tìm được lỗi."
    },
    {
      id: "D-4", num: "4", ch: 1, lo: "FL-1.4.1", k: "K2", pick: 1,
      q: { en: "Given the following test tasks:<ol><li>Derive test cases from test conditions</li><li>Identify reusable testware</li><li>Organize test cases into test procedures</li><li>Evaluate the test basis and the test object</li></ol>And the following test activities:<ol type=\"A\"><li>Test analysis</li><li>Test design</li><li>Test implementation</li><li>Test completion</li></ol>Which of the following BEST matches the tasks with the activities?",
           vi: "Cho các tác vụ kiểm thử sau:<ol><li>Dẫn xuất test case từ test condition</li><li>Xác định testware có thể tái sử dụng</li><li>Sắp xếp các test case thành thủ tục kiểm thử (test procedure)</li><li>Đánh giá cơ sở kiểm thử (test basis) và đối tượng kiểm thử</li></ol>Và các hoạt động kiểm thử sau:<ol type=\"A\"><li>Phân tích kiểm thử (test analysis)</li><li>Thiết kế kiểm thử (test design)</li><li>Hiện thực kiểm thử (test implementation)</li><li>Hoàn tất kiểm thử (test completion)</li></ol>Phương án nào sau đây ghép tác vụ với hoạt động TỐT NHẤT?" },
      figure: null,
      options: [
        { key: "a", en: "1B, 2A, 3D, 4C", vi: "1B, 2A, 3D, 4C" },
        { key: "b", en: "1B, 2D, 3C, 4A", vi: "1B, 2D, 3C, 4A" },
        { key: "c", en: "1C, 2A, 3B, 4D", vi: "1C, 2A, 3B, 4D" },
        { key: "d", en: "1C, 2D, 3A, 4B", vi: "1C, 2D, 3A, 4B" }
      ],
      answer: ["b"],
      explain: {
        en: "Considering each of the listed test activities and their tasks:<br>A. Test analysis - To identify the features that require testing, the test basis is analyzed and defined as test conditions, which are then prioritized along with related risks. During this test analysis, defects in the test basis are typically uncovered, and the test object's testability may also be assessed. (Task 4)<br>B. Test design - Involves using test conditions to create test cases and other necessary testware, such as test data requirements and test charters for exploratory testing. (Task 1)<br>C. Test implementation - Test procedures, such as manual and automated test scripts, are created from test cases and may be assembled into test suites. Test procedures are prioritized and arranged in a test execution schedule. (Task 3)<br>D. Test completion - Occurs at project milestones, such as release, end of iteration or end of test level. Testware is identified and archived or handed to the appropriate teams for reuse, the test environment is shut down, and the test activities are analyzed for lessons learned and future improvements. (Task 2)<br>Thus:<br>a) Is not correct<br>b) Is correct. The CORRECT match is: 1B, 2D, 3C, 4A<br>c) Is not correct<br>d) Is not correct",
        vi: "Xem xét từng hoạt động kiểm thử và các tác vụ của nó:<br>A. Phân tích kiểm thử – Để xác định các tính năng cần kiểm thử, test basis được phân tích và định nghĩa thành các test condition, sau đó được ưu tiên hóa cùng với các rủi ro liên quan. Trong quá trình phân tích này thường phát hiện được defect trong test basis, và khả năng kiểm thử (testability) của đối tượng kiểm thử cũng có thể được đánh giá. (Tác vụ 4)<br>B. Thiết kế kiểm thử – Dùng test condition để tạo test case và các testware cần thiết khác, như yêu cầu về dữ liệu test và test charter cho kiểm thử khám phá. (Tác vụ 1)<br>C. Hiện thực kiểm thử – Các test procedure, như kịch bản kiểm thử thủ công và tự động, được tạo từ test case và có thể được gom thành bộ test (test suite). Các test procedure được ưu tiên và sắp xếp vào lịch thực thi kiểm thử. (Tác vụ 3)<br>D. Hoàn tất kiểm thử – Diễn ra tại các mốc dự án như phát hành, kết thúc iteration hoặc kết thúc một mức kiểm thử. Testware được xác định và lưu trữ hoặc bàn giao cho các nhóm phù hợp để tái sử dụng, môi trường kiểm thử được đóng lại, và các hoạt động kiểm thử được phân tích để rút bài học kinh nghiệm và cải tiến. (Tác vụ 2)<br>Vì vậy:<br>a) Không đúng<br>b) Đúng. Cách ghép ĐÚNG là: 1B, 2D, 3C, 4A<br>c) Không đúng<br>d) Không đúng"
      },
      tip: "Mẹo nhớ: analysis trả lời “test cái gì”, design trả lời “test thế nào”, implementation hỏi “đã sẵn sàng chạy chưa” (procedure, suite, data, môi trường). Xác định testware tái sử dụng luôn thuộc completion."
    },
    {
      id: "D-5", num: "5", ch: 1, lo: "FL-1.4.3", k: "K2", pick: 1,
      q: { en: "Given the following testware:<ol type=\"i\"><li>Test completion report</li><li>Data held in a database used for test inputs and expected results</li><li>The list of elements needed to build the test environment</li><li>Documented sequences of test cases in execution order</li><li>Test cases</li></ol>Which of the following BEST shows the testware produced as a result of performing test implementation?",
           vi: "Cho các testware sau:<ol type=\"i\"><li>Báo cáo hoàn tất kiểm thử (test completion report)</li><li>Dữ liệu lưu trong cơ sở dữ liệu dùng làm đầu vào test và kết quả mong đợi</li><li>Danh sách các thành phần cần thiết để dựng môi trường kiểm thử</li><li>Các chuỗi test case được ghi lại theo thứ tự thực thi</li><li>Test case</li></ol>Phương án nào sau đây thể hiện TỐT NHẤT các testware được tạo ra khi thực hiện hiện thực kiểm thử (test implementation)?" },
      figure: null,
      options: [
        { key: "a", en: "ii, iv", vi: "ii, iv" },
        { key: "b", en: "iii, v", vi: "iii, v" },
        { key: "c", en: "i, ii, v", vi: "i, ii, v" },
        { key: "d", en: "i, iii, iv", vi: "i, iii, iv" }
      ],
      answer: ["a"],
      explain: {
        en: "Considering each of the listed testware, and the test activity that produces it:<br>i. The test completion report is an output of test completion<br>ii. Data held in a database used for inputs and expected results is the test data - output of test implementation<br>iii. The list of elements needed to build the test environment is the test environment requirements - output of test design<br>iv. Documented sequences of test cases in execution order are the test procedures - output of test implementation<br>v. Test cases - output of test design<br>Test implementation produces the following outputs: test procedures (iv), automated test scripts, test suites, test data (ii), test execution schedule, and test environment elements such as stubs, drivers, simulators, and service virtualizations.<br>Thus:<br>a) Is correct. Items ii and iv in the list are produced as a result of test implementation<br>b) Is not correct<br>c) Is not correct<br>d) Is not correct",
        vi: "Xem xét từng testware và hoạt động kiểm thử tạo ra nó:<br>i. Báo cáo hoàn tất kiểm thử là đầu ra của test completion<br>ii. Dữ liệu trong cơ sở dữ liệu dùng làm đầu vào và kết quả mong đợi là dữ liệu test (test data) – đầu ra của test implementation<br>iii. Danh sách thành phần cần để dựng môi trường kiểm thử là yêu cầu về môi trường kiểm thử – đầu ra của test design<br>iv. Các chuỗi test case được ghi lại theo thứ tự thực thi là các test procedure – đầu ra của test implementation<br>v. Test case – đầu ra của test design<br>Test implementation tạo ra các đầu ra sau: test procedure (iv), kịch bản kiểm thử tự động, test suite, dữ liệu test (ii), lịch thực thi kiểm thử, và các thành phần môi trường kiểm thử như stub, driver, simulator và ảo hóa dịch vụ (service virtualization).<br>Vì vậy:<br>a) Đúng. Mục ii và iv được tạo ra khi thực hiện test implementation<br>b) Không đúng<br>c) Không đúng<br>d) Không đúng"
      },
      tip: "Phân biệt: <i>yêu cầu</i> về môi trường/dữ liệu test thuộc test design, còn <i>bản thân</i> dữ liệu test và các thành phần môi trường đã dựng xong thuộc test implementation. Bẫy này rất hay gặp."
    },
    {
      id: "D-6", num: "6", ch: 1, lo: "FL-1.4.5", k: "K2", pick: 1,
      q: { en: "Which of the following is MOST likely to describe a task performed by someone in a test management role?",
           vi: "Điều nào sau đây CÓ KHẢ NĂNG NHẤT mô tả một tác vụ do người đảm nhận vai trò quản lý kiểm thử (test management role) thực hiện?" },
      figure: null,
      options: [
        { key: "a", en: "Evaluate the test basis and the test object", vi: "Đánh giá test basis và đối tượng kiểm thử" },
        { key: "b", en: "Define test environment requirements", vi: "Xác định yêu cầu về môi trường kiểm thử" },
        { key: "c", en: "Assess testability of the test object", vi: "Đánh giá khả năng kiểm thử (testability) của đối tượng kiểm thử" },
        { key: "d", en: "Create the test completion report", vi: "Lập báo cáo hoàn tất kiểm thử" }
      ],
      answer: ["d"],
      explain: {
        en: "a) Is not correct. The testing role is primarily responsible for the technical and engineering aspects of testing, such as test analysis, test design, test implementation, and test execution. Evaluating the test basis for defects and the test object for testability are tasks performed as part of test analysis, so it is likely they are tasks performed by the testing role<br>b) Is not correct. The testing role is primarily responsible for the technical and engineering aspects of testing, such as test analysis, test design, test implementation, and test execution. Defining the test environment requirements is a task performed as part of test design, so it is likely to be a task performed by the testing role<br>c) Is not correct. The testing role is primarily responsible for the technical and engineering aspects of testing, such as test analysis, test design, test implementation, and test execution. Assessing the testability of a test object is a task performed as part of test analysis, so it is likely to be a task performed by the testing role<br>d) Is correct. The test management role primarily involves activities related to test planning, test monitoring and test control, and test completion. Thus, creating the test completion report, which is the prime output from the test completion, is likely to be a task performed by the test management role",
        vi: "a) Không đúng. Vai trò kiểm thử (testing role) chủ yếu chịu trách nhiệm về các khía cạnh kỹ thuật của kiểm thử như phân tích, thiết kế, hiện thực và thực thi kiểm thử. Đánh giá test basis để tìm defect và đánh giá testability của đối tượng kiểm thử là các tác vụ thuộc test analysis, nên nhiều khả năng do vai trò kiểm thử thực hiện<br>b) Không đúng. Vai trò kiểm thử chủ yếu chịu trách nhiệm về các khía cạnh kỹ thuật của kiểm thử như phân tích, thiết kế, hiện thực và thực thi kiểm thử. Xác định yêu cầu môi trường kiểm thử là tác vụ thuộc test design, nên nhiều khả năng do vai trò kiểm thử thực hiện<br>c) Không đúng. Vai trò kiểm thử chủ yếu chịu trách nhiệm về các khía cạnh kỹ thuật của kiểm thử như phân tích, thiết kế, hiện thực và thực thi kiểm thử. Đánh giá testability của đối tượng kiểm thử là tác vụ thuộc test analysis, nên nhiều khả năng do vai trò kiểm thử thực hiện<br>d) Đúng. Vai trò quản lý kiểm thử chủ yếu liên quan đến lập kế hoạch kiểm thử, giám sát và điều khiển kiểm thử (test monitoring and control), và hoàn tất kiểm thử. Do đó, lập báo cáo hoàn tất kiểm thử – đầu ra chính của test completion – nhiều khả năng là tác vụ của vai trò quản lý kiểm thử"
      },
      tip: "Quy tắc nhanh: planning, monitoring &amp; control, completion thuộc vai trò quản lý; analysis, design, implementation, execution thuộc vai trò kiểm thử. Vai trò không đồng nghĩa với chức danh: trong team Agile, tester vẫn có thể làm phần việc quản lý."
    },
    {
      id: "D-7", num: "7", ch: 1, lo: "FL-1.5.2", k: "K1", pick: 1,
      q: { en: "Which of the following is an advantage of the whole team approach?",
           vi: "Điều nào sau đây là một lợi ích của cách tiếp cận cả nhóm (whole team approach)?" },
      figure: null,
      options: [
        { key: "a", en: "Improved communication between team members", vi: "Cải thiện giao tiếp giữa các thành viên trong nhóm" },
        { key: "b", en: "Decreased individual accountability for quality", vi: "Giảm trách nhiệm cá nhân đối với chất lượng" },
        { key: "c", en: "Faster deployment of deliverables to the end users", vi: "Triển khai sản phẩm bàn giao đến người dùng cuối nhanh hơn" },
        { key: "d", en: "Reduced collaboration with external business users", vi: "Giảm cộng tác với người dùng nghiệp vụ bên ngoài" }
      ],
      answer: ["a"],
      explain: {
        en: "a) Is correct. The whole team approach promotes robust communication and collaboration between the team members<br>b) Is not correct. While the whole team approach prioritizes collective accountability for quality, each individual team member is still equally accountable for quality<br>c) Is not correct. The whole team approach is about how the team works together, with the aim of higher quality deliverables, but it does not necessarily result in faster deployment to end users<br>d) Is not correct. When using the whole team approach, testers work with business representatives to create acceptance tests. There is no suggestion that the approach will reduce collaboration with external business users",
        vi: "a) Đúng. Cách tiếp cận cả nhóm thúc đẩy giao tiếp và cộng tác chặt chẽ giữa các thành viên<br>b) Không đúng. Dù cách tiếp cận cả nhóm đề cao trách nhiệm tập thể về chất lượng, mỗi thành viên vẫn chịu trách nhiệm ngang nhau về chất lượng<br>c) Không đúng. Cách tiếp cận cả nhóm nói về cách cả nhóm làm việc cùng nhau nhằm tạo ra sản phẩm chất lượng cao hơn, nhưng không nhất thiết dẫn đến triển khai nhanh hơn tới người dùng cuối<br>d) Không đúng. Khi áp dụng cách tiếp cận cả nhóm, tester làm việc với đại diện nghiệp vụ để tạo acceptance test. Không có cơ sở nào cho rằng cách tiếp cận này làm giảm cộng tác với người dùng nghiệp vụ bên ngoài"
      },
      tip: "“Chất lượng là trách nhiệm của cả nhóm” không có nghĩa là trách nhiệm của từng người bị pha loãng. Đáp án nào nói “giảm trách nhiệm” hay “giảm cộng tác” thì loại ngay."
    },
    {
      id: "D-8", num: "8", ch: 1, lo: "FL-1.5.3", k: "K2", pick: 1,
      q: { en: "Given the following benefits and drawbacks of the independence of testing:<ol type=\"i\"><li>The testers work in a different location from the developers</li><li>Testers question the assumptions programmers make while writing code</li><li>A confrontational dynamic has been established between testers and developers</li><li>Developers have convinced themselves that testers are mostly accountable for quality</li><li>Testers have different biases than those held by the developers</li></ol>Which are MOST likely to be considered benefits?",
           vi: "Cho các lợi ích và hạn chế sau của tính độc lập trong kiểm thử (independence of testing):<ol type=\"i\"><li>Tester làm việc ở địa điểm khác với lập trình viên</li><li>Tester đặt câu hỏi về các giả định mà lập trình viên đưa ra khi viết mã</li><li>Đã hình thành quan hệ đối đầu giữa tester và lập trình viên</li><li>Lập trình viên tin rằng tester là người chịu trách nhiệm chính về chất lượng</li><li>Tester có những thiên kiến (bias) khác với lập trình viên</li></ol>Những mục nào CÓ KHẢ NĂNG NHẤT được xem là lợi ích?" },
      figure: null,
      options: [
        { key: "a", en: "i, iv", vi: "i, iv" },
        { key: "b", en: "ii, v", vi: "ii, v" },
        { key: "c", en: "i, iii, iv", vi: "i, iii, iv" },
        { key: "d", en: "ii, iii, v", vi: "ii, iii, v" }
      ],
      answer: ["b"],
      explain: {
        en: "Considering each of the listed benefits and drawbacks of the independence of testing:<br>i. Ideally, we want close collaboration between testers and developers, which is not increased by isolation. Thus, this is a disadvantage<br>ii. Testers and developers have varied backgrounds, technical viewpoints, and potential biases, allowing testers to usefully challenge assumptions made by stakeholders during system specification and implementation. Thus, this is an advantage<br>iii. The main disadvantage of independence of testing is that testers may become isolated from the development team, leading to communication problems, a lack of collaboration, and potentially an adversarial relationship, with testers being blamed for delays and bottlenecks in the release process. Thus, this is a disadvantage<br>iv. One of the disadvantages of independence of testing is that testers may become isolated from the development team, leading to developers feeling less accountable for quality. Thus, this is a disadvantage<br>v. The primary benefit of independence of testing is that testers are more likely to identify different types of failures and defects compared to developers, due to their varied backgrounds, technical viewpoints, and potential biases, including cognitive bias<br>Thus:<br>a) Is not correct<br>b) Is correct. The list entries showing benefits are ii and v<br>c) Is not correct<br>d) Is not correct",
        vi: "Xem xét từng lợi ích và hạn chế của tính độc lập trong kiểm thử:<br>i. Lý tưởng nhất là tester và lập trình viên cộng tác chặt chẽ, điều mà sự tách biệt không làm tăng lên. Vì vậy đây là hạn chế<br>ii. Tester và lập trình viên có nền tảng, góc nhìn kỹ thuật và thiên kiến tiềm ẩn khác nhau, giúp tester thách thức một cách hữu ích các giả định mà các bên liên quan đưa ra khi đặc tả và hiện thực hệ thống. Vì vậy đây là lợi ích<br>iii. Hạn chế chính của tính độc lập là tester có thể bị cô lập khỏi nhóm phát triển, dẫn đến vấn đề giao tiếp, thiếu cộng tác và có thể là quan hệ đối đầu, khi tester bị đổ lỗi cho sự chậm trễ và tắc nghẽn trong quy trình phát hành. Vì vậy đây là hạn chế<br>iv. Một trong những hạn chế của tính độc lập là tester có thể bị cô lập khỏi nhóm phát triển, khiến lập trình viên cảm thấy ít trách nhiệm hơn về chất lượng. Vì vậy đây là hạn chế<br>v. Lợi ích chính của tính độc lập là tester có nhiều khả năng phát hiện các loại failure và defect khác so với lập trình viên, nhờ nền tảng, góc nhìn kỹ thuật và thiên kiến khác nhau, bao gồm cả thiên kiến nhận thức (cognitive bias)<br>Vì vậy:<br>a) Không đúng<br>b) Đúng. Các mục thể hiện lợi ích là ii và v<br>c) Không đúng<br>d) Không đúng"
      },
      tip: "Độc lập tốt là độc lập về góc nhìn chứ không phải về giao tiếp. Trên dự án thật, tester độc lập vẫn nên ngồi gần dev (ít nhất là trên cùng kênh chat) để tránh tâm lý “dev ném code qua tường”."
    },
    {
      id: "D-9", num: "9", ch: 2, lo: "FL-2.1.2", k: "K1", pick: 1,
      q: { en: "Which of the following is a good testing practice that applies to all software development lifecycles?",
           vi: "Điều nào sau đây là một thực hành kiểm thử tốt áp dụng cho mọi vòng đời phát triển phần mềm (SDLC)?" },
      figure: null,
      options: [
        { key: "a", en: "Each test level has specific and distinct test objectives", vi: "Mỗi mức kiểm thử (test level) có các mục tiêu kiểm thử cụ thể và riêng biệt" },
        { key: "b", en: "Test implementation and execution for a given test level should start during the corresponding development phase", vi: "Hiện thực và thực thi kiểm thử cho một mức kiểm thử nên bắt đầu trong giai đoạn phát triển tương ứng" },
        { key: "c", en: "Testers should start test design as soon as drafts of the relevant work products become available", vi: "Tester nên bắt đầu thiết kế kiểm thử ngay khi có bản nháp của các work product liên quan" },
        { key: "d", en: "Every dynamic testing activity has a corresponding static testing activity", vi: "Mỗi hoạt động kiểm thử động đều có một hoạt động kiểm thử tĩnh tương ứng" }
      ],
      answer: ["a"],
      explain: {
        en: "a) Is correct. Each test level has specific and distinct test objectives as a different form of test object (e.g., single component and complete system) is tested at each test level and overlapping test objectives would lead to unnecessary duplication<br>b) Is not correct. Test analysis and test design for a given test level should start during the corresponding development phase to facilitate early testing (e.g., acceptance test analysis and test design should begin during requirements analysis). Test implementation will generally start later, and test execution will start during the test level<br>c) Is not correct. Test design for a given test level should start during the corresponding development phase to facilitate early testing, however test design (e.g., test case generation) needs to be based on an agreed test basis, not an early draft, otherwise significant test effort may be wasted on creating test cases for a design that later changes<br>d) Is not correct. Quality control applies to all development activities, meaning that every software development activity has a corresponding test activity. However, the same symmetry does not apply to dynamic testing and static testing. There are some static testing activities (e.g., static analysis) for which there is no obvious corresponding dynamic testing activity",
        vi: "a) Đúng. Mỗi mức kiểm thử có mục tiêu kiểm thử cụ thể và riêng biệt, vì ở mỗi mức một dạng đối tượng kiểm thử khác nhau được kiểm thử (ví dụ: một thành phần đơn lẻ và toàn bộ hệ thống), và mục tiêu chồng chéo sẽ dẫn đến trùng lặp không cần thiết<br>b) Không đúng. Phân tích và thiết kế kiểm thử cho một mức kiểm thử nên bắt đầu trong giai đoạn phát triển tương ứng để hỗ trợ kiểm thử sớm (ví dụ: phân tích và thiết kế acceptance test nên bắt đầu trong giai đoạn phân tích yêu cầu). Hiện thực kiểm thử thường bắt đầu muộn hơn, và thực thi kiểm thử bắt đầu trong chính mức kiểm thử đó<br>c) Không đúng. Thiết kế kiểm thử cho một mức kiểm thử nên bắt đầu trong giai đoạn phát triển tương ứng để hỗ trợ kiểm thử sớm, tuy nhiên thiết kế kiểm thử (ví dụ: sinh test case) cần dựa trên test basis đã được thống nhất, không phải bản nháp sơ bộ; nếu không, nhiều công sức kiểm thử có thể bị lãng phí cho test case của một thiết kế về sau bị thay đổi<br>d) Không đúng. Kiểm soát chất lượng áp dụng cho mọi hoạt động phát triển, nghĩa là mỗi hoạt động phát triển phần mềm đều có một hoạt động kiểm thử tương ứng. Tuy nhiên, sự đối xứng này không áp dụng giữa kiểm thử động và kiểm thử tĩnh. Có những hoạt động kiểm thử tĩnh (ví dụ: phân tích tĩnh) không có hoạt động kiểm thử động tương ứng rõ ràng"
      },
      tip: "Nhớ bốn thực hành tốt: mỗi hoạt động phát triển có hoạt động kiểm thử tương ứng; mỗi test level có mục tiêu riêng; analysis và design bắt đầu sớm trong pha tương ứng; tester tham gia review bản nháp sớm. Lưu ý: review bản nháp thì nên, nhưng viết test case từ bản nháp thì dễ lãng phí."
    },
    {
      id: "D-10", num: "10", ch: 2, lo: "FL-2.1.3", k: "K1", pick: 1,
      q: { en: "Which of the following is an example of a test-first approach to development?",
           vi: "Điều nào sau đây là ví dụ về cách tiếp cận phát triển ưu tiên kiểm thử trước (test-first approach)?" },
      figure: null,
      options: [
        { key: "a", en: "Behavior-Driven Development", vi: "Behavior-Driven Development (phát triển hướng hành vi)" },
        { key: "b", en: "Test Level Driven Development", vi: "Test Level Driven Development" },
        { key: "c", en: "Function-Driven Development", vi: "Function-Driven Development" },
        { key: "d", en: "Performance-Driven Development", vi: "Performance-Driven Development" }
      ],
      answer: ["a"],
      explain: {
        en: "a) Is correct. Behavior-Driven Development (BDD) is a well-known example of a test-first approach to development<br>b) Is not correct. Test Level Driven Development is not a correct example of a test-first approach to development<br>c) Is not correct. Function-Driven Development is not a correct example of a test-first approach to development<br>d) Is not correct. Performance-Driven Development is not a correct example of a test-first approach to development",
        vi: "a) Đúng. Behavior-Driven Development (BDD) là ví dụ nổi tiếng về cách tiếp cận phát triển test-first<br>b) Không đúng. Test Level Driven Development không phải là ví dụ đúng về cách tiếp cận test-first<br>c) Không đúng. Function-Driven Development không phải là ví dụ đúng về cách tiếp cận test-first<br>d) Không đúng. Performance-Driven Development không phải là ví dụ đúng về cách tiếp cận test-first"
      },
      tip: "Syllabus chỉ nêu ba cách tiếp cận test-first: TDD, ATDD và BDD. Các tên “xxx-Driven Development” khác trong đề đều là nhiễu."
    },
    {
      id: "D-11", num: "11", ch: 2, lo: "FL-2.1.4", k: "K2", pick: 1,
      q: { en: "Which of the following is MOST likely to be a challenge encountered when implementing DevOps?",
           vi: "Điều nào sau đây CÓ KHẢ NĂNG NHẤT là một thách thức gặp phải khi triển khai DevOps?" },
      figure: null,
      options: [
        { key: "a", en: "Making sure that non-functional quality characteristics are not overlooked", vi: "Bảo đảm các đặc tính chất lượng phi chức năng không bị bỏ sót" },
        { key: "b", en: "Managing continuously changing test environments", vi: "Quản lý các môi trường kiểm thử liên tục thay đổi" },
        { key: "c", en: "The need for more manual testers with suitable experience", vi: "Cần thêm nhiều tester thủ công có kinh nghiệm phù hợp" },
        { key: "d", en: "Setting up the test automation as part of the delivery pipeline", vi: "Thiết lập kiểm thử tự động như một phần của delivery pipeline" }
      ],
      answer: ["d"],
      explain: {
        en: "a) Is not correct. DevOps generally increases the visibility of non-functional quality characteristics, such as performance and reliability<br>b) Is not correct. Automated processes like continuous integration/continuous delivery (CI/CD) used in DevOps facilitate stable test environments<br>c) Is not correct. Automated processes like CI/CD used in DevOps generally reduce the need for manual testing<br>d) Is correct. DevOps implementation can pose several risks and challenges, including the need to define and set up the delivery pipeline, introduce and maintain CI/CD tools, and establish and maintain test automation",
        vi: "a) Không đúng. DevOps nhìn chung làm tăng khả năng quan sát các đặc tính chất lượng phi chức năng như hiệu năng và độ tin cậy<br>b) Không đúng. Các quy trình tự động như tích hợp liên tục/chuyển giao liên tục (CI/CD) dùng trong DevOps giúp môi trường kiểm thử ổn định<br>c) Không đúng. Các quy trình tự động như CI/CD dùng trong DevOps nhìn chung làm giảm nhu cầu kiểm thử thủ công<br>d) Đúng. Triển khai DevOps có thể mang lại một số rủi ro và thách thức, bao gồm nhu cầu định nghĩa và thiết lập delivery pipeline, đưa vào và duy trì công cụ CI/CD, cũng như xây dựng và duy trì kiểm thử tự động"
      },
      tip: "Syllabus liệt kê lợi ích của DevOps (phản hồi nhanh, môi trường ổn định, giảm test thủ công, chú ý hơn tới phi chức năng) và rủi ro (dựng pipeline, công cụ CI/CD, duy trì automation). Đề thường đảo một lợi ích thành “thách thức” để gài bẫy."
    },
    {
      id: "D-12", num: "12", ch: 2, lo: "FL-2.1.6", k: "K2", pick: 1,
      q: { en: "Which of the following BEST describes retrospectives?",
           vi: "Điều nào sau đây mô tả TỐT NHẤT về buổi họp cải tiến (retrospective)?" },
      figure: null,
      options: [
        { key: "a", en: "Retrospectives allow team members to identify other team members who did not fully contribute to achieving quality as required by the whole team approach", vi: "Retrospective cho phép các thành viên chỉ ra những thành viên khác chưa đóng góp đầy đủ vào việc đạt chất lượng như cách tiếp cận cả nhóm yêu cầu" },
        { key: "b", en: "Retrospectives give testers an opportunity to identify activities that were successful so that these are retained when potential improvements are made in the future", vi: "Retrospective cho tester cơ hội xác định những hoạt động đã thành công để chúng được giữ lại khi thực hiện các cải tiến trong tương lai" },
        { key: "c", en: "Retrospectives are where agile team members are allowed to voice their concerns about management and customers in a blameless environment", vi: "Retrospective là nơi các thành viên nhóm agile được phép bày tỏ các lo ngại về ban quản lý và khách hàng trong môi trường không đổ lỗi" },
        { key: "d", en: "Retrospectives give agile team members a forum where they focus on discussing the plan and technical decisions for the next iteration", vi: "Retrospective cho các thành viên nhóm agile một diễn đàn để tập trung thảo luận kế hoạch và các quyết định kỹ thuật cho iteration tiếp theo" }
      ],
      answer: ["b"],
      explain: {
        en: "a) Is not correct. The benefits of retrospectives include team bonding and learning from sharing issues, and better collaboration between developers and testers through reviewing and improving working practices. Calling out individuals who a team member may feel did not fully contribute to achieving quality as required by the whole team approach will not contribute to this team bonding and collaboration<br>b) Is correct. During the retrospective, the group discusses what aspects of the project were successful and should be retained, as well as areas that could be improved, and how to do so<br>c) Is not correct. The benefits of retrospectives are based on increased effectiveness and efficiency through process improvements; they are not an opportunity to let off steam and criticize management and customers. Also, the test results are recorded, usually in the test completion report, so anything said in the meeting could be read by other stakeholders<br>d) Is not correct. Retrospectives are meetings that are typically held at the end of an iteration where team members will focus on discussing quality-related issues that have occurred in the current iteration. They are not used for making plans or technical decisions for the next iteration; this would be done in the iteration planning meeting at the start of the next iteration",
        vi: "a) Không đúng. Lợi ích của retrospective bao gồm gắn kết nhóm, học hỏi qua chia sẻ vấn đề, và cộng tác tốt hơn giữa lập trình viên và tester nhờ xem xét và cải tiến cách làm việc. Việc chỉ trích những cá nhân mà một thành viên cho là chưa đóng góp đầy đủ vào chất lượng sẽ không góp phần vào sự gắn kết và cộng tác đó<br>b) Đúng. Trong retrospective, nhóm thảo luận những khía cạnh nào của dự án đã thành công và nên được giữ lại, cũng như những điểm có thể cải tiến và cách cải tiến<br>c) Không đúng. Lợi ích của retrospective dựa trên việc tăng hiệu lực và hiệu quả thông qua cải tiến quy trình; đó không phải dịp để xả bức xúc và chỉ trích ban quản lý hay khách hàng. Hơn nữa, kết quả thường được ghi lại, thường trong báo cáo hoàn tất kiểm thử, nên mọi điều nói trong buổi họp có thể được các bên liên quan khác đọc<br>d) Không đúng. Retrospective thường được tổ chức vào cuối iteration, nơi các thành viên tập trung thảo luận các vấn đề liên quan đến chất lượng đã xảy ra trong iteration hiện tại. Nó không dùng để lập kế hoạch hay ra quyết định kỹ thuật cho iteration tiếp theo; việc đó thuộc buổi họp lập kế hoạch iteration (iteration planning) vào đầu iteration kế tiếp"
      },
      tip: "Retrospective trả lời ba câu: điều gì làm tốt (giữ lại), điều gì chưa tốt, và cải tiến thế nào. Thiếu vế “giữ lại điều tốt” là bỏ sót một nửa giá trị. Đừng nhầm với iteration planning."
    },
    {
      id: "D-13", num: "13", ch: 2, lo: "FL-2.2.2", k: "K2", pick: 1,
      q: { en: "Which of the following tests is MOST likely to be performed as part of functional testing?",
           vi: "Test nào sau đây CÓ KHẢ NĂNG NHẤT được thực hiện như một phần của kiểm thử chức năng (functional testing)?" },
      figure: null,
      options: [
        { key: "a", en: "The test checks that the sort function puts the elements of the list or array in ascending order", vi: "Test kiểm tra rằng hàm sắp xếp đặt các phần tử của danh sách hoặc mảng theo thứ tự tăng dần" },
        { key: "b", en: "The test checks whether the sort function completes sorting within one second of starting", vi: "Test kiểm tra xem hàm sắp xếp có hoàn tất việc sắp xếp trong vòng một giây kể từ khi bắt đầu hay không" },
        { key: "c", en: "The test checks how easily the sort function can be changed from sorting ascending to sorting descending", vi: "Test kiểm tra mức độ dễ dàng khi thay đổi hàm sắp xếp từ sắp tăng dần sang sắp giảm dần" },
        { key: "d", en: "The test checks that the sort function still functions correctly when moved from a 32-bit to a 64-bit architecture", vi: "Test kiểm tra rằng hàm sắp xếp vẫn hoạt động đúng khi chuyển từ kiến trúc 32-bit sang 64-bit" }
      ],
      answer: ["a"],
      explain: {
        en: "a) Is correct. Checking that the sort function puts the elements of the list or array in ascending order is evaluating the functional correctness of the sort function, which is part of functional testing<br>b) Is not correct. Assessing whether the sort function meets its non-functional requirement to complete within one second is part of testing its performance efficiency, which is part of non-functional testing<br>c) Is not correct. Evaluating the ease with which the sort function can be modified from sorting ascending to sorting descending is testing its modifiability, a form of non-functional maintainability testing, which is part of non-functional testing<br>d) Is not correct. Assessing that the sort function still functions correctly when moved from a 32-bit to a 64-bit architecture is testing its adaptability, a form of portability testing, which is part of non-functional testing",
        vi: "a) Đúng. Kiểm tra hàm sắp xếp có đặt các phần tử theo thứ tự tăng dần hay không là đánh giá tính đúng đắn về chức năng (functional correctness) của hàm, thuộc kiểm thử chức năng<br>b) Không đúng. Đánh giá hàm sắp xếp có đáp ứng yêu cầu phi chức năng hoàn tất trong một giây hay không là kiểm thử hiệu quả hiệu năng (performance efficiency), thuộc kiểm thử phi chức năng<br>c) Không đúng. Đánh giá mức độ dễ dàng khi sửa hàm từ sắp tăng dần sang giảm dần là kiểm thử khả năng sửa đổi (modifiability), một dạng kiểm thử khả năng bảo trì (maintainability), thuộc kiểm thử phi chức năng<br>d) Không đúng. Đánh giá hàm vẫn hoạt động đúng khi chuyển từ kiến trúc 32-bit sang 64-bit là kiểm thử khả năng thích nghi (adaptability), một dạng kiểm thử khả năng di chuyển (portability), thuộc kiểm thử phi chức năng"
      },
      tip: "Functional = hệ thống làm “cái gì” (đúng, đủ, phù hợp); non-functional = làm “tốt đến mức nào” (nhanh, dễ sửa, chạy được trên nền tảng khác). Phương án d dễ gây nhầm vì có chữ “functions correctly”, nhưng trọng tâm là chuyển nền tảng nên thuộc portability."
    },
    {
      id: "D-14", num: "14", ch: 2, lo: "FL-2.3.1", k: "K2", pick: 1,
      q: { en: "Which of the following is MOST likely to be a trigger that leads to maintenance testing of a currency exchange system?",
           vi: "Điều nào sau đây CÓ KHẢ NĂNG NHẤT là yếu tố kích hoạt (trigger) dẫn đến kiểm thử bảo trì (maintenance testing) cho một hệ thống đổi ngoại tệ?" },
      figure: null,
      options: [
        { key: "a", en: "The developers reported that changing the currency exchange system was difficult and the testers decided to check if this was true", vi: "Lập trình viên báo rằng việc thay đổi hệ thống đổi ngoại tệ rất khó, và tester quyết định kiểm tra xem điều đó có đúng không" },
        { key: "b", en: "The refund option of the currency exchange system was removed as it did not always repay the correct amount to customers", vi: "Tùy chọn hoàn tiền của hệ thống đổi ngoại tệ bị gỡ bỏ vì nó không phải lúc nào cũng hoàn đúng số tiền cho khách hàng" },
        { key: "c", en: "The agile team has started developing a user story that adds a new customer loyalty feature to the currency exchange system", vi: "Nhóm agile đã bắt đầu phát triển một user story bổ sung tính năng khách hàng thân thiết mới vào hệ thống đổi ngoại tệ" },
        { key: "d", en: "The language support option of the currency exchange system was used to enable both English and local language currency transactions", vi: "Tùy chọn hỗ trợ ngôn ngữ của hệ thống đổi ngoại tệ được dùng để cho phép giao dịch bằng cả tiếng Anh và ngôn ngữ địa phương" }
      ],
      answer: ["b"],
      explain: {
        en: "a) Is not correct. Assuming that testers could check the ease of changing the currency exchange system then it would be done by maintainability testing rather than maintenance testing, so this is not a trigger for maintenance testing<br>b) Is correct. A system modification (such as a fix or enhancement) is an example of a trigger for maintenance testing. The removal of the refund option of the currency exchange system was a fix that would lead to maintenance testing<br>c) Is not correct. If the agile team has started developing a user story that adds a new customer loyalty feature to the currency exchange system, then this will result in them testing the new feature, and then they would perform regression testing. No maintenance testing is required in this situation<br>d) Is not correct. Reconfiguration of the currency exchange system to support both the local language and English currency transactions is not a system modification, a change to the operational environment, or a system retirement, which are the three triggers for maintenance testing",
        vi: "a) Không đúng. Giả sử tester có thể kiểm tra mức độ dễ thay đổi của hệ thống, thì việc đó được thực hiện bằng kiểm thử khả năng bảo trì (maintainability testing) chứ không phải kiểm thử bảo trì (maintenance testing), nên đây không phải trigger cho kiểm thử bảo trì<br>b) Đúng. Một sửa đổi hệ thống (như bản sửa lỗi hoặc cải tiến) là ví dụ về trigger cho kiểm thử bảo trì. Việc gỡ bỏ tùy chọn hoàn tiền là một bản sửa sẽ dẫn đến kiểm thử bảo trì<br>c) Không đúng. Nếu nhóm agile bắt đầu phát triển user story bổ sung tính năng khách hàng thân thiết mới, họ sẽ kiểm thử tính năng mới đó rồi thực hiện kiểm thử hồi quy (regression testing). Tình huống này không cần kiểm thử bảo trì<br>d) Không đúng. Cấu hình lại hệ thống để hỗ trợ giao dịch bằng cả ngôn ngữ địa phương và tiếng Anh không phải là sửa đổi hệ thống, thay đổi môi trường vận hành, hay ngừng sử dụng hệ thống (retirement) – ba trigger của kiểm thử bảo trì"
      },
      tip: "Ba trigger của maintenance testing: sửa đổi (modification), thay đổi môi trường vận hành / migration (upgrade), và ngừng sử dụng (retirement). Đừng nhầm maintenance testing (kiểm thử khi bảo trì) với maintainability testing (kiểm thử đặc tính dễ bảo trì)."
    },
    {
      id: "D-15", num: "15", ch: 3, lo: "FL-3.1.1", k: "K1", pick: 1,
      q: { en: "Which of the following CANNOT be examined by static testing?",
           vi: "Đối tượng nào sau đây KHÔNG THỂ được xem xét bằng kiểm thử tĩnh (static testing)?" },
      figure: null,
      options: [
        { key: "a", en: "Contract", vi: "Hợp đồng" },
        { key: "b", en: "Test plan", vi: "Kế hoạch kiểm thử (test plan)" },
        { key: "c", en: "Encrypted code", vi: "Mã đã được mã hóa (encrypted code)" },
        { key: "d", en: "Test charter", vi: "Test charter" }
      ],
      answer: ["c"],
      explain: {
        en: "a) Is not correct. Most work products can be examined using some form of static testing, and a contract must be interpretable by humans and so could be reviewed, which is a form of static testing<br>b) Is not correct. Most work products can be examined using some form of static testing, and a test plan must be interpretable by humans and so could be reviewed, which is a form of static testing<br>c) Is correct. Most work products can be examined using some form of static testing; however it is not suitable for work products that are too complex for human interpretation and should not be analyzed by tools, and encrypted code is too complex for humans and if it is properly encrypted it will not be analyzable by most tools<br>d) Is not correct. Most work products can be examined using some form of static testing, and a test charter must be interpretable by humans and so could be reviewed, which is a form of static testing",
        vi: "a) Không đúng. Hầu hết work product đều có thể được xem xét bằng một hình thức kiểm thử tĩnh nào đó; hợp đồng phải đọc hiểu được bởi con người nên có thể được review – một hình thức kiểm thử tĩnh<br>b) Không đúng. Hầu hết work product đều có thể được xem xét bằng một hình thức kiểm thử tĩnh nào đó; test plan phải đọc hiểu được bởi con người nên có thể được review – một hình thức kiểm thử tĩnh<br>c) Đúng. Hầu hết work product đều có thể được xem xét bằng kiểm thử tĩnh; tuy nhiên, nó không phù hợp với các work product quá phức tạp để con người diễn giải và cũng không nên được phân tích bằng công cụ. Mã đã mã hóa quá phức tạp với con người, và nếu được mã hóa đúng cách thì hầu hết công cụ sẽ không phân tích được<br>d) Không đúng. Hầu hết work product đều có thể được xem xét bằng một hình thức kiểm thử tĩnh nào đó; test charter phải đọc hiểu được bởi con người nên có thể được review – một hình thức kiểm thử tĩnh"
      },
      tip: "Điều kiện để kiểm thử tĩnh: work product phải đọc và hiểu được (bởi người) hoặc có cấu trúc để công cụ phân tích. Tài liệu phi kỹ thuật như hợp đồng vẫn review được; thứ không đọc được như mã đã mã hóa hay phần mềm bên thứ ba vì lý do pháp lý thì không."
    },
    {
      id: "D-16", num: "16", ch: 3, lo: "FL-3.1.2", k: "K2", pick: 1,
      q: { en: "Which of the following statements about the value of static testing is CORRECT?",
           vi: "Phát biểu nào sau đây về giá trị của kiểm thử tĩnh là ĐÚNG?" },
      figure: null,
      options: [
        { key: "a", en: "The defect types found by static testing are different from the defect types that can be found by dynamic testing", vi: "Các loại defect mà kiểm thử tĩnh tìm thấy khác với các loại defect mà kiểm thử động có thể tìm thấy" },
        { key: "b", en: "Dynamic testing can detect the defect types that can be found by static testing plus some additional defect types", vi: "Kiểm thử động có thể phát hiện các loại defect mà kiểm thử tĩnh tìm thấy, cộng thêm một số loại defect khác" },
        { key: "c", en: "Dynamic testing can identify some of the defects that can be found by static testing but not all of them", vi: "Kiểm thử động có thể xác định một số defect mà kiểm thử tĩnh tìm thấy, nhưng không phải tất cả" },
        { key: "d", en: "Static testing can identify the defect types that can be found by dynamic testing as well as some extra defect types", vi: "Kiểm thử tĩnh có thể xác định các loại defect mà kiểm thử động tìm thấy, cùng với một số loại defect bổ sung" }
      ],
      answer: ["c"],
      explain: {
        en: "Some defect types that can only be detected by static testing, such as unreachable code, design patterns not implemented as desired and defects in non-executable work products. Some defect types that can be found by both static testing and dynamic testing, such as a programming defect that can be observed by a reviewer in a code review and which causes an observable failure during dynamic testing. And some defect types that can only be detected by dynamic testing, such as performance issues or memory issues that can only be observed when executing the code or system.<br>Thus:<br>a) Is not correct<br>b) Is not correct<br>c) Is correct<br>d) Is not correct",
        vi: "Có những loại defect chỉ phát hiện được bằng kiểm thử tĩnh, như mã không thể truy cập tới (unreachable code), design pattern không được hiện thực như mong muốn, và defect trong các work product không thực thi được. Có những loại defect có thể được tìm thấy bằng cả kiểm thử tĩnh và kiểm thử động, như một defect lập trình mà người review có thể nhận ra khi review mã và cũng gây ra failure quan sát được khi kiểm thử động. Và có những loại defect chỉ phát hiện được bằng kiểm thử động, như vấn đề hiệu năng hoặc vấn đề bộ nhớ chỉ quan sát được khi chạy mã hoặc hệ thống.<br>Vì vậy:<br>a) Không đúng<br>b) Không đúng<br>c) Đúng<br>d) Không đúng"
      },
      tip: "Hình dung hai vòng tròn giao nhau: tĩnh và động có vùng chung, nhưng mỗi bên có phần riêng. Mọi phát biểu kiểu “hoàn toàn khác nhau” hoặc “bên này bao trùm bên kia” đều sai."
    },
    {
      id: "D-17", num: "17", ch: 3, lo: "FL-3.2.2", k: "K2", pick: 1,
      q: { en: "Given the following descriptions of review activities:<ol><li>Detected anomalies are deliberated upon, and determinations are reached regarding their status, ownership, and any further steps needed</li><li>Defects are recorded, and any needed updates are addressed prior to the acceptance of the work product</li><li>Reviewers employ techniques to come up with suggestions and questions about the work product and to spot anomalies</li><li>The objective of the review and its schedule are established to ensure a focused and efficient review</li><li>Participants are provided with access to the item being reviewed</li></ol>Which of the following is the CORRECT sequence in the review process of the activities that correspond to the descriptions?",
           vi: "Cho các mô tả hoạt động review sau:<ol><li>Các bất thường (anomaly) đã phát hiện được thảo luận, và đưa ra quyết định về trạng thái, người chịu trách nhiệm và các bước tiếp theo cần thiết</li><li>Defect được ghi nhận, và các cập nhật cần thiết được xử lý trước khi work product được chấp nhận</li><li>Người review áp dụng các kỹ thuật để đưa ra đề xuất, câu hỏi về work product và phát hiện bất thường</li><li>Mục tiêu và lịch trình của review được xác lập để bảo đảm review tập trung và hiệu quả</li><li>Những người tham gia được cấp quyền truy cập vào đối tượng được review</li></ol>Phương án nào sau đây là trình tự ĐÚNG trong quy trình review của các hoạt động tương ứng với các mô tả trên?" },
      figure: null,
      options: [
        { key: "a", en: "4 → 3 → 5 → 2 → 1", vi: "4 → 3 → 5 → 2 → 1" },
        { key: "b", en: "4 → 5 → 3 → 1 → 2", vi: "4 → 5 → 3 → 1 → 2" },
        { key: "c", en: "5 → 4 → 1 → 3 → 2", vi: "5 → 4 → 1 → 3 → 2" },
        { key: "d", en: "5 → 4 → 3 → 2 → 1", vi: "5 → 4 → 3 → 2 → 1" }
      ],
      answer: ["b"],
      explain: {
        en: "The five listed descriptions and the corresponding review process activities are:<br>1. This describes part of the ‘communication and analysis’ activity<br>2. This describes part of the ‘fixing and reporting’ activity<br>3. This describes part of the ‘individual review’ activity<br>4. This describes part of the ‘planning’ activity<br>5. This describes part of the ‘review initiation’ activity<br>The generic review process from ISO/IEC 20246, which is outlined in the syllabus, comprises the following activities in this logical order:<br>• Planning (4)<br>• Review initiation (5)<br>• Individual review (3)<br>• Communication and analysis (1)<br>• Fixing and reporting (2)<br>Thus:<br>a) Is not correct<br>b) Is correct. The correct sequence of activities is: 4 → 5 → 3 → 1 → 2<br>c) Is not correct<br>d) Is not correct",
        vi: "Năm mô tả và các hoạt động tương ứng trong quy trình review là:<br>1. Mô tả một phần của hoạt động “trao đổi và phân tích” (communication and analysis)<br>2. Mô tả một phần của hoạt động “sửa chữa và báo cáo” (fixing and reporting)<br>3. Mô tả một phần của hoạt động “review cá nhân” (individual review)<br>4. Mô tả một phần của hoạt động “lập kế hoạch” (planning)<br>5. Mô tả một phần của hoạt động “khởi động review” (review initiation)<br>Quy trình review chung theo ISO/IEC 20246, được trình bày trong syllabus, gồm các hoạt động theo thứ tự logic sau:<br>• Lập kế hoạch (4)<br>• Khởi động review (5)<br>• Review cá nhân (3)<br>• Trao đổi và phân tích (1)<br>• Sửa chữa và báo cáo (2)<br>Vì vậy:<br>a) Không đúng<br>b) Đúng. Trình tự đúng là: 4 → 5 → 3 → 1 → 2<br>c) Không đúng<br>d) Không đúng"
      },
      tip: "Thuộc lòng năm bước: Planning → Initiation → Individual review → Communication &amp; analysis → Fixing &amp; reporting. Đề thường mô tả hoạt động bằng lời rồi bắt bạn sắp xếp, nên hãy nhận diện từ khóa: “mục tiêu, lịch” là planning; “cấp quyền truy cập” là initiation."
    },
    {
      id: "D-18", num: "18", ch: 3, lo: "FL-3.2.3", k: "K1", pick: 1,
      q: { en: "Which participant in the review process is responsible for ensuring that the review meetings run effectively and that everyone at the meetings can voice their opinions freely?",
           vi: "Người tham gia nào trong quy trình review chịu trách nhiệm bảo đảm các buổi họp review diễn ra hiệu quả và mọi người trong buổi họp có thể tự do nêu ý kiến?" },
      figure: null,
      options: [
        { key: "a", en: "Manager", vi: "Quản lý (manager)" },
        { key: "b", en: "Moderator", vi: "Người điều phối (moderator)" },
        { key: "c", en: "Chairperson", vi: "Chủ tọa (chairperson)" },
        { key: "d", en: "Review Leader", vi: "Trưởng nhóm review (review leader)" }
      ],
      answer: ["b"],
      explain: {
        en: "a) Is not correct. The manager is responsible for deciding what needs to be reviewed and allocating resources, such as staff and time, for the review<br>b) Is correct. The moderator (or facilitator) is responsible for ensuring that the review meetings run effectively, including managing time, mediating discussions, and creating a safe environment where everyone can voice their opinions freely<br>c) Is not correct. The chairperson is not a recognized role in reviews<br>d) Is not correct. The review leader is responsible for overseeing the review process, such as selecting the review team members, scheduling review meetings, and ensuring that the review is completed successfully",
        vi: "a) Không đúng. Manager chịu trách nhiệm quyết định cần review cái gì và phân bổ nguồn lực như nhân sự và thời gian cho review<br>b) Đúng. Moderator (hay facilitator) chịu trách nhiệm bảo đảm các buổi họp review diễn ra hiệu quả, bao gồm quản lý thời gian, hòa giải thảo luận và tạo môi trường an toàn để mọi người tự do nêu ý kiến<br>c) Không đúng. Chairperson không phải là vai trò được công nhận trong review<br>d) Không đúng. Review leader chịu trách nhiệm điều hành toàn bộ quy trình review, như chọn thành viên nhóm review, lên lịch họp review và bảo đảm review hoàn tất thành công"
      },
      tip: "Phân biệt hai vai trò hay nhầm: review leader lo “tổ chức” (chọn người, lên lịch, bảo đảm hoàn tất); moderator lo “điều hành buổi họp” (giữ giờ, hòa giải, tạo không khí an toàn)."
    },
    {
      id: "D-19", num: "19", ch: 4, lo: "FL-4.1.1", k: "K2", pick: 1,
      q: { en: "You perform system testing of an e-commerce web application and are provided with the following requirement:<br><br><i>REQ 05-017. If the total cost of purchases exceeds $100, the customer gets a 5% discount on subsequent purchases. Otherwise, the customer does not receive a discount.</i><br><br>Which test techniques will be MOST helpful in designing test cases based on this requirement?",
           vi: "Bạn thực hiện kiểm thử hệ thống (system testing) cho một ứng dụng web thương mại điện tử và được cung cấp yêu cầu sau:<br><br><i>REQ 05-017. Nếu tổng giá trị mua hàng vượt quá $100, khách hàng được giảm giá 5% cho các lần mua tiếp theo. Ngược lại, khách hàng không được giảm giá.</i><br><br>Những kỹ thuật kiểm thử nào sẽ HỮU ÍCH NHẤT để thiết kế test case dựa trên yêu cầu này?" },
      figure: null,
      options: [
        { key: "a", en: "White-box test techniques", vi: "Kỹ thuật kiểm thử hộp trắng (white-box)" },
        { key: "b", en: "Black-box test techniques", vi: "Kỹ thuật kiểm thử hộp đen (black-box)" },
        { key: "c", en: "Experience-based test techniques", vi: "Kỹ thuật kiểm thử dựa trên kinh nghiệm (experience-based)" },
        { key: "d", en: "Risk-based test techniques", vi: "Kỹ thuật kiểm thử dựa trên rủi ro (risk-based)" }
      ],
      answer: ["b"],
      explain: {
        en: "a) Is not correct. The document does not refer to the test object's internal structure but specifies the desired behavior of the test object. Therefore, white-box test techniques will not be helpful in designing test cases<br>b) Is correct. The document is a requirement that specifies the desired behavior of the test object. Therefore, the most suitable test techniques in this case are the black-box test techniques (e.g., Boundary Value Analysis or Decision Table Testing)<br>c) Is not correct. Although experience-based test techniques can be used to design test cases based on this document, black-box test techniques will be more suitable. The document describes a precise business rule and, in addition, wording like \"exceeds $100\" suggests the existence of important equivalence partition boundaries that should be tested using black-box test techniques like Boundary Value Analysis<br>d) Is not correct. Risk-based test techniques are not a recognized type of test technique",
        vi: "a) Không đúng. Tài liệu không đề cập đến cấu trúc bên trong của đối tượng kiểm thử mà đặc tả hành vi mong muốn của nó. Vì vậy kỹ thuật hộp trắng sẽ không hữu ích để thiết kế test case<br>b) Đúng. Tài liệu là một yêu cầu đặc tả hành vi mong muốn của đối tượng kiểm thử. Vì vậy kỹ thuật phù hợp nhất ở đây là kỹ thuật hộp đen (ví dụ: phân tích giá trị biên – Boundary Value Analysis, hoặc kiểm thử bảng quyết định – Decision Table Testing)<br>c) Không đúng. Dù có thể dùng kỹ thuật dựa trên kinh nghiệm để thiết kế test case từ tài liệu này, kỹ thuật hộp đen sẽ phù hợp hơn. Tài liệu mô tả một quy tắc nghiệp vụ chính xác, và cách diễn đạt như “vượt quá $100” cho thấy tồn tại các biên phân vùng tương đương quan trọng cần được kiểm thử bằng kỹ thuật hộp đen như phân tích giá trị biên<br>d) Không đúng. “Kỹ thuật kiểm thử dựa trên rủi ro” không phải là một loại kỹ thuật kiểm thử được công nhận"
      },
      tip: "Thấy đặc tả có ngưỡng số (“vượt quá $100”) là nghĩ ngay đến EP/BVA. Ngoài thực tế, hãy test các giá trị $100, $100.01 và hỏi lại BA xem “vượt quá” có bao gồm $100 hay không."
    },
    {
      id: "D-20", num: "20", ch: 4, lo: "FL-4.2.1", k: "K3", pick: 2,
      q: { en: "The system for selling cinema tickets calculates the discount type based on the client's birth year (BY) and on the current year (CY) as follows:<br><br>Let D be the difference between CY and BY, that is, D = CY – BY<ul><li>If D &lt; 0 then print the error message \"birth year cannot be greater than current year\"</li><li>If 0 ≤ D &lt; 18 then apply the student discount</li><li>If 18 ≤ D &lt; 65 then apply no discount</li><li>If D ≥ 65 then apply the pensioner discount</li></ul>Your test suite already contains two test cases:<ul><li>BY = 1990, CY = 2020, expected result: no discount</li><li>BY = 2030, CY = 2029, expected result: print the error message</li></ul>Which of the following test data sets should be added to achieve full valid equivalence partitioning coverage for the discount type?",
           vi: "Hệ thống bán vé xem phim tính loại giảm giá dựa trên năm sinh (BY) và năm hiện tại (CY) của khách hàng như sau:<br><br>Gọi D là hiệu giữa CY và BY, tức D = CY – BY<ul><li>Nếu D &lt; 0 thì in thông báo lỗi \"birth year cannot be greater than current year\"</li><li>Nếu 0 ≤ D &lt; 18 thì áp dụng giảm giá học sinh/sinh viên</li><li>Nếu 18 ≤ D &lt; 65 thì không giảm giá</li><li>Nếu D ≥ 65 thì áp dụng giảm giá người hưu trí</li></ul>Bộ test của bạn đã có hai test case:<ul><li>BY = 1990, CY = 2020, kết quả mong đợi: không giảm giá</li><li>BY = 2030, CY = 2029, kết quả mong đợi: in thông báo lỗi</li></ul>Cần bổ sung những bộ dữ liệu test nào sau đây để đạt độ bao phủ đầy đủ các phân vùng tương đương hợp lệ (valid equivalence partitioning coverage) cho loại giảm giá?" },
      figure: null,
      options: [
        { key: "a", en: "BY = 2001, CY = 2065", vi: "BY = 2001, CY = 2065" },
        { key: "b", en: "BY = 1900, CY = 1965", vi: "BY = 1900, CY = 1965" },
        { key: "c", en: "BY = 1965, CY = 1900", vi: "BY = 1965, CY = 1900" },
        { key: "d", en: "BY = 2011, CY = 2029", vi: "BY = 2011, CY = 2029" },
        { key: "e", en: "BY = 2000, CY = 2000", vi: "BY = 2000, CY = 2000" }
      ],
      answer: ["b", "e"],
      explain: {
        en: "There are two equivalence partitions that are not yet covered, which correspond to \"student discount\" and \"pensioner discount\".<br>a) Is not correct. CY – BY = 64, so these inputs correspond to the already covered \"no discount\" partition<br>b) Is correct. CY – BY = 65, so these inputs correspond to a partition that is not yet covered (\"pensioner discount\")<br>c) Is not correct. CY – BY = –65, so these inputs correspond to the already covered \"error message\" partition<br>d) Is not correct. CY – BY = 18, so these inputs correspond to the already covered \"no discount\" partition<br>e) Is correct. CY – BY = 0, so these inputs correspond to a partition that is not yet covered (\"student discount\")",
        vi: "Có hai phân vùng tương đương chưa được bao phủ, tương ứng với “giảm giá học sinh/sinh viên” và “giảm giá người hưu trí”.<br>a) Không đúng. CY – BY = 64, nên dữ liệu này thuộc phân vùng “không giảm giá” đã được bao phủ<br>b) Đúng. CY – BY = 65, nên dữ liệu này thuộc phân vùng chưa được bao phủ (“giảm giá người hưu trí”)<br>c) Không đúng. CY – BY = –65, nên dữ liệu này thuộc phân vùng “thông báo lỗi” đã được bao phủ<br>d) Không đúng. CY – BY = 18, nên dữ liệu này thuộc phân vùng “không giảm giá” đã được bao phủ<br>e) Đúng. CY – BY = 0, nên dữ liệu này thuộc phân vùng chưa được bao phủ (“giảm giá học sinh/sinh viên”)"
      },
      tip: "Với bài EP, hãy tính giá trị dẫn xuất (ở đây là D) cho từng phương án rồi đánh dấu phân vùng; đừng nhìn số năm “có vẻ già/trẻ”. Kiểm tra kỹ dấu ≤ và &lt; ở biên: D = 18 đã thuộc “không giảm giá”."
    },
    {
      id: "D-21", num: "21", ch: 4, lo: "FL-4.2.2", k: "K3", pick: 1,
      q: { en: "You are testing a temperature control system for a horticultural cold storage facility. The system receives the temperature (in full degrees Celsius) as the input. If the temperature is between 0 and 2 degrees inclusive, the system displays the message \"temperature OK\". For lower temperatures, the system displays the message \"temperature too low\" and for higher temperatures it displays the message \"temperature too high\".<br><br>Using two-value boundary value analysis, which of the following sets of test inputs provides the highest level of boundary value coverage?",
           vi: "Bạn đang kiểm thử hệ thống điều khiển nhiệt độ cho kho lạnh bảo quản nông sản. Hệ thống nhận đầu vào là nhiệt độ (số nguyên độ C). Nếu nhiệt độ nằm trong khoảng từ 0 đến 2 độ (bao gồm cả hai đầu), hệ thống hiển thị \"temperature OK\". Với nhiệt độ thấp hơn, hệ thống hiển thị \"temperature too low\", và với nhiệt độ cao hơn thì hiển thị \"temperature too high\".<br><br>Áp dụng phân tích giá trị biên hai giá trị (two-value boundary value analysis), bộ đầu vào test nào sau đây đạt mức độ bao phủ giá trị biên cao nhất?" },
      figure: null,
      options: [
        { key: "a", en: "–1, 3", vi: "–1, 3" },
        { key: "b", en: "0, 2", vi: "0, 2" },
        { key: "c", en: "–1, 0, 2, 3", vi: "–1, 0, 2, 3" },
        { key: "d", en: "–2, 0, 2, 4", vi: "–2, 0, 2, 4" }
      ],
      answer: ["c"],
      explain: {
        en: "There are three equivalence partitions: {..., –2, –1}, {0, 1, 2}, {3, 4, ...}. For 2-value BVA all the boundary values for all the equivalence partitions must be covered.<br>The boundary values are –1 (for the \"temperature too low\" partition), 0, 2 (for the \"temperature OK\" partition) and 3 (for the \"temperature too high\" partition).<br>Thus:<br>a) Is not correct<br>b) Is not correct<br>c) Is correct. The correct option is: –1, 0, 2, 3<br>d) Is not correct",
        vi: "Có ba phân vùng tương đương: {..., –2, –1}, {0, 1, 2}, {3, 4, ...}. Với BVA hai giá trị, phải bao phủ tất cả các giá trị biên của mọi phân vùng tương đương.<br>Các giá trị biên là –1 (của phân vùng \"temperature too low\"), 0 và 2 (của phân vùng \"temperature OK\") và 3 (của phân vùng \"temperature too high\").<br>Vì vậy:<br>a) Không đúng<br>b) Không đúng<br>c) Đúng. Phương án đúng là: –1, 0, 2, 3<br>d) Không đúng"
      },
      tip: "BVA hai giá trị: với mỗi biên lấy giá trị biên và giá trị liền kề ở phân vùng bên cạnh. Vẽ trục số và liệt kê phân vùng trước khi chọn; phương án d chứa –2 và 4 không phải giá trị biên."
    },
    {
      id: "D-22", num: "22", ch: 4, lo: "FL-4.2.3", k: "K3", pick: 1,
      q: { en: "You are designing test cases based on the following decision table.<br><br>So far you have designed the following test cases:<ul><li>TC1: 19-year-old, unregistered man with no experience; expected result: category A</li><li>TC2: 65-year-old, unregistered woman with 5 years of experience; expected result: category B</li><li>TC3: 66-year-old, registered man with no experience; expected result: category C</li><li>TC4: 65-year-old, registered woman with 4 years of experience; expected result: category D</li></ul>Which of the following test cases, when added to the existing set of test cases, will increase the decision table coverage?",
           vi: "Bạn đang thiết kế test case dựa trên bảng quyết định (decision table) sau.<br><br>Đến nay bạn đã thiết kế các test case sau:<ul><li>TC1: nam 19 tuổi, chưa đăng ký, không có kinh nghiệm; kết quả mong đợi: hạng A</li><li>TC2: nữ 65 tuổi, chưa đăng ký, có 5 năm kinh nghiệm; kết quả mong đợi: hạng B</li><li>TC3: nam 66 tuổi, đã đăng ký, không có kinh nghiệm; kết quả mong đợi: hạng C</li><li>TC4: nữ 65 tuổi, đã đăng ký, có 4 năm kinh nghiệm; kết quả mong đợi: hạng D</li></ul>Test case nào sau đây, khi bổ sung vào bộ test hiện có, sẽ làm tăng độ bao phủ bảng quyết định (decision table coverage)?" },
      figure: {
        en: "<table><thead><tr><th></th><th>R1</th><th>R2</th><th>R3</th><th>R4</th><th>R5</th><th>R6</th><th>R7</th></tr></thead><tbody><tr><th>C1: Age</th><td>0-18</td><td>19-65</td><td>19-65</td><td>&gt;65</td><td>0-18</td><td>19-65</td><td>&gt;65</td></tr><tr><th>C2: Experience</th><td>-</td><td>0-4</td><td>&gt;4</td><td>-</td><td>-</td><td>-</td><td>-</td></tr><tr><th>C3: Registered?</th><td>NO</td><td>NO</td><td>NO</td><td>NO</td><td>YES</td><td>YES</td><td>YES</td></tr><tr><th>Category</th><td>A</td><td>A</td><td>B</td><td>B</td><td>B</td><td>D</td><td>C</td></tr></tbody></table>",
        vi: "<table><thead><tr><th></th><th>R1</th><th>R2</th><th>R3</th><th>R4</th><th>R5</th><th>R6</th><th>R7</th></tr></thead><tbody><tr><th>C1: Tuổi</th><td>0-18</td><td>19-65</td><td>19-65</td><td>&gt;65</td><td>0-18</td><td>19-65</td><td>&gt;65</td></tr><tr><th>C2: Kinh nghiệm (năm)</th><td>-</td><td>0-4</td><td>&gt;4</td><td>-</td><td>-</td><td>-</td><td>-</td></tr><tr><th>C3: Đã đăng ký?</th><td>NO</td><td>NO</td><td>NO</td><td>NO</td><td>YES</td><td>YES</td><td>YES</td></tr><tr><th>Hạng (Category)</th><td>A</td><td>A</td><td>B</td><td>B</td><td>B</td><td>D</td><td>C</td></tr></tbody></table>"
      },
      options: [
        { key: "a", en: "66-year-old, unregistered man with no experience; expected result: category B", vi: "Nam 66 tuổi, chưa đăng ký, không có kinh nghiệm; kết quả mong đợi: hạng B" },
        { key: "b", en: "55-year-old, unregistered woman with 2 years of experience; expected result: category A", vi: "Nữ 55 tuổi, chưa đăng ký, có 2 năm kinh nghiệm; kết quả mong đợi: hạng A" },
        { key: "c", en: "19-year-old, registered woman with 5 years of experience; expected result: category D", vi: "Nữ 19 tuổi, đã đăng ký, có 5 năm kinh nghiệm; kết quả mong đợi: hạng D" },
        { key: "d", en: "No additional test case can increase the already achieved decision table coverage", vi: "Không có test case bổ sung nào có thể làm tăng độ bao phủ bảng quyết định đã đạt được" }
      ],
      answer: ["a"],
      explain: {
        en: "Test cases TC1, TC2, TC3 and TC4 cover, respectively, rules R2, R3, R7 and R6 in the decision table.<br>a) Is correct. The conditions \"66-year-old\", \"unregistered\" and \"no experience\" match rule R4, which is not covered by the existing test cases, so after adding this test case, the decision table coverage will increase<br>b) Is not correct. The conditions \"55-year-old\", \"unregistered\" and \"2 years of experience\" match rule R2, already covered by TC1. So adding this test case will not increase the coverage<br>c) Is not correct. The conditions \"19-year-old\", \"registered\" and \"5 years of experience\" match rule R6, already covered by TC4. So adding this test case will not increase the coverage<br>d) Is not correct. The existing test cases cover only 4 out of 7 columns of the decision table. The coverage can be increased by adding test cases that cover yet uncovered columns, that is, R1, R4 and R5",
        vi: "Các test case TC1, TC2, TC3 và TC4 lần lượt bao phủ các quy tắc R2, R3, R7 và R6 trong bảng quyết định.<br>a) Đúng. Các điều kiện “66 tuổi”, “chưa đăng ký” và “không có kinh nghiệm” khớp với quy tắc R4, chưa được bộ test hiện có bao phủ, nên sau khi thêm test case này, độ bao phủ bảng quyết định sẽ tăng<br>b) Không đúng. Các điều kiện “55 tuổi”, “chưa đăng ký” và “2 năm kinh nghiệm” khớp với quy tắc R2, đã được TC1 bao phủ. Thêm test case này không làm tăng độ bao phủ<br>c) Không đúng. Các điều kiện “19 tuổi”, “đã đăng ký” và “5 năm kinh nghiệm” khớp với quy tắc R6, đã được TC4 bao phủ. Thêm test case này không làm tăng độ bao phủ<br>d) Không đúng. Các test case hiện có chỉ bao phủ 4 trên 7 cột của bảng quyết định. Có thể tăng độ bao phủ bằng cách thêm test case cho các cột chưa được bao phủ, cụ thể là R1, R4 và R5"
      },
      tip: "Ánh xạ từng test case vào đúng một cột trước, chú ý biên của khoảng (65 tuổi vẫn thuộc 19-65) và ô “-” (không quan tâm). Sau đó chỉ cần tìm phương án rơi vào cột chưa được bao phủ."
    },
    {
      id: "D-23", num: "23", ch: 4, lo: "FL-4.2.4", k: "K3", pick: 1,
      q: { en: "You are applying state transition testing to the hotel room reservation system modeled by the following state transition table, with 4 states and 5 different events.<br><br>Assuming all test cases start in the ‘Requesting’ state, which of the following test cases, represented as sequences of events, achieves the highest valid transitions coverage?",
           vi: "Bạn đang áp dụng kiểm thử chuyển trạng thái (state transition testing) cho hệ thống đặt phòng khách sạn được mô hình hóa bằng bảng chuyển trạng thái sau, gồm 4 trạng thái và 5 sự kiện khác nhau.<br><br>Giả sử mọi test case đều bắt đầu ở trạng thái “Requesting”, test case nào sau đây (biểu diễn dưới dạng chuỗi sự kiện) đạt độ bao phủ chuyển trạng thái hợp lệ (valid transitions coverage) cao nhất?" },
      figure: {
        en: "<table><thead><tr><th rowspan=\"2\">State</th><th colspan=\"5\">Events</th></tr><tr><th>Available</th><th>NotAvailable</th><th>ChangeRoom</th><th>Cancel</th><th>Pay</th></tr></thead><tbody><tr><th>S1: Requesting</th><td>S2</td><td>S3</td><td></td><td></td><td></td></tr><tr><th>S2: Confirmed</th><td></td><td></td><td>S1</td><td>S4</td><td>S4</td></tr><tr><th>S3: Waiting list</th><td>S2</td><td></td><td></td><td>S4</td><td></td></tr><tr><th>S4: End</th><td></td><td></td><td></td><td></td><td></td></tr></tbody></table>",
        vi: "<table><thead><tr><th rowspan=\"2\">Trạng thái</th><th colspan=\"5\">Sự kiện</th></tr><tr><th>Available</th><th>NotAvailable</th><th>ChangeRoom</th><th>Cancel</th><th>Pay</th></tr></thead><tbody><tr><th>S1: Requesting (đang yêu cầu)</th><td>S2</td><td>S3</td><td></td><td></td><td></td></tr><tr><th>S2: Confirmed (đã xác nhận)</th><td></td><td></td><td>S1</td><td>S4</td><td>S4</td></tr><tr><th>S3: Waiting list (danh sách chờ)</th><td>S2</td><td></td><td></td><td>S4</td><td></td></tr><tr><th>S4: End (kết thúc)</th><td></td><td></td><td></td><td></td><td></td></tr></tbody></table>"
      },
      options: [
        { key: "a", en: "NotAvailable, Available, ChangeRoom, NotAvailable, Cancel", vi: "NotAvailable, Available, ChangeRoom, NotAvailable, Cancel" },
        { key: "b", en: "Available, ChangeRoom, NotAvailable, Available, Pay", vi: "Available, ChangeRoom, NotAvailable, Available, Pay" },
        { key: "c", en: "Available, ChangeRoom, Available, ChangeRoom, NotAvailable", vi: "Available, ChangeRoom, Available, ChangeRoom, NotAvailable" },
        { key: "d", en: "NotAvailable, Cancel, ChangeRoom, Available, Pay", vi: "NotAvailable, Cancel, ChangeRoom, Available, Pay" }
      ],
      answer: ["b"],
      explain: {
        en: "a) Is not correct. This sequence of five events covers 4 different valid transitions (both \"NotAvailable\" events correspond to the same transition between S1 and S3). This test case covers 4 out of 7 valid transitions<br>b) Is correct. This sequence of five events covers 5 different transitions (the first \"Available\" event corresponds to a transition between S1 and S2, and the second \"Available\" event corresponds to a transition between S3 and S2, so two different transitions are covered). This test case covers 5 out of 7 valid transitions and achieves the highest valid transitions coverage<br>c) Is not correct. This sequence of five events covers 3 different transitions (both \"Available\" events correspond to the same transition from S1 to S2; both \"ChangeRoom\" events correspond to the same transition from S2 to S1). This test case covers 3 out of 7 valid transitions<br>d) Is not correct. This sequence of five events does not represent a feasible test case, because after \"Cancel\" the system ends up in the End state and no further valid transitions can be executed",
        vi: "a) Không đúng. Chuỗi năm sự kiện này bao phủ 4 chuyển trạng thái hợp lệ khác nhau (cả hai sự kiện \"NotAvailable\" đều ứng với cùng một chuyển trạng thái S1 → S3). Test case này bao phủ 4/7 chuyển trạng thái hợp lệ<br>b) Đúng. Chuỗi năm sự kiện này bao phủ 5 chuyển trạng thái khác nhau (sự kiện \"Available\" thứ nhất ứng với S1 → S2, sự kiện \"Available\" thứ hai ứng với S3 → S2, nên đây là hai chuyển trạng thái khác nhau). Test case này bao phủ 5/7 chuyển trạng thái hợp lệ và đạt độ bao phủ cao nhất<br>c) Không đúng. Chuỗi năm sự kiện này bao phủ 3 chuyển trạng thái khác nhau (cả hai \"Available\" đều là S1 → S2; cả hai \"ChangeRoom\" đều là S2 → S1). Test case này bao phủ 3/7 chuyển trạng thái hợp lệ<br>d) Không đúng. Chuỗi năm sự kiện này không phải là test case khả thi, vì sau \"Cancel\" hệ thống ở trạng thái End và không thể thực hiện thêm chuyển trạng thái hợp lệ nào"
      },
      tip: "Lần theo từng bước và ghi cặp (trạng thái, sự kiện), không đếm theo tên sự kiện: cùng một sự kiện ở hai trạng thái khác nhau là hai chuyển trạng thái khác nhau. Luôn kiểm tra tính khả thi: sau trạng thái kết thúc thì chuỗi phải dừng."
    },
    {
      id: "D-24", num: "24", ch: 4, lo: "FL-4.3.1", k: "K2", pick: 1,
      q: { en: "Your test suite S for a program P achieves 100% statement coverage. It consists of three test cases, each of which achieves 50% statement coverage.<br><br>Which of the following statements is CORRECT?",
           vi: "Bộ test S của bạn cho chương trình P đạt 100% độ bao phủ câu lệnh (statement coverage). Bộ test gồm ba test case, mỗi test case đạt 50% độ bao phủ câu lệnh.<br><br>Phát biểu nào sau đây là ĐÚNG?" },
      figure: null,
      options: [
        { key: "a", en: "Executing S will cause all possible failures in P", vi: "Thực thi S sẽ gây ra mọi failure có thể có trong P" },
        { key: "b", en: "S achieves 100% branch coverage for P", vi: "S đạt 100% độ bao phủ nhánh (branch coverage) cho P" },
        { key: "c", en: "Every executable statement in P containing a defect has been run at least once during the execution of S", vi: "Mọi câu lệnh thực thi được trong P có chứa defect đều đã được chạy ít nhất một lần trong quá trình thực thi S" },
        { key: "d", en: "After removing one test case from S, the remaining two test cases will still achieve 100% statement coverage", vi: "Sau khi loại bỏ một test case khỏi S, hai test case còn lại vẫn đạt 100% độ bao phủ câu lệnh" }
      ],
      answer: ["c"],
      explain: {
        en: "a) Is not correct. A statement with a defect, when executed, does not have to cause a failure. For example, a statement x := y / z will cause a failure only when z equals 0<br>b) Is not correct. 100% statement coverage does not guarantee 100% branch coverage. For example, a test case with x=0 for the code<br><code>1. IF (x=0) THEN<br>2. A;<br>3. ENDIF</code><br>achieves 100% statement coverage but does not cover the branch from 1 to 3<br>c) Is correct. 100% statement coverage means that each executable statement was executed at least once<br>d) Is not correct. The removed test case may provide coverage of some statements that are not covered by either of the other two test cases, in which case the remaining two test cases together will not achieve 100% statement coverage",
        vi: "a) Không đúng. Một câu lệnh chứa defect khi được thực thi không nhất thiết gây ra failure. Ví dụ, câu lệnh x := y / z chỉ gây failure khi z bằng 0<br>b) Không đúng. 100% độ bao phủ câu lệnh không bảo đảm 100% độ bao phủ nhánh. Ví dụ, một test case với x=0 cho đoạn mã<br><code>1. IF (x=0) THEN<br>2. A;<br>3. ENDIF</code><br>đạt 100% độ bao phủ câu lệnh nhưng không bao phủ nhánh từ 1 sang 3<br>c) Đúng. 100% độ bao phủ câu lệnh nghĩa là mỗi câu lệnh thực thi được đều đã được chạy ít nhất một lần<br>d) Không đúng. Test case bị loại có thể bao phủ một số câu lệnh mà hai test case còn lại không bao phủ; khi đó hai test case còn lại sẽ không đạt 100% độ bao phủ câu lệnh"
      },
      tip: "100% statement coverage chỉ bảo đảm “mọi dòng đã chạy qua”, không bảo đảm phát hiện mọi defect và không bảo đảm 100% branch coverage (chiều ngược lại thì đúng). Đây là điểm giới hạn của độ bao phủ cần nói rõ khi báo cáo cho quản lý."
    },
    {
      id: "D-25", num: "25", ch: 4, lo: "FL-4.3.3", k: "K2", pick: 1,
      q: { en: "Why does white-box testing facilitate defect detection even when the software specification is vague, outdated or incomplete?",
           vi: "Tại sao kiểm thử hộp trắng (white-box testing) giúp phát hiện defect ngay cả khi đặc tả phần mềm mơ hồ, lỗi thời hoặc không đầy đủ?" },
      figure: null,
      options: [
        { key: "a", en: "Test cases are designed based on the structure of the test object rather than the specification", vi: "Test case được thiết kế dựa trên cấu trúc của đối tượng kiểm thử thay vì đặc tả" },
        { key: "b", en: "For each white-box test technique the coverage can be well-defined and easily measured", vi: "Với mỗi kỹ thuật hộp trắng, độ bao phủ có thể được định nghĩa rõ ràng và đo lường dễ dàng" },
        { key: "c", en: "White-box test techniques are very well designed to detect omissions in the requirements", vi: "Các kỹ thuật hộp trắng được thiết kế rất tốt để phát hiện thiếu sót trong yêu cầu" },
        { key: "d", en: "White-box test techniques can be used in both static testing and dynamic testing", vi: "Các kỹ thuật hộp trắng có thể dùng trong cả kiểm thử tĩnh và kiểm thử động" }
      ],
      answer: ["a"],
      explain: {
        en: "a) Is correct. A fundamental strength that all white-box test techniques share is that the entire software implementation is taken into account during testing, which facilitates defect detection even when the software specification is vague, outdated or incomplete. This means white-box testing can find defects such as an extra feature added to the code (either accidentally or deliberately) that is not supposed to be there, which black-box testing cannot detect<br>b) Is not correct. The fact that the coverage can be precisely defined is not the right reason. The achieved level of coverage would have much more impact than the possibility to measure the coverage<br>c) Is not correct. If the software does not implement one or more requirements, white-box testing is unlikely to detect the resulting defects of omission<br>d) Is not correct. While this is true, this is not the right answer, because there is no connection between the capability to be used in both static testing and dynamic testing and the claim that white-box testing facilitates defect detection with poor specifications",
        vi: "a) Đúng. Điểm mạnh cơ bản mà mọi kỹ thuật hộp trắng đều có là toàn bộ phần hiện thực phần mềm được xét đến khi kiểm thử, điều này giúp phát hiện defect ngay cả khi đặc tả mơ hồ, lỗi thời hoặc không đầy đủ. Nhờ đó, kiểm thử hộp trắng có thể tìm ra các defect như một tính năng thừa được thêm vào mã (vô tình hoặc cố ý) mà lẽ ra không có, điều mà kiểm thử hộp đen không phát hiện được<br>b) Không đúng. Việc độ bao phủ có thể được định nghĩa chính xác không phải là lý do đúng. Mức độ bao phủ đạt được có tác động lớn hơn nhiều so với khả năng đo lường độ bao phủ<br>c) Không đúng. Nếu phần mềm không hiện thực một hoặc nhiều yêu cầu, kiểm thử hộp trắng khó phát hiện được các defect do thiếu sót (defect of omission) đó<br>d) Không đúng. Dù điều này đúng, đây không phải là đáp án, vì không có mối liên hệ giữa khả năng dùng trong cả kiểm thử tĩnh lẫn động với việc kiểm thử hộp trắng giúp phát hiện defect khi đặc tả kém"
      },
      tip: "Hộp trắng mạnh ở việc tìm thứ “có trong code mà không nên có”; hộp đen mạnh ở việc tìm thứ “nên có mà code không có” (thiếu sót). Hai loại bổ sung cho nhau, đừng thay thế lẫn nhau."
    },
    {
      id: "D-26", num: "26", ch: 4, lo: "FL-4.4.1", k: "K2", pick: 1,
      q: { en: "Which of the following is NOT anticipated by the tester while applying error guessing?",
           vi: "Điều nào sau đây KHÔNG được tester dự đoán khi áp dụng kỹ thuật đoán lỗi (error guessing)?" },
      figure: null,
      options: [
        { key: "a", en: "The developer misunderstood the formula in the user story for calculating the interest", vi: "Lập trình viên hiểu sai công thức tính lãi trong user story" },
        { key: "b", en: "The developer wrote \"FA = A*(1+IR^N)\" instead of \"FA = A*(1+IR)^N\" in the source code", vi: "Lập trình viên viết \"FA = A*(1+IR^N)\" thay vì \"FA = A*(1+IR)^N\" trong mã nguồn" },
        { key: "c", en: "The developer missed the seminar on new compound interest rate legislation", vi: "Lập trình viên đã bỏ lỡ buổi hội thảo về quy định pháp luật mới về lãi suất kép" },
        { key: "d", en: "The accuracy of the interest calculated by the system is not precise enough", vi: "Độ chính xác của tiền lãi do hệ thống tính không đủ chính xác" }
      ],
      answer: ["c"],
      explain: {
        en: "Error guessing is about anticipating the errors, defects and failures based on the tester's knowledge.<br>a) Is not correct. This is an example of anticipating the developer's error<br>b) Is not correct. This is an example of anticipating the defect<br>c) Is correct. This is an example of a potential root cause of a defect, which is neither an error, defect nor failure, and difficult for the tester to anticipate<br>d) Is not correct. This is an example of anticipating a failure, perhaps based on experience of previous systems in this application domain",
        vi: "Error guessing là việc dự đoán các lỗi (error), defect và failure dựa trên kiến thức của tester.<br>a) Không đúng. Đây là ví dụ về dự đoán lỗi (error) của lập trình viên<br>b) Không đúng. Đây là ví dụ về dự đoán defect<br>c) Đúng. Đây là ví dụ về một nguyên nhân gốc tiềm ẩn của defect, không phải error, defect hay failure, và tester khó có thể dự đoán<br>d) Không đúng. Đây là ví dụ về dự đoán failure, có thể dựa trên kinh nghiệm với các hệ thống trước đây trong cùng lĩnh vực ứng dụng"
      },
      tip: "Error guessing nhắm vào ba thứ: error, defect, failure. Nguyên nhân gốc (ai vắng họp, ai mệt mỏi) là chuyện của phân tích nguyên nhân gốc (root cause analysis), không phải thứ tester “đoán” để thiết kế test."
    },
    {
      id: "D-27", num: "27", ch: 4, lo: "FL-4.4.2", k: "K2", pick: 1,
      q: { en: "Which of the following is true about exploratory testing?",
           vi: "Điều nào sau đây đúng về kiểm thử khám phá (exploratory testing)?" },
      figure: null,
      options: [
        { key: "a", en: "Test cases are designed before the exploratory testing session starts", vi: "Test case được thiết kế trước khi phiên kiểm thử khám phá bắt đầu" },
        { key: "b", en: "The tester can perform test execution, but cannot perform test design", vi: "Tester có thể thực thi test nhưng không thể thiết kế test" },
        { key: "c", en: "Exploratory testing results are good predictors of the number of remaining defects", vi: "Kết quả kiểm thử khám phá là chỉ báo tốt cho số defect còn lại" },
        { key: "d", en: "During exploratory testing the tester may use black-box test techniques", vi: "Trong kiểm thử khám phá, tester có thể dùng các kỹ thuật kiểm thử hộp đen" }
      ],
      answer: ["d"],
      explain: {
        en: "a) Is not correct. In exploratory testing, test cases are usually created during the exploratory testing session, alongside test analysis, test implementation and test execution<br>b) Is not correct. In exploratory testing, tests are simultaneously designed, executed, and evaluated while the tester learns about the test object<br>c) Is not correct. Exploratory test results depend heavily on the tester's experience. So, even if the test results of exploratory testing can be used as a predictor of risk and used to assess whether there will be fewer or more defects, compared to the previous exploratory testing session, they are not a good example of reliable defect prediction models that can predict the number of remaining defects<br>d) Is correct. During exploratory testing, the testers can use any test techniques that they find useful",
        vi: "a) Không đúng. Trong kiểm thử khám phá, test case thường được tạo ra ngay trong phiên kiểm thử, song song với phân tích, hiện thực và thực thi kiểm thử<br>b) Không đúng. Trong kiểm thử khám phá, test được thiết kế, thực thi và đánh giá đồng thời trong khi tester tìm hiểu về đối tượng kiểm thử<br>c) Không đúng. Kết quả kiểm thử khám phá phụ thuộc nhiều vào kinh nghiệm của tester. Vì vậy, dù kết quả có thể dùng làm chỉ báo rủi ro và để đánh giá liệu sẽ có ít hay nhiều defect hơn so với phiên trước, chúng không phải là mô hình dự đoán defect đáng tin cậy để ước tính số defect còn lại<br>d) Đúng. Trong kiểm thử khám phá, tester có thể dùng bất kỳ kỹ thuật kiểm thử nào họ thấy hữu ích"
      },
      tip: "Exploratory không có nghĩa là “test bừa”: trong phiên có charter và giới hạn thời gian, tester vẫn có thể áp dụng EP, BVA hay decision table ngay tại chỗ. Kết hợp kỹ thuật bài bản với khám phá thường cho hiệu quả cao nhất."
    },
    {
      id: "D-28", num: "28", ch: 4, lo: "FL-4.5.1", k: "K2", pick: 1,
      q: { en: "Which collaborative user story writing practice enables the team to achieve a collective understanding of what needs to be delivered?",
           vi: "Thực hành cộng tác viết user story nào giúp nhóm đạt được hiểu biết chung về những gì cần bàn giao?" },
      figure: null,
      options: [
        { key: "a", en: "Planning poker, so that a team can achieve consensus on the effort needed to implement a user story", vi: "Planning poker, để nhóm đạt đồng thuận về công sức cần thiết để hiện thực một user story" },
        { key: "b", en: "Reviews, so that a team can detect inconsistencies and contradictions in a user story", vi: "Review, để nhóm phát hiện sự không nhất quán và mâu thuẫn trong user story" },
        { key: "c", en: "Iteration planning, so that user stories with the highest business value for a customer can be prioritized for implementation", vi: "Lập kế hoạch iteration, để các user story có giá trị nghiệp vụ cao nhất với khách hàng được ưu tiên hiện thực" },
        { key: "d", en: "Conversation, so that team members can understand how the software will be used", vi: "Trao đổi (conversation), để các thành viên hiểu phần mềm sẽ được sử dụng như thế nào" }
      ],
      answer: ["d"],
      explain: {
        en: "a) Is not correct. Planning poker can estimate effort for a user story that is already written. It does not help in understanding what should be delivered<br>b) Is not correct. Reviews are not a collaborative user story writing practice<br>c) Is not correct. Iteration planning is a project-related practice, used to plan the work, not to understand what needs to be delivered<br>d) Is correct. Conversation explains how the software will be used and often allows the team to define meaningful acceptance criteria, thus obtaining a shared vision of what should be delivered",
        vi: "a) Không đúng. Planning poker dùng để ước lượng công sức cho một user story đã được viết. Nó không giúp hiểu những gì cần bàn giao<br>b) Không đúng. Review không phải là một thực hành cộng tác viết user story<br>c) Không đúng. Lập kế hoạch iteration là thực hành liên quan đến dự án, dùng để lên kế hoạch công việc, không phải để hiểu những gì cần bàn giao<br>d) Đúng. Trao đổi (conversation) giải thích phần mềm sẽ được sử dụng như thế nào và thường giúp nhóm xác định các tiêu chí chấp nhận (acceptance criteria) có ý nghĩa, từ đó có tầm nhìn chung về những gì cần bàn giao"
      },
      tip: "Nhớ mô hình 3C của user story: Card, Conversation, Confirmation. “Hiểu chung” đến từ Conversation; Confirmation chính là acceptance criteria. Tester nên tham gia ngay từ buổi trao đổi này."
    },
    {
      id: "D-29", num: "29", ch: 4, lo: "FL-4.5.3", k: "K3", pick: 1,
      q: { en: "You have just started designing test cases for the following user story.<br><br><i>As a customer,<br>I want to be able to filter search results by price range, so that I can find products within my budget more easily.<br>Acceptance criteria:</i><ol><li>The filter should work for all versions of the application from version 3.0 upwards</li><li>The filter should allow the customer to set a price range with a minimum and a maximum price</li><li>The search results should update dynamically as the customer adjusts the price range filter</li></ol>In all test cases the precondition is as follows: there are only two products available, products A and B. Product A costs $100 and product B costs $110.<br><br>Which of the following is the BEST example of a test case for this user story?",
           vi: "Bạn vừa bắt đầu thiết kế test case cho user story sau.<br><br><i>Là một khách hàng,<br>tôi muốn có thể lọc kết quả tìm kiếm theo khoảng giá, để tôi có thể dễ dàng tìm sản phẩm phù hợp với ngân sách của mình.<br>Tiêu chí chấp nhận (acceptance criteria):</i><ol><li>Bộ lọc phải hoạt động với mọi phiên bản của ứng dụng từ phiên bản 3.0 trở lên</li><li>Bộ lọc phải cho phép khách hàng đặt khoảng giá với giá tối thiểu và giá tối đa</li><li>Kết quả tìm kiếm phải cập nhật động khi khách hàng điều chỉnh bộ lọc khoảng giá</li></ol>Trong mọi test case, điều kiện tiên quyết như sau: chỉ có hai sản phẩm, A và B. Sản phẩm A giá $100 và sản phẩm B giá $110.<br><br>Phương án nào sau đây là ví dụ TỐT NHẤT về test case cho user story này?" },
      figure: null,
      options: [
        { key: "a", en: "Enter webpage and set filter to show prices between $90 and $100. Expected result: results show product A only. Set maximum price to $110. Expected result: results now include both products A and B", vi: "Vào trang web và đặt bộ lọc hiển thị giá từ $90 đến $100. Kết quả mong đợi: chỉ hiển thị sản phẩm A. Đặt giá tối đa thành $110. Kết quả mong đợi: kết quả bây giờ gồm cả sản phẩm A và B" },
        { key: "b", en: "Enter webpage. Expected result: the default minimum and maximum prices are $100 and $110 respectively. Add product C to stock, with price $120. Refresh the client's webpage. Expected result: the default maximum price changes to $120", vi: "Vào trang web. Kết quả mong đợi: giá tối thiểu và tối đa mặc định lần lượt là $100 và $110. Thêm sản phẩm C giá $120 vào kho. Làm mới trang web phía khách hàng. Kết quả mong đợi: giá tối đa mặc định đổi thành $120" },
        { key: "c", en: "Enter webpage and set filter to show prices between $90 and $115. Expected result: results show both products A and B. Change currency from USD to EUR. Expected result: the filter range changes correctly to EUR values, according to the current exchange rate", vi: "Vào trang web và đặt bộ lọc hiển thị giá từ $90 đến $115. Kết quả mong đợi: hiển thị cả sản phẩm A và B. Đổi tiền tệ từ USD sang EUR. Kết quả mong đợi: khoảng lọc được đổi đúng sang giá trị EUR theo tỷ giá hiện hành" },
        { key: "d", en: "Enter webpage with three different browsers: Edge, Chrome and Opera. In each browser set filter between $90 and $110. Expected result: results include both products A and B and the results layout is the same in all three browsers", vi: "Vào trang web bằng ba trình duyệt khác nhau: Edge, Chrome và Opera. Trên mỗi trình duyệt, đặt bộ lọc từ $90 đến $110. Kết quả mong đợi: kết quả gồm cả sản phẩm A và B, và bố cục kết quả giống nhau trên cả ba trình duyệt" }
      ],
      answer: ["a"],
      explain: {
        en: "a) Is correct. This test case is related to acceptance criteria 2 and 3, because we check if we can set price range (acceptance criterion 2) and if the results update dynamically after adjusting the price range filter (acceptance criterion 3)<br>b) Is not correct. This test case is not related to any of the acceptance criteria. It checks if the filter dynamically sets the default minimum and maximum price range, and not that a customer can do it<br>c) Is not correct. This test case is not related to any of the acceptance criteria. It checks the currency exchange feature, which is not discussed in this user story<br>d) Is not correct. This test case is not related to any of the acceptance criteria. It checks the application's compatibility with different browsers, which is not discussed in this user story",
        vi: "a) Đúng. Test case này liên quan đến tiêu chí chấp nhận 2 và 3, vì nó kiểm tra việc có thể đặt khoảng giá (tiêu chí 2) và kết quả có cập nhật động sau khi điều chỉnh bộ lọc hay không (tiêu chí 3)<br>b) Không đúng. Test case này không liên quan đến tiêu chí chấp nhận nào. Nó kiểm tra bộ lọc có tự động đặt khoảng giá tối thiểu và tối đa mặc định hay không, chứ không phải việc khách hàng có thể đặt khoảng giá<br>c) Không đúng. Test case này không liên quan đến tiêu chí chấp nhận nào. Nó kiểm tra tính năng quy đổi tiền tệ, vốn không được đề cập trong user story này<br>d) Không đúng. Test case này không liên quan đến tiêu chí chấp nhận nào. Nó kiểm tra khả năng tương thích của ứng dụng với các trình duyệt khác nhau, vốn không được đề cập trong user story này"
      },
      tip: "Trong ATDD, mỗi test case phải truy vết được về ít nhất một acceptance criterion. Bẫy ở đây là các phương án nghe “hợp lý” (đa trình duyệt, đổi tiền tệ) nhưng nằm ngoài phạm vi story; nếu thấy cần thì đề xuất PO bổ sung tiêu chí."
    },
    {
      id: "D-30", num: "30", ch: 5, lo: "FL-5.1.3", k: "K2", pick: 2,
      q: { en: "Which of the following BEST define EXIT criteria in a testing project?",
           vi: "Những điều nào sau đây định nghĩa TỐT NHẤT tiêu chí kết thúc (exit criteria) trong một dự án kiểm thử?" },
      figure: null,
      options: [
        { key: "a", en: "Budget is approved", vi: "Ngân sách được phê duyệt" },
        { key: "b", en: "Budget runs out", vi: "Ngân sách đã hết" },
        { key: "c", en: "Test basis is available", vi: "Test basis đã sẵn sàng" },
        { key: "d", en: "Test cases achieved at least 80% statement coverage", vi: "Các test case đạt ít nhất 80% độ bao phủ câu lệnh" },
        { key: "e", en: "All test analysts are ISTQB certified at the Foundation Level", vi: "Tất cả chuyên viên phân tích kiểm thử (test analyst) đều có chứng chỉ ISTQB Foundation Level" }
      ],
      answer: ["b", "d"],
      explain: {
        en: "a) Is not correct. The approval of the budget is an example of an entry criterion. It would make no sense to approve the budget for some activity that has already been done<br>b) Is correct. Running out of budget can be viewed as a valid exit criterion<br>c) Is not correct. Availability of resources is an example of an entry criterion for testing<br>d) Correct. Coverage is a measure of thoroughness, so it is a typical exit criterion<br>e) Is not correct. This is an example of an entry criterion, checked before the project starts",
        vi: "a) Không đúng. Việc phê duyệt ngân sách là ví dụ về tiêu chí bắt đầu (entry criterion). Phê duyệt ngân sách cho một hoạt động đã làm xong thì không có ý nghĩa<br>b) Đúng. Hết ngân sách có thể được xem là một tiêu chí kết thúc hợp lệ<br>c) Không đúng. Sự sẵn sàng của nguồn lực là ví dụ về tiêu chí bắt đầu cho kiểm thử<br>d) Đúng. Độ bao phủ là thước đo mức độ kỹ lưỡng, nên đây là tiêu chí kết thúc điển hình<br>e) Không đúng. Đây là ví dụ về tiêu chí bắt đầu, được kiểm tra trước khi dự án bắt đầu"
      },
      tip: "Entry criteria = điều kiện sẵn sàng (nguồn lực, test basis, ngân sách được duyệt, nhân sự đủ năng lực). Exit criteria = thước đo mức độ kỹ lưỡng (coverage, số defect còn mở) cộng với tiêu chí hoàn thành; hết thời gian/ngân sách cũng được chấp nhận làm exit criteria nếu các bên liên quan đồng ý."
    },
    {
      id: "D-31", num: "31", ch: 5, lo: "FL-5.1.4", k: "K3", pick: 1,
      q: { en: "The team wants to estimate the time needed for one tester to execute four test cases for a software component. The team has gathered the following measures of the effort used to execute a single test case:<ul><li>Best-case scenario: 1 hour</li><li>Worst-case scenario: 8 hours</li><li>Most likely scenario: 3 hours</li></ul>Given that the three-point estimation technique is being used, what is the final estimate of the time needed to execute all four test cases?",
           vi: "Nhóm muốn ước lượng thời gian cần thiết để một tester thực thi bốn test case cho một thành phần phần mềm. Nhóm đã thu thập các số đo công sức thực thi một test case như sau:<ul><li>Kịch bản tốt nhất: 1 giờ</li><li>Kịch bản xấu nhất: 8 giờ</li><li>Kịch bản khả dĩ nhất: 3 giờ</li></ul>Khi sử dụng kỹ thuật ước lượng ba điểm (three-point estimation), ước lượng cuối cùng cho thời gian thực thi cả bốn test case là bao nhiêu?" },
      figure: null,
      options: [
        { key: "a", en: "14 hours", vi: "14 giờ" },
        { key: "b", en: "3.5 hours", vi: "3,5 giờ" },
        { key: "c", en: "16 hours", vi: "16 giờ" },
        { key: "d", en: "12 hours", vi: "12 giờ" }
      ],
      answer: ["a"],
      explain: {
        en: "Using the three-point estimation technique, the final estimate (E) is calculated as:<br><code>E = (a + 4*m + b) / 6</code>,<br>where a is the most optimistic estimate, m is the most likely estimate, and b is the most pessimistic estimate.<br>Thus:<br>a) Is correct. In this case, the estimate for executing a single test case is:<br><code>E = (1h + 4*3h + 8h) / 6 = 3.5 hours</code><br>So, the total time needed for the tester to execute 4 test cases is:<br><code>3.5h * 4 = 14 hours</code><br>b) Is not correct<br>c) Is not correct<br>d) Is not correct",
        vi: "Với kỹ thuật ước lượng ba điểm, ước lượng cuối cùng (E) được tính như sau:<br><code>E = (a + 4*m + b) / 6</code>,<br>trong đó a là ước lượng lạc quan nhất, m là ước lượng khả dĩ nhất, và b là ước lượng bi quan nhất.<br>Vì vậy:<br>a) Đúng. Trong trường hợp này, ước lượng để thực thi một test case là:<br><code>E = (1h + 4*3h + 8h) / 6 = 3,5 giờ</code><br>Do đó, tổng thời gian để tester thực thi 4 test case là:<br><code>3,5h * 4 = 14 giờ</code><br>b) Không đúng<br>c) Không đúng<br>d) Không đúng"
      },
      tip: "Bẫy kép: 3,5 giờ là ước lượng cho một test case (phương án b), còn đề hỏi cho bốn test case. Luôn đọc lại câu hỏi sau khi tính xong để chắc đã nhân đủ số lượng."
    },
    {
      id: "D-32", num: "32", ch: 5, lo: "FL-5.1.5", k: "K3", pick: 1,
      q: { en: "The table shows the traceability matrix from test cases to requirements. \"X\" means that a given test case covers the corresponding requirement.<br><br>You want to prioritize the test cases following the additional coverage prioritization technique.<br><br>You execute all four test cases.<br><br>Which test case should be executed as the LAST one?",
           vi: "Bảng sau thể hiện ma trận truy vết (traceability matrix) từ test case đến yêu cầu. \"X\" nghĩa là test case tương ứng bao phủ yêu cầu đó.<br><br>Bạn muốn ưu tiên hóa test case theo kỹ thuật ưu tiên theo độ bao phủ bổ sung (additional coverage prioritization).<br><br>Bạn thực thi cả bốn test case.<br><br>Test case nào nên được thực thi CUỐI CÙNG?" },
      figure: {
        en: "<table><thead><tr><th></th><th>Req1</th><th>Req2</th><th>Req3</th><th>Req4</th><th>Req5</th><th>Req6</th><th>Req7</th></tr></thead><tbody><tr><th>TC1</th><td>X</td><td></td><td>X</td><td>X</td><td></td><td></td><td>X</td></tr><tr><th>TC2</th><td>X</td><td></td><td></td><td></td><td>X</td><td></td><td>X</td></tr><tr><th>TC3</th><td></td><td></td><td></td><td></td><td>X</td><td>X</td><td></td></tr><tr><th>TC4</th><td></td><td>X</td><td></td><td></td><td></td><td></td><td></td></tr></tbody></table>",
        vi: "<table><thead><tr><th></th><th>Req1</th><th>Req2</th><th>Req3</th><th>Req4</th><th>Req5</th><th>Req6</th><th>Req7</th></tr></thead><tbody><tr><th>TC1</th><td>X</td><td></td><td>X</td><td>X</td><td></td><td></td><td>X</td></tr><tr><th>TC2</th><td>X</td><td></td><td></td><td></td><td>X</td><td></td><td>X</td></tr><tr><th>TC3</th><td></td><td></td><td></td><td></td><td>X</td><td>X</td><td></td></tr><tr><th>TC4</th><td></td><td>X</td><td></td><td></td><td></td><td></td><td></td></tr></tbody></table>"
      },
      options: [
        { key: "a", en: "TC1", vi: "TC1" },
        { key: "b", en: "TC2", vi: "TC2" },
        { key: "c", en: "TC3", vi: "TC3" },
        { key: "d", en: "TC4", vi: "TC4" }
      ],
      answer: ["b"],
      explain: {
        en: "TC1 achieves the highest coverage (4/7 – Req1, Req3, Req4 and Req7), so should be executed first.<br>Req2, Req5 and Req6 are still not covered.<br>The next test case that achieves the highest additional coverage of the remaining requirements is TC3, covering 2 out of these 3 requirements (Req5 and Req6). So, TC3 should be executed as the second one.<br>Now the only requirement still not covered is Req2, which is covered by TC4. Therefore, TC4 should be executed as the third test case.<br>So, the last test case executed will be TC2.<br>Thus:<br>a) Is not correct<br>b) Is correct<br>c) Is not correct<br>d) Is not correct",
        vi: "TC1 đạt độ bao phủ cao nhất (4/7 – Req1, Req3, Req4 và Req7), nên được thực thi đầu tiên.<br>Req2, Req5 và Req6 vẫn chưa được bao phủ.<br>Test case tiếp theo đạt độ bao phủ bổ sung cao nhất trên các yêu cầu còn lại là TC3, bao phủ 2 trong 3 yêu cầu này (Req5 và Req6). Vì vậy TC3 được thực thi thứ hai.<br>Lúc này yêu cầu duy nhất chưa được bao phủ là Req2, được TC4 bao phủ. Do đó TC4 được thực thi thứ ba.<br>Vậy test case được thực thi cuối cùng là TC2.<br>Vì vậy:<br>a) Không đúng<br>b) Đúng<br>c) Không đúng<br>d) Không đúng"
      },
      tip: "Additional coverage khác total coverage: sau mỗi bước phải “gạch” các yêu cầu đã được bao phủ rồi đếm lại. TC2 có 3 yêu cầu (nhiều hơn TC3) nhưng lại về cuối vì không còn đóng góp gì mới."
    },
    {
      id: "D-33", num: "33", ch: 5, lo: "FL-5.1.7", k: "K2", pick: 1,
      q: { en: "How can the testing quadrants be beneficial for testing?",
           vi: "Các góc phần tư kiểm thử (testing quadrants) có thể mang lại lợi ích gì cho kiểm thử?" },
      figure: null,
      options: [
        { key: "a", en: "They help in test planning by dividing the test process into four phases, corresponding to the four basic test levels: component, integration, system, and acceptance testing", vi: "Chúng hỗ trợ lập kế hoạch kiểm thử bằng cách chia quy trình kiểm thử thành bốn giai đoạn, tương ứng với bốn mức kiểm thử cơ bản: thành phần, tích hợp, hệ thống và chấp nhận" },
        { key: "b", en: "They help in assessing the high-level coverage (e.g., requirements coverage) based on low-level coverage (e.g., code coverage)", vi: "Chúng giúp đánh giá độ bao phủ mức cao (ví dụ: bao phủ yêu cầu) dựa trên độ bao phủ mức thấp (ví dụ: bao phủ mã)" },
        { key: "c", en: "They help non-technical stakeholders to understand the different test types and that some test types are more relevant to certain test levels than others", vi: "Chúng giúp các bên liên quan không chuyên về kỹ thuật hiểu các loại kiểm thử khác nhau, và rằng một số loại kiểm thử phù hợp với một số mức kiểm thử nhất định hơn các mức khác" },
        { key: "d", en: "They help agile teams to develop a communication strategy based on classifying people according to four basic psychological types, and on modelling the relations between them", vi: "Chúng giúp các nhóm agile xây dựng chiến lược giao tiếp dựa trên việc phân loại con người theo bốn kiểu tâm lý cơ bản và mô hình hóa quan hệ giữa họ" }
      ],
      answer: ["c"],
      explain: {
        en: "a) Is not correct. Testing quadrants have nothing to do with describing the relationships between test levels<br>b) Is not correct. Testing quadrants cannot help in assessing any type of coverage<br>c) Is correct. Testing quadrants allow managers and other stakeholders to understand the relationships between test types, the activities they support (team support or product critique), and the viewpoint they are focused on (business- or technology-facing)<br>d) Is not correct. Testing quadrants is not a psychological model",
        vi: "a) Không đúng. Các góc phần tư kiểm thử không liên quan đến việc mô tả quan hệ giữa các mức kiểm thử<br>b) Không đúng. Các góc phần tư kiểm thử không giúp đánh giá bất kỳ loại độ bao phủ nào<br>c) Đúng. Các góc phần tư kiểm thử giúp quản lý và các bên liên quan khác hiểu mối quan hệ giữa các loại kiểm thử, hoạt động mà chúng hỗ trợ (hỗ trợ nhóm hay đánh giá sản phẩm) và góc nhìn mà chúng tập trung (hướng nghiệp vụ hay hướng công nghệ)<br>d) Không đúng. Testing quadrants không phải là một mô hình tâm lý"
      },
      tip: "Hai trục của testing quadrants: hướng nghiệp vụ / hướng công nghệ, và hỗ trợ nhóm / đánh giá sản phẩm. Đây là công cụ giao tiếp để bảo đảm không bỏ sót loại test nào, chứ không phải công cụ đo coverage hay chia giai đoạn."
    },
    {
      id: "D-34", num: "34", ch: 5, lo: "FL-5.2.1", k: "K1", pick: 1,
      q: { en: "For a given risk, its risk level is $1,000 and its risk likelihood is estimated as 50%.<br><br>What is the risk impact?",
           vi: "Với một rủi ro cho trước, mức độ rủi ro (risk level) là $1.000 và khả năng xảy ra rủi ro (risk likelihood) được ước tính là 50%.<br><br>Tác động của rủi ro (risk impact) là bao nhiêu?" },
      figure: null,
      options: [
        { key: "a", en: "$500", vi: "$500" },
        { key: "b", en: "$2,000", vi: "$2.000" },
        { key: "c", en: "$50,000", vi: "$50.000" },
        { key: "d", en: "$200", vi: "$200" }
      ],
      answer: ["b"],
      explain: {
        en: "Risk assessment can use a quantitative or qualitative approach, or a mix of them. In the quantitative approach the risk level is calculated as the multiplication of risk likelihood and risk impact. So, Risk level = Risk likelihood * Risk impact<br>Then, Risk impact = Risk level / Risk likelihood.<br>In our case, Risk impact = $1,000 / 50% = $1,000 / 0.5 = $2,000.<br>Thus:<br>a) Is not correct<br>b) Is correct<br>c) Is not correct<br>d) Is not correct",
        vi: "Đánh giá rủi ro có thể dùng cách tiếp cận định lượng, định tính hoặc kết hợp cả hai. Trong cách tiếp cận định lượng, mức độ rủi ro được tính bằng tích của khả năng xảy ra và tác động. Tức là: Mức độ rủi ro = Khả năng xảy ra * Tác động<br>Suy ra: Tác động = Mức độ rủi ro / Khả năng xảy ra.<br>Trong trường hợp này, Tác động = $1.000 / 50% = $1.000 / 0,5 = $2.000.<br>Vì vậy:<br>a) Không đúng<br>b) Đúng<br>c) Không đúng<br>d) Không đúng"
      },
      tip: "Công thức duy nhất cần nhớ: risk level = likelihood × impact. Đề có thể hỏi ngược bất kỳ thành phần nào; phương án $500 là bẫy cho người nhân thay vì chia."
    },
    {
      id: "D-35", num: "35", ch: 5, lo: "FL-5.2.2", k: "K2", pick: 2,
      q: { en: "Which of the following are product risks?",
           vi: "Những điều nào sau đây là rủi ro sản phẩm (product risk)?" },
      figure: null,
      options: [
        { key: "a", en: "Scope creep", vi: "Phạm vi phình to dần (scope creep)" },
        { key: "b", en: "Poor architecture", vi: "Kiến trúc kém" },
        { key: "c", en: "Cost-cutting", vi: "Cắt giảm chi phí" },
        { key: "d", en: "Poor tool support", vi: "Công cụ hỗ trợ kém" },
        { key: "e", en: "Too long response time", vi: "Thời gian phản hồi quá lâu" }
      ],
      answer: ["b", "e"],
      explain: {
        en: "a) Is not correct. Scope creep is an example of a project risk related to technical issues<br>b) Is correct. Poor architecture is an example of a product risk since it refers to a product characteristic<br>c) Is not correct. Cost-cutting is an example of a project risk, related to organizational issues<br>d) Is not correct. Poor tool support is an example of a project risk related to technical issues<br>e) Is correct. Response time that is too long is an example of a product risk since it refers to a product characteristic",
        vi: "a) Không đúng. Scope creep là ví dụ về rủi ro dự án (project risk) liên quan đến vấn đề kỹ thuật<br>b) Đúng. Kiến trúc kém là ví dụ về rủi ro sản phẩm vì nó đề cập đến một đặc tính của sản phẩm<br>c) Không đúng. Cắt giảm chi phí là ví dụ về rủi ro dự án, liên quan đến vấn đề tổ chức<br>d) Không đúng. Công cụ hỗ trợ kém là ví dụ về rủi ro dự án liên quan đến vấn đề kỹ thuật<br>e) Đúng. Thời gian phản hồi quá lâu là ví dụ về rủi ro sản phẩm vì nó đề cập đến một đặc tính của sản phẩm"
      },
      tip: "Câu hỏi phân loại: rủi ro này ảnh hưởng đến “chất lượng của sản phẩm” (product risk) hay đến “việc quản lý và thực hiện dự án” như lịch, ngân sách, phạm vi, công cụ (project risk)?"
    },
    {
      id: "D-36", num: "36", ch: 5, lo: "FL-5.3.2", k: "K2", pick: 1,
      q: { en: "Which of the following is NOT a valid purpose for a test report?",
           vi: "Điều nào sau đây KHÔNG phải là mục đích hợp lệ của một báo cáo kiểm thử (test report)?" },
      figure: null,
      options: [
        { key: "a", en: "Tracking test progress and identifying areas that require further attention", vi: "Theo dõi tiến độ kiểm thử và xác định các khu vực cần chú ý thêm" },
        { key: "b", en: "Providing information on the tests executed, their results, and defects found", vi: "Cung cấp thông tin về các test đã thực thi, kết quả của chúng và các defect tìm thấy" },
        { key: "c", en: "Providing information about each defect, such as the steps to reproduce it", vi: "Cung cấp thông tin về từng defect, chẳng hạn các bước để tái hiện" },
        { key: "d", en: "Providing information on testing planned for the next period", vi: "Cung cấp thông tin về việc kiểm thử được lên kế hoạch cho giai đoạn tiếp theo" }
      ],
      answer: ["c"],
      explain: {
        en: "a) Is not correct. Tracking test progress and identifying areas that require further attention is an example of supporting the ongoing control of testing. This is one of the purposes of test reports<br>b) Is not correct. Providing information on the tests executed, their test results, and any defects found is an example of summarizing the test activities performed at a given test level. This is one of the purposes of test reports<br>c) Is correct. Providing information about defects is the purpose of a defect report, not a test report<br>d) Is not correct. Providing information on testing planned for the next period is one of the purposes of test reports",
        vi: "a) Không đúng. Theo dõi tiến độ kiểm thử và xác định các khu vực cần chú ý thêm là ví dụ về hỗ trợ việc điều khiển kiểm thử đang diễn ra. Đây là một trong các mục đích của báo cáo kiểm thử<br>b) Không đúng. Cung cấp thông tin về các test đã thực thi, kết quả và các defect tìm thấy là ví dụ về tóm tắt các hoạt động kiểm thử đã thực hiện ở một mức kiểm thử. Đây là một trong các mục đích của báo cáo kiểm thử<br>c) Đúng. Cung cấp thông tin chi tiết về defect là mục đích của báo cáo defect (defect report), không phải báo cáo kiểm thử<br>d) Không đúng. Cung cấp thông tin về việc kiểm thử dự kiến cho giai đoạn tiếp theo là một trong các mục đích của báo cáo kiểm thử"
      },
      tip: "Test report nói ở mức tổng hợp (tiến độ, số liệu, rủi ro, kế hoạch tiếp theo); chi tiết từng defect như các bước tái hiện thuộc defect report. Trên dự án thật, báo cáo tiến độ chỉ nên dẫn link sang hệ thống quản lý defect."
    },
    {
      id: "D-37", num: "37", ch: 5, lo: "FL-5.4.1", k: "K2", pick: 1,
      q: { en: "The user reported a software failure. An engineer from the support team asked the user for the software version number where the failure was observed. Based on the version number, the team reassembled all the files that made up the release. This later allowed a developer to perform analysis, find the defect, and fix it.<br><br>Which of the following enabled the above activity to be performed by the team?",
           vi: "Người dùng báo cáo một failure của phần mềm. Một kỹ sư thuộc nhóm hỗ trợ hỏi người dùng số phiên bản phần mềm nơi failure được quan sát. Dựa trên số phiên bản, nhóm đã tập hợp lại toàn bộ các tệp tạo nên bản phát hành đó. Nhờ vậy, sau đó một lập trình viên có thể phân tích, tìm ra defect và sửa nó.<br><br>Điều nào sau đây đã giúp nhóm thực hiện được hoạt động trên?" },
      figure: null,
      options: [
        { key: "a", en: "Risk management", vi: "Quản lý rủi ro (risk management)" },
        { key: "b", en: "Test monitoring and control", vi: "Giám sát và điều khiển kiểm thử (test monitoring and control)" },
        { key: "c", en: "Whole team approach", vi: "Cách tiếp cận cả nhóm (whole team approach)" },
        { key: "d", en: "Configuration management", vi: "Quản lý cấu hình (configuration management)" }
      ],
      answer: ["d"],
      explain: {
        en: "a) Is not correct. Risk management consists of risk analysis and risk control. Neither of these activities supports the reassembly of the files that made up the release, because these activities deal with risks, not with configuration items<br>b) Is not correct. Test monitoring is concerned with gathering information about testing. This information is used to assess test progress and to measure whether the exit criteria or the test tasks associated with the exit criteria are satisfied, such as meeting the targets for coverage of product risks, requirements, or other acceptance criteria. Test control uses the information from test monitoring to provide, in the form of control directives, guidance and the necessary corrective actions to achieve the most effective and efficient testing. None of these activities deal with the management of configuration items<br>c) Is not correct. The whole team approach builds on the tester's skill to work effectively in a team context and to contribute positively to the team goals. So, it focuses on team-related issues, not on configuration items<br>d) Is correct. Configuration management provides a discipline for identifying, controlling, and tracking work products. Configuration management keeps a record of changed configuration items when a new baseline is created. Using configuration management, it is possible to revert to a previous baseline in order to reproduce previous test results",
        vi: "a) Không đúng. Quản lý rủi ro gồm phân tích rủi ro và kiểm soát rủi ro. Không hoạt động nào trong số này hỗ trợ việc tập hợp lại các tệp tạo nên bản phát hành, vì chúng xử lý rủi ro chứ không phải các hạng mục cấu hình (configuration item)<br>b) Không đúng. Giám sát kiểm thử liên quan đến việc thu thập thông tin về kiểm thử. Thông tin này được dùng để đánh giá tiến độ và đo lường xem exit criteria hoặc các tác vụ gắn với exit criteria đã được đáp ứng chưa, như đạt mục tiêu bao phủ rủi ro sản phẩm, yêu cầu hoặc các tiêu chí chấp nhận khác. Điều khiển kiểm thử dùng thông tin từ giám sát để đưa ra, dưới dạng chỉ thị điều khiển, hướng dẫn và các hành động khắc phục cần thiết nhằm đạt hiệu lực và hiệu quả kiểm thử cao nhất. Không hoạt động nào trong số này liên quan đến quản lý các hạng mục cấu hình<br>c) Không đúng. Cách tiếp cận cả nhóm dựa trên kỹ năng làm việc hiệu quả trong nhóm của tester và đóng góp tích cực vào mục tiêu chung. Nó tập trung vào các vấn đề liên quan đến nhóm, không phải các hạng mục cấu hình<br>d) Đúng. Quản lý cấu hình cung cấp một kỷ luật để xác định, kiểm soát và theo dõi các work product. Quản lý cấu hình lưu lại các hạng mục cấu hình đã thay đổi khi tạo baseline mới. Nhờ quản lý cấu hình, có thể quay về một baseline trước đó để tái hiện các kết quả kiểm thử trước đây"
      },
      tip: "Từ khóa “số phiên bản”, “tập hợp lại các tệp của bản phát hành”, “baseline” luôn trỏ về configuration management. Trên dự án thật, hãy luôn ghi rõ build/version trong mọi defect report."
    },
    {
      id: "D-38", num: "38", ch: 5, lo: "FL-5.5.1", k: "K3", pick: 1,
      q: { en: "Consider the following defect report for a Book Lending System.<br><br>Which of the following is MOST likely to help the developer reproduce the failure quickly?",
           vi: "Xem xét báo cáo defect sau cho Hệ thống Mượn sách (Book Lending System).<br><br>Điều nào sau đây CÓ KHẢ NĂNG NHẤT giúp lập trình viên tái hiện failure một cách nhanh chóng?" },
      figure: {
        en: "<table><tbody><tr><th>Defect ID</th><td>001</td><th>Title</th><td>Unable to Return a Book</td></tr><tr><th>Severity</th><td>High</td><th>Priority</th><td></td></tr><tr><th>Environment</th><td colspan=\"3\">Windows 10, Google Chrome</td></tr><tr><th>Description</th><td colspan=\"3\">When attempting to return a book using the Book Return feature, the system does not register the return and the book remains checked out to the user.</td></tr><tr><th>Steps to Reproduce</th><td colspan=\"3\">Login to the Book Lending System as a user who has checked out a book.<br>Click on the \"Book Return\" button for the book that has been checked out.<br>System does not register the return and the book remains checked out.</td></tr><tr><th>Expected Result</th><td colspan=\"3\">The book should be returned and no longer appear as checked out to the user.</td></tr><tr><th>Actual Result</th><td colspan=\"3\">The book remains checked out to the user and is not registered as returned in the system.</td></tr><tr><th>Attachments</th><td colspan=\"3\">[empty list]</td></tr></tbody></table>",
        vi: "<table><tbody><tr><th>Defect ID</th><td>001</td><th>Tiêu đề (Title)</th><td>Unable to Return a Book (Không thể trả sách)</td></tr><tr><th>Mức độ nghiêm trọng (Severity)</th><td>High (Cao)</td><th>Độ ưu tiên (Priority)</th><td></td></tr><tr><th>Môi trường (Environment)</th><td colspan=\"3\">Windows 10, Google Chrome</td></tr><tr><th>Mô tả (Description)</th><td colspan=\"3\">Khi cố gắng trả sách bằng tính năng Book Return, hệ thống không ghi nhận việc trả và cuốn sách vẫn ở trạng thái đang được người dùng mượn.</td></tr><tr><th>Các bước tái hiện (Steps to Reproduce)</th><td colspan=\"3\">Đăng nhập vào Book Lending System bằng một người dùng đang mượn sách.<br>Nhấn nút \"Book Return\" cho cuốn sách đang được mượn.<br>Hệ thống không ghi nhận việc trả và cuốn sách vẫn ở trạng thái đang mượn.</td></tr><tr><th>Kết quả mong đợi (Expected Result)</th><td colspan=\"3\">Cuốn sách phải được trả và không còn hiển thị là đang được người dùng mượn.</td></tr><tr><th>Kết quả thực tế (Actual Result)</th><td colspan=\"3\">Cuốn sách vẫn ở trạng thái đang được người dùng mượn và không được ghi nhận là đã trả trong hệ thống.</td></tr><tr><th>Tệp đính kèm (Attachments)</th><td colspan=\"3\">[danh sách trống]</td></tr></tbody></table>"
      },
      options: [
        { key: "a", en: "Adding information about which users and which books the failure affects to the \"Description\" section", vi: "Bổ sung vào mục \"Description\" thông tin failure ảnh hưởng đến những người dùng nào và những cuốn sách nào" },
        { key: "b", en: "Filling in the missing value for the \"Priority\" field", vi: "Điền giá trị còn thiếu cho trường \"Priority\"" },
        { key: "c", en: "Adding memory dumps and database snapshots taken after each step described in the \"Steps to Reproduce\" section to the \"Attachments\" section.", vi: "Bổ sung vào mục \"Attachments\" các bản memory dump và snapshot cơ sở dữ liệu chụp sau mỗi bước mô tả trong mục \"Steps to Reproduce\"" },
        { key: "d", en: "Repeating the same test case for different environments and writing defect reports for each of them separately", vi: "Lặp lại cùng test case trên các môi trường khác nhau và viết báo cáo defect riêng cho từng môi trường" }
      ],
      answer: ["a"],
      explain: {
        en: "a) Is correct. Adding this information allows the developer to use the same input data, so it is more likely they will be able to reproduce the failure quickly and so identify the defect faster<br>b) Is not correct. Adding the value of Priority will not help in reproducing the defect itself<br>c) Is not correct. Although some of this information may be of value, adding the memory dumps and database snapshots after each step will be too much, because most of these artefacts will contain useless information for the developer, and make the defect report less readable. It will also require the developer to spend a lot of time analyzing this information, which will lengthen the repair process<br>d) Is not correct. The question was about helping the developer to reproduce the failure for a specific environment configuration",
        vi: "a) Đúng. Bổ sung thông tin này cho phép lập trình viên dùng cùng dữ liệu đầu vào, nhờ đó nhiều khả năng tái hiện failure nhanh chóng và xác định defect nhanh hơn<br>b) Không đúng. Bổ sung giá trị Priority không giúp tái hiện defect<br>c) Không đúng. Dù một phần thông tin này có thể có giá trị, việc đính kèm memory dump và snapshot cơ sở dữ liệu sau mỗi bước là quá nhiều, vì phần lớn chứa thông tin vô ích với lập trình viên và làm báo cáo defect khó đọc hơn. Nó cũng buộc lập trình viên tốn nhiều thời gian phân tích, kéo dài quá trình sửa lỗi<br>d) Không đúng. Câu hỏi là về việc giúp lập trình viên tái hiện failure cho một cấu hình môi trường cụ thể"
      },
      tip: "Một defect report tốt phải đủ để người khác tái hiện được: dữ liệu test cụ thể (tài khoản, mã sách), phiên bản build và môi trường. Thiếu dữ liệu đầu vào cụ thể là nguyên nhân phổ biến nhất của phản hồi “Cannot reproduce”."
    },
    {
      id: "D-39", num: "39", ch: 6, lo: "FL-6.1.1", k: "K2", pick: 1,
      q: { en: "Given the following test tool categories:<ol type=\"i\"><li>Collaboration tools</li><li>DevOps tools</li><li>Management tools</li><li>Non-functional testing tools</li><li>Test design and implementation tools</li></ol>Tools from which of the categories are MOST likely to facilitate test execution?",
           vi: "Cho các nhóm công cụ kiểm thử sau:<ol type=\"i\"><li>Công cụ cộng tác (collaboration tools)</li><li>Công cụ DevOps</li><li>Công cụ quản lý (management tools)</li><li>Công cụ kiểm thử phi chức năng (non-functional testing tools)</li><li>Công cụ thiết kế và hiện thực kiểm thử (test design and implementation tools)</li></ol>Công cụ thuộc những nhóm nào CÓ KHẢ NĂNG NHẤT hỗ trợ việc thực thi kiểm thử?" },
      figure: null,
      options: [
        { key: "a", en: "i, v", vi: "i, v" },
        { key: "b", en: "ii, iv", vi: "ii, iv" },
        { key: "c", en: "i, iii, v", vi: "i, iii, v" },
        { key: "d", en: "ii, iii, iv", vi: "ii, iii, iv" }
      ],
      answer: ["b"],
      explain: {
        en: "Considering each of the listed tool categories:<br>i. Collaboration tools – facilitate communication. Communication does not include the facilitation of test execution<br>ii. DevOps tools - support the DevOps delivery pipeline, workflow tracking, automated build process(es) and CI/CD. The delivery pipeline and CI/CD both include the facilitation of test execution, such as component testing for CI<br>iii. Management tools – increase the test process efficiency by facilitating management of the SDLC, requirements, tests, defects and configuration. The management of these items does not include the facilitation of test execution<br>iv. Non-functional testing tools – allow the tester to perform non-functional testing that is difficult or impossible to perform manually. Non-functional testing can include both static testing and dynamic testing, including test execution<br>v. Test design and implementation tools – facilitate generation of test cases, test data and test procedures. The generation of this testware does not include the facilitation of test execution<br>Thus:<br>a) Is not correct<br>b) Is correct. Both DevOps tools (ii) and Non-functional testing tools (iv) facilitate test execution<br>c) Is not correct<br>d) Is not correct",
        vi: "Xem xét từng nhóm công cụ:<br>i. Công cụ cộng tác – hỗ trợ giao tiếp. Giao tiếp không bao gồm việc hỗ trợ thực thi kiểm thử<br>ii. Công cụ DevOps – hỗ trợ delivery pipeline của DevOps, theo dõi luồng công việc, quy trình build tự động và CI/CD. Delivery pipeline và CI/CD đều bao gồm việc hỗ trợ thực thi kiểm thử, ví dụ chạy kiểm thử thành phần trong CI<br>iii. Công cụ quản lý – tăng hiệu quả quy trình kiểm thử bằng cách hỗ trợ quản lý SDLC, yêu cầu, test, defect và cấu hình. Việc quản lý các hạng mục này không bao gồm hỗ trợ thực thi kiểm thử<br>iv. Công cụ kiểm thử phi chức năng – cho phép tester thực hiện kiểm thử phi chức năng vốn khó hoặc không thể làm thủ công. Kiểm thử phi chức năng có thể bao gồm cả kiểm thử tĩnh và kiểm thử động, kể cả thực thi kiểm thử<br>v. Công cụ thiết kế và hiện thực kiểm thử – hỗ trợ sinh test case, dữ liệu test và test procedure. Việc sinh các testware này không bao gồm hỗ trợ thực thi kiểm thử<br>Vì vậy:<br>a) Không đúng<br>b) Đúng. Cả công cụ DevOps (ii) và công cụ kiểm thử phi chức năng (iv) đều hỗ trợ thực thi kiểm thử<br>c) Không đúng<br>d) Không đúng"
      },
      tip: "Hỏi “công cụ này có làm cho test chạy không?”. Pipeline CI/CD (Jenkins, GitLab CI) và công cụ hiệu năng (JMeter, k6) thì có; Jira, Slack hay công cụ sinh test case thì không."
    },
    {
      id: "D-40", num: "40", ch: 6, lo: "FL-6.2.1", k: "K1", pick: 1,
      q: { en: "Which of the following is MOST likely to be a risk of test automation?",
           vi: "Điều nào sau đây CÓ KHẢ NĂNG NHẤT là một rủi ro của tự động hóa kiểm thử (test automation)?" },
      figure: null,
      options: [
        { key: "a", en: "The detection of additional high-severity defects", vi: "Phát hiện thêm các defect có mức độ nghiêm trọng cao" },
        { key: "b", en: "Providing measures that are too complicated for humans to derive", vi: "Cung cấp các số đo quá phức tạp để con người tự tính ra" },
        { key: "c", en: "Incompatibility with the development platform", vi: "Không tương thích với nền tảng phát triển" },
        { key: "d", en: "Substantially reduced test execution times", vi: "Giảm đáng kể thời gian thực thi kiểm thử" }
      ],
      answer: ["c"],
      explain: {
        en: "a) Is not correct. The detection of additional high-severity defects would be a benefit of test automation, rather than a risk<br>b) Is not correct. The provision of measures that are too complicated for humans to derive themselves is normally considered to be a benefit of test automation<br>c) Is correct. If the test automation is incompatible with the development platform, then it will not be able to integrate them, and, for instance, pass test inputs to the test object and receive test results from the test object<br>d) Is not correct. Substantially reduced test execution times would normally be considered a benefit that is provided by test automation",
        vi: "a) Không đúng. Phát hiện thêm các defect có mức độ nghiêm trọng cao là lợi ích của tự động hóa kiểm thử chứ không phải rủi ro<br>b) Không đúng. Cung cấp các số đo quá phức tạp để con người tự tính ra thường được xem là lợi ích của tự động hóa kiểm thử<br>c) Đúng. Nếu công cụ tự động hóa không tương thích với nền tảng phát triển, nó sẽ không tích hợp được, chẳng hạn không thể truyền đầu vào test cho đối tượng kiểm thử và nhận kết quả test từ đối tượng kiểm thử<br>d) Không đúng. Giảm đáng kể thời gian thực thi kiểm thử thường được xem là lợi ích mà tự động hóa kiểm thử mang lại"
      },
      tip: "Trước khi chọn công cụ automation, hãy làm proof of concept trên đúng tech stack của dự án. Không tương thích nền tảng, kỳ vọng phi thực tế và đánh giá thấp chi phí bảo trì là những rủi ro hay gặp nhất."
    }
  ]
});
