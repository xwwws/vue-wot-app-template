import { useI18n } from "vue-i18n";

export const useCarSourceMap = () => {
  const { t } = useI18n();
  /**
   * 司机-车辆状态
   */
  const carStatusType = [
    // 境内
    { label: t("statusMaps.carStatus.inside"), value: "1" },
    // 境外
    { label: t("statusMaps.carStatus.outer"), value: "2" },
  ];
  return { carStatusType };
};
