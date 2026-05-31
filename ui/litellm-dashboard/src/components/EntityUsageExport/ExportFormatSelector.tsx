import React from "react";
import { Select } from "antd";
import { useI18n } from "@/i18n/I18nContext";
import type { ExportFormat } from "./types";

interface ExportFormatSelectorProps {
  value: ExportFormat;
  onChange: (value: ExportFormat) => void;
}

const ExportFormatSelector: React.FC<ExportFormatSelectorProps> = ({ value, onChange }) => {
  const { t } = useI18n();
  return (
    <div>
      <label className="text-sm font-medium text-gray-700 block mb-2">{t("Format")}</label>
      <Select
        value={value}
        onChange={onChange}
        className="w-full"
        options={[
          {
            value: "csv",
            label: t("CSV (Excel, Google Sheets)"),
          },
          {
            value: "json",
            label: t("JSON (includes metadata)"),
          },
        ]}
      />
    </div>
  );
};

export default ExportFormatSelector;

