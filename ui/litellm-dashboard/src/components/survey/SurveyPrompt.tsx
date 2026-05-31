import React from "react";
import { MessageSquare } from "lucide-react";
import { NudgePrompt } from "./NudgePrompt";
import { useI18n } from "@/i18n/I18nContext";

interface SurveyPromptProps {
  onOpen: () => void;
  onDismiss: () => void;
  isVisible: boolean;
}

export function SurveyPrompt({ onOpen, onDismiss, isVisible }: SurveyPromptProps) {
  const { t } = useI18n();
  return (
    <NudgePrompt
      onOpen={onOpen}
      onDismiss={onDismiss}
      isVisible={isVisible}
      title={t("Quick feedback")}
      description={t("Help us improve LiteLLM! Share your experience in 5 quick questions.")}
      buttonText={t("Share feedback")}
      icon={MessageSquare}
      accentColor="#3b82f6"
    />
  );
}

