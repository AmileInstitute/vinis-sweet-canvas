import { PolicyPage } from "@/components/policy/PolicyPage";
import { policyMetadata } from "@/components/policy/PolicyParts";
import { policies } from "@/lib/policies";

export const metadata = policyMetadata(policies.allergens);

export default function AllergenPage() {
  return <PolicyPage policy={policies.allergens} />;
}
