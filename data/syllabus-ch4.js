(window.SYLLABUS_CHAPTERS = window.SYLLABUS_CHAPTERS || []).push({
  id: 4,
  title: { en: "Test Analysis and Design", vi: "Phân tích và thiết kế kiểm thử" },
  minutes: 390,
  keywords: [
    { en: "acceptance criteria", vi: "tiêu chí chấp nhận" },
    { en: "acceptance test-driven development", vi: "phát triển hướng kiểm thử chấp nhận" },
    { en: "black-box test technique", vi: "kỹ thuật kiểm thử hộp đen" },
    { en: "boundary value analysis", vi: "phân tích giá trị biên" },
    { en: "branch coverage", vi: "độ bao phủ nhánh" },
    { en: "checklist-based testing", vi: "kiểm thử dựa trên checklist" },
    { en: "collaboration-based test approach", vi: "cách tiếp cận kiểm thử dựa trên cộng tác" },
    { en: "coverage", vi: "độ bao phủ" },
    { en: "coverage item", vi: "hạng mục bao phủ" },
    { en: "decision table testing", vi: "kiểm thử bảng quyết định" },
    { en: "equivalence partitioning", vi: "phân vùng tương đương" },
    { en: "error guessing", vi: "đoán lỗi" },
    { en: "experience-based test technique", vi: "kỹ thuật kiểm thử dựa trên kinh nghiệm" },
    { en: "exploratory testing", vi: "kiểm thử khám phá" },
    { en: "state transition testing", vi: "kiểm thử chuyển đổi trạng thái" },
    { en: "statement coverage", vi: "độ bao phủ câu lệnh" },
    { en: "test technique", vi: "kỹ thuật kiểm thử" },
    { en: "white-box test technique", vi: "kỹ thuật kiểm thử hộp trắng" }
  ],
  objectives: [
    { code: "FL-4.1.1", k: "K2", en: "Distinguish black-box test techniques, white-box test techniques and experience-based test techniques", vi: "Phân biệt kỹ thuật kiểm thử hộp đen, kỹ thuật kiểm thử hộp trắng và kỹ thuật kiểm thử dựa trên kinh nghiệm" },
    { code: "FL-4.2.1", k: "K3", en: "Use equivalence partitioning to derive test cases", vi: "Sử dụng phân vùng tương đương để xây dựng test case" },
    { code: "FL-4.2.2", k: "K3", en: "Use boundary value analysis to derive test cases", vi: "Sử dụng phân tích giá trị biên để xây dựng test case" },
    { code: "FL-4.2.3", k: "K3", en: "Use decision table testing to derive test cases", vi: "Sử dụng kiểm thử bảng quyết định để xây dựng test case" },
    { code: "FL-4.2.4", k: "K3", en: "Use state transition testing to derive test cases", vi: "Sử dụng kiểm thử chuyển đổi trạng thái để xây dựng test case" },
    { code: "FL-4.3.1", k: "K2", en: "Explain statement testing", vi: "Giải thích kiểm thử câu lệnh" },
    { code: "FL-4.3.2", k: "K2", en: "Explain branch testing", vi: "Giải thích kiểm thử nhánh" },
    { code: "FL-4.3.3", k: "K2", en: "Explain the value of white-box testing", vi: "Giải thích giá trị của kiểm thử hộp trắng" },
    { code: "FL-4.4.1", k: "K2", en: "Explain error guessing", vi: "Giải thích kỹ thuật đoán lỗi" },
    { code: "FL-4.4.2", k: "K2", en: "Explain exploratory testing", vi: "Giải thích kiểm thử khám phá" },
    { code: "FL-4.4.3", k: "K2", en: "Explain checklist-based testing", vi: "Giải thích kiểm thử dựa trên checklist" },
    { code: "FL-4.5.1", k: "K2", en: "Explain how to write user stories in collaboration with developers and business representatives", vi: "Giải thích cách viết user story với sự cộng tác của lập trình viên và đại diện nghiệp vụ" },
    { code: "FL-4.5.2", k: "K2", en: "Classify the different options for writing acceptance criteria", vi: "Phân loại các cách khác nhau để viết tiêu chí chấp nhận" },
    { code: "FL-4.5.3", k: "K3", en: "Use acceptance test-driven development (ATDD) to derive test cases", vi: "Sử dụng phát triển hướng kiểm thử chấp nhận (ATDD) để xây dựng test case" }
  ],
  sections: [
    { id: "4.1", level: 2, title: { en: "Test Techniques Overview", vi: "Tổng quan về kỹ thuật kiểm thử" },
      blocks: [
        { t: "p",
          en: "Test techniques support the tester in test analysis (what to test) and in test design (how to test). Test techniques help to develop a relatively small, but sufficient, set of test cases in a systematic way. Test techniques also help the tester to define test conditions, identify coverage items, and identify test data during the test analysis and design. Further information on test techniques can be found in the ISO/IEC/IEEE 29119-4 standard, and in (Beizer 1990, Craig 2002, Copeland 2004, Koomen 2006, Jorgensen 2014, Ammann 2016, Forgács 2019).",
          vi: "Kỹ thuật kiểm thử (test technique) hỗ trợ tester trong phân tích kiểm thử (kiểm thử cái gì) và thiết kế kiểm thử (kiểm thử như thế nào). Kỹ thuật kiểm thử giúp xây dựng một cách có hệ thống một tập test case tương đối nhỏ nhưng đủ dùng. Kỹ thuật kiểm thử cũng giúp tester xác định điều kiện kiểm thử (test condition), hạng mục bao phủ (coverage item) và dữ liệu kiểm thử (test data) trong quá trình phân tích và thiết kế kiểm thử. Thông tin chi tiết hơn về các kỹ thuật kiểm thử có trong tiêu chuẩn ISO/IEC/IEEE 29119-4 và trong (Beizer 1990, Craig 2002, Copeland 2004, Koomen 2006, Jorgensen 2014, Ammann 2016, Forgács 2019)." },
        { t: "p",
          en: "In this syllabus, test techniques are classified as black-box, white-box, and experience-based.",
          vi: "Trong đề cương này, kỹ thuật kiểm thử được phân thành ba loại: hộp đen, hộp trắng và dựa trên kinh nghiệm." },
        { t: "p",
          en: "Black-box test techniques (also known as specification-based techniques) are based on an analysis of the specified behavior of the test object without reference to its internal structure. Therefore, the test cases are independent of how the software is implemented. Consequently, if the implementation changes, but the required behavior stays the same, then the test cases are still useful.",
          vi: "Kỹ thuật kiểm thử hộp đen (black-box test technique), còn gọi là kỹ thuật dựa trên đặc tả (specification-based technique), dựa trên việc phân tích hành vi đã được đặc tả của đối tượng kiểm thử mà không xét đến cấu trúc bên trong của nó. Vì vậy, test case không phụ thuộc vào cách phần mềm được hiện thực. Do đó, nếu phần hiện thực thay đổi nhưng hành vi yêu cầu vẫn giữ nguyên thì các test case vẫn còn hữu ích." },
        { t: "p",
          en: "White-box test techniques (also known as structure-based techniques) are based on an analysis of the test object's internal structure and processing. As the test cases are dependent on how the software is designed, they can only be created after the design or implementation of the test object.",
          vi: "Kỹ thuật kiểm thử hộp trắng (white-box test technique), còn gọi là kỹ thuật dựa trên cấu trúc (structure-based technique), dựa trên việc phân tích cấu trúc và cách xử lý bên trong của đối tượng kiểm thử. Vì test case phụ thuộc vào cách phần mềm được thiết kế, chúng chỉ có thể được tạo ra sau khi đối tượng kiểm thử đã được thiết kế hoặc hiện thực." },
        { t: "p",
          en: "Experience-based test techniques effectively use the knowledge and experience of testers for the design and implementation of test cases. The effectiveness of these test techniques depends heavily on the tester's skills. Experience-based test techniques can detect defects that may be missed using the black-box test techniques and white-box test techniques. Hence, experience-based test techniques are complementary to the black-box test techniques and white-box test techniques.",
          vi: "Kỹ thuật kiểm thử dựa trên kinh nghiệm (experience-based test technique) tận dụng hiệu quả kiến thức và kinh nghiệm của tester để thiết kế và hiện thực test case. Hiệu quả của các kỹ thuật này phụ thuộc rất nhiều vào kỹ năng của tester. Kỹ thuật dựa trên kinh nghiệm có thể phát hiện những defect mà kỹ thuật hộp đen và hộp trắng có thể bỏ sót. Vì thế, kỹ thuật dựa trên kinh nghiệm bổ trợ cho kỹ thuật kiểm thử hộp đen và hộp trắng." }
      ] },

    { id: "4.2", level: 2, title: { en: "Black-Box Test Techniques", vi: "Kỹ thuật kiểm thử hộp đen" },
      blocks: [
        { t: "p",
          en: "Commonly used black-box test techniques discussed in the following sections are:",
          vi: "Các kỹ thuật kiểm thử hộp đen thường dùng được trình bày trong các mục sau là:" },
        { t: "ul", items: [
          { en: "Equivalence Partitioning", vi: "Phân vùng tương đương (Equivalence Partitioning)" },
          { en: "Boundary Value Analysis", vi: "Phân tích giá trị biên (Boundary Value Analysis)" },
          { en: "Decision Table Testing", vi: "Kiểm thử bảng quyết định (Decision Table Testing)" },
          { en: "State Transition Testing", vi: "Kiểm thử chuyển đổi trạng thái (State Transition Testing)" }
        ] }
      ] },

    { id: "4.2.1", level: 3, title: { en: "Equivalence Partitioning", vi: "Phân vùng tương đương" },
      blocks: [
        { t: "p",
          en: "Equivalence Partitioning (EP) divides data into partitions (known as equivalence partitions) based on the expectation that all the elements of a given partition are to be processed in the same way by the test object. The theory behind this technique is that if a test case, that tests one value from an equivalence partition, detects a defect, this defect should also be detected by test cases that test any other value from the same partition. Therefore, one test for each partition is sufficient.",
          vi: "Phân vùng tương đương (Equivalence Partitioning – EP) chia dữ liệu thành các phân vùng (gọi là phân vùng tương đương – equivalence partition) dựa trên kỳ vọng rằng mọi phần tử trong cùng một phân vùng đều được đối tượng kiểm thử xử lý theo cùng một cách. Cơ sở lý thuyết của kỹ thuật này là: nếu một test case kiểm thử một giá trị trong phân vùng tương đương phát hiện ra defect, thì defect đó cũng sẽ được phát hiện bởi các test case kiểm thử bất kỳ giá trị nào khác trong cùng phân vùng. Do đó, mỗi phân vùng chỉ cần một test là đủ." },
        { t: "p",
          en: "Equivalence partitions can be identified for any data element related to the test object, including inputs, outputs, configuration items, internal values, time-related values, and interface parameters. The partitions may be continuous or discrete, ordered or unordered, finite or infinite. The partitions must not overlap and must be non-empty sets.",
          vi: "Phân vùng tương đương có thể được xác định cho bất kỳ phần tử dữ liệu nào liên quan đến đối tượng kiểm thử, bao gồm đầu vào, đầu ra, mục cấu hình, giá trị nội bộ, giá trị liên quan đến thời gian và tham số giao diện. Các phân vùng có thể liên tục hoặc rời rạc, có thứ tự hoặc không có thứ tự, hữu hạn hoặc vô hạn. Các phân vùng không được chồng lấn nhau và phải là tập không rỗng." },
        { t: "p",
          en: "For simple test items, EP can be easy, but in practice, understanding how the test object will treat different values is often complicated. Therefore, partitioning should be done with care.",
          vi: "Với các hạng mục kiểm thử đơn giản, EP có thể dễ thực hiện, nhưng trong thực tế, việc hiểu đối tượng kiểm thử sẽ xử lý các giá trị khác nhau như thế nào thường phức tạp. Vì vậy, việc phân vùng cần được thực hiện cẩn thận." },
        { t: "p",
          en: "A partition containing valid values is called a valid partition. A partition containing invalid values is called an invalid partition. The definitions of valid and invalid values may vary among teams and organizations. For example, valid values may be interpreted as those that should be processed by the test object or as those for which the specification defines their processing. Invalid values may be interpreted as those that should be ignored or rejected by the test object or as those for which no processing is defined in the test object specification.",
          vi: "Phân vùng chứa các giá trị hợp lệ được gọi là phân vùng hợp lệ (valid partition). Phân vùng chứa các giá trị không hợp lệ được gọi là phân vùng không hợp lệ (invalid partition). Định nghĩa về giá trị hợp lệ và không hợp lệ có thể khác nhau giữa các nhóm và tổ chức. Ví dụ, giá trị hợp lệ có thể được hiểu là những giá trị mà đối tượng kiểm thử phải xử lý, hoặc là những giá trị mà đặc tả có định nghĩa cách xử lý. Giá trị không hợp lệ có thể được hiểu là những giá trị mà đối tượng kiểm thử phải bỏ qua hoặc từ chối, hoặc là những giá trị không được định nghĩa cách xử lý trong đặc tả của đối tượng kiểm thử." },
        { t: "p",
          en: "In EP, the coverage items are the equivalence partitions. To achieve 100% coverage with this test technique, test cases must exercise all identified partitions (including invalid partitions) by covering each partition at least once. Coverage is measured as the number of partitions exercised by at least one test case, divided by the total number of identified partitions, and is expressed as a percentage.",
          vi: "Trong EP, hạng mục bao phủ (coverage item) là các phân vùng tương đương. Để đạt độ bao phủ 100% với kỹ thuật này, các test case phải thực thi tất cả các phân vùng đã xác định (kể cả phân vùng không hợp lệ), bao phủ mỗi phân vùng ít nhất một lần. Độ bao phủ được đo bằng số phân vùng được thực thi bởi ít nhất một test case chia cho tổng số phân vùng đã xác định, và được biểu diễn dưới dạng phần trăm." },
        { t: "p",
          en: "Many test items include multiple sets of partitions (e.g., test items with more than one input parameter), which means that a test case will cover partitions from different sets of partitions. The simplest coverage criterion in the case of multiple sets of partitions is called Each Choice coverage (Ammann 2016). Each Choice coverage requires test cases to exercise each partition from each set of partitions at least once. Each Choice coverage does not take into account combinations of partitions.",
          vi: "Nhiều hạng mục kiểm thử có nhiều tập phân vùng (ví dụ: hạng mục kiểm thử có nhiều hơn một tham số đầu vào), nghĩa là một test case sẽ bao phủ các phân vùng thuộc những tập phân vùng khác nhau. Tiêu chí bao phủ đơn giản nhất trong trường hợp có nhiều tập phân vùng được gọi là bao phủ Each Choice (Each Choice coverage) (Ammann 2016). Bao phủ Each Choice yêu cầu các test case thực thi mỗi phân vùng của mỗi tập phân vùng ít nhất một lần. Bao phủ Each Choice không xét đến các tổ hợp phân vùng." }
      ] },

    { id: "4.2.2", level: 3, title: { en: "Boundary Value Analysis", vi: "Phân tích giá trị biên" },
      blocks: [
        { t: "p",
          en: "Boundary Value Analysis (BVA) is a test technique based on exercising the boundaries of equivalence partitions. Therefore, BVA can only be used for ordered partitions. The minimum and maximum values of a partition are its boundary values. In the case of BVA, if two elements belong to the same partition, all elements between them must also belong to that partition.",
          vi: "Phân tích giá trị biên (Boundary Value Analysis – BVA) là kỹ thuật kiểm thử dựa trên việc thực thi các biên của phân vùng tương đương. Vì vậy, BVA chỉ có thể dùng cho các phân vùng có thứ tự. Giá trị nhỏ nhất và lớn nhất của một phân vùng là các giá trị biên (boundary value) của nó. Trong BVA, nếu hai phần tử thuộc cùng một phân vùng thì mọi phần tử nằm giữa chúng cũng phải thuộc phân vùng đó." },
        { t: "p",
          en: "BVA focuses on the boundary values of the partitions because developers are more likely to make errors with these boundary values. Typical defects found by BVA are located where implemented boundaries are misplaced to positions above or below their intended positions or are omitted altogether.",
          vi: "BVA tập trung vào các giá trị biên của phân vùng vì lập trình viên dễ mắc lỗi với các giá trị biên này hơn. Các defect điển hình mà BVA tìm thấy nằm ở chỗ biên được hiện thực bị đặt lệch lên trên hoặc xuống dưới so với vị trí dự định, hoặc bị bỏ sót hoàn toàn." },
        { t: "p",
          en: "This syllabus covers two versions of the BVA: 2-value and 3-value BVA. They differ in terms of coverage items per boundary that need to be exercised to achieve 100% coverage.",
          vi: "Đề cương này đề cập hai phiên bản của BVA: BVA 2 giá trị và BVA 3 giá trị. Chúng khác nhau ở số hạng mục bao phủ trên mỗi biên cần được thực thi để đạt độ bao phủ 100%." },
        { t: "p",
          en: "In 2-value BVA (Craig 2002, Myers 2011), for each boundary value there are two coverage items: this boundary value and its closest neighbor belonging to the adjacent partition. To achieve 100% coverage with 2-value BVA, test cases must exercise all coverage items, i.e., all identified boundary values. Coverage is measured as the number of boundary values that were exercised, divided by the total number of identified boundary values, and is expressed as a percentage.",
          vi: "Trong BVA 2 giá trị (Craig 2002, Myers 2011), với mỗi giá trị biên có hai hạng mục bao phủ: chính giá trị biên đó và giá trị lân cận gần nhất thuộc phân vùng kế bên. Để đạt độ bao phủ 100% với BVA 2 giá trị, các test case phải thực thi tất cả hạng mục bao phủ, tức là tất cả các giá trị biên đã xác định. Độ bao phủ được đo bằng số giá trị biên đã được thực thi chia cho tổng số giá trị biên đã xác định, và được biểu diễn dưới dạng phần trăm." },
        { t: "p",
          en: "In 3-value BVA (Koomen 2006, O'Regan 2019), for each boundary value there are three coverage items: this boundary value and both its neighbors. Therefore, in 3-value BVA some of the coverage items may not be boundary values. To achieve 100% coverage with 3-value BVA, test cases must exercise all coverage items, i.e., identified boundary values and their neighbors. Coverage is measured as the number of boundary values and their neighbors exercised, divided by the total number of identified boundary values and their neighbors, and is expressed as a percentage.",
          vi: "Trong BVA 3 giá trị (Koomen 2006, O'Regan 2019), với mỗi giá trị biên có ba hạng mục bao phủ: chính giá trị biên đó và cả hai giá trị lân cận của nó. Vì vậy, trong BVA 3 giá trị, một số hạng mục bao phủ có thể không phải là giá trị biên. Để đạt độ bao phủ 100% với BVA 3 giá trị, các test case phải thực thi tất cả hạng mục bao phủ, tức là các giá trị biên đã xác định và các giá trị lân cận của chúng. Độ bao phủ được đo bằng số giá trị biên và giá trị lân cận đã được thực thi chia cho tổng số giá trị biên và giá trị lân cận đã xác định, và được biểu diễn dưới dạng phần trăm." },
        { t: "p",
          en: "3-value BVA is more rigorous than 2-value BVA as it may detect defects overlooked by 2-value BVA. For example, if the decision <code>if (x &le; 10) ...</code> is incorrectly implemented as <code>if (x = 10) ...</code>, no test data derived from the 2-value BVA (x = 10, x = 11) can detect the defect. However, x = 9, derived from the 3-value BVA, is likely to detect it.",
          vi: "BVA 3 giá trị chặt chẽ hơn BVA 2 giá trị vì nó có thể phát hiện những defect mà BVA 2 giá trị bỏ sót. Ví dụ, nếu quyết định <code>if (x &le; 10) ...</code> bị hiện thực sai thành <code>if (x = 10) ...</code>, thì không dữ liệu kiểm thử nào rút ra từ BVA 2 giá trị (x = 10, x = 11) có thể phát hiện defect này. Tuy nhiên, giá trị x = 9, rút ra từ BVA 3 giá trị, nhiều khả năng sẽ phát hiện được nó." }
      ] },

    { id: "4.2.3", level: 3, title: { en: "Decision Table Testing", vi: "Kiểm thử bảng quyết định" },
      blocks: [
        { t: "p",
          en: "Decision tables are used for testing the implementation of requirements that specify how different combinations of conditions result in different outcomes. Decision tables are an effective way of recording complex logic, such as business rules.",
          vi: "Bảng quyết định (decision table) được dùng để kiểm thử việc hiện thực các yêu cầu mô tả cách các tổ hợp điều kiện khác nhau dẫn đến các kết quả khác nhau. Bảng quyết định là cách hiệu quả để ghi lại logic phức tạp, chẳng hạn như quy tắc nghiệp vụ (business rule)." },
        { t: "p",
          en: "When creating decision tables, the conditions and the resulting actions of the system are defined. These form the rows of the table. Each column corresponds to a decision rule that defines a unique combination of conditions, along with the associated actions. In limited-entry decision tables all the values of the conditions and actions (except for irrelevant or infeasible ones; see below) are shown as Boolean values (true or false). Alternatively, in extended-entry decision tables some or all the conditions and actions may also take on multiple values (e.g., ranges of numbers, equivalence partitions, discrete values).",
          vi: "Khi tạo bảng quyết định, cần xác định các điều kiện và các hành động tương ứng của hệ thống. Chúng tạo thành các hàng của bảng. Mỗi cột tương ứng với một quy tắc quyết định (decision rule) xác định một tổ hợp điều kiện duy nhất cùng với các hành động liên quan. Trong bảng quyết định dạng giới hạn (limited-entry decision table), mọi giá trị của điều kiện và hành động (trừ các giá trị không liên quan hoặc không khả thi; xem bên dưới) đều được biểu diễn dưới dạng giá trị Boolean (đúng hoặc sai). Ngược lại, trong bảng quyết định dạng mở rộng (extended-entry decision table), một số hoặc tất cả điều kiện và hành động có thể nhận nhiều giá trị (ví dụ: khoảng số, phân vùng tương đương, giá trị rời rạc)." },
        { t: "p",
          en: "The notation for conditions is as follows: “T” (true) means that the condition is satisfied. “F” (false) means that the condition is not satisfied. “–” means that the value of the condition is irrelevant for the action outcome. “N/A” means that the condition is infeasible for a given rule. For actions: “X” means that the action should occur. Blank means that the action should not occur. Other notations may also be used.",
          vi: "Ký hiệu cho điều kiện như sau: “T” (true – đúng) nghĩa là điều kiện được thỏa mãn. “F” (false – sai) nghĩa là điều kiện không được thỏa mãn. “–” nghĩa là giá trị của điều kiện không ảnh hưởng đến kết quả hành động. “N/A” nghĩa là điều kiện không khả thi đối với quy tắc đang xét. Với hành động: “X” nghĩa là hành động phải xảy ra. Ô trống nghĩa là hành động không được xảy ra. Cũng có thể dùng các ký hiệu khác." },
        { t: "p",
          en: "A full decision table has enough columns to cover every combination of conditions. The table can be simplified by deleting columns containing infeasible combinations of conditions. The table can also be minimized by merging columns, in which some conditions do not affect the outcome, into a single column. Decision table minimization algorithms are out of scope of this syllabus.",
          vi: "Một bảng quyết định đầy đủ có đủ số cột để bao phủ mọi tổ hợp điều kiện. Bảng có thể được đơn giản hóa bằng cách xóa các cột chứa tổ hợp điều kiện không khả thi. Bảng cũng có thể được tối giản bằng cách gộp các cột, trong đó một số điều kiện không ảnh hưởng đến kết quả, thành một cột duy nhất. Các thuật toán tối giản bảng quyết định nằm ngoài phạm vi của đề cương này." },
        { t: "p",
          en: "In decision table testing, the coverage items are the columns containing feasible combinations of conditions. To achieve 100% coverage with this technique, test cases must exercise all these columns. Coverage is measured as the number of exercised columns, divided by the total number of feasible columns, and is expressed as a percentage.",
          vi: "Trong kiểm thử bảng quyết định (decision table testing), hạng mục bao phủ là các cột chứa tổ hợp điều kiện khả thi. Để đạt độ bao phủ 100% với kỹ thuật này, các test case phải thực thi tất cả các cột đó. Độ bao phủ được đo bằng số cột đã được thực thi chia cho tổng số cột khả thi, và được biểu diễn dưới dạng phần trăm." },
        { t: "p",
          en: "The strength of decision table testing is that it provides a systematic approach to identify all the combinations of conditions, some of which might otherwise be overlooked. It also helps to find any gaps or contradictions in the requirements. If there are many conditions, exercising all the decision rules may be time consuming, since the number of rules grows exponentially with the number of conditions. In such a case, to reduce the number of rules that need to be exercised, a minimized decision table or a risk-based approach may be used.",
          vi: "Điểm mạnh của kiểm thử bảng quyết định là cung cấp một cách tiếp cận có hệ thống để xác định tất cả các tổ hợp điều kiện, trong đó có những tổ hợp lẽ ra có thể bị bỏ sót. Kỹ thuật này cũng giúp tìm ra các thiếu sót hoặc mâu thuẫn trong yêu cầu. Nếu có nhiều điều kiện, việc thực thi tất cả các quy tắc quyết định có thể tốn nhiều thời gian, vì số quy tắc tăng theo hàm mũ so với số điều kiện. Trong trường hợp đó, để giảm số quy tắc cần thực thi, có thể dùng bảng quyết định tối giản hoặc cách tiếp cận dựa trên rủi ro (risk-based approach)." }
      ] },

    { id: "4.2.4", level: 3, title: { en: "State Transition Testing", vi: "Kiểm thử chuyển đổi trạng thái" },
      blocks: [
        { t: "p",
          en: "A state diagram models the behavior of a system by showing its possible states and valid state transitions. A transition is initiated by an event, which may be additionally qualified by a guard condition. The transitions are assumed to be instantaneous and may sometimes result in the software taking action. The common transition labeling syntax is as follows: “event [guard condition] / action”. Guard conditions and actions can be omitted if they do not exist or are irrelevant for the tester.",
          vi: "Sơ đồ trạng thái (state diagram) mô hình hóa hành vi của hệ thống bằng cách thể hiện các trạng thái có thể có và các chuyển đổi trạng thái hợp lệ. Một chuyển đổi (transition) được khởi phát bởi một sự kiện (event), sự kiện này có thể được ràng buộc thêm bởi một điều kiện chặn (guard condition). Các chuyển đổi được giả định là xảy ra tức thời và đôi khi có thể khiến phần mềm thực hiện một hành động (action). Cú pháp ghi nhãn chuyển đổi phổ biến như sau: “event [guard condition] / action” (sự kiện [điều kiện chặn] / hành động). Điều kiện chặn và hành động có thể được lược bỏ nếu chúng không tồn tại hoặc không liên quan đến tester." },
        { t: "p",
          en: "A state table is a model equivalent to a state diagram. Its rows represent states, and its columns represent events (together with guard conditions if they exist). Table entries (cells) represent transitions, and contain the target state, as well as the resulting actions, if defined. In contrast to the state diagram, the state table explicitly shows invalid transitions, which are represented by empty cells.",
          vi: "Bảng trạng thái (state table) là mô hình tương đương với sơ đồ trạng thái. Các hàng của bảng biểu diễn trạng thái, các cột biểu diễn sự kiện (kèm theo điều kiện chặn nếu có). Các ô trong bảng biểu diễn chuyển đổi, chứa trạng thái đích cùng các hành động kết quả (nếu có định nghĩa). Khác với sơ đồ trạng thái, bảng trạng thái thể hiện tường minh các chuyển đổi không hợp lệ, được biểu diễn bằng các ô trống." },
        { t: "p",
          en: "A test case based on a state diagram or state table is usually represented as a sequence of events, which results in a sequence of state changes (and actions, if needed). One test case may, and usually will, cover several transitions between states.",
          vi: "Một test case dựa trên sơ đồ trạng thái hoặc bảng trạng thái thường được biểu diễn dưới dạng một chuỗi sự kiện, dẫn đến một chuỗi thay đổi trạng thái (và các hành động, nếu cần). Một test case có thể, và thường là sẽ, bao phủ nhiều chuyển đổi giữa các trạng thái." },
        { t: "p",
          en: "There exist many coverage criteria for state transition testing. This syllabus discusses three of them.",
          vi: "Có nhiều tiêu chí bao phủ cho kiểm thử chuyển đổi trạng thái (state transition testing). Đề cương này trình bày ba tiêu chí trong số đó." },
        { t: "p",
          en: "In all states coverage, the coverage items are the states. To achieve 100% all states coverage, test cases must ensure that all the states are exercised. Coverage is measured as the number of exercised states divided by the total number of states and is expressed as a percentage.",
          vi: "Trong bao phủ tất cả trạng thái (all states coverage), hạng mục bao phủ là các trạng thái. Để đạt 100% bao phủ tất cả trạng thái, các test case phải đảm bảo mọi trạng thái đều được thực thi. Độ bao phủ được đo bằng số trạng thái đã được thực thi chia cho tổng số trạng thái, và được biểu diễn dưới dạng phần trăm." },
        { t: "p",
          en: "In valid transitions coverage (also called 0-switch coverage), the coverage items are single valid transitions. To achieve 100% valid transitions coverage, test cases must exercise all the valid transitions. Coverage is measured as the number of exercised valid transitions divided by the total number of valid transitions and is expressed as a percentage.",
          vi: "Trong bao phủ chuyển đổi hợp lệ (valid transitions coverage), còn gọi là bao phủ 0-switch (0-switch coverage), hạng mục bao phủ là từng chuyển đổi hợp lệ đơn lẻ. Để đạt 100% bao phủ chuyển đổi hợp lệ, các test case phải thực thi tất cả các chuyển đổi hợp lệ. Độ bao phủ được đo bằng số chuyển đổi hợp lệ đã được thực thi chia cho tổng số chuyển đổi hợp lệ, và được biểu diễn dưới dạng phần trăm." },
        { t: "p",
          en: "In all transitions coverage, the coverage items are all the transitions shown in a state table. To achieve 100% all transitions coverage, test cases must exercise all the valid transitions and attempt to execute invalid transitions. Testing only one invalid transition in a single test case helps to avoid defect masking, i.e., a situation in which one defect prevents the detection of another. Coverage is measured as the number of valid and invalid transitions exercised or attempted to be covered by executed test cases, divided by the total number of valid and invalid transitions, and is expressed as a percentage.",
          vi: "Trong bao phủ tất cả chuyển đổi (all transitions coverage), hạng mục bao phủ là tất cả các chuyển đổi được thể hiện trong bảng trạng thái. Để đạt 100% bao phủ tất cả chuyển đổi, các test case phải thực thi tất cả chuyển đổi hợp lệ và thử thực hiện các chuyển đổi không hợp lệ. Chỉ kiểm thử một chuyển đổi không hợp lệ trong mỗi test case giúp tránh hiện tượng che khuất defect (defect masking), tức là tình huống một defect ngăn cản việc phát hiện một defect khác. Độ bao phủ được đo bằng số chuyển đổi hợp lệ và không hợp lệ đã được thực thi hoặc được thử bao phủ bởi các test case đã chạy, chia cho tổng số chuyển đổi hợp lệ và không hợp lệ, và được biểu diễn dưới dạng phần trăm." },
        { t: "p",
          en: "All states coverage is weaker than valid transitions coverage, because it can typically be achieved without exercising all the transitions. Valid transitions coverage is the most widely used coverage criterion. Achieving full valid transitions coverage guarantees full all states coverage. Achieving full all transitions coverage guarantees both full all states coverage and full valid transitions coverage and should be a minimum requirement for mission and safety-critical software.",
          vi: "Bao phủ tất cả trạng thái yếu hơn bao phủ chuyển đổi hợp lệ, vì thông thường có thể đạt được nó mà không cần thực thi tất cả các chuyển đổi. Bao phủ chuyển đổi hợp lệ là tiêu chí bao phủ được sử dụng rộng rãi nhất. Đạt đầy đủ bao phủ chuyển đổi hợp lệ đảm bảo đạt đầy đủ bao phủ tất cả trạng thái. Đạt đầy đủ bao phủ tất cả chuyển đổi đảm bảo đạt đầy đủ cả bao phủ tất cả trạng thái lẫn bao phủ chuyển đổi hợp lệ, và nên là yêu cầu tối thiểu đối với phần mềm trọng yếu về nhiệm vụ (mission-critical) và an toàn (safety-critical)." }
      ] },

    { id: "4.3", level: 2, title: { en: "White-Box Test Techniques", vi: "Kỹ thuật kiểm thử hộp trắng" },
      blocks: [
        { t: "p",
          en: "Because of their popularity and simplicity, this section focuses on two code-related white-box test techniques:",
          vi: "Do tính phổ biến và đơn giản, mục này tập trung vào hai kỹ thuật kiểm thử hộp trắng liên quan đến mã nguồn:" },
        { t: "ul", items: [
          { en: "Statement testing", vi: "Kiểm thử câu lệnh (statement testing)" },
          { en: "Branch testing", vi: "Kiểm thử nhánh (branch testing)" }
        ] },
        { t: "p",
          en: "There are more rigorous white-box test techniques that are used in some safety-critical, mission-critical, or high-integrity environments to achieve more thorough code coverage. There are also white-box test techniques used in higher test levels (e.g., API testing), or using coverage not related to code (e.g., neuron coverage in neural network testing). These techniques are not discussed in this syllabus.",
          vi: "Có những kỹ thuật kiểm thử hộp trắng chặt chẽ hơn được dùng trong một số môi trường trọng yếu về an toàn, trọng yếu về nhiệm vụ hoặc đòi hỏi độ toàn vẹn cao nhằm đạt độ bao phủ mã kỹ lưỡng hơn. Cũng có những kỹ thuật kiểm thử hộp trắng được dùng ở các cấp độ kiểm thử cao hơn (ví dụ: kiểm thử API), hoặc sử dụng độ bao phủ không liên quan đến mã (ví dụ: độ bao phủ nơ-ron trong kiểm thử mạng nơ-ron). Đề cương này không trình bày các kỹ thuật đó." }
      ] },

    { id: "4.3.1", level: 3, title: { en: "Statement Testing and Statement Coverage", vi: "Kiểm thử câu lệnh và độ bao phủ câu lệnh" },
      blocks: [
        { t: "p",
          en: "In statement testing, the coverage items are executable statements. The aim is to design test cases that exercise statements in the code until an acceptable level of coverage is achieved. Coverage is measured as the number of statements exercised by the test cases divided by the total number of executable statements in the code, and is expressed as a percentage.",
          vi: "Trong kiểm thử câu lệnh (statement testing), hạng mục bao phủ là các câu lệnh thực thi được. Mục tiêu là thiết kế các test case thực thi các câu lệnh trong mã cho đến khi đạt được mức bao phủ chấp nhận được. Độ bao phủ được đo bằng số câu lệnh được các test case thực thi chia cho tổng số câu lệnh thực thi được trong mã, và được biểu diễn dưới dạng phần trăm." },
        { t: "p",
          en: "When 100% statement coverage is achieved, it ensures that all executable statements in the code have been exercised at least once. In particular, this means that each statement with a defect will be executed, which may cause a failure demonstrating the presence of the defect. However, exercising a statement with a test case will not detect defects in all cases. For example, it may not detect defects that are data dependent (e.g., a division by zero that only fails when a denominator is set to zero). Also, 100% statement coverage does not ensure that all the decision logic has been tested as, for instance, it may not exercise all the branches (see chapter 4.3.2) in the code.",
          vi: "Khi đạt 100% độ bao phủ câu lệnh (statement coverage), điều đó đảm bảo mọi câu lệnh thực thi được trong mã đã được thực thi ít nhất một lần. Cụ thể, điều này có nghĩa là mỗi câu lệnh chứa defect sẽ được thực thi, và điều đó có thể gây ra failure chứng tỏ sự tồn tại của defect. Tuy nhiên, việc thực thi một câu lệnh bằng một test case không phải lúc nào cũng phát hiện được defect. Ví dụ, nó có thể không phát hiện được các defect phụ thuộc vào dữ liệu (chẳng hạn phép chia cho 0 chỉ gây lỗi khi mẫu số bằng 0). Ngoài ra, 100% độ bao phủ câu lệnh không đảm bảo toàn bộ logic quyết định đã được kiểm thử, vì chẳng hạn nó có thể không thực thi hết tất cả các nhánh (xem mục 4.3.2) trong mã." }
      ] },

    { id: "4.3.2", level: 3, title: { en: "Branch Testing and Branch Coverage", vi: "Kiểm thử nhánh và độ bao phủ nhánh" },
      blocks: [
        { t: "p",
          en: "A branch is a transfer of control between two nodes in the control flow graph, which shows the possible sequences in which source code statements are executed in the test object. Each transfer of control can be either unconditional (i.e., straight-line code) or conditional (i.e., a decision outcome).",
          vi: "Nhánh (branch) là một sự chuyển điều khiển giữa hai nút trong đồ thị luồng điều khiển (control flow graph) – đồ thị thể hiện các trình tự có thể có mà các câu lệnh mã nguồn được thực thi trong đối tượng kiểm thử. Mỗi lần chuyển điều khiển có thể là vô điều kiện (tức là đoạn mã tuần tự) hoặc có điều kiện (tức là một kết quả của quyết định)." },
        { t: "p",
          en: "In branch testing the coverage items are branches and the aim is to design test cases to exercise branches in the code until an acceptable level of coverage is achieved. Coverage is measured as the number of branches exercised by the test cases divided by the total number of branches and is expressed as a percentage.",
          vi: "Trong kiểm thử nhánh (branch testing), hạng mục bao phủ là các nhánh và mục tiêu là thiết kế test case để thực thi các nhánh trong mã cho đến khi đạt được mức bao phủ chấp nhận được. Độ bao phủ được đo bằng số nhánh được các test case thực thi chia cho tổng số nhánh, và được biểu diễn dưới dạng phần trăm." },
        { t: "p",
          en: "When 100% branch coverage is achieved, all branches in the code, unconditional and conditional, are exercised by test cases. Conditional branches typically correspond to a true or false outcome from an “if...then” decision, an outcome from a switch/case statement, or a decision to exit or continue in a loop. However, exercising a branch with a test case will not detect defects in all cases. For example, it may not detect defects requiring the execution of a specific path in a code.",
          vi: "Khi đạt 100% độ bao phủ nhánh (branch coverage), tất cả các nhánh trong mã, cả vô điều kiện lẫn có điều kiện, đều được các test case thực thi. Nhánh có điều kiện thường tương ứng với kết quả đúng hoặc sai của một quyết định “if...then”, một kết quả của câu lệnh switch/case, hoặc quyết định thoát hay tiếp tục trong một vòng lặp. Tuy nhiên, việc thực thi một nhánh bằng một test case không phải lúc nào cũng phát hiện được defect. Ví dụ, nó có thể không phát hiện được các defect đòi hỏi phải thực thi một đường đi (path) cụ thể trong mã." },
        { t: "p",
          en: "Branch coverage subsumes statement coverage. This means that any set of test cases achieving 100% branch coverage also achieves 100% statement coverage (but not vice versa).",
          vi: "Độ bao phủ nhánh bao hàm (subsume) độ bao phủ câu lệnh. Điều này có nghĩa là bất kỳ tập test case nào đạt 100% độ bao phủ nhánh cũng đạt 100% độ bao phủ câu lệnh (nhưng điều ngược lại thì không đúng)." }
      ] },

    { id: "4.3.3", level: 3, title: { en: "The Value of White-box Testing", vi: "Giá trị của kiểm thử hộp trắng" },
      blocks: [
        { t: "p",
          en: "A fundamental strength that all white-box test techniques share is that the entire software implementation is taken into account during testing, which facilitates defect detection even when the software specification is vague, outdated or incomplete. A corresponding weakness is that if the software does not implement one or more requirements, white-box testing may not detect the resulting defects of omission (Watson 1996).",
          vi: "Điểm mạnh cơ bản mà mọi kỹ thuật kiểm thử hộp trắng đều có là toàn bộ phần hiện thực của phần mềm được xem xét trong quá trình kiểm thử, giúp phát hiện defect ngay cả khi đặc tả phần mềm mơ hồ, lỗi thời hoặc không đầy đủ. Điểm yếu tương ứng là nếu phần mềm không hiện thực một hoặc nhiều yêu cầu, kiểm thử hộp trắng có thể không phát hiện được các defect do thiếu sót (defect of omission) đó gây ra (Watson 1996)." },
        { t: "p",
          en: "White-box test techniques can be used in static testing (e.g., during dry runs of code). They are well suited to reviewing code not yet ready for execution (Hetzel 1988), pseudocode and other high-level or top-down logic which can be modeled with a control flow graph.",
          vi: "Kỹ thuật kiểm thử hộp trắng có thể được dùng trong kiểm thử tĩnh (static testing) (ví dụ: khi chạy thử mã trên giấy – dry run). Chúng rất phù hợp để review mã chưa sẵn sàng để thực thi (Hetzel 1988), mã giả (pseudocode) và các logic mức cao hoặc từ trên xuống khác có thể mô hình hóa bằng đồ thị luồng điều khiển." },
        { t: "p",
          en: "Performing only black-box testing does not provide a measure of actual code coverage. White-box coverage measures provide an objective measurement of coverage and the necessary information to allow additional tests to be generated to increase this coverage, and subsequently increase confidence in the code.",
          vi: "Chỉ thực hiện kiểm thử hộp đen thì không cung cấp được thước đo về độ bao phủ mã thực tế. Các thước đo bao phủ hộp trắng cung cấp phép đo khách quan về độ bao phủ và thông tin cần thiết để tạo thêm các test nhằm tăng độ bao phủ này, từ đó tăng mức độ tin cậy vào mã." }
      ] },

    { id: "4.4", level: 2, title: { en: "Experience-based Test Techniques", vi: "Kỹ thuật kiểm thử dựa trên kinh nghiệm" },
      blocks: [
        { t: "p",
          en: "Commonly used experience-based test techniques discussed in the following sections are:",
          vi: "Các kỹ thuật kiểm thử dựa trên kinh nghiệm thường dùng được trình bày trong các mục sau là:" },
        { t: "ul", items: [
          { en: "Error guessing", vi: "Đoán lỗi (error guessing)" },
          { en: "Exploratory testing", vi: "Kiểm thử khám phá (exploratory testing)" },
          { en: "Checklist-based testing", vi: "Kiểm thử dựa trên checklist (checklist-based testing)" }
        ] }
      ] },

    { id: "4.4.1", level: 3, title: { en: "Error Guessing", vi: "Đoán lỗi" },
      blocks: [
        { t: "p",
          en: "Error guessing is a test technique used to anticipate the occurrence of errors, defects, and failures, based on the tester's knowledge, including:",
          vi: "Đoán lỗi (error guessing) là kỹ thuật kiểm thử dùng để dự đoán sự xuất hiện của lỗi (error), defect và failure dựa trên kiến thức của tester, bao gồm:" },
        { t: "ul", items: [
          { en: "How the application has worked in the past", vi: "Ứng dụng đã hoạt động như thế nào trong quá khứ" },
          { en: "The types of errors the developers tend to make and the types of defects that result from these errors", vi: "Các loại lỗi mà lập trình viên hay mắc phải và các loại defect phát sinh từ những lỗi đó" },
          { en: "The types of failures that have occurred in other, similar applications", vi: "Các loại failure đã xảy ra ở những ứng dụng tương tự khác" }
        ] },
        { t: "p",
          en: "In general, errors, defects and failures may be related to: input (e.g., correct input not accepted, parameters wrong or missing), output (e.g., wrong format, wrong result), logic (e.g., missing cases, wrong operator), computation (e.g., incorrect operand, wrong computation), interfaces (e.g., parameter mismatch, incompatible types), or data (e.g., incorrect initialization, wrong type).",
          vi: "Nhìn chung, lỗi, defect và failure có thể liên quan đến: đầu vào (ví dụ: đầu vào đúng không được chấp nhận, tham số sai hoặc thiếu), đầu ra (ví dụ: sai định dạng, sai kết quả), logic (ví dụ: thiếu trường hợp, sai toán tử), tính toán (ví dụ: sai toán hạng, tính sai), giao diện (ví dụ: tham số không khớp, kiểu dữ liệu không tương thích), hoặc dữ liệu (ví dụ: khởi tạo sai, sai kiểu)." },
        { t: "p",
          en: "Fault attacks are a way to implement error guessing. This test technique requires the tester to create or acquire a list of possible errors, defects and failures, and to design tests that will identify defects associated with the errors, expose the defects, or cause the failures. These lists can be built based on experience, defect and failure data, or from common knowledge about why software fails.",
          vi: "Tấn công lỗi (fault attack) là một cách hiện thực kỹ thuật đoán lỗi. Kỹ thuật này yêu cầu tester tạo ra hoặc thu thập một danh sách các lỗi, defect và failure có thể xảy ra, rồi thiết kế các test nhằm xác định defect gắn với các lỗi đó, làm lộ ra defect, hoặc gây ra failure. Các danh sách này có thể được xây dựng dựa trên kinh nghiệm, dữ liệu về defect và failure, hoặc từ hiểu biết chung về lý do phần mềm gặp sự cố." },
        { t: "p",
          en: "See (Whittaker 2002, Whittaker 2003, Andrews 2006) for more information on error guessing and fault attacks.",
          vi: "Xem (Whittaker 2002, Whittaker 2003, Andrews 2006) để biết thêm thông tin về đoán lỗi và tấn công lỗi." }
      ] },

    { id: "4.4.2", level: 3, title: { en: "Exploratory Testing", vi: "Kiểm thử khám phá" },
      blocks: [
        { t: "p",
          en: "In exploratory testing, tests are simultaneously designed, executed, and evaluated while the tester learns about the test object. The testing is used to learn more about the test object, to explore it more deeply with focused tests, and to create tests for untested areas.",
          vi: "Trong kiểm thử khám phá (exploratory testing), các test được thiết kế, thực thi và đánh giá đồng thời trong khi tester tìm hiểu về đối tượng kiểm thử. Hoạt động kiểm thử này được dùng để hiểu rõ hơn về đối tượng kiểm thử, khám phá nó sâu hơn bằng các test có trọng tâm, và tạo test cho những khu vực chưa được kiểm thử." },
        { t: "p",
          en: "Exploratory testing is sometimes performed using session-based testing to structure the testing. In a session-based approach, exploratory testing is performed within a defined time box. The tester uses a test charter containing test objectives to guide the testing. The test session is usually followed by a debriefing that involves a discussion between the tester and stakeholders interested in the test results of the test session. In this approach test objectives may be treated as high-level test conditions. Coverage items are identified and exercised during the test session. The tester may use test session sheets to document the steps followed and the discoveries made.",
          vi: "Kiểm thử khám phá đôi khi được thực hiện theo hình thức kiểm thử theo phiên (session-based testing) để tạo cấu trúc cho việc kiểm thử. Trong cách tiếp cận theo phiên, kiểm thử khám phá được thực hiện trong một khung thời gian (time box) xác định. Tester sử dụng một test charter chứa các mục tiêu kiểm thử để định hướng việc kiểm thử. Sau phiên kiểm thử thường có một buổi debriefing, trong đó tester thảo luận với các bên liên quan quan tâm đến kết quả của phiên kiểm thử. Trong cách tiếp cận này, mục tiêu kiểm thử có thể được coi là điều kiện kiểm thử mức cao. Các hạng mục bao phủ được xác định và thực thi trong phiên kiểm thử. Tester có thể dùng phiếu ghi phiên kiểm thử (test session sheet) để ghi lại các bước đã thực hiện và những phát hiện." },
        { t: "p",
          en: "Exploratory testing is useful when there are few or inadequate specifications or there is significant time pressure on the testing. Exploratory testing is also useful to complement other more formal test techniques. Exploratory testing will be more effective if the tester is experienced, has domain knowledge and has a high degree of essential skills, like analytical skills, curiosity and creativeness (see section 1.5.1).",
          vi: "Kiểm thử khám phá hữu ích khi có ít đặc tả hoặc đặc tả không đầy đủ, hoặc khi việc kiểm thử chịu áp lực thời gian lớn. Kiểm thử khám phá cũng hữu ích để bổ trợ cho các kỹ thuật kiểm thử khác mang tính hình thức hơn. Kiểm thử khám phá sẽ hiệu quả hơn nếu tester có kinh nghiệm, có kiến thức nghiệp vụ và có các kỹ năng thiết yếu ở mức cao như kỹ năng phân tích, tính tò mò và sự sáng tạo (xem mục 1.5.1)." },
        { t: "p",
          en: "Exploratory testing can incorporate the use of other test techniques (e.g., equivalence partitioning). More information about exploratory testing can be found in (Kaner 1999, Whittaker 2009, Hendrickson 2013).",
          vi: "Kiểm thử khám phá có thể kết hợp sử dụng các kỹ thuật kiểm thử khác (ví dụ: phân vùng tương đương). Thông tin thêm về kiểm thử khám phá có trong (Kaner 1999, Whittaker 2009, Hendrickson 2013)." }
      ] },

    { id: "4.4.3", level: 3, title: { en: "Checklist-Based Testing", vi: "Kiểm thử dựa trên checklist" },
      blocks: [
        { t: "p",
          en: "In checklist-based testing, a tester designs, implements, and executes tests to cover test conditions from a checklist. Checklists can be built based on experience, knowledge about what is important for the user, or an understanding of why and how software fails. Checklists should not contain items that can be checked automatically, items better suited as entry criteria, exit criteria, or items that are too general (Brykczynski 1999).",
          vi: "Trong kiểm thử dựa trên checklist (checklist-based testing), tester thiết kế, hiện thực và thực thi các test để bao phủ các điều kiện kiểm thử lấy từ một checklist. Checklist có thể được xây dựng dựa trên kinh nghiệm, hiểu biết về những gì quan trọng đối với người dùng, hoặc sự hiểu biết về lý do và cách thức phần mềm gặp sự cố. Checklist không nên chứa các mục có thể kiểm tra tự động, các mục phù hợp hơn để làm tiêu chí đầu vào (entry criteria) hay tiêu chí đầu ra (exit criteria), hoặc các mục quá chung chung (Brykczynski 1999)." },
        { t: "p",
          en: "Checklist items are often phrased in the form of a question. It should be possible to check each item separately and directly. These items may refer to requirements, graphical interface properties, quality characteristics or other forms of test conditions. Checklists can be created to support various test types, including functional and non-functional testing (e.g., 10 heuristics for usability testing (Nielsen 1994)).",
          vi: "Các mục trong checklist thường được diễn đạt dưới dạng câu hỏi. Mỗi mục phải có thể kiểm tra được một cách riêng biệt và trực tiếp. Các mục này có thể liên quan đến yêu cầu, thuộc tính giao diện đồ họa, đặc tính chất lượng hoặc các dạng điều kiện kiểm thử khác. Checklist có thể được tạo ra để hỗ trợ nhiều loại kiểm thử, bao gồm kiểm thử chức năng và phi chức năng (ví dụ: 10 nguyên tắc kinh nghiệm (heuristic) cho kiểm thử khả năng sử dụng (Nielsen 1994))." },
        { t: "p",
          en: "Some checklist entries may gradually become less effective over time because the developers will learn to avoid making the same errors. New entries may also need to be added to reflect newly found high severity defects. Therefore, checklists should be regularly updated based on defect analysis. However, care should be taken to avoid letting the checklist become too long (Gawande 2009).",
          vi: "Một số mục trong checklist có thể dần kém hiệu quả theo thời gian vì lập trình viên sẽ học được cách tránh mắc lại cùng một lỗi. Cũng có thể cần bổ sung các mục mới để phản ánh những defect mức độ nghiêm trọng cao mới được phát hiện. Vì vậy, checklist cần được cập nhật thường xuyên dựa trên phân tích defect. Tuy nhiên, cần cẩn thận để checklist không trở nên quá dài (Gawande 2009)." },
        { t: "p",
          en: "In the absence of detailed test cases, checklist-based testing can provide guidelines and some degree of consistency for the testing. If the checklists are high-level, some variability in the actual testing is likely to occur, resulting in potentially greater coverage but less repeatability.",
          vi: "Khi không có test case chi tiết, kiểm thử dựa trên checklist có thể cung cấp hướng dẫn và một mức độ nhất quán nhất định cho việc kiểm thử. Nếu checklist ở mức cao, việc kiểm thử thực tế nhiều khả năng sẽ có sự biến thiên, dẫn đến độ bao phủ có thể lớn hơn nhưng khả năng lặp lại thấp hơn." }
      ] },

    { id: "4.5", level: 2, title: { en: "Collaboration-based Test Approaches", vi: "Các cách tiếp cận kiểm thử dựa trên cộng tác" },
      blocks: [
        { t: "p",
          en: "Each of the above-mentioned test techniques (see sections 4.2, 4.3, 4.4) has a particular objective with respect to defect detection. Collaboration-based approaches, on the other hand, focus also on defect avoidance by collaboration and communication.",
          vi: "Mỗi kỹ thuật kiểm thử nêu trên (xem các mục 4.2, 4.3, 4.4) đều có một mục tiêu cụ thể liên quan đến việc phát hiện defect. Ngược lại, các cách tiếp cận dựa trên cộng tác (collaboration-based approach) còn tập trung vào việc phòng tránh defect thông qua cộng tác và giao tiếp." }
      ] },

    { id: "4.5.1", level: 3, title: { en: "Collaborative User Story Writing", vi: "Cộng tác viết user story" },
      blocks: [
        { t: "p",
          en: "A user story represents a feature that will be valuable to either a user or purchaser of a system or software. User stories have three critical aspects (Jeffries 2000), called together the “3 C's”:",
          vi: "Một user story thể hiện một tính năng mang lại giá trị cho người dùng hoặc người mua hệ thống hay phần mềm. User story có ba khía cạnh then chốt (Jeffries 2000), gọi chung là “3 C”:" },
        { t: "ul", items: [
          { en: "Card – the medium describing a user story (e.g., an index card, an entry in an electronic board)", vi: "Card (Thẻ) – phương tiện mô tả user story (ví dụ: một thẻ ghi chú, một mục trên bảng điện tử)" },
          { en: "Conversation – explains how the software will be used (can be documented or verbal)", vi: "Conversation (Trao đổi) – giải thích phần mềm sẽ được sử dụng như thế nào (có thể được ghi thành tài liệu hoặc trao đổi bằng lời)" },
          { en: "Confirmation – the acceptance criteria (see section 4.5.2)", vi: "Confirmation (Xác nhận) – tiêu chí chấp nhận (xem mục 4.5.2)" }
        ] },
        { t: "p",
          en: "The most common format for a user story is “As a [role], I want [goal to be accomplished], so that I can [resulting business value for the role]”, followed by the acceptance criteria.",
          vi: "Định dạng phổ biến nhất của user story là “Là một [vai trò], tôi muốn [mục tiêu cần đạt được], để tôi có thể [giá trị nghiệp vụ mang lại cho vai trò đó]” (“As a [role], I want [goal to be accomplished], so that I can [resulting business value for the role]”), theo sau là các tiêu chí chấp nhận." },
        { t: "p",
          en: "Collaborative authorship of the user story can use techniques such as brainstorming and mind mapping. The collaboration allows the team to obtain a shared vision of what should be delivered, by taking into account three perspectives: business, development and testing.",
          vi: "Việc cộng tác cùng viết user story có thể sử dụng các kỹ thuật như động não (brainstorming) và sơ đồ tư duy (mind mapping). Sự cộng tác giúp cả nhóm có được tầm nhìn chung về những gì cần bàn giao, bằng cách xét đến ba góc nhìn: nghiệp vụ, phát triển và kiểm thử." },
        { t: "p",
          en: "Good user stories should be: Independent, Negotiable, Valuable, Estimable, Small and Testable (INVEST). If a stakeholder does not know how to test a user story, this may indicate that the user story is not clear enough, or that it does not reflect something valuable to them, or that the stakeholder just needs help in testing (Wake 2003).",
          vi: "User story tốt cần: Độc lập (Independent), Có thể thương lượng (Negotiable), Có giá trị (Valuable), Có thể ước lượng (Estimable), Nhỏ (Small) và Có thể kiểm thử (Testable) – gọi tắt là INVEST. Nếu một bên liên quan không biết cách kiểm thử một user story, điều này có thể cho thấy user story chưa đủ rõ ràng, hoặc không phản ánh điều gì có giá trị đối với họ, hoặc đơn giản là bên liên quan đó cần được hỗ trợ trong việc kiểm thử (Wake 2003)." }
      ] },

    { id: "4.5.2", level: 3, title: { en: "Acceptance Criteria", vi: "Tiêu chí chấp nhận" },
      blocks: [
        { t: "p",
          en: "Acceptance criteria for a user story are the conditions that an implementation of the user story must meet to be accepted by stakeholders. From this perspective, acceptance criteria may be viewed as the test conditions that should be exercised by the tests. Acceptance criteria are usually a result of the Conversation (see section 4.5.1).",
          vi: "Tiêu chí chấp nhận (acceptance criteria) của một user story là các điều kiện mà phần hiện thực user story phải đáp ứng để được các bên liên quan chấp nhận. Từ góc nhìn này, tiêu chí chấp nhận có thể được xem là các điều kiện kiểm thử cần được các test thực thi. Tiêu chí chấp nhận thường là kết quả của bước Conversation (Trao đổi) (xem mục 4.5.1)." },
        { t: "p",
          en: "Acceptance criteria are used to:",
          vi: "Tiêu chí chấp nhận được dùng để:" },
        { t: "ul", items: [
          { en: "Define the scope of the user story", vi: "Xác định phạm vi của user story" },
          { en: "Reach consensus among the stakeholders", vi: "Đạt được sự đồng thuận giữa các bên liên quan" },
          { en: "Describe both positive and negative scenarios", vi: "Mô tả cả kịch bản tích cực (positive) và tiêu cực (negative)" },
          { en: "Serve as a basis for the user story acceptance testing (see section 4.5.3)", vi: "Làm cơ sở cho kiểm thử chấp nhận user story (xem mục 4.5.3)" },
          { en: "Allow accurate planning and estimation", vi: "Cho phép lập kế hoạch và ước lượng chính xác" }
        ] },
        { t: "p",
          en: "There are several ways to write acceptance criteria for a user story. The two most common formats are:",
          vi: "Có nhiều cách để viết tiêu chí chấp nhận cho một user story. Hai định dạng phổ biến nhất là:" },
        { t: "ul", items: [
          { en: "Scenario-oriented (e.g., Given/When/Then format used in BDD, see section 2.1.3)", vi: "Hướng kịch bản (scenario-oriented) (ví dụ: định dạng Given/When/Then dùng trong BDD, xem mục 2.1.3)" },
          { en: "Rule-oriented (e.g., bullet point verification list, or tabulated form of input-output mapping)", vi: "Hướng quy tắc (rule-oriented) (ví dụ: danh sách kiểm tra dạng gạch đầu dòng, hoặc bảng ánh xạ đầu vào – đầu ra)" }
        ] },
        { t: "p",
          en: "Most acceptance criteria can be documented in one of these two formats. However, the team may use another, custom format, as long as the acceptance criteria are well-defined and unambiguous.",
          vi: "Hầu hết tiêu chí chấp nhận có thể được ghi lại theo một trong hai định dạng này. Tuy nhiên, nhóm có thể dùng một định dạng tùy chỉnh khác, miễn là tiêu chí chấp nhận được định nghĩa rõ ràng và không mơ hồ." }
      ] },

    { id: "4.5.3", level: 3, title: { en: "Acceptance Test-driven Development (ATDD)", vi: "Phát triển hướng kiểm thử chấp nhận (ATDD)" },
      blocks: [
        { t: "p",
          en: "ATDD is a test-first approach (see section 2.1.3). Test cases are created prior to implementing the user story. The test cases are created by team members with different perspectives, e.g., customers, developers, and testers (Adzic 2009). Test cases may be executed manually or automated.",
          vi: "Phát triển hướng kiểm thử chấp nhận (acceptance test-driven development – ATDD) là một cách tiếp cận kiểm thử trước (test-first) (xem mục 2.1.3). Test case được tạo ra trước khi hiện thực user story. Các test case được tạo bởi các thành viên nhóm với những góc nhìn khác nhau, ví dụ: khách hàng, lập trình viên và tester (Adzic 2009). Test case có thể được thực thi thủ công hoặc tự động." },
        { t: "p",
          en: "The first step is a specification workshop where the user story and (if not yet defined) its acceptance criteria are analyzed, discussed, and written by the team members. Incompleteness, ambiguities, or defects in the user story are resolved during this process. The next step is to create the test cases. This can be done by the team as a whole or by the tester individually. The test cases are based on the acceptance criteria and can be seen as examples of how the software works. This will help the team implement the user story correctly.",
          vi: "Bước đầu tiên là một buổi workshop đặc tả (specification workshop), trong đó các thành viên nhóm phân tích, thảo luận và viết user story cùng tiêu chí chấp nhận của nó (nếu chưa được xác định). Những điểm chưa đầy đủ, mơ hồ hoặc defect trong user story được giải quyết trong quá trình này. Bước tiếp theo là tạo các test case. Việc này có thể do cả nhóm cùng thực hiện hoặc do tester thực hiện riêng. Các test case dựa trên tiêu chí chấp nhận và có thể được xem là các ví dụ về cách phần mềm hoạt động. Điều này giúp nhóm hiện thực user story một cách chính xác." },
        { t: "p",
          en: "Since examples and tests are the same, these terms are often used interchangeably. During the test design the test techniques described in sections 4.2, 4.3 and 4.4 may be applied.",
          vi: "Vì ví dụ và test là như nhau nên hai thuật ngữ này thường được dùng thay thế cho nhau. Trong quá trình thiết kế test, có thể áp dụng các kỹ thuật kiểm thử được mô tả trong các mục 4.2, 4.3 và 4.4." },
        { t: "p",
          en: "Typically, the first test cases are positive, confirming the correct behavior without exceptions or error conditions, and comprising the sequence of activities executed if everything goes as expected. After the positive test cases are done, the team should perform negative testing. Finally, the team should cover non-functional quality characteristics (e.g., performance efficiency, usability). Test cases should be expressed in a way that is understandable for the stakeholders. Typically, test cases contain sentences in natural language involving the necessary preconditions (if any), the inputs, and the postconditions.",
          vi: "Thông thường, các test case đầu tiên là test case tích cực (positive), xác nhận hành vi đúng khi không có ngoại lệ hay điều kiện lỗi, bao gồm chuỗi hoạt động được thực thi nếu mọi thứ diễn ra như mong đợi. Sau khi hoàn thành các test case tích cực, nhóm nên thực hiện kiểm thử tiêu cực (negative testing). Cuối cùng, nhóm nên bao phủ các đặc tính chất lượng phi chức năng (ví dụ: hiệu năng, khả năng sử dụng). Test case nên được diễn đạt theo cách mà các bên liên quan có thể hiểu được. Thông thường, test case gồm các câu bằng ngôn ngữ tự nhiên, nêu các điều kiện tiên quyết cần thiết (nếu có), đầu vào và điều kiện sau (postcondition)." },
        { t: "p",
          en: "The test cases must cover all the characteristics of the user story and should not go beyond the story. However, the acceptance criteria may detail some of the issues described in the user story. In addition, no two test cases should describe the same characteristics of the user story.",
          vi: "Các test case phải bao phủ tất cả đặc điểm của user story và không nên vượt ra ngoài phạm vi của story. Tuy nhiên, tiêu chí chấp nhận có thể mô tả chi tiết một số vấn đề được nêu trong user story. Ngoài ra, không được có hai test case nào mô tả cùng một đặc điểm của user story." },
        { t: "p",
          en: "When captured in a format supported by a test automation framework, the developers can automate the test cases by writing the supporting code as they implement the feature described by a user story. The acceptance tests then become executable requirements.",
          vi: "Khi test case được ghi lại theo định dạng mà framework tự động hóa kiểm thử hỗ trợ, lập trình viên có thể tự động hóa các test case bằng cách viết mã hỗ trợ trong lúc hiện thực tính năng được mô tả bởi user story. Khi đó, các test chấp nhận trở thành yêu cầu có thể thực thi (executable requirement)." }
      ] }
  ]
});
