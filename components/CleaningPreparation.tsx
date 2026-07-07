import { MonitorCheck, Move } from "lucide-react";

const preparationItems = [
  {
    icon: MonitorCheck,
    title: "리모컨 준비",
    description:
      "사전 기능 점검을 위해 에어컨 리모컨을 미리 찾아 놓아 주세요.",
  },
  {
    icon: Move,
    title: "주변 공간 확보",
    description:
      "원활한 청소를 위해 에어컨 주변 1m 이내의 물건을 치워 주세요.",
  },
];

export default function CleaningPreparation() {
  return (
    <section className="px-5 pb-20 bg-white">
      <div className="max-w-5xl mx-auto rounded-3xl bg-[#F9FAFB] p-6 sm:p-8">
        <div className="mb-6">
          <p className="text-[#3182F6] font-semibold text-sm mb-2">
            청소 전 준비사항
          </p>
          <h2 className="text-2xl font-bold text-[#191F28]">
            별도로 준비하실 것은 없습니다
          </h2>
          <p className="text-sm text-[#6B7280] leading-relaxed mt-2">
            원활한 점검과 청소를 위해 아래 두 가지만 부탁드립니다.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {preparationItems.map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.title} className="flex gap-4 rounded-2xl bg-white p-5">
                <div className="w-11 h-11 rounded-xl bg-blue-50 flex-shrink-0 flex items-center justify-center">
                  <Icon size={20} className="text-[#3182F6]" />
                </div>
                <div>
                  <h3 className="font-bold text-[#191F28] mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#6B7280] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
