import { PolicyPage } from "@/components/policy/PolicyPage";
import { policyMetadata } from "@/components/policy/PolicyParts";
import { policies } from "@/lib/policies";

export const metadata = policyMetadata(policies.refund);

export default function RefundPolicyPage() {
  return <PolicyPage policy={policies.refund} />;
}
