import { InputPreview } from "@/components/ui/InputPreview";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { WorkspacePanel } from "@/components/ui/WorkspacePanel";

export function SettingsView() {
  return (
    <div className="space-y-5">
      <SectionHeader eyebrow="Settings" title="Freelancer profile and numbering" />
      <div className="grid gap-4 lg:grid-cols-2">
        <WorkspacePanel title="Freelancer profile">
          <div className="grid gap-3">
            <InputPreview label="Display name" value="Rafi" />
            <InputPreview label="Business name" value="RafTask Studio" />
            <InputPreview label="Default currency" value="USD" />
            <InputPreview label="Tax label" value="Tax" />
          </div>
        </WorkspacePanel>
        <WorkspacePanel title="Document numbering">
          <div className="grid gap-3">
            <InputPreview label="Invoice prefix" value="RFT-INV" />
            <InputPreview label="Next invoice" value="2026-0008" />
            <InputPreview label="Receipt prefix" value="RFT-RCP" />
            <InputPreview label="Next receipt" value="2026-0005" />
          </div>
        </WorkspacePanel>
      </div>
    </div>
  );
}
