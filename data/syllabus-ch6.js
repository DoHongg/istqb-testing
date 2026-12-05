(window.SYLLABUS_CHAPTERS = window.SYLLABUS_CHAPTERS || []).push({
  id: 6,
  title: { en: "Test Tools", vi: "Công cụ kiểm thử" },
  minutes: 20,
  keywords: [
    { en: "test automation", vi: "tự động hóa kiểm thử" }
  ],
  objectives: [
    { code: "FL-6.1.1", k: "K2", en: "Explain how different types of test tools support testing", vi: "Giải thích cách các loại công cụ kiểm thử khác nhau hỗ trợ hoạt động kiểm thử" },
    { code: "FL-6.2.1", k: "K1", en: "Recall the benefits and risks of test automation", vi: "Nhắc lại các lợi ích và rủi ro của tự động hóa kiểm thử" }
  ],
  sections: [
    { id: "6.1", level: 2, title: { en: "Tool Support for Testing", vi: "Công cụ hỗ trợ kiểm thử" },
      blocks: [
        { t: "p",
          en: "Test tools support and facilitate many test activities. Examples include, but are not limited to:",
          vi: "Công cụ kiểm thử (test tools) hỗ trợ và tạo thuận lợi cho nhiều hoạt động kiểm thử. Các ví dụ bao gồm, nhưng không giới hạn ở:" },
        { t: "ul", items: [
          { en: "<b>Test management tools</b> – increase the test process efficiency by facilitating management of the SDLC, requirements, tests, defects, configuration",
            vi: "<b>Công cụ quản lý kiểm thử (test management tools)</b> – tăng hiệu quả của quy trình kiểm thử bằng cách hỗ trợ quản lý SDLC, yêu cầu, kiểm thử, defect và cấu hình" },
          { en: "<b>Static testing tools</b> – support the tester in performing reviews and static analysis",
            vi: "<b>Công cụ kiểm thử tĩnh (static testing tools)</b> – hỗ trợ tester thực hiện review và phân tích tĩnh (static analysis)" },
          { en: "<b>Test design and test implementation tools</b> – facilitate generation of test cases, test data and test procedures",
            vi: "<b>Công cụ thiết kế và triển khai kiểm thử (test design and test implementation tools)</b> – hỗ trợ việc tạo test case, dữ liệu kiểm thử (test data) và quy trình kiểm thử (test procedure)" },
          { en: "<b>Test execution and test coverage tools</b> – facilitate automated test execution and coverage measurement",
            vi: "<b>Công cụ thực thi kiểm thử và đo độ bao phủ (test execution and test coverage tools)</b> – hỗ trợ thực thi kiểm thử tự động và đo lường độ bao phủ (coverage)" },
          { en: "<b>Non-functional testing tools</b> – allow the tester to perform non-functional testing that is difficult or impossible to perform manually",
            vi: "<b>Công cụ kiểm thử phi chức năng (non-functional testing tools)</b> – cho phép tester thực hiện kiểm thử phi chức năng vốn khó hoặc không thể thực hiện thủ công" },
          { en: "<b>DevOps tools</b> – support the DevOps delivery pipeline, workflow tracking, automated build process(es), CI/CD",
            vi: "<b>Công cụ DevOps (DevOps tools)</b> – hỗ trợ pipeline phân phối DevOps, theo dõi luồng công việc, (các) quy trình build tự động và CI/CD" },
          { en: "<b>Collaboration tools</b> – facilitate communication",
            vi: "<b>Công cụ cộng tác (collaboration tools)</b> – tạo thuận lợi cho việc giao tiếp" },
          { en: "<b>Tools supporting scalability and deployment standardization</b> (e.g., virtual machines, containerization tools)",
            vi: "<b>Công cụ hỗ trợ khả năng mở rộng và chuẩn hóa triển khai</b> (ví dụ: máy ảo, công cụ container hóa)" },
          { en: "<b>Any other tool that assists in testing</b> (e.g., a spreadsheet is a test tool in the context of testing)",
            vi: "<b>Bất kỳ công cụ nào khác hỗ trợ kiểm thử</b> (ví dụ: bảng tính cũng là một công cụ kiểm thử khi được dùng trong bối cảnh kiểm thử)" }
        ] }
      ] },
    { id: "6.2", level: 2, title: { en: "Benefits and Risks of Test Automation", vi: "Lợi ích và rủi ro của tự động hóa kiểm thử" },
      blocks: [
        { t: "p",
          en: "Simply acquiring a tool does not guarantee success. Each new tool will require effort to achieve real and lasting benefits (e.g., for tool introduction, maintenance and training). There are also some risks, which need analysis and mitigation.",
          vi: "Chỉ đơn thuần mua (hoặc có được) một công cụ không đảm bảo thành công. Mỗi công cụ mới đều đòi hỏi công sức để đạt được lợi ích thực sự và lâu dài (ví dụ: cho việc đưa công cụ vào sử dụng, bảo trì và đào tạo). Ngoài ra còn có một số rủi ro cần được phân tích và giảm thiểu." },
        { t: "p",
          en: "Potential benefits of using test automation include:",
          vi: "Các lợi ích tiềm năng của việc sử dụng tự động hóa kiểm thử (test automation) bao gồm:" },
        { t: "ul", items: [
          { en: "Time saved by reducing repetitive manual work (e.g., execute regression tests, re-enter the same test data, compare expected results vs actual results, and check against coding standards)",
            vi: "Tiết kiệm thời gian nhờ giảm bớt công việc thủ công lặp đi lặp lại (ví dụ: thực thi kiểm thử hồi quy (regression test), nhập lại cùng một dữ liệu kiểm thử, so sánh kết quả mong đợi với kết quả thực tế, và kiểm tra việc tuân thủ chuẩn lập trình)" },
          { en: "Prevention of simple human errors through greater consistency and repeatability (e.g., tests are consistently derived from requirements, test data is created in a systematic manner, and tests are executed by a tool in the same order with the same frequency)",
            vi: "Ngăn ngừa các lỗi đơn giản do con người nhờ tính nhất quán và khả năng lặp lại cao hơn (ví dụ: các kiểm thử được suy ra từ yêu cầu một cách nhất quán, dữ liệu kiểm thử được tạo một cách có hệ thống, và các kiểm thử được công cụ thực thi theo cùng một thứ tự với cùng một tần suất)" },
          { en: "More objective assessment (e.g., coverage) and providing measures that are too complicated for humans to determine",
            vi: "Đánh giá khách quan hơn (ví dụ: độ bao phủ) và cung cấp các phép đo quá phức tạp để con người tự xác định" },
          { en: "Easier access to information about testing to support test management and test reporting (e.g., statistics, graphs, and aggregated data about test progress, failure rates, and test execution duration)",
            vi: "Dễ dàng truy cập thông tin về kiểm thử hơn để hỗ trợ quản lý kiểm thử và báo cáo kiểm thử (ví dụ: số liệu thống kê, biểu đồ và dữ liệu tổng hợp về tiến độ kiểm thử, tỷ lệ thất bại (failure rate) và thời gian thực thi kiểm thử)" },
          { en: "Reduced test execution times to provide earlier defect detection, faster feedback and faster time to market",
            vi: "Giảm thời gian thực thi kiểm thử, giúp phát hiện defect sớm hơn, phản hồi nhanh hơn và đưa sản phẩm ra thị trường nhanh hơn" },
          { en: "More time for testers to design new, deeper and more effective tests",
            vi: "Tester có thêm thời gian để thiết kế các kiểm thử mới, sâu hơn và hiệu quả hơn" }
        ] },
        { t: "p",
          en: "Potential risks of using test automation include:",
          vi: "Các rủi ro tiềm ẩn của việc sử dụng tự động hóa kiểm thử bao gồm:" },
        { t: "ul", items: [
          { en: "Unrealistic expectations about the benefits of a tool (including functionality and ease of use).",
            vi: "Kỳ vọng không thực tế về lợi ích của công cụ (bao gồm cả chức năng và mức độ dễ sử dụng)." },
          { en: "Inaccurate estimations of time, costs, effort required to introduce a tool, maintain test scripts and change the existing manual test process.",
            vi: "Ước lượng không chính xác về thời gian, chi phí và công sức cần thiết để đưa công cụ vào sử dụng, bảo trì test script và thay đổi quy trình kiểm thử thủ công hiện có." },
          { en: "Using a test tool when manual testing is more appropriate.",
            vi: "Sử dụng công cụ kiểm thử trong khi kiểm thử thủ công lại phù hợp hơn." },
          { en: "Relying on a tool too much, e.g., ignoring the need of human critical thinking.",
            vi: "Phụ thuộc quá nhiều vào công cụ, ví dụ: bỏ qua nhu cầu về tư duy phản biện của con người." },
          { en: "The dependency on the tool vendor which may go out of business, retire the tool, sell the tool to a different vendor or provide poor support (e.g., responses to queries, upgrades, and defect fixes).",
            vi: "Sự phụ thuộc vào nhà cung cấp công cụ, vốn có thể ngừng kinh doanh, ngừng phát triển công cụ, bán công cụ cho nhà cung cấp khác hoặc hỗ trợ kém (ví dụ: trả lời câu hỏi, nâng cấp và sửa lỗi)." },
          { en: "Using an open-source software which may be abandoned, meaning that no further updates are available, or its internal components may require quite frequent updates as a further development.",
            vi: "Sử dụng phần mềm mã nguồn mở có thể bị bỏ rơi, nghĩa là không còn bản cập nhật nào nữa, hoặc các thành phần bên trong của nó có thể đòi hỏi cập nhật khá thường xuyên khi tiếp tục phát triển." },
          { en: "The automation tool is not compatible with the development platform.",
            vi: "Công cụ tự động hóa không tương thích với nền tảng phát triển." },
          { en: "Choosing an unsuitable tool that did not comply with the regulatory requirements and/or safety standards.",
            vi: "Chọn một công cụ không phù hợp, không tuân thủ các yêu cầu pháp lý (regulatory requirements) và/hoặc tiêu chuẩn an toàn." }
        ] }
      ] }
  ]
});
