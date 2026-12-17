import { defineClientConfig } from "vuepress/client";
import EnterpriseProfile from "./components/EnterpriseProfile.vue";
import SupplyNoteSequence from "./components/SupplyNoteSequence.vue";
import SupplyNoteFlow from "./components/SupplyNoteFlow.vue";

export default defineClientConfig({
  enhance({ app }) {
    app.component("EnterpriseProfile", EnterpriseProfile);
    app.component("SupplyNoteSequence", SupplyNoteSequence);
    app.component("SupplyNoteFlow", SupplyNoteFlow);
  },
});
