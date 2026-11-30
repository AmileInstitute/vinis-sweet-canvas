import { PolicyPage } from "@/components/policy/PolicyPage";
import { policyMetadata } from "@/components/policy/PolicyParts";
import { policies } from "@/lib/policies";

export const metadata = policyMetadata(policies.privacy);

export default function PrivacyPage() {
  return <PolicyPage policy={policies.privacy} />;
}
