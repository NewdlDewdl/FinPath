"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Shield, CheckCircle2 } from "lucide-react";

export default function ComplianceDisclaimer() {
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    // Check if user has seen disclaimer
    const hasSeenDisclaimer = localStorage.getItem('finpath-disclaimer-accepted');
    if (!hasSeenDisclaimer) {
      // Show modal after brief delay
      setTimeout(() => setShowModal(true), 1000);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('finpath-disclaimer-accepted', 'true');
    setShowModal(false);
  };

  return (
    <>
      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-50"
              onClick={handleAccept}
            />

            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
            >
              <Card className="max-w-2xl w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-amber-500/10 rounded-lg">
                    <Shield className="w-6 h-6 text-amber-600" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-xl font-bold mb-2">Important Disclaimer</h2>
                    <p className="text-sm text-muted-foreground">
                      Please read this carefully before using FinPath
                    </p>
                  </div>
                </div>

                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold mb-1">Not Professional Financial Advice</p>
                      <p className="text-muted-foreground">
                        FinPath provides AI-generated educational content and general guidance. This is NOT professional financial, legal, tax, or investment advice. Always consult qualified professionals for personalized recommendations.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold mb-1">No Guarantees</p>
                      <p className="text-muted-foreground">
                        Financial outcomes depend on many factors outside our control. Past performance doesn't guarantee future results. All projections and estimates are illustrative only.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold mb-1">Your Responsibility</p>
                      <p className="text-muted-foreground">
                        You are responsible for your own financial decisions. We recommend thorough research and professional consultation before making significant financial commitments.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold mb-1">What We Do</p>
                      <p className="text-muted-foreground">
                        FinPath helps you organize your thoughts, understand common financial considerations, and create actionable roadmaps for life transitions—but final decisions are always yours.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <Button onClick={handleAccept} className="w-full" size="lg">
                    I Understand - Continue to FinPath
                  </Button>
                </div>
              </Card>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Footer Disclaimer */}
      <div className="mt-8 p-4 bg-muted/30 rounded-lg border border-muted">
        <div className="flex items-start gap-2 text-xs text-muted-foreground">
          <Shield className="w-3 h-3 mt-0.5 flex-shrink-0" />
          <p>
            <span className="font-semibold">Disclaimer:</span> FinPath provides AI-generated educational content only, not professional financial advice. Consult qualified advisors before making financial decisions. See our{" "}
            <button
              onClick={() => setShowModal(true)}
              className="underline hover:text-primary transition-colors"
            >
              full disclaimer
            </button>
            .
          </p>
        </div>
      </div>
    </>
  );
}
