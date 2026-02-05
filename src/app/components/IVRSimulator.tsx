import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import { Phone, CheckCircle, XCircle } from "lucide-react";
import { projectId, publicAnonKey } from "/utils/supabase/info";

const visitTypes = [
  { key: "1", label: "Sick Visit (acute illness)" },
  { key: "2", label: "Annual Physical or Wellness Exam" },
  { key: "3", label: "Follow-Up Appointment" },
  { key: "4", label: "Chronic Disease Management" },
  { key: "5", label: "Specialty Referral" },
  { key: "6", label: "Telehealth Visit" },
  { key: "7", label: "Home Visit Request" },
  { key: "8", label: "Nurse-Only Visit (e.g., shots, weight checks)" },
  { key: "9", label: "Administrative Needs (forms, records)" },
];

interface IVRSimulatorProps {
  onCallLogged?: () => void;
}

export function IVRSimulator({ onCallLogged }: IVRSimulatorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState<"idle" | "menu" | "action" | "processing" | "result">("idle");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [name, setName] = useState("");
  const [aadhar, setAadhar] = useState("");
  const [selectedVisit, setSelectedVisit] = useState<string>("");
  const [selectedAction, setSelectedAction] = useState<"booking" | "cancelling" | "">("");
  const [result, setResult] = useState<{ status: "success" | "fail"; message: string } | null>(null);

  const startCall = () => {
    if (phoneNumber.length >= 10) {
      setStep("menu");
    }
  };

  const selectVisitType = (key: string) => {
    setSelectedVisit(key);
    setStep("action");
  };

  const selectAction = (action: "booking" | "cancelling") => {
    setSelectedAction(action);
    setStep("processing");
    processCall(action);
  };

  const processCall = async (action: "booking" | "cancelling") => {
    try {
      const visitType = visitTypes.find(v => v.key === selectedVisit)?.label || "";
      
      // Simulate random success/fail (90% success rate)
      const callStatus = Math.random() > 0.1 ? "success" : "fail";

      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-fefe718f/ivr/log-call`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${publicAnonKey}`,
          },
          body: JSON.stringify({
            phoneNumber,
            name: name || "Unknown Caller",
            aadhar: aadhar || "Not Provided",
            visitType,
            action,
            callStatus,
          }),
        }
      );

      const data = await response.json();

      if (data.success) {
        setResult({
          status: callStatus,
          message: callStatus === "success" 
            ? `Call completed successfully. Your ${action} for ${visitType} has been processed.`
            : `Call failed. Please try again or contact support.`
        });
        setStep("result");
        
        // Notify parent component to refresh data
        if (onCallLogged) {
          onCallLogged();
        }
      } else {
        throw new Error(data.error || "Failed to log call");
      }
    } catch (error) {
      console.error("Error processing IVR call:", error);
      setResult({
        status: "fail",
        message: `Error processing call: ${error instanceof Error ? error.message : String(error)}`
      });
      setStep("result");
    }
  };

  const resetSimulator = () => {
    setStep("idle");
    setPhoneNumber("");
    setName("");
    setAadhar("");
    setSelectedVisit("");
    setSelectedAction("");
    setResult(null);
    setIsOpen(false);
  };

  return (
    <>
      <Button onClick={() => setIsOpen(true)} variant="outline" size="lg">
        <Phone className="w-4 h-4 mr-2" />
        Call 4246109133
      </Button>

      <Dialog open={isOpen} onOpenChange={(open) => {
        if (!open) resetSimulator();
        setIsOpen(open);
      }}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>IVR System Simulator</DialogTitle>
            <DialogDescription>
              Simulate a call to the healthcare IVR system
            </DialogDescription>
          </DialogHeader>

          {step === "idle" && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="name">Name (Optional)</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Enter name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="aadhar">Aadhar (Optional)</Label>
                <Input
                  id="aadhar"
                  type="text"
                  placeholder="1234 5678 9012"
                  value={aadhar}
                  onChange={(e) => setAadhar(e.target.value)}
                />
              </div>
              <Button onClick={startCall} className="w-full" disabled={phoneNumber.length < 10}>
                <Phone className="w-4 h-4 mr-2" />
                Start Call
              </Button>
            </div>
          )}

          {step === "menu" && (
            <div className="space-y-3">
              <div className="text-sm bg-slate-100 p-3 rounded-md mb-4">
                <p className="font-medium mb-2">Please select the type of visit:</p>
              </div>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {visitTypes.map((visit) => (
                  <Button
                    key={visit.key}
                    onClick={() => selectVisitType(visit.key)}
                    variant="outline"
                    className="w-full justify-start text-left h-auto py-3"
                  >
                    <span className="font-bold mr-3">{visit.key}</span>
                    <span className="text-sm">{visit.label}</span>
                  </Button>
                ))}
              </div>
            </div>
          )}

          {step === "action" && (
            <div className="space-y-4">
              <div className="text-sm bg-slate-100 p-3 rounded-md">
                <p className="font-medium mb-1">Selected Visit Type:</p>
                <p>{visitTypes.find(v => v.key === selectedVisit)?.label}</p>
              </div>
              <div className="text-sm mb-2">
                <p className="font-medium mb-2">Would you like to:</p>
              </div>
              <div className="space-y-2">
                <Button
                  onClick={() => selectAction("booking")}
                  className="w-full"
                  variant="default"
                >
                  Book a Slot
                </Button>
                <Button
                  onClick={() => selectAction("cancelling")}
                  className="w-full"
                  variant="destructive"
                >
                  Cancel a Slot
                </Button>
              </div>
            </div>
          )}

          {step === "processing" && (
            <div className="flex flex-col items-center justify-center py-8">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-slate-900 mb-4"></div>
              <p className="text-sm text-slate-600">Processing your request...</p>
            </div>
          )}

          {step === "result" && result && (
            <div className="space-y-4">
              <div className={`flex items-start gap-3 p-4 rounded-md ${
                result.status === "success" ? "bg-green-50" : "bg-red-50"
              }`}>
                {result.status === "success" ? (
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                )}
                <div className="flex-1">
                  <p className={`font-medium ${
                    result.status === "success" ? "text-green-900" : "text-red-900"
                  }`}>
                    {result.status === "success" ? "Call Successful" : "Call Failed"}
                  </p>
                  <p className={`text-sm mt-1 ${
                    result.status === "success" ? "text-green-700" : "text-red-700"
                  }`}>
                    {result.message}
                  </p>
                </div>
              </div>
              <Button onClick={resetSimulator} className="w-full">
                Close
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}