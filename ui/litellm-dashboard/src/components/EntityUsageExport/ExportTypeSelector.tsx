import React from "react";
import { Radio } from "antd";
import { useI18n } from "@/i18n/I18nContext";
import type { ExportScope, EntityType } from "./types";

interface ExportTypeSelectorProps {
  value: ExportScope;
  onChange: (value: ExportScope) => void;
  entityType: EntityType;
}

const ExportTypeSelector: React.FC<ExportTypeSelectorProps> = ({ value, onChange, entityType }) => {
  const { t } = useI18n();
  return (
    <div>
      <label className="text-sm font-medium text-gray-700 block mb-2">{t("Export type")}</label>
      <Radio.Group value={value} onChange={(e) => onChange(e.target.value)} className="w-full">
        <div className="space-y-2">
          <label className="flex items-start p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
            <Radio value="daily" className="mt-0.5" />
            <div className="ml-3 flex-1">
              <div className="font-medium text-sm">
                {t("Day-by-day breakdown by")} {entityType}
              </div>
              <div className="text-xs text-gray-500 mt-0.5">
                {t("Daily metrics for each")} {entityType}
              </div>
            </div>
          </label>

          <label className="flex items-start p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
            <Radio value="daily_with_keys" className="mt-0.5" />
            <div className="ml-3 flex-1">
              <div className="font-medium text-sm">
                {t("Day-by-day breakdown by")} {entityType} {t("and key")}
              </div>
              <div className="text-xs text-gray-500 mt-0.5">
                {t("Daily metrics for each")} {entityType}
                {t(", split by API key")}
              </div>
            </div>
          </label>

          <label className="flex items-start p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
            <Radio value="daily_with_models" className="mt-0.5" />
            <div className="ml-3 flex-1">
              <div className="font-medium text-sm">
                {t("Day-by-day by")} {entityType} {t("and model")}
              </div>
              <div className="text-xs text-gray-500 mt-0.5">{t("Daily metrics split by model")}</div>
            </div>
          </label>
        </div>
      </Radio.Group>
    </div>
  );
};

export default ExportTypeSelector;
