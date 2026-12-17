<template>
  <div class="nf-root">
    <section class="nf-card">
      <div class="nf-header">
        <div>
          <h3 class="nf-title">供应链票据业务流转流程图</h3>
          <p class="nf-sub">签发 → 承兑 → 加保 → 签收 → 背书流转 → 融资变现 → 到期清算（拒付则追索）</p>
        </div>
        <span class="nf-badge">3 阶段 · 9 节点</span>
      </div>

      <div class="nf-canvas">
        <svg class="nf-svg" viewBox="0 0 760 606" role="img" aria-label="供应链票据业务流转流程图">
          <defs>
            <marker id="nfArrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto">
              <path class="nf-arrowhead" d="M1 1 L7 4 L1 7 Z" />
            </marker>
            <marker id="nfArrowBrand" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto">
              <path class="nf-arrowhead brand" d="M1 1 L7 4 L1 7 Z" />
            </marker>
            <marker id="nfArrowRisk" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto">
              <path class="nf-arrowhead risk" d="M1 1 L7 4 L1 7 Z" />
            </marker>
          </defs>

          <!-- 阶段标题 -->
          <rect class="nf-chip" x="24" y="14" width="112" height="26" rx="13" />
          <text class="nf-chiptext" x="80" y="32" text-anchor="middle">① 出票阶段</text>
          <rect class="nf-chip" x="260" y="14" width="140" height="26" rx="13" />
          <text class="nf-chiptext" x="330" y="32" text-anchor="middle">② 流转与融资阶段</text>
          <rect class="nf-chip" x="624" y="14" width="112" height="26" rx="13" />
          <text class="nf-chiptext" x="680" y="32" text-anchor="middle">③ 到期阶段</text>

          <!-- 第一行：签发 → 提示承兑 → 加保 -->
          <g transform="translate(24 62)">
            <rect class="nf-node" width="150" height="62" rx="10" />
            <text class="nf-nlabel" x="75" y="26" text-anchor="middle">签发票据</text>
            <text class="nf-ncap" x="75" y="48" text-anchor="middle">上传合同/发票·双审核</text>
          </g>
          <g transform="translate(224 62)">
            <rect class="nf-node" width="140" height="62" rx="10" />
            <text class="nf-nlabel" x="70" y="26" text-anchor="middle">提示承兑</text>
            <text class="nf-ncap" x="70" y="48" text-anchor="middle">承兑=无条件付款确认</text>
          </g>
          <g transform="translate(414 62)">
            <rect class="nf-node brand" width="150" height="62" rx="10" />
            <text class="nf-nlabel brand" x="75" y="26" text-anchor="middle">担保公司加保</text>
            <text class="nf-ncap brand" x="75" y="48" text-anchor="middle">初审+复核·须在承兑前</text>
          </g>
          <g transform="translate(614 62)">
            <rect class="nf-node" width="120" height="62" rx="10" />
            <text class="nf-nlabel" x="60" y="26" text-anchor="middle">承兑完成</text>
            <text class="nf-ncap" x="60" y="48" text-anchor="middle">票面增加保证信息</text>
          </g>

          <path class="nf-msg" d="M174 93 H224" marker-end="url(#nfArrow)" fill="none" />
          <path class="nf-msg" d="M364 93 H414" marker-end="url(#nfArrow)" fill="none" />
          <path class="nf-msg" d="M564 93 H614" marker-end="url(#nfArrow)" fill="none" />

          <!-- 第二行：签收（权利形成）→ 背书流转/拆分 -->
          <path class="nf-msg v" d="M674 124 V152" marker-end="url(#nfArrow)" fill="none" />
          <g transform="translate(614 156)">
            <rect class="nf-node brand" width="120" height="62" rx="10" />
            <text class="nf-nlabel brand" x="60" y="26" text-anchor="middle">收款人签收</text>
            <text class="nf-ncap brand" x="60" y="48" text-anchor="middle">★票据权利形成点</text>
          </g>
          <path class="nf-msg v" d="M614 187 H524" marker-end="url(#nfArrow)" fill="none" />
          <g transform="translate(384 156)">
            <rect class="nf-node" width="140" height="62" rx="10" />
            <text class="nf-nlabel" x="70" y="26" text-anchor="middle">背书流转·可拆分</text>
            <text class="nf-ncap" x="70" y="48" text-anchor="middle">可拆至25.5元·跨平台</text>
          </g>
          <path class="nf-msg v" d="M384 187 H294" marker-end="url(#nfArrow)" fill="none" />
          <g transform="translate(154 156)">
            <rect class="nf-node" width="140" height="62" rx="10" />
            <text class="nf-nlabel" x="70" y="26" text-anchor="middle">连环清欠</text>
            <text class="nf-ncap" x="70" y="48" text-anchor="middle">A签B·B签C·C背D</text>
          </g>

          <!-- 第三行：融资变现 4 选项 -->
          <path class="nf-msg v" d="M224 218 V262" marker-end="url(#nfArrow)" fill="none" />
          <text class="nf-branchnote" x="236" y="244" text-anchor="start">拆分后持票人可选择融资变现</text>
          <g transform="translate(24 266)">
            <rect class="nf-node" width="150" height="62" rx="10" />
            <text class="nf-nlabel" x="75" y="26" text-anchor="middle">贴现融资</text>
            <text class="nf-ncap" x="75" y="48" text-anchor="middle">银行直贴·秒级到账</text>
          </g>
          <g transform="translate(224 266)">
            <rect class="nf-node brand" width="150" height="62" rx="10" />
            <text class="nf-nlabel brand" x="75" y="26" text-anchor="middle">质押融资（电票保）</text>
            <text class="nf-ncap brand" x="75" y="48" text-anchor="middle">票留担保人·循环额度</text>
          </g>
          <g transform="translate(424 266)">
            <rect class="nf-node" width="150" height="62" rx="10" />
            <text class="nf-nlabel" x="75" y="26" text-anchor="middle">换票</text>
            <text class="nf-ncap" x="75" y="48" text-anchor="middle">担保票→银行承兑票</text>
          </g>
          <g transform="translate(624 266)">
            <rect class="nf-node" width="120" height="62" rx="10" />
            <text class="nf-nlabel" x="60" y="26" text-anchor="middle">资产证券化</text>
            <text class="nf-ncap" x="60" y="48" text-anchor="middle">未贴现票据可ABS</text>
          </g>
          <path class="nf-msg" d="M174 297 H224" marker-end="url(#nfArrow)" fill="none" />
          <path class="nf-msg" d="M374 297 H424" marker-end="url(#nfArrow)" fill="none" />
          <path class="nf-msg" d="M574 297 H624" marker-end="url(#nfArrow)" fill="none" />

          <!-- 第四行：到期清算 / 拒付追索 -->
          <path class="nf-msg v" d="M374 328 V372" marker-end="url(#nfArrow)" fill="none" />
          <text class="nf-branchnote" x="374" y="356">到期日</text>
          <g transform="translate(244 376)">
            <rect class="nf-node ok" width="180" height="62" rx="10" />
            <text class="nf-nlabel ok" x="90" y="26" text-anchor="middle">系统自动提示付款</text>
            <text class="nf-ncap ok" x="90" y="48" text-anchor="middle">承兑人当日线上清算·17:14截止</text>
          </g>
          <path class="nf-msg risk" d="M424 407 H484" marker-end="url(#nfArrowRisk)" fill="none" />
          <text class="nf-risklabel" x="454" y="396" text-anchor="middle">拒付</text>
          <g transform="translate(488 376)">
            <rect class="nf-node risk" width="180" height="62" rx="10" />
            <text class="nf-nlabel risk" x="90" y="26" text-anchor="middle">追索</text>
            <text class="nf-ncap risk" x="90" y="48" text-anchor="middle">向承兑人/保证人/前手追索</text>
          </g>

          <!-- 追索到担保人补充：从追索节点右侧绕行，折线走外围不穿节点 -->
          <path class="nf-msg risk" data-type="return" d="M668 438 V462 H134 V500" marker-end="url(#nfArrowRisk)" fill="none" />
          <g transform="translate(44 504)">
            <rect class="nf-node risk" width="180" height="54" rx="10" />
            <text class="nf-nlabel risk" x="90" y="23" text-anchor="middle">担保人承担连带责任</text>
            <text class="nf-ncap risk" x="90" y="43" text-anchor="middle">票面记载·不适用先诉抗辩</text>
          </g>
          <text class="nf-footnote" x="380" y="592" text-anchor="middle">电票系统不可逆 · 经手即担保 · 退回也视为担保</text>
        </svg>
      </div>

      <div class="nf-notes">
        <div class="nf-note" v-for="n in notes" :key="n.k">
          <span class="nf-note-k">{{ n.k }}</span>
          <span class="nf-note-v">{{ n.v }}</span>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: "SupplyNoteFlow",
  data() {
    return {
      notes: [
        { k: "权利形成", v: "出票、承兑成功都不等于权利形成，收款人签收成功才算；未签收只能作未用退回，不能提现、背书、融资" },
        { k: "加保不可逆", v: "出票保证须在承兑前、承兑保证须在签收前；签收后只能给收款人加保，背书后只能给后手加保" },
        { k: "融资变现", v: "贴现、质押（电票保）、换票、ABS 四条路径；加保后市场主要看担保人信用而非承兑人信用" },
        { k: "到期与追索", v: "系统强制提示付款，当日清算；拒付时可向承兑人、保证人及全部前手追索，担保人连带责任" }
      ]
    };
  }
};
</script>

<style scoped>
.nf-root {
  width: 100%;
  margin: 16px 0;
  font-family: "PingFang SC", "Microsoft YaHei", system-ui, sans-serif;
}
.nf-card {
  box-sizing: border-box;
  width: 100%;
  background: var(--vp-c-bg, #ffffff);
  color: var(--vp-c-text, #213547);
  border: 1px solid rgba(100, 108, 122, 0.16);
  border-radius: 12px;
  padding: 20px;
}
.nf-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
}
.nf-title {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
}
.nf-sub {
  margin: 4px 0 0;
  font-size: 12px;
  color: rgba(100, 108, 122, 0.9);
}
.nf-badge {
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  min-height: 28px;
  padding: 0 12px;
  border: 1px solid rgba(100, 108, 122, 0.2);
  border-radius: 999px;
  font-size: 12px;
  color: #2f6f4f;
  background: rgba(15, 220, 120, 0.08);
}
.nf-canvas {
  margin-top: 16px;
  overflow-x: auto;
  background: rgba(100, 108, 122, 0.05);
  border: 1px solid rgba(100, 108, 122, 0.12);
  border-radius: 8px;
}
.nf-svg {
  display: block;
  width: 100%;
  height: auto;
  min-width: 620px;
}
.nf-node { fill: #ffffff; stroke: rgba(100, 108, 122, 0.28); }
.nf-node.brand { fill: rgba(15, 220, 120, 0.08); stroke: rgba(15, 220, 120, 0.55); }
.nf-node.ok { fill: rgba(15, 220, 120, 0.06); stroke: rgba(2, 116, 59, 0.45); }
.nf-node.risk { fill: rgba(232, 70, 58, 0.05); stroke: rgba(232, 70, 58, 0.4); }
.nf-nlabel { fill: #213547; font-size: 14px; font-weight: 500; }
.nf-nlabel.brand { fill: #2f6f4f; }
.nf-nlabel.ok { fill: #02743B; }
.nf-nlabel.risk { fill: #B3261E; }
.nf-ncap { fill: rgba(100, 108, 122, 0.9); font-size: 12px; }
.nf-ncap.brand { fill: #2f6f4f; }
.nf-ncap.ok { fill: rgba(2, 116, 59, 0.85); }
.nf-ncap.risk { fill: rgba(179, 38, 30, 0.85); }
.nf-chip { fill: rgba(100, 108, 122, 0.08); stroke: rgba(100, 108, 122, 0.24); }
.nf-chiptext { fill: rgba(100, 108, 122, 1); font-size: 12px; font-weight: 500; }
.nf-msg { stroke: rgba(100, 108, 122, 0.85); stroke-width: 1.5; }
.nf-msg.v { stroke: rgba(100, 108, 122, 0.7); }
.nf-msg.risk { stroke: rgba(232, 70, 58, 0.65); }
.nf-arrowhead { fill: rgba(100, 108, 122, 0.85); }
.nf-arrowhead.brand { fill: #02743B; }
.nf-arrowhead.risk { fill: rgba(232, 70, 58, 0.7); }
.nf-branchnote { fill: rgba(100, 108, 122, 0.85); font-size: 12px; }
.nf-risklabel { fill: #B3261E; font-size: 12px; font-weight: 600; }
.nf-footnote { fill: rgba(100, 108, 122, 0.7); font-size: 12px; }
.nf-notes {
  margin-top: 16px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 8px;
}
.nf-note {
  display: flex;
  gap: 10px;
  align-items: flex-start;
  padding: 10px 12px;
  background: rgba(100, 108, 122, 0.05);
  border: 1px solid rgba(100, 108, 122, 0.14);
  border-radius: 8px;
}
.nf-note-k {
  flex: 0 0 auto;
  font-size: 12px;
  font-weight: 600;
  color: #2f6f4f;
}
.nf-note-v {
  font-size: 12px;
  line-height: 18px;
  color: rgba(100, 108, 122, 1);
}
@media (max-width: 560px) {
  .nf-card { padding: 16px; }
  .nf-header { display: grid; }
  .nf-badge { width: fit-content; }
}
</style>
