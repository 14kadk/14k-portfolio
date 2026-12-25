import { permanentRedirect } from "next/navigation";
export default function LegacyLab() {
  permanentRedirect("/playground/house-prices");
}
