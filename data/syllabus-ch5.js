(window.SYLLABUS_CHAPTERS = window.SYLLABUS_CHAPTERS || []).push({
  id: 5,
  title: { en: "Managing the Test Activities", vi: "Quản lý các hoạt động kiểm thử" },
  minutes: 335,
  keywords: [
    { en: "defect management", vi: "quản lý lỗi" },
    { en: "defect report", vi: "báo cáo lỗi" },
    { en: "entry criteria", vi: "tiêu chí đầu vào" },
    { en: "exit criteria", vi: "tiêu chí đầu ra" },
    { en: "product risk", vi: "rủi ro sản phẩm" },
    { en: "project risk", vi: "rủi ro dự án" },
    { en: "risk", vi: "rủi ro" },
    { en: "risk analysis", vi: "phân tích rủi ro" },
    { en: "risk assessment", vi: "đánh giá rủi ro" },
    { en: "risk control", vi: "kiểm soát rủi ro" },
    { en: "risk identification", vi: "nhận diện rủi ro" },
    { en: "risk level", vi: "mức độ rủi ro" },
    { en: "risk management", vi: "quản lý rủi ro" },
    { en: "risk mitigation", vi: "giảm thiểu rủi ro" },
    { en: "risk monitoring", vi: "giám sát rủi ro" },
    { en: "risk-based testing", vi: "kiểm thử dựa trên rủi ro" },
    { en: "test approach", vi: "cách tiếp cận kiểm thử" },
    { en: "test completion report", vi: "báo cáo hoàn thành kiểm thử" },
    { en: "test control", vi: "điều khiển kiểm thử" },
    { en: "test monitoring", vi: "giám sát kiểm thử" },
    { en: "test plan", vi: "kế hoạch kiểm thử" },
    { en: "test planning", vi: "lập kế hoạch kiểm thử" },
    { en: "test progress report", vi: "báo cáo tiến độ kiểm thử" },
    { en: "test pyramid", vi: "kim tự tháp kiểm thử" },
    { en: "test strategy", vi: "chiến lược kiểm thử" },
    { en: "testing quadrants", vi: "các góc phần tư kiểm thử" }
  ],
  objectives: [
    { code: "FL-5.1.1", k: "K2", en: "Exemplify the purpose and content of a test plan", vi: "Nêu ví dụ về mục đích và nội dung của một kế hoạch kiểm thử" },
    { code: "FL-5.1.2", k: "K1", en: "Recognize how a tester adds value to iteration and release planning", vi: "Nhận biết cách người kiểm thử tạo thêm giá trị cho việc lập kế hoạch vòng lặp và kế hoạch phát hành" },
    { code: "FL-5.1.3", k: "K2", en: "Compare and contrast entry criteria and exit criteria", vi: "So sánh và phân biệt tiêu chí đầu vào và tiêu chí đầu ra" },
    { code: "FL-5.1.4", k: "K3", en: "Use estimation techniques to calculate the required test effort", vi: "Sử dụng các kỹ thuật ước lượng để tính toán nỗ lực kiểm thử cần thiết" },
    { code: "FL-5.1.5", k: "K3", en: "Apply test case prioritization", vi: "Áp dụng việc ưu tiên hóa test case" },
    { code: "FL-5.1.6", k: "K1", en: "Recall the concepts of the test pyramid", vi: "Nhắc lại các khái niệm của kim tự tháp kiểm thử" },
    { code: "FL-5.1.7", k: "K2", en: "Summarize the testing quadrants and their relationships with test levels and test types", vi: "Tóm tắt các góc phần tư kiểm thử và mối quan hệ của chúng với các cấp độ kiểm thử và loại kiểm thử" },
    { code: "FL-5.2.1", k: "K1", en: "Identify risk level by using risk likelihood and risk impact", vi: "Xác định mức độ rủi ro dựa trên khả năng xảy ra rủi ro và tác động của rủi ro" },
    { code: "FL-5.2.2", k: "K2", en: "Distinguish between project risks and product risks", vi: "Phân biệt rủi ro dự án và rủi ro sản phẩm" },
    { code: "FL-5.2.3", k: "K2", en: "Explain how product risk analysis may influence thoroughness and test scope", vi: "Giải thích việc phân tích rủi ro sản phẩm có thể ảnh hưởng thế nào đến độ kỹ lưỡng và phạm vi kiểm thử" },
    { code: "FL-5.2.4", k: "K2", en: "Explain what measures can be taken in response to analyzed product risks", vi: "Giải thích những biện pháp có thể thực hiện để ứng phó với các rủi ro sản phẩm đã được phân tích" },
    { code: "FL-5.3.1", k: "K1", en: "Recall metrics used for testing", vi: "Nhắc lại các chỉ số (metrics) dùng trong kiểm thử" },
    { code: "FL-5.3.2", k: "K2", en: "Summarize the purposes, content, and audiences for test reports", vi: "Tóm tắt mục đích, nội dung và đối tượng nhận của các báo cáo kiểm thử" },
    { code: "FL-5.3.3", k: "K2", en: "Exemplify how to communicate the status of testing", vi: "Nêu ví dụ về cách truyền đạt tình trạng kiểm thử" },
    { code: "FL-5.4.1", k: "K2", en: "Summarize how configuration management supports testing", vi: "Tóm tắt cách quản lý cấu hình hỗ trợ kiểm thử" },
    { code: "FL-5.5.1", k: "K3", en: "Prepare a defect report", vi: "Lập một báo cáo lỗi" }
  ],
  sections: [
    { id: "5.1", level: 2, title: { en: "Test Planning", vi: "Lập kế hoạch kiểm thử" }, blocks: [] },

    { id: "5.1.1", level: 3, title: { en: "Purpose and Content of a Test Plan", vi: "Mục đích và nội dung của kế hoạch kiểm thử" },
      blocks: [
        { t: "p", en: "A test plan describes the test objectives, resources and processes for a test project. A test plan:",
          vi: "Kế hoạch kiểm thử (test plan) mô tả các mục tiêu kiểm thử, nguồn lực và quy trình cho một dự án kiểm thử. Một kế hoạch kiểm thử:" },
        { t: "ul", items: [
          { en: "Documents the means and schedule for achieving test objectives", vi: "Ghi lại phương tiện và lịch trình để đạt được các mục tiêu kiểm thử" },
          { en: "Helps to ensure that the performed test activities will meet the established criteria", vi: "Giúp đảm bảo rằng các hoạt động kiểm thử được thực hiện sẽ đáp ứng các tiêu chí đã thiết lập" },
          { en: "Serves as a means of communication with team members and other stakeholders", vi: "Đóng vai trò là phương tiện giao tiếp với các thành viên trong nhóm và các bên liên quan khác" },
          { en: "Demonstrates that testing will adhere to the existing test policy and test strategy (or explains why the testing will deviate from them)", vi: "Chứng minh rằng việc kiểm thử sẽ tuân thủ chính sách kiểm thử (test policy) và chiến lược kiểm thử (test strategy) hiện có (hoặc giải thích lý do vì sao việc kiểm thử sẽ đi lệch khỏi chúng)" }
        ] },
        { t: "p", en: "Test planning guides the testers' thinking and forces the testers to confront the future challenges related to risks, schedules, people, tools, costs, effort, etc. The process of preparing a test plan is a useful way to think through the efforts needed to achieve the test objectives.",
          vi: "Lập kế hoạch kiểm thử (test planning) định hướng tư duy của người kiểm thử và buộc họ phải đối mặt với những thách thức trong tương lai liên quan đến rủi ro, lịch trình, con người, công cụ, chi phí, nỗ lực, v.v. Quá trình chuẩn bị kế hoạch kiểm thử là một cách hữu ích để suy xét kỹ những nỗ lực cần thiết nhằm đạt được các mục tiêu kiểm thử." },
        { t: "p", en: "The typical content of a test plan includes:", vi: "Nội dung điển hình của một kế hoạch kiểm thử bao gồm:" },
        { t: "ul", items: [
          { en: "Context of testing (e.g., test scope, test objectives, test basis)", vi: "Bối cảnh kiểm thử (ví dụ: phạm vi kiểm thử, mục tiêu kiểm thử, cơ sở kiểm thử (test basis))" },
          { en: "Assumptions and constraints of the test project", vi: "Các giả định và ràng buộc của dự án kiểm thử" },
          { en: "Stakeholders (e.g., roles, responsibilities, relevance to testing, hiring and training needs)", vi: "Các bên liên quan (ví dụ: vai trò, trách nhiệm, mức độ liên quan đến kiểm thử, nhu cầu tuyển dụng và đào tạo)" },
          { en: "Communication (e.g., forms and frequency of communication, documentation templates)", vi: "Giao tiếp (ví dụ: hình thức và tần suất giao tiếp, các mẫu tài liệu)" },
          { en: "Risk register (e.g., product risks, project risks)", vi: "Sổ đăng ký rủi ro (risk register) (ví dụ: rủi ro sản phẩm, rủi ro dự án)" },
          { en: "Test approach (e.g., test levels, test types, test techniques, test deliverables, entry criteria and exit criteria, independence of testing, metrics to be collected, test data requirements, test environment requirements, deviations from the test policy and test strategy)", vi: "Cách tiếp cận kiểm thử (test approach) (ví dụ: các cấp độ kiểm thử, loại kiểm thử, kỹ thuật kiểm thử, sản phẩm bàn giao của kiểm thử, tiêu chí đầu vào và tiêu chí đầu ra, tính độc lập của kiểm thử, các chỉ số cần thu thập, yêu cầu về dữ liệu kiểm thử, yêu cầu về môi trường kiểm thử, các điểm sai lệch so với chính sách kiểm thử và chiến lược kiểm thử)" },
          { en: "Budget and schedule", vi: "Ngân sách và lịch trình" }
        ] },
        { t: "p", en: "More details about the test plan and its content can be found in the ISO/IEC/IEEE 29119-3 standard.",
          vi: "Thông tin chi tiết hơn về kế hoạch kiểm thử và nội dung của nó có thể tìm thấy trong tiêu chuẩn ISO/IEC/IEEE 29119-3." }
      ] },

    { id: "5.1.2", level: 3, title: { en: "Tester's Contribution to Iteration and Release Planning", vi: "Đóng góp của người kiểm thử vào lập kế hoạch vòng lặp và kế hoạch phát hành" },
      blocks: [
        { t: "p", en: "In iterative SDLCs, typically two kinds of planning occur: release planning and iteration planning.",
          vi: "Trong các SDLC lặp (iterative), thường diễn ra hai loại lập kế hoạch: lập kế hoạch phát hành (release planning) và lập kế hoạch vòng lặp (iteration planning)." },
        { t: "p", en: "Release planning looks ahead to the release of a product, defines and re-defines the product backlog, and may involve refining larger user stories into a set of smaller user stories. It also serves as the basis for the test approach and test plan across all iterations. Testers involved in release planning participate in writing testable user stories and acceptance criteria (see section 4.5), participate in project and quality risk analyses (see section 5.2), estimate test effort associated with user stories (see section 5.1.4), determine the test approach, and plan the testing for the release.",
          vi: "Lập kế hoạch phát hành hướng tới việc phát hành một sản phẩm, xác định và xác định lại product backlog, và có thể bao gồm việc tinh chỉnh các user story lớn thành một tập các user story nhỏ hơn. Nó cũng là cơ sở cho cách tiếp cận kiểm thử và kế hoạch kiểm thử xuyên suốt tất cả các vòng lặp. Người kiểm thử tham gia lập kế hoạch phát hành sẽ tham gia viết các user story có thể kiểm thử được và tiêu chí chấp nhận (acceptance criteria) (xem mục 4.5), tham gia phân tích rủi ro dự án và rủi ro chất lượng (xem mục 5.2), ước lượng nỗ lực kiểm thử gắn với các user story (xem mục 5.1.4), xác định cách tiếp cận kiểm thử và lập kế hoạch kiểm thử cho bản phát hành." },
        { t: "p", en: "Iteration planning looks ahead to the end of a single iteration and is concerned with the iteration backlog. Testers involved in iteration planning participate in the detailed risk analysis of user stories, determine the testability of user stories, break down user stories into tasks (particularly testing tasks), estimate test effort for all testing tasks, and identify and refine functional and non-functional aspects of the test object.",
          vi: "Lập kế hoạch vòng lặp hướng tới thời điểm kết thúc của một vòng lặp đơn lẻ và quan tâm đến iteration backlog. Người kiểm thử tham gia lập kế hoạch vòng lặp sẽ tham gia phân tích rủi ro chi tiết của các user story, xác định khả năng kiểm thử (testability) của các user story, chia nhỏ user story thành các tác vụ (đặc biệt là các tác vụ kiểm thử), ước lượng nỗ lực kiểm thử cho tất cả các tác vụ kiểm thử, và nhận diện cũng như tinh chỉnh các khía cạnh chức năng và phi chức năng của đối tượng kiểm thử (test object)." }
      ] },

    { id: "5.1.3", level: 3, title: { en: "Entry Criteria and Exit Criteria", vi: "Tiêu chí đầu vào và tiêu chí đầu ra" },
      blocks: [
        { t: "p", en: "Entry criteria define the preconditions for undertaking a given activity. If entry criteria are not met, it is likely that the activity will prove to be more difficult, time-consuming, costly, and riskier. Exit criteria define what must be achieved to declare an activity completed. Entry criteria and exit criteria should be defined for each test level, and will differ based on the test objectives.",
          vi: "Tiêu chí đầu vào (entry criteria) xác định các điều kiện tiên quyết để tiến hành một hoạt động nhất định. Nếu tiêu chí đầu vào không được đáp ứng, nhiều khả năng hoạt động đó sẽ trở nên khó khăn hơn, tốn thời gian hơn, tốn kém hơn và rủi ro hơn. Tiêu chí đầu ra (exit criteria) xác định những gì phải đạt được để tuyên bố một hoạt động đã hoàn thành. Tiêu chí đầu vào và tiêu chí đầu ra nên được xác định cho từng cấp độ kiểm thử, và sẽ khác nhau tùy theo mục tiêu kiểm thử." },
        { t: "p", en: "Typical entry criteria include: availability of resources (e.g., people, tools, environments, test data, budget, time), availability of testware (e.g., test basis, testable requirements, user stories, test cases), and initial quality level of a test object (e.g., all smoke tests have passed).",
          vi: "Các tiêu chí đầu vào điển hình bao gồm: sự sẵn có của nguồn lực (ví dụ: con người, công cụ, môi trường, dữ liệu kiểm thử, ngân sách, thời gian), sự sẵn có của testware (ví dụ: cơ sở kiểm thử, các yêu cầu có thể kiểm thử được, user story, test case), và mức chất lượng ban đầu của đối tượng kiểm thử (ví dụ: tất cả smoke test đều đã đạt)." },
        { t: "p", en: "Typical exit criteria include: measures of thoroughness (e.g., achieved level of coverage, number of unresolved defects, defect density, number of failed test cases), and binary \"yes/no\" criteria (e.g., planned tests have been executed, static testing has been performed, all defects found are reported, all regression tests are automated).",
          vi: "Các tiêu chí đầu ra điển hình bao gồm: các thước đo độ kỹ lưỡng (ví dụ: mức độ bao phủ đã đạt được, số lượng defect chưa được giải quyết, mật độ lỗi (defect density), số lượng test case thất bại), và các tiêu chí nhị phân “có/không” (ví dụ: các bài kiểm thử theo kế hoạch đã được thực thi, kiểm thử tĩnh đã được thực hiện, tất cả defect tìm thấy đều đã được báo cáo, tất cả các bài kiểm thử hồi quy đều đã được tự động hóa)." },
        { t: "p", en: "Running out of time or budget can also be viewed as valid exit criteria. Even without other exit criteria being satisfied, it can be acceptable to end testing under such circumstances, if the stakeholders have reviewed and accepted the risk to go live without further testing.",
          vi: "Việc hết thời gian hoặc hết ngân sách cũng có thể được xem là tiêu chí đầu ra hợp lệ. Ngay cả khi các tiêu chí đầu ra khác chưa được thỏa mãn, việc kết thúc kiểm thử trong những trường hợp như vậy vẫn có thể chấp nhận được, nếu các bên liên quan đã xem xét và chấp nhận rủi ro đưa sản phẩm vào vận hành (go live) mà không kiểm thử thêm." },
        { t: "p", en: "In Agile software development, exit criteria are often called Definition of Done, defining the team's objective metrics for a releasable item. Entry criteria that a user story must fulfill to start the development and/or testing activities are called Definition of Ready.",
          vi: "Trong phát triển phần mềm Agile, tiêu chí đầu ra thường được gọi là Definition of Done (Định nghĩa Hoàn thành), xác định các chỉ số khách quan của nhóm cho một hạng mục có thể phát hành. Các tiêu chí đầu vào mà một user story phải đáp ứng để bắt đầu các hoạt động phát triển và/hoặc kiểm thử được gọi là Definition of Ready (Định nghĩa Sẵn sàng)." }
      ] },

    { id: "5.1.4", level: 3, title: { en: "Estimation Techniques", vi: "Các kỹ thuật ước lượng" },
      blocks: [
        { t: "p", en: "Test effort estimation involves predicting the amount of test-related work needed to meet the test objectives of a test project. It is important to make it clear to the stakeholders that the estimate is based on a number of assumptions and is always subject to estimation error. Estimation for small tasks is usually more accurate than for the large ones. Therefore, when estimating a large task, it can be decomposed into a set of smaller tasks which then in turn can be estimated.",
          vi: "Ước lượng nỗ lực kiểm thử (test effort estimation) bao gồm việc dự đoán khối lượng công việc liên quan đến kiểm thử cần thiết để đạt được các mục tiêu kiểm thử của một dự án kiểm thử. Điều quan trọng là phải làm rõ với các bên liên quan rằng bản ước lượng dựa trên một số giả định và luôn có thể có sai số ước lượng. Ước lượng cho các tác vụ nhỏ thường chính xác hơn so với các tác vụ lớn. Do đó, khi ước lượng một tác vụ lớn, có thể phân rã nó thành một tập các tác vụ nhỏ hơn, rồi lần lượt ước lượng từng tác vụ đó." },
        { t: "p", en: "In this syllabus, the following four estimation techniques are described.",
          vi: "Trong giáo trình này, bốn kỹ thuật ước lượng sau đây được mô tả." },
        { t: "p", en: "<b>Estimation based on ratios.</b> In this metrics-based technique, figures are collected from previous projects within the organization, which makes it possible to derive \"standard\" ratios for similar projects. The ratios of an organization's own projects (e.g., taken from historical data) are generally the best source to use in the estimation process. These standard ratios can then be used to estimate the test effort for the new project. For example, if in the previous project the development-to-test effort ratio was 3:2, and in the current project the development effort is expected to be 600 person-days, the test effort can be estimated to be 400 person-days.",
          vi: "<b>Ước lượng dựa trên tỷ lệ (estimation based on ratios).</b> Trong kỹ thuật dựa trên số liệu (metrics-based) này, các số liệu được thu thập từ những dự án trước đây trong tổ chức, nhờ đó có thể rút ra các tỷ lệ “chuẩn” cho các dự án tương tự. Tỷ lệ từ chính các dự án của tổ chức (ví dụ: lấy từ dữ liệu lịch sử) nói chung là nguồn tốt nhất để sử dụng trong quá trình ước lượng. Các tỷ lệ chuẩn này sau đó có thể được dùng để ước lượng nỗ lực kiểm thử cho dự án mới. Ví dụ, nếu trong dự án trước tỷ lệ nỗ lực phát triển so với kiểm thử là 3:2, và trong dự án hiện tại nỗ lực phát triển dự kiến là 600 ngày công (person-days), thì nỗ lực kiểm thử có thể được ước lượng là 400 ngày công." },
        { t: "p", en: "<b>Extrapolation.</b> In this metrics-based technique, measurements are made as early as possible in the current project to gather the data. Having enough observations, the effort required for the remaining work can be approximated by extrapolating this data (usually by applying a mathematical model). This method is very suitable in iterative SDLCs. For example, the team may extrapolate the test effort in the forthcoming iteration as the averaged effort from the last three iterations.",
          vi: "<b>Ngoại suy (extrapolation).</b> Trong kỹ thuật dựa trên số liệu này, các phép đo được thực hiện càng sớm càng tốt trong dự án hiện tại để thu thập dữ liệu. Khi đã có đủ số lần quan sát, nỗ lực cần thiết cho phần công việc còn lại có thể được tính gần đúng bằng cách ngoại suy dữ liệu này (thường bằng cách áp dụng một mô hình toán học). Phương pháp này rất phù hợp với các SDLC lặp. Ví dụ, nhóm có thể ngoại suy nỗ lực kiểm thử cho vòng lặp sắp tới bằng mức nỗ lực trung bình của ba vòng lặp gần nhất." },
        { t: "p", en: "<b>Wideband Delphi.</b> In this iterative, expert-based technique, experts make experience-based estimations. Each expert, in isolation, estimates the effort. The results are collected and if there are deviations of an expert's estimate that are out of range of the agreed upon boundaries, the experts discuss their current estimates. Each expert is then asked to make a new estimation based on that feedback, again in isolation. This process is repeated until a consensus is reached. Planning Poker is a variant of Wideband Delphi, commonly used in Agile software development. In Planning Poker, estimates are usually made using cards with numbers that represent the effort size.",
          vi: "<b>Wideband Delphi.</b> Trong kỹ thuật lặp, dựa trên chuyên gia (expert-based) này, các chuyên gia đưa ra ước lượng dựa trên kinh nghiệm. Mỗi chuyên gia ước lượng nỗ lực một cách độc lập. Kết quả được thu thập lại và nếu ước lượng của một chuyên gia nào đó lệch ra ngoài phạm vi giới hạn đã thống nhất, các chuyên gia sẽ thảo luận về các ước lượng hiện tại của họ. Sau đó mỗi chuyên gia được yêu cầu đưa ra ước lượng mới dựa trên phản hồi đó, cũng một cách độc lập. Quá trình này được lặp lại cho đến khi đạt được sự đồng thuận. Planning Poker là một biến thể của Wideband Delphi, thường được dùng trong phát triển phần mềm Agile. Trong Planning Poker, việc ước lượng thường được thực hiện bằng các lá bài có ghi số thể hiện độ lớn của nỗ lực." },
        { t: "p", en: "<b>Three-point estimation.</b> In this expert-based technique, three estimations are made by the experts: the most optimistic estimation (a), the most likely estimation (m) and the most pessimistic estimation (b). The final estimate (E) is their weighted arithmetic mean. In the most popular version of this technique, the estimate is calculated as E = (a + 4*m + b) / 6. The advantage of this technique is that it allows the experts to calculate the measurement error: SD = (b – a) / 6. For example, if the estimates (in person-hours) are: a=6, m=9 and b=18, then the final estimation is 10±2 person-hours (i.e., between 8 and 12 person-hours), because E = (6 + 4*9 + 18) / 6 = 10 and SD = (18 – 6) / 6 = 2.",
          vi: "<b>Ước lượng ba điểm (three-point estimation).</b> Trong kỹ thuật dựa trên chuyên gia này, các chuyên gia đưa ra ba ước lượng: ước lượng lạc quan nhất (a), ước lượng khả dĩ nhất (m) và ước lượng bi quan nhất (b). Ước lượng cuối cùng (E) là trung bình cộng có trọng số của chúng. Trong phiên bản phổ biến nhất của kỹ thuật này, ước lượng được tính bằng E = (a + 4*m + b) / 6. Ưu điểm của kỹ thuật này là cho phép các chuyên gia tính được sai số đo lường: SD = (b – a) / 6. Ví dụ, nếu các ước lượng (tính theo giờ công, person-hours) là: a=6, m=9 và b=18, thì ước lượng cuối cùng là 10±2 giờ công (tức là trong khoảng từ 8 đến 12 giờ công), vì E = (6 + 4*9 + 18) / 6 = 10 và SD = (18 – 6) / 6 = 2." },
        { t: "p", en: "See (Kan 2003, Koomen 2006, Westfall 2009) for these and many other test estimation techniques.",
          vi: "Xem (Kan 2003, Koomen 2006, Westfall 2009) để biết về các kỹ thuật này và nhiều kỹ thuật ước lượng kiểm thử khác." }
      ] },

    { id: "5.1.5", level: 3, title: { en: "Test Case Prioritization", vi: "Ưu tiên hóa test case" },
      blocks: [
        { t: "p", en: "Once the test cases and test procedures are specified and assembled into test suites, these test suites can be arranged in a test execution schedule that defines the order in which they are to be run. When prioritizing test cases, different factors can be taken into account. The most commonly used test case prioritization strategies are as follows:",
          vi: "Khi các test case và thủ tục kiểm thử (test procedure) đã được đặc tả và tập hợp thành các bộ kiểm thử (test suite), các test suite này có thể được sắp xếp vào một lịch thực thi kiểm thử (test execution schedule) xác định thứ tự chạy chúng. Khi ưu tiên hóa test case, có thể xét đến nhiều yếu tố khác nhau. Các chiến lược ưu tiên hóa test case được sử dụng phổ biến nhất như sau:" },
        { t: "ul", items: [
          { en: "Risk-based prioritization, where the order of test execution is based on the results of risk analysis (see section 5.2.3). Test cases covering the most important risks are executed first.",
            vi: "Ưu tiên hóa dựa trên rủi ro (risk-based prioritization): thứ tự thực thi kiểm thử dựa trên kết quả phân tích rủi ro (xem mục 5.2.3). Các test case bao phủ những rủi ro quan trọng nhất được thực thi trước." },
          { en: "Coverage-based prioritization, where the order of test execution is based on coverage (e.g., statement coverage). Test cases achieving the highest coverage are executed first. In another variant, called additional coverage prioritization, the test case achieving the highest coverage is executed first; each subsequent test case is the one that achieves the highest additional coverage.",
            vi: "Ưu tiên hóa dựa trên độ bao phủ (coverage-based prioritization): thứ tự thực thi kiểm thử dựa trên độ bao phủ (ví dụ: độ bao phủ câu lệnh (statement coverage)). Các test case đạt độ bao phủ cao nhất được thực thi trước. Trong một biến thể khác, gọi là ưu tiên hóa theo độ bao phủ bổ sung (additional coverage prioritization), test case đạt độ bao phủ cao nhất được thực thi đầu tiên; mỗi test case tiếp theo là test case đạt được độ bao phủ bổ sung cao nhất." },
          { en: "Requirements-based prioritization, where the order of test execution is based on the priorities of the requirements traced back to the corresponding test cases. Requirement priorities are defined by stakeholders. Test cases related to the most important requirements are executed first.",
            vi: "Ưu tiên hóa dựa trên yêu cầu (requirements-based prioritization): thứ tự thực thi kiểm thử dựa trên mức độ ưu tiên của các yêu cầu được truy vết (trace) tới các test case tương ứng. Mức độ ưu tiên của yêu cầu do các bên liên quan xác định. Các test case liên quan đến những yêu cầu quan trọng nhất được thực thi trước." }
        ] },
        { t: "p", en: "Ideally, test cases would be ordered to run based on their priority levels, using, for example, one of the above-mentioned prioritization strategies. However, this practice may not work if the test cases or the features being tested have dependencies. If a test case with a higher priority is dependent on a test case with a lower priority, the lower priority test case must be executed first.",
          vi: "Lý tưởng nhất, các test case sẽ được sắp xếp để chạy theo mức độ ưu tiên của chúng, chẳng hạn bằng cách sử dụng một trong các chiến lược ưu tiên hóa nêu trên. Tuy nhiên, cách làm này có thể không hiệu quả nếu các test case hoặc các tính năng đang được kiểm thử có sự phụ thuộc lẫn nhau. Nếu một test case có độ ưu tiên cao hơn phụ thuộc vào một test case có độ ưu tiên thấp hơn, thì test case có độ ưu tiên thấp hơn phải được thực thi trước." },
        { t: "p", en: "The order of test execution must also take into account the availability of resources. For example, the required test tools, test environments or people that may only be available for a specific time window.",
          vi: "Thứ tự thực thi kiểm thử cũng phải tính đến sự sẵn có của nguồn lực. Ví dụ: các công cụ kiểm thử, môi trường kiểm thử hoặc nhân sự cần thiết có thể chỉ sẵn sàng trong một khoảng thời gian cụ thể." }
      ] },

    { id: "5.1.6", level: 3, title: { en: "Test Pyramid", vi: "Kim tự tháp kiểm thử" },
      blocks: [
        { t: "p", en: "The test pyramid is a model showing that different tests may have different granularity. The test pyramid model supports the team in test automation and in test effort allocation by showing that different test objectives are supported by different levels of test automation. The pyramid layers represent groups of tests. The higher the layer, the lower the test granularity, the lower the test isolation (i.e., the degree of dependency on other elements of the system) and the higher the test execution time. Tests in the bottom layer are small, isolated, fast, and check a small piece of functionality, so usually a lot of them are needed to achieve a reasonable coverage. The top layer represents complex, high-level, end-to-end tests. These high-level tests are generally slower than the tests from the lower layers, and they typically check a large piece of functionality, so usually just a few of them are needed to achieve a reasonable level of coverage.",
          vi: "Kim tự tháp kiểm thử (test pyramid) là một mô hình cho thấy các bài kiểm thử khác nhau có thể có độ chi tiết (granularity) khác nhau. Mô hình kim tự tháp kiểm thử hỗ trợ nhóm trong việc tự động hóa kiểm thử và phân bổ nỗ lực kiểm thử bằng cách chỉ ra rằng các mục tiêu kiểm thử khác nhau được hỗ trợ bởi các mức tự động hóa kiểm thử khác nhau. Các tầng của kim tự tháp đại diện cho các nhóm bài kiểm thử. Tầng càng cao thì độ chi tiết của bài kiểm thử càng thấp, tính cô lập của bài kiểm thử càng thấp (tức là mức độ phụ thuộc vào các thành phần khác của hệ thống càng cao) và thời gian thực thi kiểm thử càng dài. Các bài kiểm thử ở tầng dưới cùng nhỏ, cô lập, nhanh và kiểm tra một phần chức năng nhỏ, vì vậy thường cần rất nhiều bài kiểm thử loại này để đạt được độ bao phủ hợp lý. Tầng trên cùng đại diện cho các bài kiểm thử đầu-cuối (end-to-end) phức tạp, ở mức cao. Các bài kiểm thử mức cao này nhìn chung chậm hơn so với các bài kiểm thử ở các tầng thấp hơn, và chúng thường kiểm tra một phần chức năng lớn, vì vậy thường chỉ cần một vài bài kiểm thử loại này để đạt được mức độ bao phủ hợp lý." },
        { t: "p", en: "The number and naming of the layers may differ. For example, the original test pyramid model (Cohn 2009) defines three layers: \"unit tests\", \"service tests\" and \"UI tests\". Another popular model defines unit (component) tests, integration (component integration) tests, and end-to-end tests. Other test levels (see section 2.2.1) can also be used.",
          vi: "Số lượng và tên gọi các tầng có thể khác nhau. Ví dụ, mô hình kim tự tháp kiểm thử gốc (Cohn 2009) định nghĩa ba tầng: “kiểm thử đơn vị” (unit tests), “kiểm thử dịch vụ” (service tests) và “kiểm thử giao diện người dùng” (UI tests). Một mô hình phổ biến khác định nghĩa các tầng kiểm thử đơn vị (thành phần), kiểm thử tích hợp (tích hợp thành phần) và kiểm thử đầu-cuối. Các cấp độ kiểm thử khác (xem mục 2.2.1) cũng có thể được sử dụng." },
        { t: "table",
          head: [
            { en: "Layer (Cohn 2009)", vi: "Tầng (Cohn 2009)" },
            { en: "Alternative naming", vi: "Cách gọi khác" },
            { en: "Characteristics", vi: "Đặc điểm" },
            { en: "Number of tests", vi: "Số lượng bài kiểm thử" }
          ],
          rows: [
            [ { en: "Top: UI tests", vi: "Đỉnh: kiểm thử giao diện (UI tests)" },
              { en: "End-to-end tests", vi: "Kiểm thử đầu-cuối (end-to-end)" },
              { en: "Low granularity, low isolation, slow; check a large piece of functionality", vi: "Độ chi tiết thấp, tính cô lập thấp, chậm; kiểm tra một phần chức năng lớn" },
              { en: "Few", vi: "Ít" } ],
            [ { en: "Middle: service tests", vi: "Giữa: kiểm thử dịch vụ (service tests)" },
              { en: "Integration (component integration) tests", vi: "Kiểm thử tích hợp (tích hợp thành phần)" },
              { en: "Intermediate granularity, isolation and execution time", vi: "Độ chi tiết, tính cô lập và thời gian thực thi ở mức trung bình" },
              { en: "Moderate", vi: "Vừa phải" } ],
            [ { en: "Bottom: unit tests", vi: "Đáy: kiểm thử đơn vị (unit tests)" },
              { en: "Unit (component) tests", vi: "Kiểm thử đơn vị (thành phần)" },
              { en: "Small, isolated, fast; check a small piece of functionality", vi: "Nhỏ, cô lập, nhanh; kiểm tra một phần chức năng nhỏ" },
              { en: "Many", vi: "Nhiều" } ]
          ] },
        { t: "note", en: "Summary table of the test pyramid (top to bottom), derived from the text above: moving up the pyramid, granularity and isolation decrease and execution time increases.",
          vi: "Bảng tóm tắt kim tự tháp kiểm thử (từ trên xuống), rút ra từ nội dung ở trên: càng lên cao, độ chi tiết và tính cô lập càng giảm, thời gian thực thi càng tăng." }
      ] },

    { id: "5.1.7", level: 3, title: { en: "Testing Quadrants", vi: "Các góc phần tư kiểm thử" },
      blocks: [
        { t: "p", en: "The testing quadrants, defined by Brian Marick (Marick 2003, Crispin 2008), group the test levels with the appropriate test types, activities, test techniques and work products in the Agile software development. The model supports test management in visualizing these to ensure that all appropriate test types and test levels are included in the SDLC and in understanding that some test types are more relevant to certain test levels than others. This model also provides a way to differentiate and describe the test types to all stakeholders, including developers, testers, and business representatives.",
          vi: "Các góc phần tư kiểm thử (testing quadrants), do Brian Marick định nghĩa (Marick 2003, Crispin 2008), nhóm các cấp độ kiểm thử với các loại kiểm thử, hoạt động, kỹ thuật kiểm thử và sản phẩm công việc phù hợp trong phát triển phần mềm Agile. Mô hình này hỗ trợ quản lý kiểm thử trong việc trực quan hóa các yếu tố đó nhằm đảm bảo rằng tất cả các loại kiểm thử và cấp độ kiểm thử phù hợp đều được đưa vào SDLC, cũng như giúp hiểu rằng một số loại kiểm thử liên quan đến một số cấp độ kiểm thử nhất định nhiều hơn các cấp độ khác. Mô hình này cũng cung cấp một cách để phân biệt và mô tả các loại kiểm thử cho tất cả các bên liên quan, bao gồm lập trình viên, người kiểm thử và đại diện nghiệp vụ." },
        { t: "p", en: "In this model, tests can be business facing or technology facing. Tests can also support the team (i.e., guide the development) or critique the product (i.e., measure its behavior against the expectations). The combination of these two viewpoints determines the four quadrants:",
          vi: "Trong mô hình này, các bài kiểm thử có thể hướng nghiệp vụ (business facing) hoặc hướng công nghệ (technology facing). Các bài kiểm thử cũng có thể hỗ trợ nhóm (support the team – tức là định hướng việc phát triển) hoặc phản biện sản phẩm (critique the product – tức là đo lường hành vi của sản phẩm so với kỳ vọng). Sự kết hợp của hai góc nhìn này xác định nên bốn góc phần tư:" },
        { t: "ul", items: [
          { en: "Quadrant Q1 (technology facing, support the team). This quadrant contains component tests and component integration tests. These tests should be automated and included in the CI process.",
            vi: "Góc phần tư Q1 (hướng công nghệ, hỗ trợ nhóm). Góc phần tư này bao gồm kiểm thử thành phần (component test) và kiểm thử tích hợp thành phần (component integration test). Các bài kiểm thử này nên được tự động hóa và đưa vào quy trình CI (tích hợp liên tục)." },
          { en: "Quadrant Q2 (business facing, support the team). This quadrant contains functional tests, examples, user story tests, user experience prototypes, API testing, and simulations. These tests check the acceptance criteria and can be manual or automated.",
            vi: "Góc phần tư Q2 (hướng nghiệp vụ, hỗ trợ nhóm). Góc phần tư này bao gồm kiểm thử chức năng, các ví dụ, kiểm thử user story, nguyên mẫu trải nghiệm người dùng (UX prototype), kiểm thử API và mô phỏng. Các bài kiểm thử này kiểm tra tiêu chí chấp nhận và có thể là thủ công hoặc tự động." },
          { en: "Quadrant Q3 (business facing, critique the product). This quadrant contains exploratory testing, usability testing, user acceptance testing. These tests are user-oriented and often manual.",
            vi: "Góc phần tư Q3 (hướng nghiệp vụ, phản biện sản phẩm). Góc phần tư này bao gồm kiểm thử khám phá (exploratory testing), kiểm thử khả năng sử dụng (usability testing), kiểm thử chấp nhận người dùng (user acceptance testing). Các bài kiểm thử này hướng tới người dùng và thường được thực hiện thủ công." },
          { en: "Quadrant Q4 (technology facing, critique the product). This quadrant contains smoke tests and non-functional tests (except usability tests). These tests are often automated.",
            vi: "Góc phần tư Q4 (hướng công nghệ, phản biện sản phẩm). Góc phần tư này bao gồm smoke test và kiểm thử phi chức năng (ngoại trừ kiểm thử khả năng sử dụng). Các bài kiểm thử này thường được tự động hóa." }
        ] },
        { t: "table",
          head: [
            { en: "", vi: "" },
            { en: "Support the team (guide development)", vi: "Hỗ trợ nhóm (định hướng phát triển)" },
            { en: "Critique the product (measure against expectations)", vi: "Phản biện sản phẩm (đo so với kỳ vọng)" }
          ],
          rows: [
            [ { en: "<b>Business facing</b>", vi: "<b>Hướng nghiệp vụ</b>" },
              { en: "<b>Q2</b>: functional tests, examples, user story tests, UX prototypes, API testing, simulations — check acceptance criteria; manual or automated", vi: "<b>Q2</b>: kiểm thử chức năng, ví dụ, kiểm thử user story, nguyên mẫu UX, kiểm thử API, mô phỏng — kiểm tra tiêu chí chấp nhận; thủ công hoặc tự động" },
              { en: "<b>Q3</b>: exploratory testing, usability testing, user acceptance testing — user-oriented; often manual", vi: "<b>Q3</b>: kiểm thử khám phá, kiểm thử khả năng sử dụng, kiểm thử chấp nhận người dùng — hướng người dùng; thường thủ công" } ],
            [ { en: "<b>Technology facing</b>", vi: "<b>Hướng công nghệ</b>" },
              { en: "<b>Q1</b>: component tests, component integration tests — automated, included in CI", vi: "<b>Q1</b>: kiểm thử thành phần, kiểm thử tích hợp thành phần — tự động hóa, đưa vào CI" },
              { en: "<b>Q4</b>: smoke tests, non-functional tests (except usability) — often automated", vi: "<b>Q4</b>: smoke test, kiểm thử phi chức năng (trừ khả năng sử dụng) — thường tự động hóa" } ]
          ] },
        { t: "note", en: "The table arranges the four quadrants described above in the usual 2×2 grid (Q2 top-left, Q3 top-right, Q1 bottom-left, Q4 bottom-right).",
          vi: "Bảng trên sắp xếp bốn góc phần tư đã mô tả theo dạng lưới 2×2 thông thường (Q2 trên-trái, Q3 trên-phải, Q1 dưới-trái, Q4 dưới-phải)." }
      ] },

    { id: "5.2", level: 2, title: { en: "Risk Management", vi: "Quản lý rủi ro" },
      blocks: [
        { t: "p", en: "Organizations face many internal and external factors that make it uncertain whether and when they will achieve their objectives (ISO 31000). Risk management allows the organizations to increase the likelihood of achieving objectives, improve the quality of their products and increase the stakeholders' confidence and trust.",
          vi: "Các tổ chức phải đối mặt với nhiều yếu tố bên trong và bên ngoài khiến việc họ có đạt được mục tiêu hay không và khi nào đạt được trở nên không chắc chắn (ISO 31000). Quản lý rủi ro (risk management) cho phép các tổ chức tăng khả năng đạt được mục tiêu, cải thiện chất lượng sản phẩm và gia tăng sự tự tin cũng như niềm tin của các bên liên quan." },
        { t: "p", en: "The main risk management activities are:", vi: "Các hoạt động quản lý rủi ro chính là:" },
        { t: "ul", items: [
          { en: "Risk analysis (consisting of risk identification and risk assessment; see section 5.2.3)", vi: "Phân tích rủi ro (risk analysis) (gồm nhận diện rủi ro (risk identification) và đánh giá rủi ro (risk assessment); xem mục 5.2.3)" },
          { en: "Risk control (consisting of risk mitigation and risk monitoring; see section 5.2.4)", vi: "Kiểm soát rủi ro (risk control) (gồm giảm thiểu rủi ro (risk mitigation) và giám sát rủi ro (risk monitoring); xem mục 5.2.4)" }
        ] },
        { t: "p", en: "The test approach, in which test activities are selected, prioritized, and managed based on risk analysis and risk control, is called risk-based testing.",
          vi: "Cách tiếp cận kiểm thử trong đó các hoạt động kiểm thử được lựa chọn, ưu tiên hóa và quản lý dựa trên phân tích rủi ro và kiểm soát rủi ro được gọi là kiểm thử dựa trên rủi ro (risk-based testing)." }
      ] },

    { id: "5.2.1", level: 3, title: { en: "Risk Definition and Risk Attributes", vi: "Định nghĩa rủi ro và các thuộc tính của rủi ro" },
      blocks: [
        { t: "p", en: "Risk is a potential event, hazard, threat, or situation whose occurrence causes an adverse effect. A risk can be characterized by two factors:",
          vi: "Rủi ro (risk) là một sự kiện, mối nguy, mối đe dọa hoặc tình huống tiềm ẩn mà khi xảy ra sẽ gây ra tác động bất lợi. Một rủi ro có thể được đặc trưng bởi hai yếu tố:" },
        { t: "ul", items: [
          { en: "Risk likelihood – the probability of the risk occurrence (greater than zero and less than one)", vi: "Khả năng xảy ra rủi ro (risk likelihood) – xác suất rủi ro xảy ra (lớn hơn không và nhỏ hơn một)" },
          { en: "Risk impact (harm) – the consequences of this occurrence", vi: "Tác động của rủi ro (risk impact, mức thiệt hại) – hậu quả khi rủi ro xảy ra" }
        ] },
        { t: "p", en: "These two factors express the risk level, which is a measure for the risk. The higher the risk level, the more important is its treatment.",
          vi: "Hai yếu tố này thể hiện mức độ rủi ro (risk level), là thước đo của rủi ro. Mức độ rủi ro càng cao thì việc xử lý rủi ro đó càng quan trọng." }
      ] },

    { id: "5.2.2", level: 3, title: { en: "Project Risks and Product Risks", vi: "Rủi ro dự án và rủi ro sản phẩm" },
      blocks: [
        { t: "p", en: "In software testing one is generally concerned with two types of risks: project risks and product risks.",
          vi: "Trong kiểm thử phần mềm, người ta thường quan tâm đến hai loại rủi ro: rủi ro dự án (project risk) và rủi ro sản phẩm (product risk)." },
        { t: "p", en: "Project risks are related to the management and control of the project. Project risks include:",
          vi: "Rủi ro dự án liên quan đến việc quản lý và kiểm soát dự án. Rủi ro dự án bao gồm:" },
        { t: "ul", items: [
          { en: "Organizational issues (e.g., delays in work products deliveries, inaccurate estimates, cost cutting)", vi: "Vấn đề về tổ chức (ví dụ: chậm trễ trong bàn giao sản phẩm công việc, ước lượng không chính xác, cắt giảm chi phí)" },
          { en: "People issues (e.g., insufficient skills, conflicts, communication problems, shortage of staff)", vi: "Vấn đề về con người (ví dụ: thiếu kỹ năng, xung đột, vấn đề giao tiếp, thiếu nhân sự)" },
          { en: "Technical issues (e.g., scope creep, poor tool support)", vi: "Vấn đề kỹ thuật (ví dụ: phạm vi bị phình to dần (scope creep), công cụ hỗ trợ kém)" },
          { en: "Supplier issues (e.g., third-party delivery failure, bankruptcy of the supporting company)", vi: "Vấn đề về nhà cung cấp (ví dụ: bên thứ ba không bàn giao được, công ty hỗ trợ bị phá sản)" }
        ] },
        { t: "p", en: "Project risks, when they occur, may have an impact on the project schedule, budget or scope, which affects the project's ability to achieve its objectives.",
          vi: "Khi xảy ra, rủi ro dự án có thể tác động đến lịch trình, ngân sách hoặc phạm vi của dự án, từ đó ảnh hưởng đến khả năng đạt được mục tiêu của dự án." },
        { t: "p", en: "Product risks are related to the product quality characteristics (e.g., described in the ISO 25010 quality model). Examples of product risks include: missing or wrong functionality, incorrect calculations, runtime errors, poor architecture, inefficient algorithms, inadequate response time, poor user experience, security vulnerabilities. Product risks, when they occur, may result in various negative consequences, including:",
          vi: "Rủi ro sản phẩm liên quan đến các đặc tính chất lượng của sản phẩm (ví dụ: được mô tả trong mô hình chất lượng ISO 25010). Ví dụ về rủi ro sản phẩm bao gồm: thiếu chức năng hoặc chức năng sai, tính toán không chính xác, lỗi khi chạy (runtime error), kiến trúc kém, thuật toán kém hiệu quả, thời gian phản hồi không đạt yêu cầu, trải nghiệm người dùng kém, lỗ hổng bảo mật. Khi xảy ra, rủi ro sản phẩm có thể dẫn đến nhiều hậu quả tiêu cực, bao gồm:" },
        { t: "ul", items: [
          { en: "User dissatisfaction", vi: "Người dùng không hài lòng" },
          { en: "Loss of revenue, trust, reputation", vi: "Mất doanh thu, niềm tin, uy tín" },
          { en: "Damage to third parties", vi: "Gây thiệt hại cho bên thứ ba" },
          { en: "High maintenance costs, overload of the help desk", vi: "Chi phí bảo trì cao, bộ phận hỗ trợ (help desk) bị quá tải" },
          { en: "Criminal penalties", vi: "Chế tài hình sự" },
          { en: "In extreme cases, physical damage, injuries or even death", vi: "Trong trường hợp cực đoan, gây thiệt hại vật chất, thương tích hoặc thậm chí tử vong" }
        ] }
      ] },

    { id: "5.2.3", level: 3, title: { en: "Product Risk Analysis", vi: "Phân tích rủi ro sản phẩm" },
      blocks: [
        { t: "p", en: "From a testing perspective, the goal of product risk analysis is to provide an awareness of product risk to focus the test effort in a way that minimizes the residual level of product risk. Ideally, product risk analysis begins early in the SDLC.",
          vi: "Từ góc độ kiểm thử, mục tiêu của phân tích rủi ro sản phẩm (product risk analysis) là mang lại nhận thức về rủi ro sản phẩm để tập trung nỗ lực kiểm thử theo cách giảm thiểu mức rủi ro sản phẩm còn lại (residual risk). Lý tưởng nhất, phân tích rủi ro sản phẩm nên bắt đầu sớm trong SDLC." },
        { t: "p", en: "Product risk analysis consists of risk identification and risk assessment. Risk identification is about generating a comprehensive list of risks. Stakeholders can identify risks by using various techniques and tools, e.g., brainstorming, workshops, interviews, or cause-effect diagrams. Risk assessment involves: categorization of identified risks, determining their risk likelihood, risk impact and risk level, prioritizing, and proposing ways to handle them. Categorization helps in assigning mitigation actions, because usually risks falling into the same category can be mitigated using a similar approach.",
          vi: "Phân tích rủi ro sản phẩm gồm nhận diện rủi ro và đánh giá rủi ro. Nhận diện rủi ro (risk identification) là việc lập ra một danh sách rủi ro đầy đủ. Các bên liên quan có thể nhận diện rủi ro bằng nhiều kỹ thuật và công cụ khác nhau, ví dụ: động não (brainstorming), hội thảo (workshop), phỏng vấn hoặc biểu đồ nhân quả (cause-effect diagram). Đánh giá rủi ro (risk assessment) bao gồm: phân loại các rủi ro đã nhận diện, xác định khả năng xảy ra, tác động và mức độ rủi ro của chúng, ưu tiên hóa, và đề xuất cách xử lý. Việc phân loại giúp phân công các hành động giảm thiểu, vì thông thường các rủi ro thuộc cùng một loại có thể được giảm thiểu bằng một cách tiếp cận tương tự." },
        { t: "p", en: "Risk assessment can use a quantitative or qualitative approach, or a mix of them. In the quantitative approach the risk level is calculated as the multiplication of risk likelihood and risk impact. In the qualitative approach the risk level can be determined using a risk matrix.",
          vi: "Đánh giá rủi ro có thể sử dụng cách tiếp cận định lượng hoặc định tính, hoặc kết hợp cả hai. Trong cách tiếp cận định lượng, mức độ rủi ro được tính bằng tích của khả năng xảy ra rủi ro và tác động của rủi ro. Trong cách tiếp cận định tính, mức độ rủi ro có thể được xác định bằng ma trận rủi ro (risk matrix)." },
        { t: "p", en: "Product risk analysis may influence the thoroughness and test scope. Its results are used to:",
          vi: "Phân tích rủi ro sản phẩm có thể ảnh hưởng đến độ kỹ lưỡng và phạm vi kiểm thử. Kết quả của nó được dùng để:" },
        { t: "ul", items: [
          { en: "Determine the test scope to be carried out", vi: "Xác định phạm vi kiểm thử sẽ thực hiện" },
          { en: "Determine the particular test levels and propose test types to be performed", vi: "Xác định các cấp độ kiểm thử cụ thể và đề xuất các loại kiểm thử sẽ thực hiện" },
          { en: "Determine the test techniques to be employed and the coverage to be achieved", vi: "Xác định các kỹ thuật kiểm thử sẽ áp dụng và độ bao phủ cần đạt được" },
          { en: "Estimate the test effort required for each task", vi: "Ước lượng nỗ lực kiểm thử cần thiết cho từng tác vụ" },
          { en: "Prioritize testing in an attempt to find the critical defects as early as possible", vi: "Ưu tiên hóa việc kiểm thử nhằm tìm ra các defect nghiêm trọng càng sớm càng tốt" },
          { en: "Determine whether any activities in addition to testing could be employed to reduce risk", vi: "Xác định xem có thể áp dụng thêm hoạt động nào ngoài kiểm thử để giảm rủi ro hay không" }
        ] }
      ] },

    { id: "5.2.4", level: 3, title: { en: "Product Risk Control", vi: "Kiểm soát rủi ro sản phẩm" },
      blocks: [
        { t: "p", en: "Product risk control comprises all measures that are taken in response to identified and assessed product risks. Product risk control consists of risk mitigation and risk monitoring. Risk mitigation involves implementing the actions proposed in risk assessment to reduce the risk level. The aim of risk monitoring is to ensure that the mitigation actions are effective, to obtain further information to improve risk assessment, and to identify emerging risks.",
          vi: "Kiểm soát rủi ro sản phẩm (product risk control) bao gồm tất cả các biện pháp được thực hiện để ứng phó với các rủi ro sản phẩm đã được nhận diện và đánh giá. Kiểm soát rủi ro sản phẩm gồm giảm thiểu rủi ro và giám sát rủi ro. Giảm thiểu rủi ro (risk mitigation) là việc triển khai các hành động đã đề xuất trong đánh giá rủi ro nhằm giảm mức độ rủi ro. Mục đích của giám sát rủi ro (risk monitoring) là đảm bảo các hành động giảm thiểu có hiệu quả, thu thập thêm thông tin để cải thiện việc đánh giá rủi ro, và nhận diện các rủi ro mới phát sinh." },
        { t: "p", en: "With respect to product risk control, once a risk has been analyzed, several response options to risk are possible, e.g., risk mitigation by testing, risk acceptance, risk transfer, or a contingency plan (Veenendaal 2012). Actions that can be taken to mitigate the product risks by testing are as follows:",
          vi: "Đối với kiểm soát rủi ro sản phẩm, một khi rủi ro đã được phân tích, có thể có nhiều phương án ứng phó, ví dụ: giảm thiểu rủi ro bằng kiểm thử, chấp nhận rủi ro, chuyển giao rủi ro, hoặc lập kế hoạch dự phòng (contingency plan) (Veenendaal 2012). Các hành động có thể thực hiện để giảm thiểu rủi ro sản phẩm bằng kiểm thử như sau:" },
        { t: "ul", items: [
          { en: "Select the testers with the right level of experience and skills, suitable for a given risk type", vi: "Chọn những người kiểm thử có mức kinh nghiệm và kỹ năng phù hợp với từng loại rủi ro" },
          { en: "Apply an appropriate level of independence of testing", vi: "Áp dụng mức độ độc lập kiểm thử phù hợp" },
          { en: "Perform reviews and static analysis", vi: "Thực hiện review và phân tích tĩnh (static analysis)" },
          { en: "Apply the appropriate test techniques and coverage levels", vi: "Áp dụng các kỹ thuật kiểm thử và mức độ bao phủ phù hợp" },
          { en: "Apply the appropriate test types addressing the affected quality characteristics", vi: "Áp dụng các loại kiểm thử phù hợp nhắm vào các đặc tính chất lượng bị ảnh hưởng" },
          { en: "Perform dynamic testing, including regression testing", vi: "Thực hiện kiểm thử động, bao gồm cả kiểm thử hồi quy (regression testing)" }
        ] }
      ] },

    { id: "5.3", level: 2, title: { en: "Test Monitoring, Test Control and Test Completion", vi: "Giám sát kiểm thử, điều khiển kiểm thử và hoàn thành kiểm thử" },
      blocks: [
        { t: "p", en: "Test monitoring is concerned with gathering information about testing. This information is used to assess test progress and to measure whether the exit criteria or the test tasks associated with the exit criteria are satisfied, such as meeting the targets for coverage of product risks, requirements, or acceptance criteria.",
          vi: "Giám sát kiểm thử (test monitoring) liên quan đến việc thu thập thông tin về hoạt động kiểm thử. Thông tin này được dùng để đánh giá tiến độ kiểm thử và đo lường xem các tiêu chí đầu ra, hoặc các tác vụ kiểm thử gắn với tiêu chí đầu ra, đã được thỏa mãn hay chưa, chẳng hạn như đạt được các mục tiêu về độ bao phủ rủi ro sản phẩm, yêu cầu hoặc tiêu chí chấp nhận." },
        { t: "p", en: "Test control uses the information from test monitoring to provide, in a form of the control directives, guidance and the necessary corrective actions to achieve the most effective and efficient testing. Examples of control directives include:",
          vi: "Điều khiển kiểm thử (test control) sử dụng thông tin từ giám sát kiểm thử để đưa ra, dưới dạng các chỉ thị điều khiển (control directive), hướng dẫn và các hành động khắc phục cần thiết nhằm đạt được việc kiểm thử hiệu lực và hiệu quả nhất. Ví dụ về các chỉ thị điều khiển bao gồm:" },
        { t: "ul", items: [
          { en: "Reprioritizing tests when an identified risk becomes an issue", vi: "Ưu tiên hóa lại các bài kiểm thử khi một rủi ro đã nhận diện trở thành vấn đề thực tế (issue)" },
          { en: "Re-evaluating whether a test item meets entry criteria or exit criteria due to rework", vi: "Đánh giá lại xem một hạng mục kiểm thử (test item) có đáp ứng tiêu chí đầu vào hoặc tiêu chí đầu ra hay không do có làm lại (rework)" },
          { en: "Adjusting the test schedule to address a delay in the delivery of the test environment", vi: "Điều chỉnh lịch kiểm thử để xử lý việc chậm trễ bàn giao môi trường kiểm thử" },
          { en: "Adding new resources when and where needed", vi: "Bổ sung nguồn lực mới khi nào và ở đâu cần thiết" }
        ] },
        { t: "p", en: "Test completion collects data from completed test activities to consolidate experience, testware, and any other relevant information. Test completion activities occur at project milestones such as when a test level is completed, an agile iteration is finished, a test project is completed (or cancelled), a software system is released, or a maintenance release is completed.",
          vi: "Hoàn thành kiểm thử (test completion) thu thập dữ liệu từ các hoạt động kiểm thử đã hoàn tất để tổng hợp kinh nghiệm, testware và mọi thông tin liên quan khác. Các hoạt động hoàn thành kiểm thử diễn ra tại các mốc của dự án, chẳng hạn khi một cấp độ kiểm thử hoàn thành, một vòng lặp agile kết thúc, một dự án kiểm thử hoàn thành (hoặc bị hủy), một hệ thống phần mềm được phát hành, hoặc một bản phát hành bảo trì được hoàn tất." }
      ] },

    { id: "5.3.1", level: 3, title: { en: "Metrics used in Testing", vi: "Các chỉ số dùng trong kiểm thử" },
      blocks: [
        { t: "p", en: "Test metrics are gathered to show progress against the planned test schedule and budget, the current quality of the test object, and the effectiveness of the test activities with respect to the test objectives or an iteration goal. Test monitoring gathers a variety of metrics to support the test control and test completion.",
          vi: "Các chỉ số kiểm thử (test metrics) được thu thập để thể hiện tiến độ so với lịch trình và ngân sách kiểm thử đã lập kế hoạch, chất lượng hiện tại của đối tượng kiểm thử, và hiệu lực của các hoạt động kiểm thử so với mục tiêu kiểm thử hoặc mục tiêu của vòng lặp. Giám sát kiểm thử thu thập nhiều loại chỉ số khác nhau để hỗ trợ điều khiển kiểm thử và hoàn thành kiểm thử." },
        { t: "p", en: "Common test metrics include:", vi: "Các chỉ số kiểm thử phổ biến bao gồm:" },
        { t: "ul", items: [
          { en: "Project progress metrics (e.g., task completion, resource usage, test effort)", vi: "Chỉ số tiến độ dự án (ví dụ: mức hoàn thành tác vụ, mức sử dụng nguồn lực, nỗ lực kiểm thử)" },
          { en: "Test progress metrics (e.g., test case implementation progress, test environment preparation progress, number of test cases run/not run, passed/failed, test execution time)", vi: "Chỉ số tiến độ kiểm thử (ví dụ: tiến độ triển khai test case, tiến độ chuẩn bị môi trường kiểm thử, số test case đã chạy/chưa chạy, đạt/không đạt, thời gian thực thi kiểm thử)" },
          { en: "Product quality metrics (e.g., availability, response time, mean time to failure)", vi: "Chỉ số chất lượng sản phẩm (ví dụ: tính sẵn sàng, thời gian phản hồi, thời gian trung bình đến khi xảy ra sự cố (mean time to failure))" },
          { en: "Defect metrics (e.g., number and priorities of defects found/fixed, defect density, defect detection percentage)", vi: "Chỉ số về lỗi (ví dụ: số lượng và mức ưu tiên của các defect đã tìm thấy/đã sửa, mật độ lỗi, tỷ lệ phát hiện lỗi (defect detection percentage))" },
          { en: "Risk metrics (e.g., residual risk level)", vi: "Chỉ số rủi ro (ví dụ: mức độ rủi ro còn lại)" },
          { en: "Coverage metrics (e.g., requirements coverage, code coverage)", vi: "Chỉ số độ bao phủ (ví dụ: độ bao phủ yêu cầu, độ bao phủ mã nguồn)" },
          { en: "Cost metrics (e.g., cost of testing, organizational cost of quality)", vi: "Chỉ số chi phí (ví dụ: chi phí kiểm thử, chi phí chất lượng của tổ chức)" }
        ] }
      ] },

    { id: "5.3.2", level: 3, title: { en: "Purpose, Content and Audience for Test Reports", vi: "Mục đích, nội dung và đối tượng nhận của báo cáo kiểm thử" },
      blocks: [
        { t: "p", en: "Test reporting summarizes and communicates test information during and after testing. Test progress reports support the ongoing test control and must provide enough information to make modifications to the test schedule, resources, or test plan, when such changes are needed due to deviation from the plan or changed circumstances. Test completion reports summarize a specific test activity (e.g., test level, test cycle, iteration) and can give information for subsequent testing.",
          vi: "Báo cáo kiểm thử tóm tắt và truyền đạt thông tin kiểm thử trong và sau quá trình kiểm thử. Báo cáo tiến độ kiểm thử (test progress report) hỗ trợ hoạt động điều khiển kiểm thử đang diễn ra và phải cung cấp đủ thông tin để điều chỉnh lịch kiểm thử, nguồn lực hoặc kế hoạch kiểm thử khi cần thay đổi do có sai lệch so với kế hoạch hoặc hoàn cảnh thay đổi. Báo cáo hoàn thành kiểm thử (test completion report) tóm tắt một hoạt động kiểm thử cụ thể (ví dụ: cấp độ kiểm thử, chu kỳ kiểm thử, vòng lặp) và có thể cung cấp thông tin cho việc kiểm thử tiếp theo." },
        { t: "p", en: "During test monitoring and test control, the test team generates test progress reports for stakeholders to keep them informed. Test progress reports are usually generated on a regular basis (e.g., daily, weekly, etc.) and include:",
          vi: "Trong quá trình giám sát kiểm thử và điều khiển kiểm thử, nhóm kiểm thử lập các báo cáo tiến độ kiểm thử cho các bên liên quan để họ luôn nắm được thông tin. Báo cáo tiến độ kiểm thử thường được lập định kỳ (ví dụ: hằng ngày, hằng tuần, v.v.) và bao gồm:" },
        { t: "ul", items: [
          { en: "Testing period", vi: "Giai đoạn kiểm thử được báo cáo" },
          { en: "Test progress (e.g., ahead or behind schedule), including any notable deviations", vi: "Tiến độ kiểm thử (ví dụ: vượt hoặc chậm so với lịch), bao gồm mọi sai lệch đáng chú ý" },
          { en: "Impediments for testing, and their workarounds", vi: "Các trở ngại đối với việc kiểm thử và cách khắc phục tạm thời (workaround)" },
          { en: "Test metrics (see section 5.3.1 for examples)", vi: "Các chỉ số kiểm thử (xem ví dụ ở mục 5.3.1)" },
          { en: "New and changed risks within testing period", vi: "Các rủi ro mới và rủi ro thay đổi trong giai đoạn kiểm thử" },
          { en: "Testing planned for the next period", vi: "Việc kiểm thử được lên kế hoạch cho giai đoạn tiếp theo" }
        ] },
        { t: "p", en: "A test completion report is prepared during test completion, when a project, test level, or test type is complete and when, ideally, its exit criteria have been met. This report uses test progress reports and other data. Typical test completion reports include:",
          vi: "Báo cáo hoàn thành kiểm thử được lập trong giai đoạn hoàn thành kiểm thử, khi một dự án, cấp độ kiểm thử hoặc loại kiểm thử đã hoàn tất và, lý tưởng nhất, khi các tiêu chí đầu ra của nó đã được đáp ứng. Báo cáo này sử dụng các báo cáo tiến độ kiểm thử và dữ liệu khác. Báo cáo hoàn thành kiểm thử điển hình bao gồm:" },
        { t: "ul", items: [
          { en: "Test summary", vi: "Tóm tắt kiểm thử" },
          { en: "Testing and product quality evaluation based on the original test plan (i.e., test objectives and exit criteria)", vi: "Đánh giá việc kiểm thử và chất lượng sản phẩm dựa trên kế hoạch kiểm thử ban đầu (tức là mục tiêu kiểm thử và tiêu chí đầu ra)" },
          { en: "Deviations from the test plan (e.g., differences from the planned test schedule, duration, and effort).", vi: "Các sai lệch so với kế hoạch kiểm thử (ví dụ: chênh lệch so với lịch trình, thời lượng và nỗ lực kiểm thử đã lập kế hoạch)." },
          { en: "Testing impediments and workarounds", vi: "Các trở ngại trong kiểm thử và cách khắc phục tạm thời" },
          { en: "Test metrics based on test progress reports", vi: "Các chỉ số kiểm thử dựa trên các báo cáo tiến độ kiểm thử" },
          { en: "Unmitigated risks, defects not fixed", vi: "Các rủi ro chưa được giảm thiểu, các defect chưa được sửa" },
          { en: "Lessons learned that are relevant to the testing", vi: "Các bài học kinh nghiệm liên quan đến việc kiểm thử" }
        ] },
        { t: "p", en: "Different audiences require different information in the reports and influence the degree of formality and the frequency of test reporting. Test progress reporting to others in the same team is often frequent and informal, while test completion reporting follows a set template and occurs only once.",
          vi: "Các đối tượng nhận khác nhau cần những thông tin khác nhau trong báo cáo và ảnh hưởng đến mức độ trang trọng cũng như tần suất báo cáo kiểm thử. Báo cáo tiến độ kiểm thử cho các thành viên khác trong cùng nhóm thường diễn ra thường xuyên và không chính thức, trong khi báo cáo hoàn thành kiểm thử tuân theo một mẫu định sẵn và chỉ diễn ra một lần." },
        { t: "p", en: "The ISO/IEC/IEEE 29119-3 standard includes templates and examples for test progress reports (called test status reports) and test completion reports.",
          vi: "Tiêu chuẩn ISO/IEC/IEEE 29119-3 có các mẫu và ví dụ cho báo cáo tiến độ kiểm thử (được gọi là báo cáo tình trạng kiểm thử – test status report) và báo cáo hoàn thành kiểm thử." }
      ] },

    { id: "5.3.3", level: 3, title: { en: "Communicating the Status of Testing", vi: "Truyền đạt tình trạng kiểm thử" },
      blocks: [
        { t: "p", en: "The best means of communicating test status varies, depending on test management concerns, organizational test strategies, regulatory standards, or, in the case of self-organizing teams (see section 1.5.2), on the team itself. The options include:",
          vi: "Phương tiện tốt nhất để truyền đạt tình trạng kiểm thử thay đổi tùy theo các mối quan tâm của quản lý kiểm thử, chiến lược kiểm thử của tổ chức, các tiêu chuẩn pháp quy, hoặc, trong trường hợp các nhóm tự tổ chức (xem mục 1.5.2), tùy vào chính nhóm đó. Các lựa chọn bao gồm:" },
        { t: "ul", items: [
          { en: "Verbal communication with team members and other stakeholders", vi: "Trao đổi trực tiếp bằng lời với các thành viên trong nhóm và các bên liên quan khác" },
          { en: "Dashboards (e.g., CI/CD dashboards, task boards, and burn-down charts)", vi: "Bảng điều khiển (dashboard) (ví dụ: dashboard CI/CD, bảng công việc (task board) và biểu đồ burn-down)" },
          { en: "Electronic communication channels (e.g., email, chat)", vi: "Các kênh giao tiếp điện tử (ví dụ: email, chat)" },
          { en: "Online documentation", vi: "Tài liệu trực tuyến" },
          { en: "Formal test reports (see section 5.3.2)", vi: "Báo cáo kiểm thử chính thức (xem mục 5.3.2)" }
        ] },
        { t: "p", en: "One or more of these options can be used. More formal communication may be more appropriate for distributed teams where direct face-to-face communication is not always possible due to geographical distance or time differences. Typically, different stakeholders are interested in different types of information, so communication should be tailored accordingly.",
          vi: "Có thể sử dụng một hoặc nhiều lựa chọn trong số này. Giao tiếp chính thức hơn có thể phù hợp hơn với các nhóm phân tán, nơi không phải lúc nào cũng có thể giao tiếp trực tiếp mặt đối mặt do khoảng cách địa lý hoặc chênh lệch múi giờ. Thông thường, các bên liên quan khác nhau quan tâm đến các loại thông tin khác nhau, vì vậy việc truyền đạt nên được điều chỉnh cho phù hợp." }
      ] },

    { id: "5.4", level: 2, title: { en: "Configuration Management", vi: "Quản lý cấu hình" },
      blocks: [
        { t: "p", en: "In testing, configuration management (CM) provides a discipline for identifying, controlling, and tracking work products such as test plans, test strategies, test conditions, test cases, test scripts, test results, test logs, and test reports as configuration items.",
          vi: "Trong kiểm thử, quản lý cấu hình (configuration management – CM) cung cấp một quy tắc làm việc có kỷ luật để nhận diện, kiểm soát và theo dõi các sản phẩm công việc như kế hoạch kiểm thử, chiến lược kiểm thử, điều kiện kiểm thử, test case, kịch bản kiểm thử (test script), kết quả kiểm thử, nhật ký kiểm thử (test log) và báo cáo kiểm thử dưới dạng các hạng mục cấu hình (configuration item)." },
        { t: "p", en: "For a complex configuration item (e.g., a test environment), CM records the items it consists of, their relationships, and versions. If the configuration item is approved for testing, it becomes a baseline and can only be changed through a formal change control process.",
          vi: "Đối với một hạng mục cấu hình phức tạp (ví dụ: một môi trường kiểm thử), CM ghi lại các hạng mục cấu thành nó, mối quan hệ giữa chúng và các phiên bản. Nếu hạng mục cấu hình được phê duyệt để kiểm thử, nó trở thành một đường cơ sở (baseline) và chỉ có thể được thay đổi thông qua một quy trình kiểm soát thay đổi chính thức." },
        { t: "p", en: "Configuration management keeps a record of changed configuration items when a new baseline is created. It is possible to revert to a previous baseline to reproduce previous test results.",
          vi: "Quản lý cấu hình lưu lại hồ sơ các hạng mục cấu hình đã thay đổi khi một baseline mới được tạo. Có thể quay lại một baseline trước đó để tái hiện các kết quả kiểm thử trước đây." },
        { t: "p", en: "To properly support testing, CM ensures the following:", vi: "Để hỗ trợ kiểm thử một cách đúng đắn, CM đảm bảo những điều sau:" },
        { t: "ul", items: [
          { en: "All configuration items, including test items (individual parts of the test object), are uniquely identified, version controlled, tracked for changes, and related to other configuration items so that traceability can be maintained throughout the test process",
            vi: "Tất cả các hạng mục cấu hình, bao gồm cả các hạng mục kiểm thử (test item – các phần riêng lẻ của đối tượng kiểm thử), đều được định danh duy nhất, được quản lý phiên bản, được theo dõi thay đổi và được liên kết với các hạng mục cấu hình khác để có thể duy trì khả năng truy vết (traceability) trong suốt quá trình kiểm thử" },
          { en: "All identified documentation and software items are referenced unambiguously in testware",
            vi: "Tất cả tài liệu và hạng mục phần mềm đã được định danh đều được tham chiếu một cách rõ ràng, không mơ hồ trong testware" }
        ] },
        { t: "p", en: "Continuous integration, continuous delivery, continuous deployment and the associated testing are typically implemented as part of an automated DevOps pipeline (see section 2.1.4), in which automated CM is normally included.",
          vi: "Tích hợp liên tục (continuous integration), chuyển giao liên tục (continuous delivery), triển khai liên tục (continuous deployment) và hoạt động kiểm thử đi kèm thường được triển khai như một phần của pipeline DevOps tự động (xem mục 2.1.4), trong đó thông thường có bao gồm CM tự động." }
      ] },

    { id: "5.5", level: 2, title: { en: "Defect Management", vi: "Quản lý lỗi" },
      blocks: [
        { t: "p", en: "Since one of the major test objectives is to find defects, an established defect management process is essential. Although we refer to \"defects\" here, the reported anomalies may turn out to be real defects or something else (e.g., false-positive result, change request) - this is resolved during the process of dealing with the defect reports. Anomalies may be reported during any phase of the SDLC and the form depends on the SDLC. At a minimum, the defect management process includes a workflow for handling individual defects or anomalies from their discovery to their closure and rules for their classification. The workflow typically comprises activities to log the reported anomalies, analyze and classify them, decide on a suitable response such as to fix or keep it as it is and finally to close the defect report. The process must be followed by all involved stakeholders. It is advisable to handle defects from static testing (especially static analysis) in a similar way.",
          vi: "Vì một trong những mục tiêu kiểm thử chính là tìm ra defect, nên một quy trình quản lý lỗi (defect management) được thiết lập bài bản là điều thiết yếu. Mặc dù ở đây chúng ta gọi là “defect”, các bất thường (anomaly) được báo cáo có thể hóa ra là defect thật hoặc một thứ khác (ví dụ: kết quả dương tính giả (false-positive), yêu cầu thay đổi (change request)) – điều này được làm rõ trong quá trình xử lý các báo cáo lỗi. Các bất thường có thể được báo cáo trong bất kỳ giai đoạn nào của SDLC và hình thức báo cáo phụ thuộc vào SDLC. Tối thiểu, quy trình quản lý lỗi bao gồm một luồng công việc (workflow) để xử lý từng defect hoặc bất thường từ khi được phát hiện đến khi được đóng, cùng với các quy tắc phân loại chúng. Luồng công việc này thường gồm các hoạt động: ghi nhận các bất thường được báo cáo, phân tích và phân loại chúng, quyết định cách ứng phó phù hợp như sửa hoặc giữ nguyên, và cuối cùng là đóng báo cáo lỗi. Quy trình này phải được tất cả các bên liên quan tuân thủ. Nên xử lý các defect phát hiện từ kiểm thử tĩnh (đặc biệt là phân tích tĩnh) theo cách tương tự." },
        { t: "p", en: "Typical defect reports have the following objectives:", vi: "Báo cáo lỗi (defect report) điển hình có các mục tiêu sau:" },
        { t: "ul", items: [
          { en: "Provide those responsible for handling and resolving reported defects with sufficient information to resolve the issue", vi: "Cung cấp cho những người chịu trách nhiệm xử lý và giải quyết các defect được báo cáo đủ thông tin để giải quyết vấn đề" },
          { en: "Provide a means of tracking the quality of the work product", vi: "Cung cấp phương tiện để theo dõi chất lượng của sản phẩm công việc" },
          { en: "Provide ideas for improvement of the development and test process", vi: "Cung cấp ý tưởng để cải tiến quy trình phát triển và quy trình kiểm thử" }
        ] },
        { t: "p", en: "A defect report logged during dynamic testing typically includes:", vi: "Một báo cáo lỗi được ghi nhận trong quá trình kiểm thử động thường bao gồm:" },
        { t: "ul", items: [
          { en: "Unique identifier", vi: "Mã định danh duy nhất" },
          { en: "Title with a short summary of the anomaly being reported", vi: "Tiêu đề kèm tóm tắt ngắn gọn về bất thường được báo cáo" },
          { en: "Date when the anomaly was observed, issuing organization, and author, including their role", vi: "Ngày quan sát thấy bất thường, tổ chức phát hành báo cáo và tác giả, kèm vai trò của họ" },
          { en: "Identification of the test object and test environment", vi: "Thông tin nhận diện đối tượng kiểm thử và môi trường kiểm thử" },
          { en: "Context of the defect (e.g., test case being run, test activity being performed, SDLC phase, and other relevant information such as the test technique, checklist or test data being used)", vi: "Bối cảnh của defect (ví dụ: test case đang chạy, hoạt động kiểm thử đang thực hiện, giai đoạn SDLC, và các thông tin liên quan khác như kỹ thuật kiểm thử, checklist hoặc dữ liệu kiểm thử đang được sử dụng)" },
          { en: "Description of the failure to enable reproduction and resolution including the test steps that detected the anomaly, and any relevant test logs, database dumps, screenshots, or recordings", vi: "Mô tả sự cố (failure) để có thể tái hiện và giải quyết, bao gồm các bước kiểm thử đã phát hiện ra bất thường, cùng mọi nhật ký kiểm thử, bản kết xuất cơ sở dữ liệu (database dump), ảnh chụp màn hình hoặc bản ghi hình liên quan" },
          { en: "Expected results and actual results", vi: "Kết quả mong đợi và kết quả thực tế" },
          { en: "Severity of the defect (degree of impact) on the interests of stakeholders or requirements", vi: "Mức độ nghiêm trọng (severity) của defect (mức độ tác động) đối với lợi ích của các bên liên quan hoặc đối với yêu cầu" },
          { en: "Priority to fix", vi: "Mức độ ưu tiên sửa (priority)" },
          { en: "Status of the defect (e.g., open, deferred, duplicate, waiting to be fixed, awaiting confirmation testing, re-opened, closed, rejected)", vi: "Trạng thái của defect (ví dụ: mở (open), hoãn (deferred), trùng lặp (duplicate), chờ sửa, chờ kiểm thử xác nhận (confirmation testing), mở lại (re-opened), đã đóng (closed), bị từ chối (rejected))" },
          { en: "References (e.g., to the test case)", vi: "Các tham chiếu (ví dụ: đến test case)" }
        ] },
        { t: "p", en: "Some of this data may be automatically included when using defect management tools (e.g., identifier, date, author and initial status). Document templates for a defect report and example defect reports can be found in the ISO/IEC/IEEE 29119-3 standard, which refers to defect reports as incident reports.",
          vi: "Một số dữ liệu này có thể được tự động điền khi sử dụng công cụ quản lý lỗi (ví dụ: mã định danh, ngày, tác giả và trạng thái ban đầu). Các mẫu tài liệu cho báo cáo lỗi và ví dụ về báo cáo lỗi có thể tìm thấy trong tiêu chuẩn ISO/IEC/IEEE 29119-3, trong đó báo cáo lỗi được gọi là báo cáo sự cố (incident report)." }
      ] }
  ]
});
