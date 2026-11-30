import { PolicyPage } from "@/components/policy/PolicyPage";
import { policyMetadata } from "@/components/policy/PolicyParts";
import { policies } from "@/lib/policies";

export const metadata = policyMetadata(policies.delivery);

export default function DeliveryPage() {
  return <PolicyPage policy={policies.delivery} />;
}
