const ICONS = {
  check:
    '<path d="m5 12 4 4L19 6" />',
  alert:
    '<path d="M10.3 3.6 2.5 17a2 2 0 0 0 1.7 3h15.6a2 2 0 0 0 1.7-3L13.7 3.6a2 2 0 0 0-3.4 0Z" /><path d="M12 9v4M12 17h.01" />',
  close:
    '<circle cx="12" cy="12" r="9" /><path d="m15 9-6 6M9 9l6 6" />',
  file:
    '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" /><path d="M14 2v6h6M8 13h8M8 17h5" />',
  shield:
    '<path d="M12 3 19 6v5c0 4.6-2.8 8-7 10-4.2-2-7-5.4-7-10V6l7-3Z" />',
  list:
    '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />',
  clock:
    '<circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" />',
  quote:
    '<path d="M3 21c3 0 7-1 7-8V5c0-1.3-.7-2-2-2H4c-1.3 0-2 .7-2 2v6c0 1.3.7 2 2 2h4" /><path d="M14 21c3 0 7-1 7-8V5c0-1.3-.7-2-2-2h-4c-1.3 0-2 .7-2 2v6c0 1.3.7 2 2 2h4" />',
  book:
    '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" />',
  archive:
    '<path d="M4 7h16v13H4z" /><path d="M2 3h20v4H2zM9 11h6" />',
  checkCircle:
    '<circle cx="12" cy="12" r="9" /><path d="m8 12 2.5 2.5L16 9" />',
  xCircle:
    '<circle cx="12" cy="12" r="9" /><path d="m9 9 6 6M15 9l-6 6" />',
  spark:
    '<path d="m12 3 1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5L12 3Z" /><path d="m19 17 .7 2.3L22 20l-2.3.7L19 23l-.7-2.3L16 20l2.3-.7L19 17Z" />',
  refresh:
    '<path d="M20 7v5h-5M4 17v-5h5" /><path d="M6.1 8A7 7 0 0 1 18.7 7L20 12M17.9 16A7 7 0 0 1 5.3 17L4 12" />',
};

const CASES = [
  {
    id: "practice-green",
    title: "“青禾”乡村支教社会实践",
    team: "青年志愿者协会",
    applicant: "林知夏",
    instructor: "陈敏",
    submitted: "11月24日 16:08",
    caseType: "社会实践立项",
    status: "passed",
    decision: null,
    archiveId: null,
    processedAt: null,
    files: [
      { name: "社会实践立项申报书.docx", type: "DOCX", size: "1.8 MB" },
      { name: "团队成员信息表.xlsx", type: "XLSX", size: "86 KB" },
      { name: "安全承诺书扫描件.pdf", type: "PDF", size: "3.2 MB" },
    ],
    extracted: {
      project_name: "“青禾”乡村支教社会实践",
      project_category: "乡村振兴与教育关爱",
      organizer: "杭州电子科技大学青年志愿者协会",
      applicant: { name: "林知夏", student_id: "2305****21", phone: "138****6721" },
      instructor: { name: "陈敏", department: "校团委" },
      team_size: 12,
      activity_period: { start: "2026-11-29", end: "2026-12-06" },
      location: "浙江省衢州市开化县",
      budget: { requested: 1860, line_item_total: 1860, currency: "CNY" },
      safety_plan_words: 412,
      signatures: { team_leader: true, instructor: true, commitments: 12 },
      risk_level: "low",
      ai_extraction: { model: "SmartAudit-Vision 1.4", ocr_confidence: 0.97, schema_valid: true },
    },
    rules: [
      {
        id: "R01",
        title: "团队人数符合要求",
        status: "passed",
        requirement: "社会实践团队人数应为 5 至 15 人。",
        evidence: "团队成员信息表共识别 12 名成员，其中 12 人均已填写学号与联系方式。",
        file: "团队成员信息表.xlsx",
        location: "成员名单 · A2:H13",
        policy: "《杭州电子科技大学大学生“三下乡”社会实践团队管理办法》第 6 条",
        confidence: 98,
        suggestion: "团队规模符合要求，无需人工处理。",
      },
      {
        id: "R02",
        title: "指导教师信息完整",
        status: "passed",
        requirement: "每个立项团队须明确 1 名指导教师并完成确认。",
        evidence: "指导教师：陈敏；签字页检测到教师签名，与申报人填写的指导教师姓名一致。",
        file: "社会实践立项申报书.docx",
        location: "第 2 页 · 指导教师信息",
        policy: "《社会实践活动立项申报工作指引》第 2.3 条",
        confidence: 96,
        suggestion: "指导教师信息与签名完整。",
      },
      {
        id: "R03",
        title: "项目预算未超过上限",
        status: "passed",
        requirement: "单次立项项目申请经费原则上不超过 2000 元。",
        evidence: "经费预算表申请金额为 1,860 元；交通、物资、保险等分项合计同为 1,860 元。",
        file: "团队成员信息表.xlsx",
        location: "经费预算 · C18",
        policy: "《学生社会实践活动经费管理办法》第 9 条",
        confidence: 99,
        suggestion: "预算金额符合上限，且分项合计一致。",
      },
      {
        id: "R04",
        title: "安全预案内容充分",
        status: "passed",
        requirement: "安全预案正文不少于 300 字，并覆盖交通、住宿、应急联系人。",
        evidence: "识别安全预案正文 412 字，包含交通风险、饮食安全、突发疾病处置与应急联系人。",
        file: "社会实践立项申报书.docx",
        location: "第 4 页 · 安全预案",
        policy: "《学生校外实践活动安全管理规定》第 12 条",
        confidence: 97,
        suggestion: "安全预案覆盖必要内容，字数符合要求。",
      },
      {
        id: "R05",
        title: "安全承诺书签字齐备",
        status: "passed",
        requirement: "全体成员须签署安全承诺书，指导教师或带队教师完成确认。",
        evidence: "承诺书扫描件识别到 12 个成员签名和 1 个教师签名，与团队成员名单数量一致。",
        file: "安全承诺书扫描件.pdf",
        location: "第 1-3 页 · 签名区",
        policy: "《校外实践活动安全承诺书填写规范》第 4 条",
        confidence: 95,
        suggestion: "签字数量齐备，可进入归档流程。",
      },
      {
        id: "R06",
        title: "活动时间与成员课表无冲突",
        status: "passed",
        requirement: "活动时间须与成员课程时间进行一致性核验。",
        evidence: "活动日期为 11 月 29 日至 12 月 6 日，12 名成员均处于教学实践周，无课程冲突。",
        file: "团队成员信息表.xlsx",
        location: "活动安排 · E4:F5",
        policy: "《社会实践活动立项申报工作指引》第 3.1 条",
        confidence: 91,
        suggestion: "时间安排一致性校验通过。",
      },
      {
        id: "R07",
        title: "预算分项与总额一致",
        status: "passed",
        requirement: "预算分项之和须等于申请总额，金额单位统一为人民币元。",
        evidence: "交通 860 元、物资 520 元、保险 480 元，合计 1,860 元，与申请总额一致。",
        file: "团队成员信息表.xlsx",
        location: "经费预算 · B18:C22",
        policy: "《学生社会实践活动经费管理办法》第 10 条",
        confidence: 99,
        suggestion: "算术校验通过。",
      },
      {
        id: "R08",
        title: "活动方案要素完整",
        status: "passed",
        requirement: "活动方案须包含目标、对象、内容、日程、预期成果与风险控制。",
        evidence: "共识别 6 个必备章节，目标、服务对象、课程安排、调研任务、成果形式及风险控制均完整。",
        file: "社会实践立项申报书.docx",
        location: "第 2-5 页 · 项目方案",
        policy: "《社会实践活动立项申报工作指引》第 2.5 条",
        confidence: 96,
        suggestion: "方案结构完整，未发现缺项。",
      },
    ],
    history: [
      { title: "材料提交", copy: "经济学院青年志愿者服务队提交 3 份材料", time: "11月24日 16:08", complete: true },
      { title: "智能初审完成", copy: "字段抽取与 8 项规则核验完成", time: "11月24日 16:09", complete: true },
    ],
  },
  {
    id: "social-warning",
    title: "“数字乡风”调研与助农实践",
    team: "经济学院青年志愿者服务队",
    applicant: "周予安",
    instructor: "许岚",
    submitted: "11月25日 18:42",
    caseType: "社会实践立项",
    status: "warning",
    decision: null,
    archiveId: null,
    processedAt: null,
    files: [
      { name: "社会实践立项申报书.docx", type: "DOCX", size: "2.1 MB" },
      { name: "成员及预算信息表.xlsx", type: "XLSX", size: "104 KB" },
      { name: "安全承诺书扫描件.pdf", type: "PDF", size: "2.7 MB" },
    ],
    extracted: {
      project_name: "“数字乡风”调研与助农实践",
      project_category: "乡村振兴与数字调研",
      organizer: "杭州电子科技大学经济学院青年志愿者服务队",
      applicant: { name: "周予安", student_id: "2301****08", phone: "159****4016" },
      instructor: { name: "许岚", department: "经济学院" },
      team_size: 10,
      activity_period: { start: "2026-11-29", end: "2026-12-05" },
      location: "浙江省湖州市安吉县",
      budget: { requested: 1860, line_item_total: 1860, currency: "CNY" },
      safety_plan_words: 286,
      signatures: { team_leader: true, instructor: null, commitments: 10 },
      risk_level: "medium",
      ai_extraction: { model: "SmartAudit-Vision 1.4", ocr_confidence: 0.88, schema_valid: true },
    },
    rules: [
      {
        id: "R01",
        title: "团队人数符合要求",
        status: "passed",
        requirement: "社会实践团队人数应为 5 至 15 人。",
        evidence: "成员信息表识别 10 名成员，所有成员均已填写学院、专业与联系方式。",
        file: "成员及预算信息表.xlsx",
        location: "成员名单 · A2:H11",
        policy: "《杭州电子科技大学大学生“三下乡”社会实践团队管理办法》第 6 条",
        confidence: 98,
        suggestion: "团队规模符合要求。",
      },
      {
        id: "R02",
        title: "指导教师信息完整",
        status: "passed",
        requirement: "每个立项团队须明确 1 名指导教师并完成确认。",
        evidence: "指导教师栏填写为许岚，所属单位为经济学院，信息与申报系统账号一致。",
        file: "社会实践立项申报书.docx",
        location: "第 1 页 · 基本信息",
        policy: "《社会实践活动立项申报工作指引》第 2.3 条",
        confidence: 96,
        suggestion: "教师身份信息完整。",
      },
      {
        id: "R03",
        title: "项目预算未超过上限",
        status: "passed",
        requirement: "单次立项项目申请经费原则上不超过 2000 元。",
        evidence: "申请预算总额为 1,860 元，未超过 2,000 元上限。",
        file: "成员及预算信息表.xlsx",
        location: "经费预算 · C18",
        policy: "《学生社会实践活动经费管理办法》第 9 条",
        confidence: 99,
        suggestion: "预算金额符合上限。",
      },
      {
        id: "R04",
        title: "安全预案正文须不少于 300 字",
        status: "warning",
        requirement: "安全预案正文不少于 300 字，并覆盖交通、住宿、应急联系人。",
        evidence: "系统识别安全预案正文 286 字，已覆盖交通与住宿安全，但应急联系人部分仅出现姓名，未填写联系电话。",
        file: "社会实践立项申报书.docx",
        location: "第 4 页 · 安全预案",
        policy: "《学生校外实践活动安全管理规定》第 12 条",
        confidence: 94,
        suggestion: "补充应急联系人电话，并将正文补足至 300 字以上。建议申请人修改后重新提交该页。",
      },
      {
        id: "R05",
        title: "教师签字页可清晰核验",
        status: "warning",
        requirement: "指导教师签字须清晰可辨，并与申报信息一致。",
        evidence: "签字页图片分辨率较低，签名轮廓与填写的“许岚”存在偏差；OCR 无法给出确定性结论。",
        file: "安全承诺书扫描件.pdf",
        location: "第 3 页 · 教师确认区",
        policy: "《校外实践活动安全承诺书填写规范》第 4 条",
        confidence: 62,
        suggestion: "请人工放大核对签名，或要求申请人重新上传清晰扫描件。",
      },
      {
        id: "R06",
        title: "活动时间与成员课表无冲突",
        status: "passed",
        requirement: "活动时间须与成员课程时间进行一致性核验。",
        evidence: "活动时间为 11 月 29 日至 12 月 5 日，10 名成员均已完成教学实践周备案。",
        file: "成员及预算信息表.xlsx",
        location: "活动安排 · E4:F5",
        policy: "《社会实践活动立项申报工作指引》第 3.1 条",
        confidence: 92,
        suggestion: "时间安排一致性校验通过。",
      },
      {
        id: "R07",
        title: "预算分项与总额一致",
        status: "passed",
        requirement: "预算分项之和须等于申请总额，金额单位统一为人民币元。",
        evidence: "交通 760 元、物资 620 元、保险 480 元，合计 1,860 元，与申请总额一致。",
        file: "成员及预算信息表.xlsx",
        location: "经费预算 · B18:C22",
        policy: "《学生社会实践活动经费管理办法》第 10 条",
        confidence: 99,
        suggestion: "算术校验通过。",
      },
      {
        id: "R08",
        title: "活动方案要素完整",
        status: "passed",
        requirement: "活动方案须包含目标、对象、内容、日程、预期成果与风险控制。",
        evidence: "方案识别到目标、调研对象、日程、助农直播安排与预期成果，各章节要素完整。",
        file: "社会实践立项申报书.docx",
        location: "第 2-5 页 · 项目方案",
        policy: "《社会实践活动立项申报工作指引》第 2.5 条",
        confidence: 97,
        suggestion: "方案结构完整。",
      },
    ],
    history: [
      { title: "材料提交", copy: "经济学院青年志愿者服务队提交 3 份材料", time: "11月25日 18:42", complete: true },
      { title: "智能初审完成", copy: "识别 26 个字段，发现 2 项需人工复核", time: "11月25日 18:43", complete: true },
      { title: "等待人工确认", copy: "请核对安全预案和教师签字页", time: "当前", complete: false },
    ],
  },
  {
    id: "community-failed",
    title: "“星火相伴”社区助老服务",
    team: "管理学院志愿服务队",
    applicant: "顾明远",
    instructor: "叶澄",
    submitted: "11月25日 20:16",
    caseType: "志愿服务项目",
    status: "failed",
    decision: null,
    archiveId: null,
    processedAt: null,
    files: [
      { name: "志愿服务项目申报书.docx", type: "DOCX", size: "1.5 MB" },
      { name: "成员及预算信息表.xlsx", type: "XLSX", size: "92 KB" },
      { name: "安全承诺书扫描件.jpg", type: "JPG", size: "4.9 MB" },
    ],
    extracted: {
      project_name: "“星火相伴”社区助老服务",
      project_category: "社区服务与老年关怀",
      organizer: "杭州电子科技大学管理学院志愿服务队",
      applicant: { name: "顾明远", student_id: "2208****36", phone: "136****9077" },
      instructor: { name: "叶澄", department: "管理学院" },
      team_size: 18,
      activity_period: { start: "2026-11-28", end: "2026-12-12" },
      location: "杭州市钱塘区云滨社区",
      budget: { requested: 2780, line_item_total: 2560, currency: "CNY" },
      safety_plan_words: 146,
      signatures: { team_leader: true, instructor: true, commitments: 12 },
      risk_level: "high",
      ai_extraction: { model: "SmartAudit-Vision 1.4", ocr_confidence: 0.93, schema_valid: true },
    },
    rules: [
      {
        id: "R01",
        title: "团队人数超过 15 人上限",
        status: "failed",
        requirement: "社会实践团队人数应为 5 至 15 人。",
        evidence: "成员信息表共识别 18 名成员，超过项目申报上限 3 人。",
        file: "成员及预算信息表.xlsx",
        location: "成员名单 · A2:H19",
        policy: "《杭州电子科技大学大学生“三下乡”社会实践团队管理办法》第 6 条",
        confidence: 99,
        suggestion: "将团队人数调整至 15 人以内；如确需增加成员，应提交学院专项审批说明。",
      },
      {
        id: "R02",
        title: "指导教师信息完整",
        status: "passed",
        requirement: "每个立项团队须明确 1 名指导教师并完成确认。",
        evidence: "指导教师栏填写为叶澄，所属单位为管理学院，信息完整。",
        file: "志愿服务项目申报书.docx",
        location: "第 1 页 · 基本信息",
        policy: "《社会实践活动立项申报工作指引》第 2.3 条",
        confidence: 97,
        suggestion: "教师身份信息完整。",
      },
      {
        id: "R03",
        title: "项目预算超过经费上限",
        status: "failed",
        requirement: "单次立项项目申请经费原则上不超过 2,000 元。",
        evidence: "申报预算总额为 2,780 元，超过上限 780 元。",
        file: "成员及预算信息表.xlsx",
        location: "经费预算 · C24",
        policy: "《学生社会实践活动经费管理办法》第 9 条",
        confidence: 99,
        suggestion: "核减非必要支出或补充学院配套经费证明，将申请金额调整至 2,000 元以内。",
      },
      {
        id: "R04",
        title: "安全预案字数与要素不足",
        status: "failed",
        requirement: "安全预案正文不少于 300 字，并覆盖交通、住宿、应急联系人。",
        evidence: "识别正文 146 字，仅描述乘车注意事项，未包含突发疾病、走失、恶劣天气和应急联系人信息。",
        file: "志愿服务项目申报书.docx",
        location: "第 3 页 · 安全预案",
        policy: "《学生校外实践活动安全管理规定》第 12 条",
        confidence: 98,
        suggestion: "重写安全预案，至少覆盖交通、活动场地、突发疾病、人员走失和应急联系人五项内容。",
      },
      {
        id: "R05",
        title: "安全承诺签字数量不足",
        status: "failed",
        requirement: "全体成员须签署安全承诺书，指导教师或带队教师完成确认。",
        evidence: "识别到 12 个成员签名，但成员名单为 18 人；另有 6 人未出现在承诺书签名页。",
        file: "安全承诺书扫描件.jpg",
        location: "签名页 · 全图",
        policy: "《校外实践活动安全承诺书填写规范》第 4 条",
        confidence: 96,
        suggestion: "补齐 6 名成员签字；若团队调整至 15 人，则仍需补齐 3 名成员签字。",
      },
      {
        id: "R06",
        title: "活动时间与成员课表无冲突",
        status: "passed",
        requirement: "活动时间须与成员课程时间进行一致性核验。",
        evidence: "活动日期为 11 月 28 日至 12 月 12 日，成员课表已完成冲突校验。",
        file: "成员及预算信息表.xlsx",
        location: "活动安排 · E4:F5",
        policy: "《社会实践活动立项申报工作指引》第 3.1 条",
        confidence: 90,
        suggestion: "时间安排一致性校验通过。",
      },
      {
        id: "R07",
        title: "预算分项合计与申请总额不一致",
        status: "failed",
        requirement: "预算分项之和须等于申请总额，金额单位统一为人民币元。",
        evidence: "交通、物资、保险等分项合计为 2,560 元，申请总额填写为 2,780 元，相差 220 元。",
        file: "成员及预算信息表.xlsx",
        location: "经费预算 · B24:C28",
        policy: "《学生社会实践活动经费管理办法》第 10 条",
        confidence: 99,
        suggestion: "查明 220 元差额来源，修改申请总额或补充分项，确保金额合计一致。",
      },
      {
        id: "R08",
        title: "活动方案要素完整",
        status: "passed",
        requirement: "活动方案须包含目标、对象、内容、日程、预期成果与风险控制。",
        evidence: "方案包含服务对象、活动日程、志愿者分工、预期成果与风险控制章节。",
        file: "志愿服务项目申报书.docx",
        location: "第 2-4 页 · 项目方案",
        policy: "《社会实践活动立项申报工作指引》第 2.5 条",
        confidence: 95,
        suggestion: "方案结构完整。",
      },
    ],
    history: [
      { title: "材料提交", copy: "管理学院志愿服务队提交 3 份材料", time: "11月25日 20:16", complete: true },
      { title: "智能初审完成", copy: "发现 5 项不符合要求，建议退回修改", time: "11月25日 20:17", complete: true },
      { title: "等待人工确认", copy: "请重点核对成员人数、预算和安全材料", time: "当前", complete: false },
    ],
  },
];

const STATUS = {
  passed: { label: "可归档", short: "可归档", icon: "checkCircle" },
  warning: { label: "待人工核实", short: "待核实", icon: "alert" },
  failed: { label: "不合规", short: "不合规", icon: "xCircle" },
  archived: { label: "已归档", short: "已归档", icon: "archive" },
  returned: { label: "已退回", short: "已退回", icon: "close" },
};

const RULE_STATUS = {
  passed: { label: "通过", icon: "check" },
  warning: { label: "待核实", icon: "alert" },
  failed: { label: "不通过", icon: "close" },
};

const state = {
  selectedId: "social-warning",
  filter: "all",
  search: "",
  tab: "review",
  humanChecked: false,
  selectedRuleByCase: {},
  ruleDecisions: {},
  pendingAction: null,
  newReviewPreset: "social-warning",
  uploadedNames: [],
};

const elements = {};

function icon(name) {
  return `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">${ICONS[name] || ICONS.file}</svg>`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function currentCase() {
  return CASES.find((item) => item.id === state.selectedId) || CASES[0];
}

function getIssues(item) {
  return item.rules.filter((rule) => rule.status !== "passed");
}

function getRuleCounts(item) {
  return {
    passed: item.rules.filter((rule) => rule.status === "passed").length,
    warning: item.rules.filter((rule) => rule.status === "warning").length,
    failed: item.rules.filter((rule) => rule.status === "failed").length,
  };
}

function getSelectedRule(item) {
  const selectedId = state.selectedRuleByCase[item.id];
  const issues = getIssues(item);
  return item.rules.find((rule) => rule.id === selectedId) || issues[0] || item.rules[0];
}

function statusMarkup(status) {
  return `<span class="status-pill ${status}">${STATUS[status].label}</span>`;
}

function taskStatusMarkup(status) {
  return `<span class="tiny-status ${status}">${STATUS[status].short}</span>`;
}

function renderTaskList() {
  const filtered = CASES.filter((item) => {
    const matchesSearch =
      !state.search ||
      item.title.toLowerCase().includes(state.search) ||
      item.team.toLowerCase().includes(state.search);

    let matchesFilter = true;
    if (state.filter === "passed") {
      matchesFilter = ["passed", "archived"].includes(item.status);
    } else if (state.filter === "warning") {
      matchesFilter = item.status === "warning";
    } else if (state.filter === "failed") {
      matchesFilter = item.status === "failed";
    }
    return matchesSearch && matchesFilter;
  });

  elements.taskCount.textContent = CASES.length;
  elements.taskList.innerHTML = filtered
    .map(
      (item) => `
        <button class="task-item ${item.id === state.selectedId ? "active" : ""}" data-task-id="${item.id}">
          <div class="task-item-top">
            <strong>${escapeHtml(item.title)}</strong>
            <span class="status-dot status-${item.status === "passed" || item.status === "archived" ? "green" : item.status === "warning" || item.status === "returned" ? "yellow" : "red"}"></span>
          </div>
          <p>${escapeHtml(item.team)}</p>
          <div class="task-item-footer">
            <span>${escapeHtml(item.submitted)}</span>
            ${taskStatusMarkup(item.status)}
          </div>
        </button>
      `,
    )
    .join("");

  if (!filtered.length) {
    elements.taskList.innerHTML = '<div class="task-empty">没有符合条件的任务</div>';
  }
}

function renderCaseHeader(item) {
  elements.topTaskName.textContent = item.caseType;
  elements.caseType.textContent = item.caseType;
  elements.caseTitle.textContent = item.title;
  elements.caseTeam.textContent = item.team;
  elements.caseApplicant.textContent = item.applicant;
  elements.caseInstructor.textContent = item.instructor;
  elements.caseSubmitted.textContent = item.submitted;
  elements.caseStatus.outerHTML = statusMarkup(item.status).replace(
    'class="status-pill',
    'id="case-status" class="status-pill',
  );
  elements.caseStatus = document.getElementById("case-status");

  const issues = getIssues(item);
  elements.issueCountBadge.textContent = issues.length;
  elements.issueCountBadge.style.display = issues.length ? "grid" : "none";
}

function renderSummary(item) {
  const counts = getRuleCounts(item);
  const summary = [
    {
      className: "passed",
      iconName: "checkCircle",
      label: "规则通过",
      value: counts.passed,
      unit: ` / ${item.rules.length} 项`,
    },
    {
      className: "warning",
      iconName: "alert",
      label: "待人工核实",
      value: counts.warning,
      unit: " 项",
    },
    {
      className: "failed",
      iconName: "xCircle",
      label: "不符合要求",
      value: counts.failed,
      unit: " 项",
    },
    {
      className: "",
      iconName: "clock",
      label: "智能初审用时",
      value: "42",
      unit: " 秒",
    },
  ];

  elements.summaryStrip.innerHTML = summary
    .map(
      (entry) => `
        <div class="summary-item ${entry.className}">
          <div class="summary-icon">${icon(entry.iconName)}</div>
          <div class="summary-copy">
            <span>${entry.label}</span>
            <strong>${entry.value}<small>${entry.unit}</small></strong>
          </div>
        </div>
      `,
    )
    .join("");
}

function renderRules(item) {
  const selectedRule = getSelectedRule(item);
  state.selectedRuleByCase[item.id] = selectedRule.id;
  const issueCount = getIssues(item).length;

  elements.ruleSubtitle.textContent =
    issueCount > 0
      ? `AI 已完成 ${item.rules.length} 项规则比对，请复核 ${issueCount} 个标记项。`
      : `AI 已完成 ${item.rules.length} 项规则比对，全部规则通过。`;

  elements.ruleList.innerHTML = item.rules
    .map(
      (rule) => `
        <button
          class="rule-item ${rule.id === selectedRule.id ? "selected" : ""}"
          data-rule-id="${rule.id}"
          aria-pressed="${rule.id === selectedRule.id}"
        >
          <span class="rule-icon ${rule.status}">${icon(RULE_STATUS[rule.status].icon)}</span>
          <span class="rule-main">
            <strong>${escapeHtml(rule.title)}</strong>
            <p>${escapeHtml(rule.requirement)}</p>
          </span>
          <span class="rule-source">${escapeHtml(rule.file)}</span>
          <span class="rule-result ${rule.status}">${RULE_STATUS[rule.status].label}</span>
        </button>
      `,
    )
    .join("");
}

function renderFiles(item) {
  elements.fileRow.innerHTML = item.files
    .map((file) => {
      const fileClass = file.type === "XLSX" ? "xlsx" : file.type === "PDF" ? "pdf" : "";
      return `
        <div class="file-item">
          <span class="file-type ${fileClass}">${escapeHtml(file.type)}</span>
          <span class="file-copy">
            <strong title="${escapeHtml(file.name)}">${escapeHtml(file.name)}</strong>
            <span>${escapeHtml(file.size)} · 已解析</span>
          </span>
        </div>
      `;
    })
    .join("");
}

function renderEvidence(item) {
  const rule = getSelectedRule(item);
  const decision = state.ruleDecisions[item.id]?.[rule.id];
  const needsDecision = rule.status !== "passed";
  const decisionMarkup =
    needsDecision && item.status !== "archived" && item.status !== "returned"
      ? `
        <div class="issue-actions">
          <button class="issue-choice ${decision === "accept" ? "active" : ""}" data-rule-decision="accept">
            ${icon("check")}
            标注已核实
          </button>
          <button class="issue-choice ${decision === "supplement" ? "active" : ""}" data-rule-decision="supplement">
            ${icon("alert")}
            要求补充
          </button>
        </div>
      `
      : "";

  elements.evidencePanel.innerHTML = `
    <div class="evidence-header">
      <div class="evidence-kicker">
        <span class="evidence-code">${escapeHtml(rule.id)} · ${RULE_STATUS[rule.status].label}</span>
        <span class="confidence">${icon("spark")} 置信度 ${rule.confidence}%</span>
      </div>
      <h2>${escapeHtml(rule.title)}</h2>
      <div class="evidence-badges">
        <span class="evidence-badge">${escapeHtml(rule.file)}</span>
        <span class="evidence-badge">${escapeHtml(rule.location)}</span>
      </div>
    </div>
    <div class="evidence-body">
      <div class="evidence-section">
        <div class="evidence-label">${icon("book")} 制度依据</div>
        <p>${escapeHtml(rule.policy)}</p>
      </div>
      <div class="evidence-section">
        <div class="evidence-label">${icon("quote")} 原文证据</div>
        <blockquote class="evidence-quote">${escapeHtml(rule.evidence)}</blockquote>
        <div class="source-line">
          <span>${escapeHtml(rule.requirement)}</span>
        </div>
      </div>
      <div class="evidence-section">
        <div class="evidence-label">${icon("spark")} 建议处理</div>
        <div class="suggestion">${escapeHtml(rule.suggestion)}</div>
        ${decisionMarkup}
      </div>
    </div>
  `;
}

function renderDecision(item) {
  const locked = item.status === "archived" || item.status === "returned";
  elements.humanCheckbox.checked = state.humanChecked;
  elements.humanCheckbox.disabled = locked;
  elements.archiveBtn.disabled = !state.humanChecked || locked;
  elements.returnBtn.disabled = !state.humanChecked || locked;

  if (locked) {
    elements.decisionNote.textContent =
      item.status === "archived"
        ? `该批次已归档，归档编号 ${item.archiveId}。`
        : "该批次已退回，处理结果已写入审计日志。";
    return;
  }

  const counts = getRuleCounts(item);
  if (!state.humanChecked) {
    elements.decisionNote.textContent = "勾选核对结果后，可执行归档或退回。";
  } else if (counts.failed > 0) {
    elements.decisionNote.textContent = `当前仍有 ${counts.failed} 项不合规。归档会记录人工例外，建议优先退回修改。`;
  } else if (counts.warning > 0) {
    elements.decisionNote.textContent = `已核对 ${counts.warning} 项标记内容，可人工确认后归档。`;
  } else {
    elements.decisionNote.textContent = "全部规则通过，可执行归档。";
  }
}

function renderData(item) {
  elements.jsonView.textContent = JSON.stringify(item.extracted, null, 2);
}

function renderTimeline(item) {
  elements.timeline.innerHTML = item.history
    .map(
      (entry) => `
        <li class="${entry.complete ? "complete" : ""}">
          <strong>${escapeHtml(entry.title)}</strong>
          <span>${escapeHtml(entry.copy)} · ${escapeHtml(entry.time)}</span>
        </li>
      `,
    )
    .join("");
}

function renderArchive(item) {
  if (item.status === "archived") {
    elements.archiveCard.innerHTML = `
      <div class="archive-complete">
        <div class="archive-seal">${icon("archive")}</div>
        <h2>归档完成</h2>
        <p>归档台账已更新，审核结果已同步至申报人。</p>
        <code class="archive-number">${escapeHtml(item.archiveId)}</code>
        <div class="archive-facts">
          <div><span>审核人</span><strong>校团委审核员</strong></div>
          <div><span>归档时间</span><strong>${escapeHtml(item.processedAt)}</strong></div>
          <div><span>处理方式</span><strong>人工确认后归档</strong></div>
        </div>
      </div>
    `;
  } else if (item.status === "returned") {
    elements.archiveCard.innerHTML = `
      <div class="archive-empty">
        <div class="archive-empty-icon">${icon("close")}</div>
        <h2>材料已退回</h2>
        <p>系统已生成修改清单，并通知申报团队重新提交。重新提交后将自动关联原批次。</p>
      </div>
    `;
  } else {
    elements.archiveCard.innerHTML = `
      <div class="archive-empty">
        <div class="archive-empty-icon">${icon("archive")}</div>
        <h2>尚未归档</h2>
        <p>完成人工确认后可生成正式归档编号，并同步至学期项目台账。</p>
      </div>
    `;
  }
  renderTimeline(item);
}

function renderTabs() {
  document.querySelectorAll(".tab").forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.tab === state.tab);
  });
  elements.reviewView.classList.toggle("hidden", state.tab !== "review");
  elements.dataView.classList.toggle("hidden", state.tab !== "data");
  elements.archiveView.classList.toggle("hidden", state.tab !== "archive");
}

function render() {
  const item = currentCase();
  renderTaskList();
  renderCaseHeader(item);
  renderSummary(item);
  renderRules(item);
  renderFiles(item);
  renderEvidence(item);
  renderDecision(item);
  renderData(item);
  renderArchive(item);
  renderTabs();
}

function selectCase(id) {
  const item = CASES.find((entry) => entry.id === id);
  if (!item) return;
  state.selectedId = id;
  state.humanChecked = false;
  state.tab = "review";
  elements.sidebar.classList.remove("open");
  render();
}

function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add("visible");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => {
    elements.toast.classList.remove("visible");
  }, 2600);
}

function downloadFile(filename, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function exportReport() {
  const item = currentCase();
  const counts = getRuleCounts(item);
  const lines = [
    "智审通 · 社团材料智能初审复核单",
    "=".repeat(42),
    `项目名称：${item.title}`,
    `申报团队：${item.team}`,
    `负责人：${item.applicant}`,
    `指导教师：${item.instructor}`,
    `初审状态：${STATUS[item.status].label}`,
    `规则结果：通过 ${counts.passed} 项，待核实 ${counts.warning} 项，不通过 ${counts.failed} 项`,
    "",
    "核验明细",
    "-".repeat(42),
    ...item.rules.map(
      (rule) =>
        `[${RULE_STATUS[rule.status].label}] ${rule.id} ${rule.title}\n  依据：${rule.policy}\n  证据：${rule.evidence}\n  建议：${rule.suggestion}`,
    ),
    "",
    "人工确认",
    "-".repeat(42),
    `状态：${item.status === "archived" ? "已归档" : item.status === "returned" ? "已退回" : "待确认"}`,
    `归档编号：${item.archiveId || "尚未生成"}`,
    `生成时间：${new Date().toLocaleString("zh-CN")}`,
  ];

  downloadFile(`智审通_${item.title}_复核单.txt`, lines.join("\n"), "text/plain;charset=utf-8");
  showToast("复核单已导出。");
}

function exportJson() {
  const item = currentCase();
  downloadFile(
    `智审通_${item.title}_结构化数据.json`,
    JSON.stringify(item.extracted, null, 2),
    "application/json;charset=utf-8",
  );
  showToast("结构化数据已导出。");
}

function openConfirm(action) {
  state.pendingAction = action;
  const item = currentCase();
  const isArchive = action === "archive";
  const failedCount = getRuleCounts(item).failed;

  elements.confirmIcon.innerHTML = icon(isArchive ? "archive" : "close");
  elements.confirmTitle.textContent = isArchive ? "确认归档此批次？" : "确认退回修改？";
  elements.confirmCopy.textContent = isArchive
    ? failedCount
      ? `此批次仍有 ${failedCount} 项不合规。继续归档将记录为人工例外，并写入审计日志。`
      : "归档后将生成正式编号，并同步至学期项目台账和申报人。"
    : "系统将根据标记项生成修改清单，并通知申报团队重新提交。";
  elements.confirmActionBtn.textContent = isArchive ? "确认归档" : "确认退回";
  elements.confirmActionBtn.className = isArchive ? "button button-primary" : "button button-danger";
  elements.confirmModal.showModal();
}

function applyDecision() {
  const item = currentCase();
  const isArchive = state.pendingAction === "archive";
  item.status = isArchive ? "archived" : "returned";
  item.decision = isArchive ? "archive" : "return";
  item.processedAt = new Date().toLocaleString("zh-CN", {
    month: "numeric",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  if (isArchive) {
    const sequence = String(17 + CASES.findIndex((entry) => entry.id === item.id)).padStart(4, "0");
    item.archiveId = `SHT-2026-${sequence}`;
  }

  item.history = item.history.map((entry) =>
    entry.title === "等待人工确认" ? { ...entry, complete: true, time: item.processedAt } : entry,
  );
  item.history.push({
    title: isArchive ? "人工确认并归档" : "人工确认并退回",
    copy: isArchive
      ? `生成归档编号 ${item.archiveId}，已同步至学期项目台账`
      : "已生成修改清单，并通知申请人重新提交",
    time: item.processedAt,
    complete: true,
  });

  state.humanChecked = false;
  elements.confirmModal.close();
  state.tab = "archive";
  render();
  showToast(isArchive ? `归档完成：${item.archiveId}` : "已退回申请人，并生成修改清单。");
}

function openNewReview() {
  state.newReviewPreset = "social-warning";
  state.uploadedNames = [];
  elements.uploadedFiles.classList.add("hidden");
  elements.fileInput.value = "";
  document.querySelectorAll(".preset-option").forEach((option) => {
    option.classList.toggle("active", option.dataset.preset === state.newReviewPreset);
  });
  elements.newReviewModal.showModal();
}

function startReview() {
  const selectedPreset = CASES.find((item) => item.id === state.newReviewPreset) || CASES[1];
  elements.newReviewModal.close();
  elements.processingOverlay.classList.remove("hidden");
  const steps = elements.processingOverlay.querySelectorAll(".processing-steps span");
  steps.forEach((step, index) => step.classList.toggle("active", index === 0));

  window.setTimeout(() => {
    steps.forEach((step, index) => step.classList.toggle("active", index === 1));
  }, 650);
  window.setTimeout(() => {
    steps.forEach((step, index) => step.classList.toggle("active", index === 2));
  }, 1300);

  window.setTimeout(() => {
    let reviewCase = selectedPreset;
    if (state.uploadedNames.length) {
      reviewCase = structuredClone(selectedPreset);
      reviewCase.id = `review-${Date.now()}`;
      reviewCase.title = "新建社团活动材料初审";
      reviewCase.team = "待确认申报团队";
      reviewCase.submitted = "刚刚";
      reviewCase.status = "warning";
      reviewCase.decision = null;
      reviewCase.archiveId = null;
      reviewCase.processedAt = null;
      reviewCase.files = state.uploadedNames.map((name, index) => ({
        name,
        type: name.split(".").pop()?.toUpperCase() || "FILE",
        size: `${(1.1 + index * 0.6).toFixed(1)} MB`,
      }));
      reviewCase.history = [
        { title: "材料提交", copy: `用户上传 ${reviewCase.files.length} 份材料`, time: "刚刚", complete: true },
        { title: "智能初审完成", copy: "已使用预置制度模板完成字段抽取与规则核验", time: "刚刚", complete: true },
        { title: "等待人工确认", copy: "请核对系统标记项", time: "当前", complete: false },
      ];
      CASES.unshift(reviewCase);
    }
    elements.processingOverlay.classList.add("hidden");
    selectCase(reviewCase.id);
    showToast("材料解析与规则核验完成。");
  }, 2050);
}

function rerunReview() {
  const item = currentCase();
  elements.rerunBtn.disabled = true;
  elements.rerunBtn.innerHTML = `${icon("clock")} 核验中`;
  window.setTimeout(() => {
    elements.rerunBtn.disabled = false;
    elements.rerunBtn.innerHTML = `${icon("refresh")} 重新核验`;
    item.history.push({
      title: "重新核验完成",
      copy: "制度库版本未变化，规则结果保持一致",
      time: new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" }),
      complete: true,
    });
    render();
    showToast("重新核验完成，规则结果无变化。");
  }, 900);
}

function bindEvents() {
  elements.newReviewBtn.addEventListener("click", openNewReview);
  elements.menuToggle.addEventListener("click", () => elements.sidebar.classList.toggle("open"));

  elements.taskList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-task-id]");
    if (button) selectCase(button.dataset.taskId);
  });

  elements.taskSearch.addEventListener("input", (event) => {
    state.search = event.target.value.trim().toLowerCase();
    renderTaskList();
  });

  document.querySelector(".filter-row").addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    state.filter = button.dataset.filter;
    document.querySelectorAll(".filter-chip").forEach((chip) => {
      chip.classList.toggle("active", chip === button);
    });
    renderTaskList();
  });

  document.querySelector(".tabs").addEventListener("click", (event) => {
    const button = event.target.closest("[data-tab]");
    if (!button) return;
    state.tab = button.dataset.tab;
    renderTabs();
  });

  elements.ruleList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-rule-id]");
    if (!button) return;
    state.selectedRuleByCase[state.selectedId] = button.dataset.ruleId;
    const item = currentCase();
    renderRules(item);
    renderEvidence(item);
  });

  elements.evidencePanel.addEventListener("click", (event) => {
    const button = event.target.closest("[data-rule-decision]");
    if (!button) return;
    const item = currentCase();
    const rule = getSelectedRule(item);
    state.ruleDecisions[item.id] ||= {};
    state.ruleDecisions[item.id][rule.id] = button.dataset.ruleDecision;
    renderEvidence(item);
    showToast(button.dataset.ruleDecision === "accept" ? "已标注为人工核实。" : "已标记为要求补充。");
  });

  elements.humanCheckbox.addEventListener("change", (event) => {
    state.humanChecked = event.target.checked;
    renderDecision(currentCase());
  });

  elements.exportReportBtn.addEventListener("click", exportReport);
  elements.exportJsonBtn.addEventListener("click", exportJson);
  elements.archiveBtn.addEventListener("click", () => openConfirm("archive"));
  elements.returnBtn.addEventListener("click", () => openConfirm("return"));
  elements.confirmActionBtn.addEventListener("click", applyDecision);
  elements.rerunBtn.addEventListener("click", rerunReview);
  elements.viewFilesBtn.addEventListener("click", () => {
    showToast("演示版原文证据已展示在右侧证据区。");
  });
  elements.helpBtn.addEventListener("click", () => elements.helpModal.showModal());

  document.querySelectorAll(".modal-close").forEach((button) => {
    button.addEventListener("click", () => button.closest("dialog").close());
  });

  document.querySelectorAll(".preset-option").forEach((button) => {
    button.addEventListener("click", () => {
      state.newReviewPreset = button.dataset.preset;
      document.querySelectorAll(".preset-option").forEach((option) => {
        option.classList.toggle("active", option === button);
      });
    });
  });

  elements.fileInput.addEventListener("change", (event) => {
    state.uploadedNames = Array.from(event.target.files).map((file) => file.name);
    renderUploadedNames();
  });

  ["dragenter", "dragover"].forEach((eventName) => {
    elements.dropzone.addEventListener(eventName, (event) => {
      event.preventDefault();
      elements.dropzone.classList.add("dragover");
    });
  });

  ["dragleave", "drop"].forEach((eventName) => {
    elements.dropzone.addEventListener(eventName, (event) => {
      event.preventDefault();
      elements.dropzone.classList.remove("dragover");
    });
  });

  elements.dropzone.addEventListener("drop", (event) => {
    state.uploadedNames = Array.from(event.dataTransfer.files).map((file) => file.name);
    renderUploadedNames();
  });

  elements.startReviewBtn.addEventListener("click", startReview);
}

function renderUploadedNames() {
  if (!state.uploadedNames.length) {
    elements.uploadedFiles.classList.add("hidden");
    return;
  }
  elements.uploadedFiles.innerHTML = `已选择：${state.uploadedNames.map(escapeHtml).join("、")}`;
  elements.uploadedFiles.classList.remove("hidden");
}

function cacheElements() {
  elements.sidebar = document.getElementById("sidebar");
  elements.taskList = document.getElementById("task-list");
  elements.taskCount = document.getElementById("task-count");
  elements.taskSearch = document.getElementById("task-search");
  elements.newReviewBtn = document.getElementById("new-review-btn");
  elements.menuToggle = document.getElementById("menu-toggle");
  elements.topTaskName = document.getElementById("top-task-name");
  elements.caseType = document.getElementById("case-type");
  elements.caseTitle = document.getElementById("case-title");
  elements.caseStatus = document.getElementById("case-status");
  elements.caseTeam = document.getElementById("case-team");
  elements.caseApplicant = document.getElementById("case-applicant");
  elements.caseInstructor = document.getElementById("case-instructor");
  elements.caseSubmitted = document.getElementById("case-submitted");
  elements.issueCountBadge = document.getElementById("issue-count-badge");
  elements.summaryStrip = document.getElementById("summary-strip");
  elements.ruleSubtitle = document.getElementById("rule-subtitle");
  elements.ruleList = document.getElementById("rule-list");
  elements.fileRow = document.getElementById("file-row");
  elements.evidencePanel = document.getElementById("evidence-panel");
  elements.humanCheckbox = document.getElementById("human-checkbox");
  elements.decisionNote = document.getElementById("decision-note");
  elements.archiveBtn = document.getElementById("archive-btn");
  elements.returnBtn = document.getElementById("return-btn");
  elements.reviewView = document.getElementById("review-view");
  elements.dataView = document.getElementById("data-view");
  elements.archiveView = document.getElementById("archive-view");
  elements.jsonView = document.getElementById("json-view");
  elements.archiveCard = document.getElementById("archive-card");
  elements.timeline = document.getElementById("timeline");
  elements.exportReportBtn = document.getElementById("export-report-btn");
  elements.exportJsonBtn = document.getElementById("export-json-btn");
  elements.rerunBtn = document.getElementById("rerun-btn");
  elements.viewFilesBtn = document.getElementById("view-files-btn");
  elements.helpBtn = document.getElementById("help-btn");
  elements.newReviewModal = document.getElementById("new-review-modal");
  elements.confirmModal = document.getElementById("confirm-modal");
  elements.helpModal = document.getElementById("help-modal");
  elements.confirmIcon = document.getElementById("confirm-icon");
  elements.confirmTitle = document.getElementById("confirm-title");
  elements.confirmCopy = document.getElementById("confirm-copy");
  elements.confirmActionBtn = document.getElementById("confirm-action-btn");
  elements.dropzone = document.getElementById("dropzone");
  elements.fileInput = document.getElementById("file-input");
  elements.uploadedFiles = document.getElementById("uploaded-files");
  elements.startReviewBtn = document.getElementById("start-review-btn");
  elements.processingOverlay = document.getElementById("processing-overlay");
  elements.toast = document.getElementById("toast");
}

function init() {
  cacheElements();
  bindEvents();
  render();
}

document.addEventListener("DOMContentLoaded", init);
