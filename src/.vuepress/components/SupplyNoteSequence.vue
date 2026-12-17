<template>
  <div class="sn-root">
    <section class="sn-card">
      <div class="sn-header">
        <div>
          <h3 class="sn-title">供应链票据业务时序图：签发 → 加保 → 签收 → 到期清算</h3>
          <p class="sn-sub">收款人签收后票据权利才正式形成 · 担保公司不出票、不背书、不贴现，只在票面加保</p>
        </div>
        <span class="sn-badge">8 条消息 · 5 参与方</span>
      </div>

      <div class="sn-canvas">
        <svg class="sn-svg" viewBox="0 0 720 536" role="img" aria-label="供应链票据业务时序图">
          <defs>
            <marker id="snArrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto">
              <path class="sn-arrowhead" d="M1 1 L7 4 L1 7 Z" />
            </marker>
            <marker id="snArrowFocus" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto">
              <path class="sn-arrowhead focus" d="M1 1 L7 4 L1 7 Z" />
            </marker>
          </defs>

          <rect class="sn-chip" x="36" y="14" width="158" height="26" rx="13" />
          <text class="sn-chiptext" x="115" y="32" text-anchor="middle">签发 · 承兑 · 加保</text>
          <rect class="sn-chip" x="520" y="14" width="158" height="26" rx="13" />
          <text class="sn-chiptext" x="599" y="32" text-anchor="middle">流转 · 到期清算</text>

          <g class="sn-participant" transform="translate(20 56)">
            <rect class="sn-pbox" width="110" height="54" rx="8" />
            <text class="sn-plabel" x="55" y="23" text-anchor="middle">出票人</text>
            <text class="sn-pcap" x="55" y="42" text-anchor="middle">核心企业</text>
          </g>
          <g class="sn-participant" transform="translate(160 56)">
            <rect class="sn-pbox" width="110" height="54" rx="8" />
            <text class="sn-plabel" x="55" y="23" text-anchor="middle">票据平台</text>
            <text class="sn-pcap" x="55" y="42" text-anchor="middle">上海票交所</text>
          </g>
          <g class="sn-participant" transform="translate(300 56)">
            <rect class="sn-pbox" width="110" height="54" rx="8" />
            <text class="sn-plabel" x="55" y="23" text-anchor="middle">承兑人</text>
            <text class="sn-pcap" x="55" y="42" text-anchor="middle">银行 / 企业</text>
          </g>
          <g class="sn-participant focus" transform="translate(440 56)">
            <rect class="sn-pbox" width="110" height="54" rx="8" />
            <text class="sn-plabel" x="55" y="23" text-anchor="middle">担保公司</text>
            <text class="sn-pcap" x="55" y="42" text-anchor="middle">票面加保</text>
          </g>
          <g class="sn-participant" transform="translate(580 56)">
            <rect class="sn-pbox" width="110" height="54" rx="8" />
            <text class="sn-plabel" x="55" y="23" text-anchor="middle">收款人</text>
            <text class="sn-pcap" x="55" y="42" text-anchor="middle">供应商</text>
          </g>

          <path class="sn-lifeline" d="M75 116 V540" fill="none" />
          <path class="sn-lifeline" d="M215 116 V540" fill="none" />
          <path class="sn-lifeline" d="M355 116 V540" fill="none" />
          <path class="sn-lifeline" d="M495 116 V540" fill="none" />
          <path class="sn-lifeline" d="M635 116 V540" fill="none" />

          <!-- 1 出票人 -> 平台：签发 -->
          <path class="sn-msg" d="M85 168 H205" marker-end="url(#snArrow)" fill="none" />
          <rect class="sn-labelbg" x="89" y="156" width="112" height="24" rx="8" />
          <text class="sn-msglabel" x="145" y="173" text-anchor="middle">签发·合同发票</text>

          <!-- 2 平台 -> 承兑人：提示承兑 -->
          <path class="sn-msg" d="M225 214 H345" marker-end="url(#snArrow)" fill="none" />
          <rect class="sn-labelbg" x="226" y="202" width="118" height="24" rx="8" />
          <text class="sn-msglabel" x="285" y="219" text-anchor="middle">提示承兑·双审核</text>

          <!-- 3 平台 -> 担保公司：申请加保 -->
          <path class="sn-msg" d="M225 260 H485" marker-end="url(#snArrow)" fill="none" />
          <rect class="sn-labelbg" x="290" y="248" width="130" height="24" rx="8" />
          <text class="sn-msglabel" x="355" y="265" text-anchor="middle">信用不足·申请加保</text>

          <!-- 4 担保公司 -> 平台：票面加保 -->
          <path class="sn-msg" data-type="return" d="M485 306 H225" marker-end="url(#snArrow)" fill="none" />
          <rect class="sn-labelbg" x="284" y="294" width="142" height="24" rx="8" />
          <text class="sn-msglabel" x="355" y="311" text-anchor="middle">初审+复核·票面加保</text>

          <!-- 5 承兑人 -> 平台：承兑完成 -->
          <path class="sn-msg" d="M345 352 H225" marker-end="url(#snArrow)" fill="none" />
          <rect class="sn-labelbg" x="249" y="340" width="72" height="24" rx="8" />
          <text class="sn-msglabel" x="285" y="357" text-anchor="middle">承兑完成</text>

          <!-- 6 平台 -> 收款人：提示收票 -->
          <path class="sn-msg" d="M225 398 H625" marker-end="url(#snArrow)" fill="none" />
          <rect class="sn-labelbg" x="394" y="386" width="72" height="24" rx="8" />
          <text class="sn-msglabel" x="430" y="403" text-anchor="middle">提示收票</text>

          <!-- 7 收款人 -> 平台：签收（焦点）标签置于箭头上方，不压线 -->
          <path class="sn-msg focus" d="M625 452 H225" marker-end="url(#snArrowFocus)" fill="none" />
          <rect class="sn-labelbg focus" x="366" y="414" width="118" height="24" rx="8" />
          <text class="sn-msglabel focus" x="425" y="431" text-anchor="middle">签收=权利形成</text>

          <!-- 8 到期：系统提示付款 -->
          <rect class="sn-chip" x="510" y="470" width="170" height="24" rx="12" />
          <text class="sn-chiptext" x="595" y="487" text-anchor="middle">到期·系统自动提示付款</text>
          <path class="sn-msg" data-type="return" d="M365 514 H625" marker-end="url(#snArrow)" fill="none" />
          <rect class="sn-labelbg" x="247" y="502" width="96" height="24" rx="8" />
          <text class="sn-msglabel" x="295" y="519" text-anchor="middle">当日线上清算</text>
        </svg>
      </div>

      <div class="sn-notes">
        <div class="sn-note" v-for="n in notes" :key="n.k">
          <span class="sn-note-k">{{ n.k }}</span>
          <span class="sn-note-v">{{ n.v }}</span>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: "SupplyNoteSequence",
  data() {
    return {
      notes: [
        { k: "权利形成", v: "不是出票成功、承兑成功，而是收款人签收成功；未签收前不能背书、质押、贴现" },
        { k: "加保环节", v: "出票保证须在承兑完成前、承兑保证须在收款人签收前；过了节点只能对下一手加保" },
        { k: "到期清算", v: "系统强制提示付款，承兑人当天必须线上清算（截止 17:14）；6 个月内 3 张逾期自动关闭承兑功能" },
        { k: "法律性质", v: "无因性、要式性、经手即担保；保证必须记载于票面，纸质保函一概是诈骗" }
      ]
    };
  }
};
</script>

<style scoped>
.sn-root {
  width: 100%;
  margin: 16px 0;
  font-family: "PingFang SC", "Microsoft YaHei", system-ui, sans-serif;
}
.sn-card {
  box-sizing: border-box;
  width: 100%;
  background: var(--vp-c-bg, #ffffff);
  color: var(--vp-c-text, #213547);
  border: 1px solid rgba(100, 108, 122, 0.16);
  border-radius: 12px;
  padding: 20px;
}
.sn-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
}
.sn-title {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: var(--vp-c-text, #213547);
}
.sn-sub {
  margin: 4px 0 0;
  font-size: 12px;
  color: rgba(100, 108, 122, 0.9);
}
.sn-badge {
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
.sn-canvas {
  margin-top: 16px;
  overflow-x: auto;
  background: rgba(100, 108, 122, 0.05);
  border: 1px solid rgba(100, 108, 122, 0.12);
  border-radius: 8px;
}
.sn-svg {
  display: block;
  width: 100%;
  height: auto;
  min-width: 560px;
}
.sn-pbox { fill: #ffffff; stroke: rgba(100, 108, 122, 0.28); }
.sn-participant.focus .sn-pbox { fill: rgba(15, 220, 120, 0.08); stroke: rgba(15, 220, 120, 0.55); }
.sn-plabel { fill: #213547; font-size: 14px; font-weight: 500; }
.sn-pcap { fill: rgba(100, 108, 122, 0.9); font-size: 12px; }
.sn-participant.focus .sn-plabel,
.sn-participant.focus .sn-pcap { fill: #2f6f4f; }
.sn-lifeline { stroke: rgba(100, 108, 122, 0.42); stroke-width: 1.2; stroke-dasharray: 5 7; stroke-linecap: round; }
.sn-msg { stroke: rgba(100, 108, 122, 0.85); stroke-width: 1.5; stroke-linejoin: round; }
.sn-msg[data-type="return"] { stroke-dasharray: 7 6; }
.sn-msg.focus { stroke: #02743B; stroke-width: 1.8; }
.sn-arrowhead { fill: rgba(100, 108, 122, 0.85); }
.sn-arrowhead.focus { fill: #02743B; }
.sn-labelbg { fill: #ffffff; stroke: rgba(100, 108, 122, 0.3); }
.sn-labelbg.focus { fill: rgba(15, 220, 120, 0.12); stroke: rgba(15, 220, 120, 0.5); }
.sn-msglabel { fill: #213547; font-size: 12px; font-weight: 500; }
.sn-msglabel.focus { fill: #2f6f4f; }
.sn-chip { fill: rgba(100, 108, 122, 0.08); stroke: rgba(100, 108, 122, 0.24); }
.sn-chiptext { fill: rgba(100, 108, 122, 1); font-size: 12px; font-weight: 500; }
.sn-notes {
  margin-top: 16px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 8px;
}
.sn-note {
  display: flex;
  gap: 10px;
  align-items: flex-start;
  padding: 10px 12px;
  background: rgba(100, 108, 122, 0.05);
  border: 1px solid rgba(100, 108, 122, 0.14);
  border-radius: 8px;
}
.sn-note-k {
  flex: 0 0 auto;
  font-size: 12px;
  font-weight: 600;
  color: #2f6f4f;
}
.sn-note-v {
  font-size: 12px;
  line-height: 18px;
  color: rgba(100, 108, 122, 1);
}
@media (max-width: 560px) {
  .sn-card { padding: 16px; }
  .sn-header { display: grid; }
  .sn-badge { width: fit-content; }
}
</style>
