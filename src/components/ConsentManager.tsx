import {
  ConsentBanner,
  ConsentDialog,
  ConsentManagerProvider,
  type ConsentManagerOptions,
} from "@c15t/react";

const options: ConsentManagerOptions = {
  mode: "offline",
  consentCategories: ["necessary", "functionality", "marketing", "measurement"],
};

export default function ConsentManager() {
  return (
    <ConsentManagerProvider options={options}>
      <ConsentBanner />
      <ConsentDialog />
    </ConsentManagerProvider>
  );
}
