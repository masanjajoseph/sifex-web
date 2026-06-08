import {
  Plane, Ship, Zap, Truck, Package, Globe, Clock, Shield,
  ArrowRight, CheckCircle, MapPin, Sun, Anchor, Headphones,
  FileText, TrendingUp, Building2, Users, Heart,
} from "lucide-react";
import type { ElementType } from "react";

export const iconMap: Record<string, ElementType> = {
  Plane, Ship, Zap, Truck, Package, Globe, Clock, Shield,
  ArrowRight, CheckCircle, MapPin, Sun, Anchor,
  Headphones, FileText, TrendingUp, Building2, Users, Heart,
};

export function resolveIcon(name: string, fallback: ElementType = Package): ElementType {
  return iconMap[name] || fallback;
}
