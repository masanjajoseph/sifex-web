"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Package, Plane, Ship, Truck, CheckCircle, Clock, MapPin, ChevronDown, ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { PageHero } from "@/components/shared/page-hero";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/cn";

interface TrackingEvent {
  status: string;
  location: string;
  description: string;
  date: string;
  completed: boolean;
}

const mockShipments: Record<string, { id: string; origin: string; destination: string; status: string; estimatedDelivery: string; currentLocation: string; events: TrackingEvent[] }> = {
  "SIF-2024-001": {
    id: "SIF-2024-001",
    origin: "Guangzhou, China",
    destination: "Dar es Salaam, Tanzania",
    status: "In Transit",
    estimatedDelivery: "June 10, 2026",
    currentLocation: "Dubai, UAE",
    events: [
      { status: "Pickup", location: "Guangzhou, China", description: "Cargo picked up from supplier warehouse", date: "May 28, 2026", completed: true },
      { status: "Export Customs", location: "Guangzhou, China", description: "Export customs clearance completed", date: "May 29, 2026", completed: true },
      { status: "Departed", location: "Guangzhou, China", description: "Shipment departed from Guangzhou", date: "May 30, 2026", completed: true },
      { status: "Transit", location: "Dubai, UAE", description: "Cargo in transit through Dubai hub", date: "June 1, 2026", completed: true },
      { status: "Arrived", location: "Dar es Salaam, Tanzania", description: "Shipment arrived at Dar es Salaam", date: "June 3, 2026", completed: false },
      { status: "Customs Clearance", location: "Dar es Salaam, Tanzania", description: "Import customs clearance in progress", date: "June 4, 2026", completed: false },
      { status: "Out for Delivery", location: "Dar es Salaam, Tanzania", description: "Cargo out for final delivery", date: "June 5, 2026", completed: false },
      { status: "Delivered", location: "Dar es Salaam, Tanzania", description: "Delivered to recipient", date: "June 6, 2026", completed: false },
    ],
  },
};

const statusColors: Record<string, string> = {
  "Pickup": "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400",
  "Export Customs": "bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400",
  "Departed": "bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400",
  "Transit": "bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400",
  "Arrived": "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400",
  "Customs Clearance": "bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400",
  "Out for Delivery": "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400",
  "Delivered": "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400",
};

const statusIcons: Record<string, React.ElementType> = {
  Pickup: Package,
  "Export Customs": Package,
  Departed: Plane,
  Transit: Ship,
  Arrived: Truck,
  "Customs Clearance": Package,
  "Out for Delivery": Truck,
  Delivered: CheckCircle,
};

export default function TrackingPage() {
  const t = useTranslations("tracking");
  const [trackingId, setTrackingId] = useState("");
  const [searched, setSearched] = useState(false);
  const [shipment, setShipment] = useState<typeof mockShipments["SIF-2024-001"] | null>(null);
  const [notFound, setNotFound] = useState(false);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    setSearched(true);
    setNotFound(false);
    const result = mockShipments[trackingId];
    if (result) {
      setShipment(result);
    } else {
      setShipment(null);
      setNotFound(true);
    }
  };

  return (
    <>
      <PageHero
        title={t("title")}
        subtitle={t("subtitle")}
        backgroundImage="https://images.unsplash.com/photo-1580674285054-bed31e145f59?w=1920&q=80"
      />

      <section className="py-24">
        <div className="container max-w-4xl">
          {/* Search */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-dark-800 rounded-3xl p-8 md:p-12 shadow-xl mb-12"
          >
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold font-heading text-dark-700 dark:text-white mb-3">{t("heading")}</h2>
              <p className="text-dark-500 dark:text-dark-200">{t("desc")}</p>
            </div>
            <form onSubmit={handleTrack} className="flex gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
                <Input
                  placeholder={t("placeholder")}
                  value={trackingId}
                  onChange={(e) => setTrackingId(e.target.value)}
                  className="pl-12 h-14 text-lg"
                />
              </div>
              <Button type="submit" size="lg" className="shrink-0">
                {t("button")}
              </Button>
            </form>
            <p className="text-xs text-dark-400 mt-3 text-center">
              {t("helper")}
            </p>
          </motion.div>

          {/* Results */}
          <AnimatePresence>
            {notFound && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-red-50 dark:bg-red-900/20 rounded-2xl p-8 text-center border border-red-200 dark:border-red-800"
              >
                <p className="text-red-600 dark:text-red-400 font-medium">
                  {t("notFound")}
                </p>
              </motion.div>
            )}

            {shipment && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-8"
              >
                {/* Shipment Overview */}
                <Card>
                  <CardContent className="p-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                      <div>
                        <p className="text-sm text-dark-400 mb-1">{t("trackingId")}</p>
                        <p className="font-bold text-dark-700 dark:text-white">{shipment.id}</p>
                      </div>
                      <div>
                        <p className="text-sm text-dark-400 mb-1">{t("status")}</p>
                        <Badge variant="success">{shipment.status}</Badge>
                      </div>
                      <div>
                        <p className="text-sm text-dark-400 mb-1">{t("estimatedDelivery")}</p>
                        <p className="font-bold text-dark-700 dark:text-white">{shipment.estimatedDelivery}</p>
                      </div>
                      <div>
                        <p className="text-sm text-dark-400 mb-1">{t("currentLocation")}</p>
                        <p className="font-bold text-dark-700 dark:text-white">{shipment.currentLocation}</p>
                      </div>
                    </div>
                    <div className="mt-6 pt-6 border-t border-dark-100 dark:border-dark-700 grid grid-cols-2 gap-6">
                      <div>
                        <p className="text-sm text-dark-400 mb-1">{t("origin")}</p>
                        <p className="font-medium text-dark-700 dark:text-white">{shipment.origin}</p>
                      </div>
                      <div>
                        <p className="text-sm text-dark-400 mb-1">{t("destination")}</p>
                        <p className="font-medium text-dark-700 dark:text-white">{shipment.destination}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Timeline */}
                <Card>
                  <CardContent className="p-8">
                    <h3 className="text-xl font-bold font-heading text-dark-700 dark:text-white mb-8">{t("timeline")}</h3>
                    <div className="space-y-0">
                      {shipment.events.map((event, index) => {
                        const Icon = statusIcons[event.status] || Package;
                        const isLast = index === shipment.events.length - 1;
                        return (
                          <div key={index} className="relative flex gap-6 pb-8 last:pb-0">
                            <div className="flex flex-col items-center">
                              <div className={cn(
                                "w-12 h-12 rounded-full flex items-center justify-center shrink-0 border-2",
                                event.completed
                                  ? "bg-brand-500 border-brand-500 text-white"
                                  : "bg-white dark:bg-dark-800 border-dark-300 dark:border-dark-500 text-dark-400"
                              )}>
                                <Icon className="w-5 h-5" />
                              </div>
                              {!isLast && (
                                <div className={cn(
                                  "w-0.5 flex-1 mt-2",
                                  event.completed ? "bg-brand-500" : "bg-dark-200 dark:bg-dark-600"
                                )} />
                              )}
                            </div>
                            <div className="flex-1 pb-4">
                              <div className="flex items-center gap-3 mb-1">
                                <h4 className={cn(
                                  "font-bold",
                                  event.completed ? "text-dark-700 dark:text-white" : "text-dark-400 dark:text-dark-300"
                                )}>{event.status}</h4>
                                <span className={cn(
                                  "px-2 py-0.5 rounded-full text-xs font-medium",
                                  statusColors[event.status] || "bg-gray-100 text-gray-600"
                                )}>{event.location}</span>
                              </div>
                              <p className={cn(
                                "text-sm",
                                event.completed ? "text-dark-500 dark:text-dark-200" : "text-dark-400"
                              )}>{event.description}</p>
                              <p className="text-xs text-dark-400 mt-1">{event.date}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>

          {!searched && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <Package className="w-16 h-16 text-dark-300 dark:text-dark-500 mx-auto mb-4" />
              <p className="text-dark-400 dark:text-dark-300">{t("emptyState")}</p>
            </motion.div>
          )}
        </div>
      </section>
    </>
  );
}
