import React from "react";
import type { DateRangePickerValue } from "@tremor/react";
import { useI18n } from "@/i18n/I18nContext";

interface ExportSummaryProps {
  dateRange: DateRangePickerValue;
  selectedFilters: string[];
}

const ExportSummary: React.FC<ExportSummaryProps> = ({ dateRange, selectedFilters }) => {
  const { t } = useI18n();
  return (
    <div className="text-sm text-gray-500">
      {dateRange.from?.toLocaleDateString()} - {dateRange.to?.toLocaleDateString()}
      {selectedFilters.length > 0 &&
        ` · ${selectedFilters.length} ${selectedFilters.length > 1 ? t("filters") : t("filter")}`}
    </div>
  );
};

export default ExportSummary;

