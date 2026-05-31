import React from "react";
import { Code } from "lucide-react";
import { NudgePrompt } from "./NudgePrompt";
import { useI18n } from "@/i18n/I18nContext";

interface ClaudeCodePromptProps {
  onOpen: () => void;
  onDismiss: () => void;
  isVisible: boolean;
}

export function ClaudeCodePrompt({ onOpen, onDismiss, isVisible }: ClaudeCodePromptProps) {
  const { t } = useI18n();
  return (
    <NudgePrompt
      onOpen={onOpen}
      onDismiss={onDismiss}
      isVisible={isVisible}
      title={t("Claude Code Feedback")}
      description={t("Help us improve your Claude Code experience with LiteLLM! Share your feedback in 4 quick questions.")}
      buttonText={t("Share feedback")}
      icon={Code}
      accentColor="#7c3aed"
      buttonStyle={{ backgroundColor: '#7c3aed', borderColor: '#7c3aed' }}
    />
  );
}

